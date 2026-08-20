# ============================================================
# e-Uparjan Sprint 6 — Farmer Pydantic Schemas
# ============================================================

from pydantic import BaseModel, field_validator
from typing import Optional, List
from datetime import datetime, date
from decimal import Decimal
from app.models.enums import (
    RegistrationStatus, Gender, OwnershipType,
    IrrigationType, CropSeason,
)
import re


# ── Land ─────────────────────────────────────────────────────

class LandRecordCreate(BaseModel):
    survey_number:   str
    land_area:       Decimal
    ownership_type:  OwnershipType
    irrigation_type: IrrigationType
    district:        str
    tehsil:          str
    village:         str


class LandRecordOut(LandRecordCreate):
    id:         str
    farmer_id:  str
    land_unit:  str
    created_at: datetime
    class Config: from_attributes = True


# ── Crop ─────────────────────────────────────────────────────

class CropRecordCreate(BaseModel):
    crop_name:          str
    season:             CropSeason
    cultivated_area:    Decimal
    estimated_quantity: Decimal
    # productivity_norm_reference is never set by clients — read-only


class CropRecordOut(CropRecordCreate):
    id:                          str
    farmer_id:                   str
    productivity_norm_reference: Optional[str] = None
    created_at:                  datetime
    class Config: from_attributes = True


# ── Preferred Centre ──────────────────────────────────────────

class PreferredCentreCreate(BaseModel):
    centre_id: str
    priority:  int

    @field_validator("priority")
    @classmethod
    def validate_priority(cls, v: int) -> int:
        if not 1 <= v <= 5:
            raise ValueError("Priority must be between 1 and 5")
        return v


class PreferredCentreOut(BaseModel):
    id:          str
    farmer_id:   str
    centre_id:   str
    centre_name: Optional[str] = None
    priority:    int
    class Config: from_attributes = True


# ── Farmer ───────────────────────────────────────────────────

class FarmerCreate(BaseModel):
    full_name:    str
    father_name:  str
    gender:       Gender
    date_of_birth:datetime
    mobile_number:str
    district:     str
    tehsil:       str
    village:      str
    address:      str
    land:         LandRecordCreate
    crop:         CropRecordCreate
    preferred_centres: List[PreferredCentreCreate] = []

    @field_validator("mobile_number")
    @classmethod
    def validate_mobile(cls, v: str) -> str:
        if not re.match(r"^[6-9]\d{9}$", v):
            raise ValueError("Enter a valid 10-digit Indian mobile number")
        return v

    @field_validator("preferred_centres")
    @classmethod
    def validate_preferences(cls, v: List[PreferredCentreCreate]) -> List[PreferredCentreCreate]:
        if len(v) > 5:
            raise ValueError("Maximum 5 preferred centres allowed")
        priorities = [p.priority for p in v]
        if len(priorities) != len(set(priorities)):
            raise ValueError("Duplicate priorities are not allowed")
        centre_ids = [p.centre_id for p in v]
        if len(centre_ids) != len(set(centre_ids)):
            raise ValueError("Duplicate centres are not allowed")
        return v


class FarmerUpdate(BaseModel):
    full_name:           Optional[str]                = None
    address:             Optional[str]                = None
    registration_status: Optional[RegistrationStatus] = None


class FarmerOut(BaseModel):
    id:                  str
    registration_id:     str
    full_name:           str
    father_name:         str
    gender:              Gender
    date_of_birth:       datetime
    mobile_number:       str
    district:            str
    tehsil:              str
    village:             str
    address:             str
    registration_date:   datetime
    registration_status: RegistrationStatus
    created_at:          datetime
    class Config: from_attributes = True


class FarmerDetail(FarmerOut):
    land_records:      List[LandRecordOut]      = []
    crop_records:      List[CropRecordOut]       = []
    preferred_centres: List[PreferredCentreOut]  = []
