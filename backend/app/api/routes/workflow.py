# ============================================================
# e-Uparjan Sprint 8 — Workflow Integration Routes
# These routes wire the complete end-to-end lifecycle together.
# They call existing Sprint 6/7 services — no logic is duplicated.
# ============================================================

import logging
from fastapi import APIRouter, Depends, Body
from sqlalchemy.orm import Session
from datetime import date
from pydantic import BaseModel
from typing import Optional

from app.database   import get_db
from app.schemas    import APIResponse
from app.utils.exceptions import ValidationError, NotFoundError
from app.repositories import (
    farmer_repo, centre_repo, schedule_repo,
    token_repo, queue_repo, transaction_repo, notification_repo,
)
from app.models.orm    import ProcurementSchedule, AuditLog, Notification
from app.models.enums  import (
    ScheduleStatus, TokenStatus, QueueStatus, ArrivalStatus,
    TransactionStatus, NotificationType, CapacityStatus,
    VALID_TOKEN_TRANSITIONS, VALID_PROCUREMENT_TRANSITIONS,
)
from app.utils.id_gen   import new_id, generate_token_number
from app.ai.scheduler   import run_simulation, accept_recommendation

logger = logging.getLogger("euparjan.workflow")

router = APIRouter(prefix="/workflow", tags=["Workflow Integration"])


# ── Request models ────────────────────────────────────────────

class AcceptRecommendationRequest(BaseModel):
    farmer_id:    str
    primary_date: date
    user_id:      Optional[str] = None


class RejectRecommendationRequest(BaseModel):
    farmer_id:    str
    primary_date: date
    reason:       Optional[str] = "Rejected by government reviewer."
    user_id:      Optional[str] = None


class TokenCallRequest(BaseModel):
    token_id: str
    user_id:  Optional[str] = None


class ProcurementStartRequest(BaseModel):
    token_id:    str
    schedule_id: str
    user_id:     Optional[str] = None


class ProcurementCompleteRequest(BaseModel):
    token_id:       str
    schedule_id:    str
    transaction_id: str
    quantity_mt:    float
    user_id:        Optional[str] = None


class ArrivalRequest(BaseModel):
    token_id: str
    user_id:  Optional[str] = None


# ── Utility: create notification ──────────────────────────────

def _notify(db: Session, farmer_id: str, notif_type: NotificationType,
            title: str, message: str) -> None:
    """Create a farmer notification (non-blocking — errors are logged, not raised)."""
    try:
        n = Notification(
            id=new_id(), farmer_id=farmer_id,
            title=title, message=message, notification_type=notif_type,
        )
        db.add(n)
    except Exception as e:
        logger.warning(f"Failed to create notification for farmer {farmer_id}: {e}")


def _audit(db: Session, user_id: Optional[str], action: str,
           entity_type: str, entity_id: str, description: str) -> None:
    """Write an audit log entry."""
    try:
        db.add(AuditLog(
            id=new_id(), user_id=user_id, action=action,
            entity_type=entity_type, entity_id=entity_id, description=description,
        ))
    except Exception as e:
        logger.warning(f"Failed to write audit log: {e}")


# ── 1. Accept AI Recommendation ───────────────────────────────

