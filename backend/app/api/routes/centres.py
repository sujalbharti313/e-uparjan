# ============================================================
# e-Uparjan Sprint 6 — Centre Routes
# ============================================================

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional
from datetime import date
from app.database import get_db
from app.schemas import (CentreCreate, CentreUpdate, CentreOut, CapacityOut,
                          PaginatedResponse, PaginationMeta, APIResponse)
from app.repositories import centre_repo
from app.utils.exceptions import NotFoundError, DuplicateError
from app.utils.id_gen import new_id
import math

router = APIRouter(prefix="/centres", tags=["Procurement Centres"])


@router.get("", response_model=PaginatedResponse[CentreOut], summary="List centres")
def list_centres(
    page: int      = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
    db: Session    = Depends(get_db),
):
    skip    = (page - 1) * page_size
    centres = centre_repo.list_all(db, skip, page_size)
    total   = centre_repo.count(db)
    return PaginatedResponse(
        data=[CentreOut.model_validate(c) for c in centres],
        meta=PaginationMeta(page=page, page_size=page_size, total=total,
                            total_pages=math.ceil(total / page_size) if total else 0),
    )


@router.post("", response_model=APIResponse[CentreOut], status_code=201, summary="Create centre")
def create_centre(data: CentreCreate, db: Session = Depends(get_db)):
    if centre_repo.get_by_code(db, data.centre_code):
        raise DuplicateError(f"Centre with code '{data.centre_code}' already exists.")
    centre = centre_repo.create(db, **data.model_dump())
    db.commit()
    db.refresh(centre)
    return APIResponse(data=CentreOut.model_validate(centre))


@router.get("/{centre_id}", response_model=APIResponse[CentreOut], summary="Get centre")
def get_centre(centre_id: str, db: Session = Depends(get_db)):
    c = centre_repo.get_by_id(db, centre_id)
    if not c:
        raise NotFoundError("Centre", centre_id)
    return APIResponse(data=CentreOut.model_validate(c))


@router.put("/{centre_id}", response_model=APIResponse[CentreOut], summary="Update centre")
def update_centre(centre_id: str, data: CentreUpdate, db: Session = Depends(get_db)):
    c = centre_repo.get_by_id(db, centre_id)
    if not c:
        raise NotFoundError("Centre", centre_id)
    updated = centre_repo.update(db, c, **data.model_dump(exclude_none=True))
    db.commit()
    return APIResponse(data=CentreOut.model_validate(updated))


@router.get("/{centre_id}/capacity",
            response_model=APIResponse[list[CapacityOut]],
            summary="Get centre capacity")
def get_capacity(
    centre_id: str,
    query_date: Optional[date] = Query(None, alias="date"),
    db: Session = Depends(get_db),
):
    if not centre_repo.get_by_id(db, centre_id):
        raise NotFoundError("Centre", centre_id)
    records = centre_repo.get_capacity(db, centre_id, query_date)
    return APIResponse(data=[CapacityOut.model_validate(r) for r in records])
