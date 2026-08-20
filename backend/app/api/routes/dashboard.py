# ============================================================
# e-Uparjan Sprint 6 — Dashboard Routes
# ============================================================

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional
from datetime import date
from app.database import get_db
from app.schemas import APIResponse
from app.schemas.dashboard import GovernmentDashboardSummary, CentreDashboardSummary, FarmerDashboardData
from app.services import dashboard_service

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/government/summary",
            response_model=APIResponse[GovernmentDashboardSummary],
            summary="Government dashboard summary")
def government_summary(db: Session = Depends(get_db)):
    data = dashboard_service.get_government_summary(db)
    return APIResponse(data=data)


@router.get("/centre/{centre_id}/summary",
            response_model=APIResponse[CentreDashboardSummary],
            summary="Centre dashboard summary")
def centre_summary(
    centre_id: str,
    summary_date: Optional[date] = Query(None, alias="date"),
    db: Session = Depends(get_db),
):
    data = dashboard_service.get_centre_summary(db, centre_id, summary_date)
    return APIResponse(data=data)


@router.get("/farmer/{farmer_id}",
            response_model=APIResponse[FarmerDashboardData],
            summary="Farmer dashboard data")
def farmer_dashboard(farmer_id: str, db: Session = Depends(get_db)):
    data = dashboard_service.get_farmer_dashboard(db, farmer_id)
    return APIResponse(data=data)