@router.post(
    "/accept-recommendation",
    status_code=201,
    summary="Accept AI recommendation and create procurement schedule",
    description=(
        "Accepts the AI scheduling recommendation. "
        "**Re-checks capacity before committing** to handle the case where "
        "capacity changed after the recommendation was generated. "
        "Creates the procurement schedule, updates capacity allocation, "
        "generates a farmer notification, and writes an audit log."
    ),
)
def accept_ai_recommendation(
    body: AcceptRecommendationRequest,
    db:   Session = Depends(get_db),
):
    # Sprint 7 accept_recommendation already:
    # 1. Runs the AI engine fresh (re-checks current capacity)
    # 2. Creates ProcurementSchedule
    # 3. Updates capacity
    # 4. Writes audit log
    # 5. Atomically commits
    rec, schedule = accept_recommendation(
        db, body.farmer_id, body.primary_date, user_id=body.user_id
    )

    # Create farmer notification
    _notify(
        db, body.farmer_id,
        NotificationType.SCHEDULE,
        "Procurement Schedule Assigned",
        f"Your procurement schedule has been assigned. "
        f"Centre: {rec.recommended_centre_name}. "
        f"Primary Date: {rec.recommended_date}. "
        f"Please report during: {rec.reporting_start_time}–{rec.reporting_end_time}.",
    )
    db.commit()

    logger.info(f"[WORKFLOW] Schedule accepted: farmer={body.farmer_id} "
                f"centre={rec.recommended_centre_name} date={rec.recommended_date}")

    return {
        "success":     True,
        "data": {
            "schedule_id":       schedule.id,
            "farmer_id":         body.farmer_id,
            "centre_name":       rec.recommended_centre_name,
            "primary_date":      str(schedule.primary_date),
            "buffer_day_1":      str(schedule.buffer_day_1),
            "buffer_day_2":      str(schedule.buffer_day_2),
            "reporting_start":   schedule.reporting_start_time,
            "reporting_end":     schedule.reporting_end_time,
            "schedule_status":   schedule.schedule_status.value,
            "assignment_source": schedule.assignment_source.value,
            "final_score":       rec.final_score,
            "confidence":        rec.confidence.value,
        },
    }


# ── 2. Reject Recommendation ──────────────────────────────────

@router.post(
    "/reject-recommendation",
    summary="Reject AI recommendation — no schedule created",
)
def reject_recommendation(
    body: RejectRecommendationRequest,
    db:   Session = Depends(get_db),
):
    farmer = farmer_repo.get_by_id(db, body.farmer_id)
    if not farmer:
        raise NotFoundError("Farmer", body.farmer_id)

    _audit(
        db, body.user_id,
        "AI_RECOMMENDATION_REJECTED",
        "FARMER", body.farmer_id,
        f"AI recommendation rejected for farmer {body.farmer_id} "
        f"on {body.primary_date}. Reason: {body.reason}",
    )
    db.commit()

    logger.info(f"[WORKFLOW] Recommendation rejected: farmer={body.farmer_id}")
    return {"success": True, "data": {"message": "Recommendation rejected. No schedule was created."}}


# ── 3. Generate Token for Assigned Farmer ────────────────────

@router.post(
    "/generate-token/{schedule_id}",
    status_code=201,
    summary="Generate a procurement token for an assigned schedule",
)
def generate_token(
    schedule_id: str,
    db:          Session = Depends(get_db),
):
    s = schedule_repo.get_by_id(db, schedule_id)
    if not s:
        raise NotFoundError("Schedule", schedule_id)
    if s.schedule_status != ScheduleStatus.ASSIGNED:
        raise ValidationError(
            f"Cannot generate token — schedule status is '{s.schedule_status.value}', "
            f"expected 'ASSIGNED'."
        )

    # Check if token already exists
    existing = db.query(token_repo.__class__).first()   # noqa — use raw query
    from app.models.orm import Token as TokenModel
    existing_token = db.query(TokenModel).filter(
        TokenModel.schedule_id == schedule_id
    ).first()
    if existing_token:
        raise ValidationError(f"A token for schedule {schedule_id} already exists.")

    from app.models.orm import Token as Tok
    token = Tok(
        id=new_id(),
        token_number=generate_token_number(),
        farmer_id=s.farmer_id,
        schedule_id=schedule_id,
        centre_id=s.centre_id,
        token_date=s.primary_date,
        token_status=TokenStatus.GENERATED,
    )
    db.add(token)

    _notify(
        db, s.farmer_id, NotificationType.TOKEN,
        "Token Generated",
        f"Your procurement token has been generated. "
        f"Token: {token.token_number}. "
        f"Report at your assigned centre on {s.primary_date} "
        f"between {s.reporting_start_time}–{s.reporting_end_time}.",
    )
    _audit(
        db, None, "TOKEN_GENERATED", "TOKEN", token.id,
        f"Token {token.token_number} generated for farmer {s.farmer_id} schedule {schedule_id}.",
    )
    db.commit()
    db.refresh(token)

    logger.info(f"[WORKFLOW] Token generated: {token.token_number} for schedule {schedule_id}")
    return {
        "success": True,
        "data": {
            "token_id":      token.id,
            "token_number":  token.token_number,
            "farmer_id":     token.farmer_id,
            "schedule_id":   schedule_id,
            "centre_id":     token.centre_id,
            "token_date":    str(token.token_date),
            "token_status":  token.token_status.value,
        },
    }


