# ============================================================
# e-Uparjan Sprint 6 — Schedule, Token, Queue, Transaction Repos
# ============================================================

from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func
from typing import Optional, List
from datetime import date, datetime
from app.models.orm import (
    ProcurementSchedule, Token, QueueRecord,
    ProcurementTransaction, Notification,
)
from app.models.enums import (
    ScheduleStatus, TokenStatus, QueueStatus,
    ArrivalStatus, TransactionStatus, NotificationType,
)
from app.utils.id_gen import new_id, generate_token_number


class ScheduleRepository:

    def count(self, db: Session) -> int:
        return db.query(func.count(ProcurementSchedule.id)).scalar() or 0

    def count_by_status(self, db: Session, status: ScheduleStatus) -> int:
        return db.query(func.count(ProcurementSchedule.id)).filter(
            ProcurementSchedule.schedule_status == status
        ).scalar() or 0

    def list_all(self, db: Session, farmer_id=None, centre_id=None,
                 status=None, skip=0, limit=20) -> List[ProcurementSchedule]:
        q = db.query(ProcurementSchedule).options(
            joinedload(ProcurementSchedule.farmer),
            joinedload(ProcurementSchedule.centre),
        )
        if farmer_id: q = q.filter(ProcurementSchedule.farmer_id == farmer_id)
        if centre_id: q = q.filter(ProcurementSchedule.centre_id == centre_id)
        if status:    q = q.filter(ProcurementSchedule.schedule_status == status)
        return q.offset(skip).limit(limit).all()

    def get_by_id(self, db: Session, schedule_id: str) -> Optional[ProcurementSchedule]:
        return db.query(ProcurementSchedule).options(
            joinedload(ProcurementSchedule.farmer),
            joinedload(ProcurementSchedule.centre),
            joinedload(ProcurementSchedule.crop),
        ).filter(ProcurementSchedule.id == schedule_id).first()

    def get_by_farmer(self, db: Session, farmer_id: str) -> List[ProcurementSchedule]:
        return db.query(ProcurementSchedule).filter(
            ProcurementSchedule.farmer_id == farmer_id
        ).all()

    def create(self, db: Session, **kwargs) -> ProcurementSchedule:
        s = ProcurementSchedule(id=new_id(), **kwargs)
        db.add(s)
        db.flush()
        return s

    def update(self, db: Session, schedule: ProcurementSchedule, **kwargs) -> ProcurementSchedule:
        for k, v in kwargs.items():
            if v is not None:
                setattr(schedule, k, v)
        db.flush()
        return schedule


class TokenRepository:

    def count(self, db: Session) -> int:
        return db.query(func.count(Token.id)).scalar() or 0

    def count_by_status(self, db: Session, status: TokenStatus) -> int:
        return db.query(func.count(Token.id)).filter(Token.token_status == status).scalar() or 0

    def list_all(self, db: Session, centre_id=None, token_date=None,
                 status=None, skip=0, limit=20) -> List[Token]:
        q = db.query(Token).options(joinedload(Token.farmer))
        if centre_id:  q = q.filter(Token.centre_id == centre_id)
        if token_date: q = q.filter(Token.token_date == token_date)
        if status:     q = q.filter(Token.token_status == status)
        return q.order_by(Token.queue_position).offset(skip).limit(limit).all()

    def get_by_id(self, db: Session, token_id: str) -> Optional[Token]:
        return db.query(Token).options(joinedload(Token.farmer)).filter(Token.id == token_id).first()

    def get_by_number(self, db: Session, token_number: str) -> Optional[Token]:
        return db.query(Token).filter(Token.token_number == token_number).first()

    def create(self, db: Session, **kwargs) -> Token:
        t = Token(id=new_id(), token_number=generate_token_number(), **kwargs)
        db.add(t)
        db.flush()
        return t

    def update(self, db: Session, token: Token, **kwargs) -> Token:
        for k, v in kwargs.items():
            setattr(token, k, v)
        db.flush()
        return token


