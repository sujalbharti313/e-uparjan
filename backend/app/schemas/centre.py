# ============================================================
# e-Uparjan Sprint 6 — Centre & Capacity Pydantic Schemas
# ============================================================

from pydantic import BaseModel
from typing import Optional
from datetime import datetime, date
from decimal import Decimal
from app.models.enums import CentreStatus, CapacityStatus


class CentreCreate(BaseModel):
    centre_code:       str
    centre_name:       str
    district:          str
    tehsil:            str
    village:           Optional[str] = None
    address:           str
    contact_number:    Optional[str] = None
    operational_status:CentreStatus  = CentreStatus.ACTIVE


class CentreUpdate(BaseModel):
    centre_name:       Optional[str]         = None
    address:           Optional[str]         = None
    contact_number:    Optional[str]         = None
    operational_status:Optional[CentreStatus]= None


class CentreOut(BaseModel):
    id:                 str
    centre_code:        str
    centre_name:        str
    district:           str
    tehsil:             str
    village:            Optional[str] = None
    address:            str
    contact_number:     Optional[str] = None
    operational_status: CentreStatus
    created_at:         datetime
    class Config: from_attributes = True


class CapacityOut(BaseModel):
    id:                 str
    centre_id:          str
    date:               date
    total_capacity:     int
    reserved_capacity:  int
    allocated_capacity: int
    utilized_capacity:  int
    remaining_capacity: int
    capacity_status:    CapacityStatus
    updated_at:         datetime
    class Config: from_attributes = True