# ── 4. Mark Farmer Arrived ────────────────────────────────────

@router.post(
    "/mark-arrived/{token_id}",
    summary="Mark farmer as arrived at the centre",
)
def mark_arrived(
    token_id: str,
    body:     ArrivalRequest,
    db:       Session = Depends(get_db),
):
    from app.models.orm import Token as TokModel, QueueRecord
    token = db.query(TokModel).filter(TokModel.id == token_id).first()
    if not token:
        raise NotFoundError("Token", token_id)
    if token.token_status == TokenStatus.COMPLETED:
        raise ValidationError("Token is already completed.")

    # Update token to WAITING
    allowed = VALID_TOKEN_TRANSITIONS.get(token.token_status, set())
    if TokenStatus.WAITING not in allowed:
        raise ValidationError(
            f"Cannot transition token from '{token.token_status.value}' to 'WAITING'."
        )
    token.token_status = TokenStatus.WAITING

    # Create or update queue record
    from datetime import datetime
    qr = db.query(QueueRecord).filter(QueueRecord.token_id == token_id).first()
    if not qr:
        # Get queue position (next available)
        from sqlalchemy import func
        max_pos = db.query(func.max(QueueRecord.queue_position)).filter(
            QueueRecord.centre_id == token.centre_id,
            QueueRecord.queue_date == token.token_date,
        ).scalar() or 0
        qr = QueueRecord(
            id=new_id(),
            centre_id=token.centre_id,
            farmer_id=token.farmer_id,
            token_id=token_id,
            queue_date=token.token_date,
            queue_position=max_pos + 1,
            arrival_status=ArrivalStatus.ARRIVED,
            queue_status=QueueStatus.WAITING,
            arrival_time=datetime.utcnow(),
        )
        db.add(qr)
    else:
        qr.arrival_status = ArrivalStatus.ARRIVED
        qr.queue_status   = QueueStatus.WAITING
        from datetime import datetime as dt
        qr.arrival_time   = dt.utcnow()

    _audit(db, body.user_id, "FARMER_ARRIVED", "QUEUE", qr.id,
           f"Farmer {token.farmer_id} arrived. Token {token.token_number}.")
    db.commit()

    logger.info(f"[WORKFLOW] Farmer arrived: token={token.token_number}")
    return {
        "success": True,
        "data": {
            "token_id":       token_id,
            "token_number":   token.token_number,
            "token_status":   token.token_status.value,
            "queue_position": qr.queue_position,
            "arrival_status": qr.arrival_status.value,
        },
    }


# ── 5. Call Token ─────────────────────────────────────────────

@router.post(
    "/call-token/{token_id}",
    summary="Centre operator calls farmer's token",
)
def call_token(
    token_id: str,
    body:     TokenCallRequest,
    db:       Session = Depends(get_db),
):
    from app.models.orm import Token as TokM
    from datetime import datetime
    token = db.query(TokM).filter(TokM.id == token_id).first()
    if not token:
        raise NotFoundError("Token", token_id)

    allowed = VALID_TOKEN_TRANSITIONS.get(token.token_status, set())
    if TokenStatus.CALLED not in allowed:
        raise ValidationError(
            f"Cannot call token from status '{token.token_status.value}'."
        )
    token.token_status = TokenStatus.CALLED
    token.called_at    = datetime.utcnow()

    _audit(db, body.user_id, "TOKEN_CALLED", "TOKEN", token_id,
           f"Token {token.token_number} called.")
    db.commit()
    return {"success": True, "data": {"token_id": token_id, "token_status": token.token_status.value}}


# ── 6. Start Procurement ──────────────────────────────────────

