# ============================================================
# e-Uparjan Sprint 6 — Schedule, Token, Queue, Transaction Schemas
# ============================================================

from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime, date
from decimal import Decimal
from app.models.enums import (
    ScheduleStatus, AssignmentSource, WindowStatus,
    TokenStatus, ArrivalStatus, QueueStatus,
    TransactionStatus, NotificationType,
)


# ── Schedule ─────────────────────────────────────────────────

class ScheduleCreate(BaseModel):
    farmer_id:            str
    centre_id:            str
    crop_id:              str
    primary_date:         date
    reporting_start_time: str
    reporting_end_time:   str
    buffer_day_1:         date
    buffer_day_2:         date
    assignment_source:    AssignmentSource = AssignmentSource.SYSTEM


class ScheduleUpdate(BaseModel):
    schedule_status: Optional[ScheduleStatus] = None
    current_window:  Optional[WindowStatus]   = None


class ScheduleOut(BaseModel):
    id:                   str
    farmer_id:            str
    centre_id:            str
    crop_id:              str
    primary_date:         date
    reporting_start_time: str
    reporting_end_time:   str
    buffer_day_1:         date
    buffer_day_2:         date
    current_window:       WindowStatus
    schedule_status:      ScheduleStatus
    assignment_source:    AssignmentSource
    created_at:           datetime
    # Flattened for dashboard convenience
    farmer_name:          Optional[str] = None
    centre_name:          Optional[str] = None
    class Config: from_attributes = True


# ── Token ─────────────────────────────────────────────────────

class TokenCreate(BaseModel):
    farmer_id:     str
    schedule_id:   str
    centre_id:     str
    token_date:    date
    queue_position:Optional[int] = None


class TokenStatusUpdate(BaseModel):
    token_status: TokenStatus


class TokenOut(BaseModel):
    id:             str
    token_number:   str
    farmer_id:      str
    schedule_id:    str
    centre_id:      str
    token_date:     date
    token_status:   TokenStatus
    queue_position: Optional[int] = None
    issued_at:      datetime
    called_at:      Optional[datetime] = None
    completed_at:   Optional[datetime] = None
    farmer_name:    Optional[str]      = None
    class Config: from_attributes = True


# ── Queue ─────────────────────────────────────────────────────

class QueueRecordCreate(BaseModel):
    centre_id:      str
    farmer_id:      str
    token_id:       str
    queue_date:     date
    queue_position: int


class QueueRecordUpdate(BaseModel):
    arrival_status:   Optional[ArrivalStatus] = None
    queue_status:     Optional[QueueStatus]   = None
    queue_position:   Optional[int]           = None
    arrival_time:     Optional[datetime]      = None
    service_start_time:Optional[datetime]     = None
    service_end_time: Optional[datetime]      = None


class QueueRecordOut(BaseModel):
    id:               str
    centre_id:        str
    farmer_id:        str
    token_id:         str
    queue_date:       date
    queue_position:   int
    arrival_status:   ArrivalStatus
    queue_status:     QueueStatus
    arrival_time:     Optional[datetime] = None
    service_start_time:Optional[datetime]= None
    service_end_time: Optional[datetime] = None
    farmer_name:      Optional[str]      = None
    token_number:     Optional[str]      = None
    class Config: from_attributes = True


# ── Transaction ───────────────────────────────────────────────

class TransactionCreate(BaseModel):
    farmer_id:       str
    centre_id:       str
    schedule_id:     str
    token_id:        Optional[str] = None
    crop_id:         str
    procurement_date:date
    quantity_mt:     Decimal


class TransactionStatusUpdate(BaseModel):
    transaction_status: TransactionStatus


class TransactionOut(BaseModel):
    id:                 str
    farmer_id:          str
    centre_id:          str
    schedule_id:        str
    token_id:           Optional[str]        = None
    crop_id:            str
    procurement_date:   date
    quantity_mt:        Decimal
    transaction_status: TransactionStatus
    completed_at:       Optional[datetime]   = None
    farmer_name:        Optional[str]        = None
    centre_name:        Optional[str]        = None
    class Config: from_attributes = True


# ── Notification ──────────────────────────────────────────────

class NotificationCreate(BaseModel):
    farmer_id:         str
    title:             str
    message:           str
    notification_type: NotificationType


class NotificationOut(BaseModel):
    id:                str
    farmer_id:         str
    title:             str
    message:           str
    notification_type: NotificationType
    is_read:           bool
    created_at:        datetime
    class Config: from_attributes = True
