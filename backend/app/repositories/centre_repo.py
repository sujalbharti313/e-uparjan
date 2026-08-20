# ============================================================
# e-Uparjan Sprint 6 — Centre & Capacity Repository
# ============================================================

from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import Optional, List
from datetime import date
from app.models.orm import ProcurementCentre, ProcurementCapacity
from app.models.enums import CentreStatus
from app.utils.id_gen import new_id


class CentreRepository:

    def count(self, db: Session) -> int:
        return db.query(func.count(ProcurementCentre.id)).scalar() or 0

    def count_active(self, db: Session) -> int:
        return db.query(func.count(ProcurementCentre.id)).filter(
            ProcurementCentre.operational_status == CentreStatus.ACTIVE
        ).scalar() or 0

    def list_all(self, db: Session, skip: int = 0, limit: int = 50) -> List[ProcurementCentre]:
        return db.query(ProcurementCentre).offset(skip).limit(limit).all()

    def get_by_id(self, db: Session, centre_id: str) -> Optional[ProcurementCentre]:
        return db.query(ProcurementCentre).filter(ProcurementCentre.id == centre_id).first()

    def get_by_code(self, db: Session, code: str) -> Optional[ProcurementCentre]:
        return db.query(ProcurementCentre).filter(ProcurementCentre.centre_code == code).first()

    def create(self, db: Session, **kwargs) -> ProcurementCentre:
        centre = ProcurementCentre(id=new_id(), **kwargs)
        db.add(centre)
        db.flush()
        return centre

    def update(self, db: Session, centre: ProcurementCentre, **kwargs) -> ProcurementCentre:
        for k, v in kwargs.items():
            if v is not None:
                setattr(centre, k, v)
        db.flush()
        return centre

    def get_capacity(self, db: Session, centre_id: str, query_date: Optional[date] = None):
        q = db.query(ProcurementCapacity).filter(ProcurementCapacity.centre_id == centre_id)
        if query_date:
            q = q.filter(ProcurementCapacity.date == query_date)
        return q.all()

    def get_capacity_for_date(self, db: Session, centre_id: str, query_date: date) -> Optional[ProcurementCapacity]:
        return db.query(ProcurementCapacity).filter(
            ProcurementCapacity.centre_id == centre_id,
            ProcurementCapacity.date == query_date,
        ).first()


centre_repo = CentreRepository()