@router.post(
    "/start-procurement",
    status_code=201,
    summary="Start procurement for a called farmer",
)
def start_procurement(
    body: ProcurementStartRequest,
    db:   Session = Depends(get_db),
):
    from app.models.orm import Token as TokM, ProcurementTransaction
    from datetime import datetime
    token = db.query(TokM).filter(TokM.id == body.token_id).first()
    if not token:
        raise NotFoundError("Token", body.token_id)

    allowed = VALID_TOKEN_TRANSITIONS.get(token.token_status, set())
    if TokenStatus.IN_PROGRESS not in allowed:
        raise ValidationError(
            f"Cannot start procurement from token status '{token.token_status.value}'."
        )
    token.token_status = TokenStatus.IN_PROGRESS

    schedule = schedule_repo.get_by_id(db, body.schedule_id)
    if not schedule:
        raise NotFoundError("Schedule", body.schedule_id)

    # Create procurement transaction
    crop = schedule.crop
    txn = ProcurementTransaction(
        id=new_id(),
        farmer_id=schedule.farmer_id,
        centre_id=schedule.centre_id,
        schedule_id=schedule.id,
        token_id=body.token_id,
        crop_id=crop.id,
        procurement_date=schedule.primary_date,
        quantity_mt=float(crop.estimated_quantity),
        transaction_status=TransactionStatus.IN_PROGRESS,
    )
    db.add(txn)

    # Update queue
    from app.models.orm import QueueRecord
    qr = db.query(QueueRecord).filter(QueueRecord.token_id == body.token_id).first()
    if qr:
        qr.queue_status       = QueueStatus.IN_SERVICE
        qr.service_start_time = datetime.utcnow()

    _audit(db, body.user_id, "PROCUREMENT_STARTED", "TRANSACTION", txn.id,
           f"Procurement started for farmer {schedule.farmer_id}. Token {token.token_number}.")
    db.commit()
    db.refresh(txn)

    logger.info(f"[WORKFLOW] Procurement started: txn={txn.id}")
    return {
        "success": True,
        "data": {
            "transaction_id":       txn.id,
            "token_id":             body.token_id,
            "farmer_id":            schedule.farmer_id,
            "transaction_status":   txn.transaction_status.value,
        },
    }


# ── 7. Complete Procurement ───────────────────────────────────

@router.post(
    "/complete-procurement",
    summary="Complete procurement — updates all related records",
    description=(
        "Completes the procurement workflow atomically: "
        "token → COMPLETED, transaction → COMPLETED, "
        "schedule → COMPLETED, queue → COMPLETED, "
        "capacity utilization updated, farmer notified, audit logged."
    ),
)
def complete_procurement(
    body: ProcurementCompleteRequest,
    db:   Session = Depends(get_db),
):
    from app.models.orm import Token as TokM, ProcurementTransaction, QueueRecord
    from datetime import datetime

    # Token
    token = db.query(TokM).filter(TokM.id == body.token_id).first()
    if not token:
        raise NotFoundError("Token", body.token_id)
    allowed = VALID_TOKEN_TRANSITIONS.get(token.token_status, set())
    if TokenStatus.COMPLETED not in allowed:
        raise ValidationError(
            f"Cannot complete token from status '{token.token_status.value}'."
        )
    token.token_status = TokenStatus.COMPLETED
    token.completed_at = datetime.utcnow()

    # Transaction
    txn = db.query(ProcurementTransaction).filter(
        ProcurementTransaction.id == body.transaction_id
    ).first()
    if not txn:
        raise NotFoundError("Transaction", body.transaction_id)
    allowed_txn = VALID_PROCUREMENT_TRANSITIONS.get(txn.transaction_status, set())
    if TransactionStatus.COMPLETED not in allowed_txn:
        raise ValidationError(
            f"Cannot complete transaction from status '{txn.transaction_status.value}'."
        )
    txn.transaction_status = TransactionStatus.COMPLETED
    txn.quantity_mt        = body.quantity_mt
    txn.completed_at       = datetime.utcnow()

    # Schedule
    schedule = schedule_repo.get_by_id(db, body.schedule_id)
    if schedule:
        schedule.schedule_status = ScheduleStatus.COMPLETED

    # Queue
    qr = db.query(QueueRecord).filter(QueueRecord.token_id == body.token_id).first()
    if qr:
        qr.queue_status      = QueueStatus.COMPLETED
        qr.service_end_time  = datetime.utcnow()

    # Update capacity utilization
    cap = centre_repo.get_capacity_for_date(db, token.centre_id, token.token_date)
    if cap:
        cap.utilized_capacity  = min(
            cap.utilized_capacity + int(body.quantity_mt),
            cap.total_capacity,
        )
        # Recalculate status
        util = cap.utilized_capacity / cap.total_capacity if cap.total_capacity > 0 else 0
        if util >= 0.91: cap.capacity_status = CapacityStatus.CRITICAL
        elif util >= 0.76: cap.capacity_status = CapacityStatus.HIGH_LOAD
        elif util >= 0.51: cap.capacity_status = CapacityStatus.MODERATE
        else: cap.capacity_status = CapacityStatus.NORMAL

    # Notification
    _notify(
        db, token.farmer_id, NotificationType.PROCUREMENT,
        "Procurement Completed",
        f"Your procurement of {body.quantity_mt} MT has been completed successfully.",
    )

    # Audit
    _audit(db, body.user_id, "PROCUREMENT_COMPLETED", "TRANSACTION", txn.id,
           f"Procurement completed for farmer {token.farmer_id}. "
           f"Quantity: {body.quantity_mt} MT.")

    db.commit()
    logger.info(f"[WORKFLOW] Procurement completed: txn={txn.id} qty={body.quantity_mt}MT")

    return {
        "success": True,
        "data": {
            "transaction_id":       txn.id,
            "transaction_status":   txn.transaction_status.value,
            "token_status":         token.token_status.value,
            "schedule_status":      schedule.schedule_status.value if schedule else None,
            "quantity_mt":          float(txn.quantity_mt),
            "completed_at":         str(txn.completed_at),
        },
    }


