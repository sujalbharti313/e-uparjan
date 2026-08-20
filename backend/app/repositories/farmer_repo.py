# ============================================================
# e-Uparjan Sprint 6 — Farmer Repository
# All database access for farmer-related entities.
# ============================================================

from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func, select
from typing import Optional, List
from app.models.orm import Farmer, FarmerLandRecord, FarmerCropRecord, FarmerPreferredCentre
from app.models.enums import RegistrationStatus
from app.utils.id_gen import new_id, generate_registration_id


class FarmerRepository:

    def count(self, db: Session) -> int:
        return db.query(func.count(Farmer.id)).scalar() or 0

    def count_by_status(self, db: Session, status: RegistrationStatus) -> int:
        return db.query(func.count(Farmer.id)).filter(Farmer.registration_status == status).scalar() or 0

    def list_all(self, db: Session, skip: int = 0, limit: int = 20) -> List[Farmer]:
        return db.query(Farmer).offset(skip).limit(limit).all()

    def get_by_id(self, db: Session, farmer_id: str) -> Optional[Farmer]:
        return db.query(Farmer).options(
            joinedload(Farmer.land_records),
            joinedload(Farmer.crop_records),
            joinedload(Farmer.preferred_centres),
        ).filter(Farmer.id == farmer_id).first()

    def get_by_registration_id(self, db: Session, registration_id: str) -> Optional[Farmer]:
        return db.query(Farmer).filter(Farmer.registration_id == registration_id).first()

    def get_by_mobile(self, db: Session, mobile: str) -> Optional[Farmer]:
        return db.query(Farmer).filter(Farmer.mobile_number == mobile).first()

    def create(self, db: Session, **kwargs) -> Farmer:
        farmer = Farmer(
            id=new_id(),
            registration_id=generate_registration_id(),
            **kwargs,
        )
        db.add(farmer)
        db.flush()
        return farmer

    def update(self, db: Session, farmer: Farmer, **kwargs) -> Farmer:
        for k, v in kwargs.items():
            if v is not None:
                setattr(farmer, k, v)
        db.flush()
        return farmer

    def add_land_record(self, db: Session, farmer_id: str, **kwargs) -> FarmerLandRecord:
        record = FarmerLandRecord(id=new_id(), farmer_id=farmer_id, **kwargs)
        db.add(record)
        db.flush()
        return record

    def add_crop_record(self, db: Session, farmer_id: str, **kwargs) -> FarmerCropRecord:
        record = FarmerCropRecord(
            id=new_id(),
            farmer_id=farmer_id,
            productivity_norm_reference="GOI_MSP_WHEAT_2025_26",
            # ^ Read-only official government reference. Never modified by the system.
            **kwargs,
        )
        db.add(record)
        db.flush()
        return record

    def add_preferred_centre(self, db: Session, farmer_id: str, centre_id: str, priority: int) -> FarmerPreferredCentre:
        pref = FarmerPreferredCentre(id=new_id(), farmer_id=farmer_id, centre_id=centre_id, priority=priority)
        db.add(pref)
        db.flush()
        return pref

    def get_preferred_centres(self, db: Session, farmer_id: str) -> List[FarmerPreferredCentre]:
        return (db.query(FarmerPreferredCentre)
                .options(joinedload(FarmerPreferredCentre.centre))
                .filter(FarmerPreferredCentre.farmer_id == farmer_id)
                .order_by(FarmerPreferredCentre.priority)
                .all())

    def delete_preferred_centres(self, db: Session, farmer_id: str) -> None:
        db.query(FarmerPreferredCentre).filter(FarmerPreferredCentre.farmer_id == farmer_id).delete()
        db.flush()


farmer_repo = FarmerRepository()
