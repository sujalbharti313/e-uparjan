# ============================================================
# e-Uparjan Sprint 6 — Farmer Service (Business Logic)
# ============================================================

from sqlalchemy.orm import Session
from typing import Optional, List
from app.repositories import farmer_repo, centre_repo
from app.schemas.farmer import FarmerCreate, FarmerUpdate
from app.models.orm import Farmer
from app.utils.exceptions import DuplicateError, NotFoundError, ValidationError


def create_farmer(db: Session, data: FarmerCreate) -> Farmer:
    # Duplicate checks
    if farmer_repo.get_by_mobile(db, data.mobile_number):
        raise DuplicateError(f"A farmer with mobile number {data.mobile_number} already exists.")

    # Validate preferred centres exist
    for pref in data.preferred_centres:
        if not centre_repo.get_by_id(db, pref.centre_id):
            raise ValidationError(f"Procurement centre '{pref.centre_id}' not found.")

    # Create farmer
    farmer = farmer_repo.create(
        db,
        full_name=data.full_name,
        father_name=data.father_name,
        gender=data.gender,
        date_of_birth=data.date_of_birth,
        mobile_number=data.mobile_number,
        district=data.district,
        tehsil=data.tehsil,
        village=data.village,
        address=data.address,
    )

    # Land record
    farmer_repo.add_land_record(
        db, farmer.id,
        survey_number=data.land.survey_number,
        land_area=data.land.land_area,
        ownership_type=data.land.ownership_type,
        irrigation_type=data.land.irrigation_type,
        district=data.land.district,
        tehsil=data.land.tehsil,
        village=data.land.village,
    )

    # Crop record
    farmer_repo.add_crop_record(
        db, farmer.id,
        crop_name=data.crop.crop_name,
        season=data.crop.season,
        cultivated_area=data.crop.cultivated_area,
        estimated_quantity=data.crop.estimated_quantity,
    )

    # Preferred centres
    for pref in data.preferred_centres:
        farmer_repo.add_preferred_centre(db, farmer.id, pref.centre_id, pref.priority)

    db.commit()
    db.refresh(farmer)
    return farmer


def get_farmer(db: Session, farmer_id: str) -> Farmer:
    farmer = farmer_repo.get_by_id(db, farmer_id)
    if not farmer:
        raise NotFoundError("Farmer", farmer_id)
    return farmer


def list_farmers(db: Session, skip: int = 0, limit: int = 20):
    return farmer_repo.list_all(db, skip, limit), farmer_repo.count(db)


def update_farmer(db: Session, farmer_id: str, data: FarmerUpdate) -> Farmer:
    farmer = farmer_repo.get_by_id(db, farmer_id)
    if not farmer:
        raise NotFoundError("Farmer", farmer_id)
    updated = farmer_repo.update(db, farmer, **data.model_dump(exclude_none=True))
    db.commit()
    return updated


def get_preferred_centres(db: Session, farmer_id: str):
    farmer = farmer_repo.get_by_id(db, farmer_id)
    if not farmer:
        raise NotFoundError("Farmer", farmer_id)
    return farmer_repo.get_preferred_centres(db, farmer_id)
