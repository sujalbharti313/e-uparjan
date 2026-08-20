# ============================================================
# e-Uparjan Sprint 6 — Schedule / Token / Queue / Procurement Routes
# ============================================================

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional
from datetime import date
from app.database import get_db
from app.schemas import (
    ScheduleCreate, ScheduleUpdate, ScheduleOut,
    TokenCreate, TokenStatusUpdate, TokenOut,
    QueueRecordCreate, QueueRecordUpdate, QueueRecordOut,
    TransactionCreate, TransactionStatusUpdate, TransactionOut,
    NotificationCreate, NotificationOut,
    APIResponse, PaginatedResponse, PaginationMeta,
)
from app.services import schedule_service
import math

# ── Schedules ─────────────────────────────────────────────────

schedules_router = APIRouter(prefix="/schedules", tags=["Schedules"])


@schedules_router.get("", summary="List schedules")
def list_schedules(
    farmer_id:  Optional[str] = None,
    centre_id:  Optional[str] = None,
    status:     Optional[str] = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    skip    = (page - 1) * page_size
    records = schedule_service.list_schedules(db, farmer_id, centre_id, status, skip, page_size)
    return {"success": True, "data": [ScheduleOut.model_validate(s) for s in records]}


@schedules_router.post("", status_code=201, summary="Create schedule")
def create_schedule(data: ScheduleCreate, db: Session = Depends(get_db)):
    s = schedule_service.create_schedule(db, data)
    return APIResponse(data=ScheduleOut.model_validate(s))


@schedules_router.get("/{schedule_id}", summary="Get schedule")
def get_schedule(schedule_id: str, db: Session = Depends(get_db)):
    s = schedule_service.get_schedule(db, schedule_id)
    return APIResponse(data=ScheduleOut.model_validate(s))


@schedules_router.put("/{schedule_id}", summary="Update schedule")
def update_schedule(schedule_id: str, data: ScheduleUpdate, db: Session = Depends(get_db)):
    s = schedule_service.update_schedule(db, schedule_id, data)
    return APIResponse(data=ScheduleOut.model_validate(s))


# ── Tokens ─────────────────────────────────────────────────────

tokens_router = APIRouter(prefix="/tokens", tags=["Tokens"])


@tokens_router.get("", summary="List tokens")
def list_tokens(
    centre_id:  Optional[str]  = None,
    token_date: Optional[date] = None,
    status:     Optional[str]  = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    skip    = (page - 1) * page_size
    records = schedule_service.list_tokens(db, centre_id, token_date, status, skip, page_size)
    return {"success": True, "data": [TokenOut.model_validate(t) for t in records]}


@tokens_router.post("", status_code=201, summary="Create token")
def create_token(data: TokenCreate, db: Session = Depends(get_db)):
    t = schedule_service.create_token(db, data)
    return APIResponse(data=TokenOut.model_validate(t))


@tokens_router.get("/{token_id}", summary="Get token")
def get_token(token_id: str, db: Session = Depends(get_db)):
    t = schedule_service.get_token(db, token_id)
    return APIResponse(data=TokenOut.model_validate(t))


@tokens_router.put("/{token_id}/status", summary="Update token status")
def update_token_status(token_id: str, data: TokenStatusUpdate, db: Session = Depends(get_db)):
    t = schedule_service.update_token_status(db, token_id, data)
    return APIResponse(data=TokenOut.model_validate(t))


# ── Queue ──────────────────────────────────────────────────────

queue_router = APIRouter(prefix="/queue", tags=["Queue"])


@queue_router.get("", summary="List queue records")
def list_queue(db: Session = Depends(get_db)):
    return {"success": True, "data": []}


@queue_router.post("", status_code=201, summary="Create queue record")
def create_queue_record(data: QueueRecordCreate, db: Session = Depends(get_db)):
    r = schedule_service.create_queue_record(db, data)
    return APIResponse(data=QueueRecordOut.model_validate(r))


@queue_router.put("/{queue_id}", summary="Update queue record")
def update_queue_record(queue_id: str, data: QueueRecordUpdate, db: Session = Depends(get_db)):
    r = schedule_service.update_queue_record(db, queue_id, data)
    return APIResponse(data=QueueRecordOut.model_validate(r))


# ── Procurement ────────────────────────────────────────────────

procurement_router = APIRouter(prefix="/procurement", tags=["Procurement"])


@procurement_router.get("", summary="List transactions")
def list_transactions(
    farmer_id: Optional[str] = None,
    centre_id: Optional[str] = None,
    status:    Optional[str] = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    skip = (page - 1) * page_size
    records = schedule_service.list_transactions(db, farmer_id, centre_id, status, skip, page_size)
    return {"success": True, "data": [TransactionOut.model_validate(t) for t in records]}


@procurement_router.post("", status_code=201, summary="Create procurement transaction")
def create_transaction(data: TransactionCreate, db: Session = Depends(get_db)):
    t = schedule_service.create_transaction(db, data)
    return APIResponse(data=TransactionOut.model_validate(t))


@procurement_router.get("/{transaction_id}", summary="Get transaction")
def get_transaction(transaction_id: str, db: Session = Depends(get_db)):
    t = schedule_service.get_transaction(db, transaction_id)
    return APIResponse(data=TransactionOut.model_validate(t))


@procurement_router.put("/{transaction_id}/status", summary="Update procurement status")
def update_transaction_status(transaction_id: str, data: TransactionStatusUpdate, db: Session = Depends(get_db)):
    t = schedule_service.update_transaction_status(db, transaction_id, data)
    return APIResponse(data=TransactionOut.model_validate(t))


# ── Centre Queue shortcut ──────────────────────────────────────

centre_queue_router = APIRouter(tags=["Queue"])


@centre_queue_router.get("/centres/{centre_id}/queue", summary="Get centre queue for a date")
def get_centre_queue(
    centre_id:  str,
    queue_date: Optional[date] = Query(None, alias="date"),
    status:     Optional[str]  = None,
    db: Session = Depends(get_db),
):
    from datetime import date as ddate
    target = queue_date or ddate.today()
    records = schedule_service.get_centre_queue(db, centre_id, target, status)
    return {"success": True, "data": [QueueRecordOut.model_validate(r) for r in records]}
