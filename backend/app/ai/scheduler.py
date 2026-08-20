# ============================================================
# e-Uparjan Sprint 7 — Scheduling Decision Service
#
# "Given this farmer's requirements, his 5 preferred centres,
#  current centre capacity, existing demand and available
#  procurement dates, the system evaluates the feasible options
#  and recommends the best one — while explaining why."
#
# This is the main entry point for the AI engine.
# It:
#   1. Retrieves all required data from the database.
#   2. Builds the SchedulingRequest object.
#   3. Generates and evaluates candidates.
#   4. Produces the recommendation.
#   5. Optionally commits the accepted schedule to the DB.
#   6. Writes audit log entries.
#
# IMPORTANT:
#   - Government productivity norms are NEVER modified here.
#   - No randomness. No external AI APIs.
#   - Simulation mode makes ZERO database changes.
# ============================================================

import logging
from datetime import date, timedelta
from typing import Optional
from sqlalchemy.orm import Session

from app.ai.schemas          import (
    SchedulingRequest, PreferredCentreInput,
    CentreCapacityInput, AIRecommendation,
)
from app.ai.candidate_generator import generate_and_evaluate_candidates
from app.ai.recommendation      import produce_recommendation
from app.ai.config              import SchedulingConfig, DEFAULT_CONFIG

from app.models.orm   import (
    Farmer, FarmerCropRecord, ProcurementCapacity,
    ProcurementSchedule, AuditLog,
)
from app.models.enums import (
    ScheduleStatus, AssignmentSource, WindowStatus, CentreStatus,
)
from app.repositories import farmer_repo, centre_repo, schedule_repo
from app.utils.id_gen import new_id
from app.utils.exceptions import NotFoundError, ValidationError

logger = logging.getLogger("euparjan.ai")


# ── Data retrieval ────────────────────────────────────────────

def _build_request(
    db:          Session,
    farmer_id:   str,
    primary_date: date,
    config:       SchedulingConfig,
) -> SchedulingRequest:
    """
    Load all required data from the DB and assemble a SchedulingRequest.
    Raises NotFoundError / ValidationError for invalid inputs.
    """
    # 1. Farmer
    farmer = farmer_repo.get_by_id(db, farmer_id)
    if not farmer:
        raise NotFoundError("Farmer", farmer_id)

    # 2. Crop record
    crop = farmer.crop_records[0] if farmer.crop_records else None
    if not crop:
        raise ValidationError("Farmer has no crop record. Cannot generate scheduling recommendation.")

    # 3. Preferred centres (ordered by priority)
    prefs = farmer_repo.get_preferred_centres(db, farmer_id)
    if not prefs:
        raise ValidationError("Farmer has no preferred procurement centres recorded.")

    preferred = [
        PreferredCentreInput(
            centre_id=p.centre_id,
            centre_name=p.centre.centre_name if p.centre else p.centre_id,
            priority=p.priority,
        )
        for p in sorted(prefs, key=lambda x: x.priority)
    ]

    # 4. Procurement dates: primary + 2 buffer days
    buf1 = primary_date + timedelta(days=1)
    buf2 = primary_date + timedelta(days=2)
    dates = [primary_date, buf1, buf2]

    # 5. Capacity map: {(centre_id, date): CentreCapacityInput}
    capacity_map: dict = {}
    centre_ids = [p.centre_id for p in preferred]

    for centre_id in centre_ids:
        centre = centre_repo.get_by_id(db, centre_id)
        if not centre:
            continue
        is_active = centre.operational_status == CentreStatus.ACTIVE

        for d in dates:
            cap_record = centre_repo.get_capacity_for_date(db, centre_id, d)
            if cap_record:
                capacity_map[(centre_id, d)] = CentreCapacityInput(
                    centre_id          = centre_id,
                    centre_name        = centre.centre_name,
                    centre_district    = centre.district,
                    query_date         = d,
                    total_capacity     = cap_record.total_capacity,
                    reserved_capacity  = cap_record.reserved_capacity,
                    allocated_capacity = cap_record.allocated_capacity,
                    utilized_capacity  = cap_record.utilized_capacity,
                    remaining_capacity = cap_record.remaining_capacity,
                    is_active          = is_active,
                )
            else:
                # No capacity record — create a zero-capacity entry so constraints can reject it
                capacity_map[(centre_id, d)] = CentreCapacityInput(
                    centre_id          = centre_id,
                    centre_name        = centre.centre_name,
                    centre_district    = centre.district,
                    query_date         = d,
                    total_capacity     = 0,
                    reserved_capacity  = 0,
                    allocated_capacity = 0,
                    utilized_capacity  = 0,
                    remaining_capacity = 0,
                    is_active          = is_active,
                )

    return SchedulingRequest(
        farmer_id          = farmer_id,
        farmer_name        = farmer.full_name,
        crop_name          = crop.crop_name,
        season             = crop.season.value,
        estimated_quantity = float(crop.estimated_quantity),
        preferred_centres  = preferred,
        procurement_dates  = [primary_date],   # engine evaluates primary only; buffer computed internally
        capacity_map       = capacity_map,
    )


# ── Core engine calls ─────────────────────────────────────────

