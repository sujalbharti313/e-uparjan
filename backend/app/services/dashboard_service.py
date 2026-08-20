# ============================================================
# e-Uparjan Sprint 6 — Dashboard Aggregation Service
# ============================================================

from sqlalchemy.orm import Session
from datetime import datetime, date
from typing import Optional
from app.repositories import (
    farmer_repo, centre_repo, schedule_repo,
    token_repo, queue_repo, transaction_repo,
    notification_repo,
)
from app.models.enums import (
    RegistrationStatus, CentreStatus, ScheduleStatus,
    TokenStatus, QueueStatus, ArrivalStatus, TransactionStatus,
)
from app.schemas.dashboard import (
    GovernmentDashboardSummary, CentreDashboardSummary, FarmerDashboardData,
)
from app.utils.exceptions import NotFoundError


def get_government_summary(db: Session) -> GovernmentDashboardSummary:
    return GovernmentDashboardSummary(
        total_farmers          = farmer_repo.count(db),
        approved_farmers       = farmer_repo.count_by_status(db, RegistrationStatus.APPROVED),
        pending_farmers        = farmer_repo.count_by_status(db, RegistrationStatus.PENDING),
        total_centres          = centre_repo.count(db),
        active_centres         = centre_repo.count_active(db),
        total_schedules        = schedule_repo.count(db),
        assigned_schedules     = schedule_repo.count_by_status(db, ScheduleStatus.ASSIGNED),
        completed_schedules    = schedule_repo.count_by_status(db, ScheduleStatus.COMPLETED),
        total_tokens           = token_repo.count(db),
        completed_tokens       = token_repo.count_by_status(db, TokenStatus.COMPLETED),
        total_transactions     = transaction_repo.count(db),
        completed_transactions = transaction_repo.count_by_status(db, TransactionStatus.COMPLETED),
        season                 = "Rabi 2025-26",
        last_updated           = datetime.utcnow(),
    )


def get_centre_summary(db: Session, centre_id: str, summary_date: Optional[date] = None) -> CentreDashboardSummary:
    centre = centre_repo.get_by_id(db, centre_id)
    if not centre:
        raise NotFoundError("Centre", centre_id)

    target_date = summary_date or date.today()
    capacity    = centre_repo.get_capacity_for_date(db, centre_id, target_date)

    total_cap     = capacity.total_capacity     if capacity else 0
    allocated_cap = capacity.allocated_capacity if capacity else 0
    remaining_cap = capacity.remaining_capacity if capacity else 0
    util_pct      = round((allocated_cap / total_cap * 100) if total_cap > 0 else 0, 1)
    cap_status    = capacity.capacity_status.value if capacity else "NORMAL"

    scheduled_farmers  = len(queue_repo.list_for_centre(db, centre_id, target_date))
    arrived_farmers    = queue_repo.count_by_arrival(db, centre_id, target_date, ArrivalStatus.ARRIVED)
    not_arrived        = queue_repo.count_by_arrival(db, centre_id, target_date, ArrivalStatus.NOT_ARRIVED)
    waiting_farmers    = queue_repo.count_by_status(db, centre_id, target_date, QueueStatus.WAITING)
    in_procurement     = queue_repo.count_by_status(db, centre_id, target_date, QueueStatus.IN_SERVICE)
    completed_today    = queue_repo.count_by_status(db, centre_id, target_date, QueueStatus.COMPLETED)

    return CentreDashboardSummary(
        centre_id          = centre_id,
        centre_name        = centre.centre_name,
        district           = centre.district,
        date               = target_date,
        total_capacity     = total_cap,
        allocated_capacity = allocated_cap,
        remaining_capacity = remaining_cap,
        utilization_pct    = util_pct,
        capacity_status    = cap_status,
        scheduled_farmers  = scheduled_farmers,
        arrived_farmers    = arrived_farmers,
        waiting_farmers    = waiting_farmers,
        in_procurement     = in_procurement,
        completed          = completed_today,
        not_arrived        = not_arrived,
    )


def get_farmer_dashboard(db: Session, farmer_id: str) -> FarmerDashboardData:
    farmer = farmer_repo.get_by_id(db, farmer_id)
    if not farmer:
        raise NotFoundError("Farmer", farmer_id)

    crop    = farmer.crop_records[0]  if farmer.crop_records  else None
    prefs   = farmer_repo.get_preferred_centres(db, farmer_id)
    schedules = schedule_repo.get_by_farmer(db, farmer_id)
    schedule  = schedules[0] if schedules else None

    token_data = None
    if schedule:
        tokens = token_repo.list_all(db, skip=0, limit=1)
        # Get farmer's token
        all_tokens = token_repo.list_all(db, skip=0, limit=100)
        farmer_tokens = [t for t in all_tokens if t.farmer_id == farmer_id]
        if farmer_tokens:
            tk = farmer_tokens[0]
            token_data = {
                "token_number":    tk.token_number,
                "token_status":    tk.token_status.value,
                "queue_position":  tk.queue_position,
                "procurement_date":str(tk.token_date),
                "reporting_window":f"{schedule.reporting_start_time} – {schedule.reporting_end_time}" if schedule else "",
            }

    txns = transaction_repo.list_all(db, farmer_id=farmer_id, skip=0, limit=1)
    procurement_data = None
    if txns:
        t = txns[0]
        procurement_data = {
            "status":          t.transaction_status.value,
            "quantity_mt":     float(t.quantity_mt),
            "procurement_date":str(t.procurement_date),
            "completed_at":    str(t.completed_at) if t.completed_at else None,
        }

    unread = notification_repo.count_unread(db, farmer_id)

    return FarmerDashboardData(
        registration_id     = farmer.registration_id,
        full_name           = farmer.full_name,
        district            = farmer.district,
        village             = farmer.village,
        registration_status = farmer.registration_status.value,
        crop_name           = crop.crop_name           if crop else None,
        season              = crop.season.value        if crop else None,
        estimated_quantity  = float(crop.estimated_quantity) if crop else None,
        preferred_centres   = [
            {"priority": p.priority, "centre_id": p.centre_id,
             "centre_name": p.centre.centre_name if p.centre else None}
            for p in prefs
        ],
        schedule = {
            "schedule_id":     schedule.id,
            "primary_date":    str(schedule.primary_date),
            "buffer_day_1":    str(schedule.buffer_day_1),
            "buffer_day_2":    str(schedule.buffer_day_2),
            "reporting_window":f"{schedule.reporting_start_time} – {schedule.reporting_end_time}",
            "centre_name":     schedule.centre.centre_name if schedule.centre else None,
            "schedule_status": schedule.schedule_status.value,
        } if schedule else None,
        token               = token_data,
        procurement         = procurement_data,
        unread_notifications= unread,
    )