# ── 8. Full farmer lifecycle view ────────────────────────────

@router.get(
    "/farmer-lifecycle/{farmer_id}",
    summary="Get complete lifecycle status for one farmer",
)
def farmer_lifecycle(farmer_id: str, db: Session = Depends(get_db)):
    farmer = farmer_repo.get_by_id(db, farmer_id)
    if not farmer:
        raise NotFoundError("Farmer", farmer_id)

    prefs     = farmer_repo.get_preferred_centres(db, farmer_id)
    schedules = schedule_repo.list_all(db, farmer_id=farmer_id, skip=0, limit=1)
    schedule  = schedules[0] if schedules else None

    from app.models.orm import Token as TokM, ProcurementTransaction
    token = db.query(TokM).filter(TokM.farmer_id == farmer_id).order_by(
        TokM.issued_at.desc()
    ).first()
    txn = db.query(ProcurementTransaction).filter(
        ProcurementTransaction.farmer_id == farmer_id
    ).order_by(ProcurementTransaction.created_at.desc()).first()
    notifs = notification_repo.list_for_farmer(db, farmer_id, skip=0, limit=5)

    return {
        "success": True,
        "data": {
            "farmer": {
                "id":                 farmer.id,
                "registration_id":    farmer.registration_id,
                "full_name":          farmer.full_name,
                "district":           farmer.district,
                "registration_status":farmer.registration_status.value,
            },
            "crop": {
                "crop_name":         farmer.crop_records[0].crop_name if farmer.crop_records else None,
                "estimated_quantity":float(farmer.crop_records[0].estimated_quantity) if farmer.crop_records else None,
            } if farmer.crop_records else None,
            "preferred_centres": [
                {"priority": p.priority, "centre_name": p.centre.centre_name if p.centre else None}
                for p in sorted(prefs, key=lambda x: x.priority)
            ],
            "schedule": {
                "schedule_id":   schedule.id,
                "centre_name":   schedule.centre.centre_name if schedule.centre else None,
                "primary_date":  str(schedule.primary_date),
                "buffer_day_1":  str(schedule.buffer_day_1),
                "buffer_day_2":  str(schedule.buffer_day_2),
                "status":        schedule.schedule_status.value,
                "source":        schedule.assignment_source.value,
            } if schedule else None,
            "token": {
                "token_number": token.token_number,
                "status":       token.token_status.value,
            } if token else None,
            "procurement": {
                "status":       txn.transaction_status.value,
                "quantity_mt":  float(txn.quantity_mt),
                "completed_at": str(txn.completed_at) if txn.completed_at else None,
            } if txn else None,
            "unread_notifications": sum(1 for n in notifs if not n.is_read),
        },
    }
