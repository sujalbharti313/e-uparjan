# ============================================================
# e-Uparjan Sprint 6 — Farmer Routes
# ============================================================

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import (FarmerCreate, FarmerUpdate, FarmerOut, FarmerDetail,
                          PreferredCentreOut, PaginatedResponse, PaginationMeta, APIResponse)
from app.services import farmer_service
import math

router = APIRouter(prefix="/farmers", tags=["Farmers"])


@router.get("", response_model=PaginatedResponse[FarmerOut], summary="List all farmers")
def list_farmers(
    page: int      = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: Session    = Depends(get_db),
):
    skip = (page - 1) * page_size
    farmers, total = farmer_service.list_farmers(db, skip=skip, limit=page_size)
    return PaginatedResponse(
        data=[FarmerOut.model_validate(f) for f in farmers],
        meta=PaginationMeta(
            page=page, page_size=page_size, total=total,
            total_pages=math.ceil(total / page_size) if total else 0,
        ),
    )


@router.post("", response_model=APIResponse[FarmerOut], status_code=201, summary="Register a farmer")
def create_farmer(data: FarmerCreate, db: Session = Depends(get_db)):
    farmer = farmer_service.create_farmer(db, data)
    return APIResponse(data=FarmerOut.model_validate(farmer))


@router.get("/{farmer_id}", response_model=APIResponse[FarmerDetail], summary="Get farmer details")
def get_farmer(farmer_id: str, db: Session = Depends(get_db)):
    farmer = farmer_service.get_farmer(db, farmer_id)
    return APIResponse(data=FarmerDetail.model_validate(farmer))


@router.put("/{farmer_id}", response_model=APIResponse[FarmerOut], summary="Update farmer")
def update_farmer(farmer_id: str, data: FarmerUpdate, db: Session = Depends(get_db)):
    farmer = farmer_service.update_farmer(db, farmer_id, data)
    return APIResponse(data=FarmerOut.model_validate(farmer))


@router.get("/{farmer_id}/preferred-centres",
            response_model=APIResponse[list[PreferredCentreOut]],
            summary="Get farmer's preferred centres")
def get_preferred_centres(farmer_id: str, db: Session = Depends(get_db)):
    prefs = farmer_service.get_preferred_centres(db, farmer_id)
    result = []
    for p in prefs:
        result.append(PreferredCentreOut(
            id=p.id, farmer_id=p.farmer_id, centre_id=p.centre_id,
            centre_name=p.centre.centre_name if p.centre else None,
            priority=p.priority,
        ))
    return APIResponse(data=result)