def run_simulation(
    db:           Session,
    farmer_id:    str,
    primary_date: date,
    config:       SchedulingConfig = DEFAULT_CONFIG,
) -> AIRecommendation:
    """
    SIMULATION MODE — read-only, no database mutations.
    Safe to call repeatedly without side effects.
    Returns the full recommendation with all candidate analysis.
    """
    logger.info(f"[AI SIMULATION] farmer={farmer_id} primary_date={primary_date}")
    request               = _build_request(db, farmer_id, primary_date, config)
    feasible, rejected    = generate_and_evaluate_candidates(request, config)
    recommendation        = produce_recommendation(request, feasible, rejected, config)
    logger.info(
        f"[AI SIMULATION] farmer={farmer_id} "
        f"feasible={len(feasible)} rejected={len(rejected)} "
        f"recommended={recommendation.recommended_centre_name} "
        f"score={recommendation.final_score}"
    )
    return recommendation


def accept_recommendation(
    db:             Session,
    farmer_id:      str,
    primary_date:   date,
    config:         SchedulingConfig = DEFAULT_CONFIG,
    user_id:        Optional[str]    = None,
) -> tuple[AIRecommendation, ProcurementSchedule]:
    """
    ACTUAL EXECUTION MODE — runs the engine and commits the result.
    1. Runs the engine (same logic as simulation).
    2. Creates a ProcurementSchedule with assignment_source=AI.
    3. Updates capacity allocation.
    4. Writes audit log entries.
    5. Commits transaction atomically.

    Returns (recommendation, created_schedule).
    Raises ValidationError if no feasible recommendation exists.
    """
    logger.info(f"[AI ACCEPT] farmer={farmer_id} primary_date={primary_date}")

    request            = _build_request(db, farmer_id, primary_date, config)
    feasible, rejected = generate_and_evaluate_candidates(request, config)
    recommendation     = produce_recommendation(request, feasible, rejected, config)

    if not recommendation.is_feasible:
        raise ValidationError(
            "No feasible procurement recommendation can be generated for this farmer "
            "with the current capacity data. " +
            (recommendation.reasons[0] if recommendation.reasons else "")
        )

    # Get crop for FK
    farmer    = farmer_repo.get_by_id(db, farmer_id)
    crop      = farmer.crop_records[0]
    centre_id = recommendation.recommended_centre_id

    # Check for existing schedule (idempotency)
    existing = db.query(ProcurementSchedule).filter(
        ProcurementSchedule.farmer_id    == farmer_id,
        ProcurementSchedule.primary_date == primary_date,
    ).first()
    if existing:
        raise ValidationError(
            f"A schedule already exists for this farmer on {primary_date}."
        )

    # Create schedule
    schedule = ProcurementSchedule(
        id                   = new_id(),
        farmer_id            = farmer_id,
        centre_id            = centre_id,
        crop_id              = crop.id,
        primary_date         = primary_date,
        reporting_start_time = recommendation.reporting_start_time,
        reporting_end_time   = recommendation.reporting_end_time,
        buffer_day_1         = recommendation.buffer_day_1,
        buffer_day_2         = recommendation.buffer_day_2,
        current_window       = WindowStatus.PRIMARY,
        schedule_status      = ScheduleStatus.ASSIGNED,
        assignment_source    = AssignmentSource.AI,
    )
    db.add(schedule)
    db.flush()

    # Update capacity allocation atomically
    cap_record = centre_repo.get_capacity_for_date(db, centre_id, primary_date)
    if cap_record:
        qty_int = int(recommendation.all_candidates[0].remaining_capacity)
        new_allocated = cap_record.allocated_capacity + int(request.estimated_quantity)
        new_remaining = max(0, cap_record.remaining_capacity - int(request.estimated_quantity))
        cap_record.allocated_capacity = new_allocated
        cap_record.remaining_capacity = new_remaining
        # Update status
        from app.models.enums import CapacityStatus
        util = new_allocated / cap_record.total_capacity if cap_record.total_capacity > 0 else 0
        if util >= 0.91:
            cap_record.capacity_status = CapacityStatus.CRITICAL
        elif util >= 0.76:
            cap_record.capacity_status = CapacityStatus.HIGH_LOAD
        elif util >= 0.51:
            cap_record.capacity_status = CapacityStatus.MODERATE
        else:
            cap_record.capacity_status = CapacityStatus.NORMAL
        db.flush()

    # Audit log — recommendation generated
    db.add(AuditLog(
        id          = new_id(),
        user_id     = user_id,
        action      = "AI_SCHEDULE_ASSIGNED",
        entity_type = "SCHEDULE",
        entity_id   = schedule.id,
        description = (
            f"AI engine assigned farmer {farmer_id} to "
            f"centre {recommendation.recommended_centre_name} "
            f"on {primary_date}. Score: {recommendation.final_score:.2f}. "
            f"Confidence: {recommendation.confidence.value}."
        ),
    ))

    db.commit()
    db.refresh(schedule)

    logger.info(
        f"[AI ACCEPT] Schedule created: {schedule.id} "
        f"centre={recommendation.recommended_centre_name} "
        f"score={recommendation.final_score}"
    )
    return recommendation, schedule

# ── GOVERNMENT PRODUCTIVITY NORM SAFETY ─────────────────────
# The AI engine NEVER modifies productivity norms.
# crop.productivity_norm_reference is a READ-ONLY reference to the
# official Government of India MSP productivity notification.
# The estimated_quantity used for scheduling comes from the farmer's
# own crop declaration and is used only as a capacity input.
# ─────────────────────────────────────────────────────────────
