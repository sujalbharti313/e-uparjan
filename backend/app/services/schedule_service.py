# ============================================================
# e-Uparjan Sprint 6 — Schedule / Token / Queue / Procurement Services
# Business logic for operational workflows.
# NOTE: AI scheduling is NOT implemented here — Sprint 7.
# ============================================================

from sqlalchemy.orm import Session
from datetime import datetime, date
from typing import Optional
from app.repositories import (
    schedule_repo, token_repo, queue_repo,
    transaction_repo, notification_repo,
    farmer_repo, centre_repo,
)
from app.schemas.schedule import (
    ScheduleCreate, ScheduleUpdate,
    TokenCreate, TokenStatusUpdate,
    QueueRecordCreate, QueueRecordUpdate,
    TransactionCreate, TransactionStatusUpdate,
    NotificationCreate,
)
from app.models.enums import (
    TokenStatus, TransactionStatus, QueueStatus, ArrivalStatus,
    VALID_TOKEN_TRANSITIONS, VALID_PROCUREMENT_TRANSITIONS,
    NotificationType,
)
from app.utils.exceptions import NotFoundError, ValidationError, InvalidTransitionError


# ── Schedules ─────────────────────────────────────────────────

def create_schedule(db: Session, data: ScheduleCreate):
    if not farmer_repo.get_by_id(db, data.farmer_id):
        raise NotFoundError("Farmer", data.farmer_id)
    if not centre_repo.get_by_id(db, data.centre_id):
        raise NotFoundError("Centre", data.centre_id)
    schedule = schedule_repo.create(db, **data.model_dump())
    db.commit()
    db.refresh(schedule)
    return schedule


def get_schedule(db: Session, schedule_id: str):
    s = schedule_repo.get_by_id(db, schedule_id)
    if not s:
        raise NotFoundError("Schedule", schedule_id)
    return s


def list_schedules(db: Session, farmer_id=None, centre_id=None, status=None, skip=0, limit=20):
    return schedule_repo.list_all(db, farmer_id, centre_id, status, skip, limit)


def update_schedule(db: Session, schedule_id: str, data: ScheduleUpdate):
    s = schedule_repo.get_by_id(db, schedule_id)
    if not s:
        raise NotFoundError("Schedule", schedule_id)
    updated = schedule_repo.update(db, s, **data.model_dump(exclude_none=True))
    db.commit()
    return updated


# ── Tokens ─────────────────────────────────────────────────────

def create_token(db: Session, data: TokenCreate):
    if not farmer_repo.get_by_id(db, data.farmer_id):
        raise NotFoundError("Farmer", data.farmer_id)
    token = token_repo.create(db, **data.model_dump())
    db.commit()
    db.refresh(token)
    # Auto-notify farmer
    notification_repo.create(
        db,
        farmer_id=data.farmer_id,
        title="Token Generated",
        message=f"Your procurement token has been generated. Report on {data.token_date}.",
        notification_type=NotificationType.TOKEN,
    )
    db.commit()
    return token


def update_token_status(db: Session, token_id: str, data: TokenStatusUpdate):
    token = token_repo.get_by_id(db, token_id)
    if not token:
        raise NotFoundError("Token", token_id)

    # Validate transition
    allowed = VALID_TOKEN_TRANSITIONS.get(token.token_status, set())
    if data.token_status not in allowed:
        raise InvalidTransitionError(token.token_status.value, data.token_status.value)

    now = datetime.utcnow()
    kwargs = {"token_status": data.token_status}
    if data.token_status == TokenStatus.CALLED:
        kwargs["called_at"] = now
    elif data.token_status == TokenStatus.COMPLETED:
        kwargs["completed_at"] = now

    updated = token_repo.update(db, token, **kwargs)
    db.commit()
    return updated


def list_tokens(db: Session, centre_id=None, token_date=None, status=None, skip=0, limit=20):
    return token_repo.list_all(db, centre_id, token_date, status, skip, limit)


def get_token(db: Session, token_id: str):
    t = token_repo.get_by_id(db, token_id)
    if not t:
        raise NotFoundError("Token", token_id)
    return t


# ── Queue ──────────────────────────────────────────────────────

def get_centre_queue(db: Session, centre_id: str, queue_date: date, status=None):
    if not centre_repo.get_by_id(db, centre_id):
        raise NotFoundError("Centre", centre_id)
    return queue_repo.list_for_centre(db, centre_id, queue_date, status)


def create_queue_record(db: Session, data: QueueRecordCreate):
    record = queue_repo.create(db, **data.model_dump())
    db.commit()
    db.refresh(record)
    return record


def update_queue_record(db: Session, queue_id: str, data: QueueRecordUpdate):
    record = queue_repo.get_by_id(db, queue_id)
    if not record:
        raise NotFoundError("QueueRecord", queue_id)
    updated = queue_repo.update(db, record, **data.model_dump(exclude_none=True))
    db.commit()
    return updated


# ── Procurement Transactions ───────────────────────────────────

def create_transaction(db: Session, data: TransactionCreate):
    txn = transaction_repo.create(db, **data.model_dump())
    db.commit()
    db.refresh(txn)
    return txn


def update_transaction_status(db: Session, txn_id: str, data: TransactionStatusUpdate):
    txn = transaction_repo.get_by_id(db, txn_id)
    if not txn:
        raise NotFoundError("Transaction", txn_id)

    allowed = VALID_PROCUREMENT_TRANSITIONS.get(txn.transaction_status, set())
    if data.transaction_status not in allowed:
        raise InvalidTransitionError(txn.transaction_status.value, data.transaction_status.value)

    kwargs: dict = {"transaction_status": data.transaction_status}
    if data.transaction_status == TransactionStatus.COMPLETED:
        kwargs["completed_at"] = datetime.utcnow()
        # Notify farmer
        notification_repo.create(
            db,
            farmer_id=txn.farmer_id,
            title="Procurement Completed",
            message=f"Your procurement of {txn.quantity_mt} MT has been completed successfully.",
            notification_type=NotificationType.PROCUREMENT,
        )

    updated = transaction_repo.update(db, txn, **kwargs)
    db.commit()
    return updated


def list_transactions(db: Session, farmer_id=None, centre_id=None, status=None, skip=0, limit=20):
    return transaction_repo.list_all(db, farmer_id, centre_id, status, skip, limit)


def get_transaction(db: Session, txn_id: str):
    t = transaction_repo.get_by_id(db, txn_id)
    if not t:
        raise NotFoundError("Transaction", txn_id)
    return t


# ── Notifications ──────────────────────────────────────────────

def list_notifications(db: Session, farmer_id: str, skip=0, limit=20):
    if not farmer_repo.get_by_id(db, farmer_id):
        raise NotFoundError("Farmer", farmer_id)
    return notification_repo.list_for_farmer(db, farmer_id, skip, limit)


def mark_notification_read(db: Session, notif_id: str):
    n = notification_repo.get_by_id(db, notif_id)
    if not n:
        raise NotFoundError("Notification", notif_id)
    updated = notification_repo.mark_read(db, n)
    db.commit()
    return updated


def create_notification(db: Session, data: NotificationCreate):
    n = notification_repo.create(db, **data.model_dump())
    db.commit()
    db.refresh(n)
    return n