class QueueRepository:

    def list_for_centre(self, db: Session, centre_id: str, queue_date: date,
                        status: Optional[QueueStatus] = None) -> List[QueueRecord]:
        q = db.query(QueueRecord).options(
            joinedload(QueueRecord.farmer),
            joinedload(QueueRecord.token),
        ).filter(QueueRecord.centre_id == centre_id, QueueRecord.queue_date == queue_date)
        if status: q = q.filter(QueueRecord.queue_status == status)
        return q.order_by(QueueRecord.queue_position).all()

    def get_by_id(self, db: Session, queue_id: str) -> Optional[QueueRecord]:
        return db.query(QueueRecord).filter(QueueRecord.id == queue_id).first()

    def create(self, db: Session, **kwargs) -> QueueRecord:
        r = QueueRecord(id=new_id(), **kwargs)
        db.add(r)
        db.flush()
        return r

    def update(self, db: Session, record: QueueRecord, **kwargs) -> QueueRecord:
        for k, v in kwargs.items():
            if v is not None:
                setattr(record, k, v)
        db.flush()
        return record

    def count_by_status(self, db: Session, centre_id: str, queue_date: date, status: QueueStatus) -> int:
        return db.query(func.count(QueueRecord.id)).filter(
            QueueRecord.centre_id == centre_id,
            QueueRecord.queue_date == queue_date,
            QueueRecord.queue_status == status,
        ).scalar() or 0

    def count_by_arrival(self, db: Session, centre_id: str, queue_date: date, status: ArrivalStatus) -> int:
        return db.query(func.count(QueueRecord.id)).filter(
            QueueRecord.centre_id == centre_id,
            QueueRecord.queue_date == queue_date,
            QueueRecord.arrival_status == status,
        ).scalar() or 0


class TransactionRepository:

    def count(self, db: Session) -> int:
        return db.query(func.count(ProcurementTransaction.id)).scalar() or 0

    def count_by_status(self, db: Session, status: TransactionStatus) -> int:
        return db.query(func.count(ProcurementTransaction.id)).filter(
            ProcurementTransaction.transaction_status == status
        ).scalar() or 0

    def list_all(self, db: Session, farmer_id=None, centre_id=None,
                 status=None, skip=0, limit=20) -> List[ProcurementTransaction]:
        q = db.query(ProcurementTransaction).options(
            joinedload(ProcurementTransaction.farmer),
            joinedload(ProcurementTransaction.centre),
        )
        if farmer_id: q = q.filter(ProcurementTransaction.farmer_id == farmer_id)
        if centre_id: q = q.filter(ProcurementTransaction.centre_id == centre_id)
        if status:    q = q.filter(ProcurementTransaction.transaction_status == status)
        return q.offset(skip).limit(limit).all()

    def get_by_id(self, db: Session, txn_id: str) -> Optional[ProcurementTransaction]:
        return db.query(ProcurementTransaction).filter(ProcurementTransaction.id == txn_id).first()

    def create(self, db: Session, **kwargs) -> ProcurementTransaction:
        t = ProcurementTransaction(id=new_id(), **kwargs)
        db.add(t)
        db.flush()
        return t

    def update(self, db: Session, txn: ProcurementTransaction, **kwargs) -> ProcurementTransaction:
        for k, v in kwargs.items():
            setattr(txn, k, v)
        db.flush()
        return txn


class NotificationRepository:

    def list_for_farmer(self, db: Session, farmer_id: str, skip=0, limit=20) -> List[Notification]:
        return db.query(Notification).filter(
            Notification.farmer_id == farmer_id
        ).order_by(Notification.created_at.desc()).offset(skip).limit(limit).all()

    def get_by_id(self, db: Session, notif_id: str) -> Optional[Notification]:
        return db.query(Notification).filter(Notification.id == notif_id).first()

    def create(self, db: Session, **kwargs) -> Notification:
        n = Notification(id=new_id(), **kwargs)
        db.add(n)
        db.flush()
        return n

    def mark_read(self, db: Session, notif: Notification) -> Notification:
        notif.is_read = True
        db.flush()
        return notif

    def count_unread(self, db: Session, farmer_id: str) -> int:
        return db.query(func.count(Notification.id)).filter(
            Notification.farmer_id == farmer_id,
            Notification.is_read == False,
        ).scalar() or 0


schedule_repo     = ScheduleRepository()
token_repo        = TokenRepository()
queue_repo        = QueueRepository()
transaction_repo  = TransactionRepository()
notification_repo = NotificationRepository()
