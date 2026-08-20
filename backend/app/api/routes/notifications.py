# ============================================================
# e-Uparjan Sprint 6 — Notification Routes
# ============================================================

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import NotificationCreate, NotificationOut, APIResponse
from app.services import schedule_service

router = APIRouter(prefix="/notifications", tags=["Notifications"])


@router.get("/farmers/{farmer_id}",
            summary="Get farmer notifications")
def list_notifications(
    farmer_id: str,
    page: int      = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: Session    = Depends(get_db),
):
    skip    = (page - 1) * page_size
    records = schedule_service.list_notifications(db, farmer_id, skip, page_size)
    return {"success": True, "data": [NotificationOut.model_validate(n) for n in records]}


@router.put("/{notification_id}/read", summary="Mark notification as read")
def mark_read(notification_id: str, db: Session = Depends(get_db)):
    n = schedule_service.mark_notification_read(db, notification_id)
    return APIResponse(data=NotificationOut.model_validate(n))


@router.post("", status_code=201, summary="Create notification")
def create_notification(data: NotificationCreate, db: Session = Depends(get_db)):
    n = schedule_service.create_notification(db, data)
    return APIResponse(data=NotificationOut.model_validate(n))
