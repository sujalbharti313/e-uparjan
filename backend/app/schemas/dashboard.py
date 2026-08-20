# ============================================================
# e-Uparjan Sprint 6 — Dashboard Summary Schemas
# ============================================================

from pydantic import BaseModel
from typing import Optional, List, Any
from datetime import datetime, date


class GovernmentDashboardSummary(BaseModel):
    total_farmers:          int
    approved_farmers:       int
    pending_farmers:        int
    total_centres:          int
    active_centres:         int
    total_schedules:        int
    assigned_schedules:     int
    completed_schedules:    int
    total_tokens:           int
    completed_tokens:       int
    total_transactions:     int
    completed_transactions: int
    season:                 str = "Rabi 2025-26"
    last_updated:           datetime


class CentreDashboardSummary(BaseModel):
    centre_id:          str
    centre_name:        str
    district:           str
    date:               date
    total_capacity:     int
    allocated_capacity: int
    remaining_capacity: int
    utilization_pct:    float
    capacity_status:    str
    scheduled_farmers:  int
    arrived_farmers:    int
    waiting_farmers:    int
    in_procurement:     int
    completed:          int
    not_arrived:        int


class FarmerDashboardData(BaseModel):
    registration_id:     str
    full_name:           str
    district:            str
    village:             str
    registration_status: str
    crop_name:           Optional[str]    = None
    season:              Optional[str]    = None
    estimated_quantity:  Optional[float]  = None
    preferred_centres:   List[dict]       = []
    schedule:            Optional[dict]   = None
    token:               Optional[dict]   = None
    procurement:         Optional[dict]   = None
    unread_notifications:int = 0
