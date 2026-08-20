# ============================================================
# e-Uparjan Sprint 6 — SQLAlchemy ORM Models
# Maps to the Sprint 5 PostgreSQL schema exactly.
# Table names match the Prisma-generated tables.
# ============================================================

from datetime import datetime, date
from decimal import Decimal
from typing import Optional, List

from sqlalchemy import (
    String, Text, Boolean, Integer, Numeric, Date, DateTime,
    ForeignKey, UniqueConstraint, CheckConstraint, Index,
    Enum as SAEnum,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.connection import Base
from app.models.enums import (
    RegistrationStatus, Gender, OwnershipType, IrrigationType,
    CropSeason, CentreStatus, CapacityStatus, ScheduleStatus,
    AssignmentSource, WindowStatus, TokenStatus, ArrivalStatus,
    QueueStatus, TransactionStatus, NotificationType, UserRole, UserStatus,
)


# ── Farmers ───────────────────────────────────────────────────

class Farmer(Base):
    __tablename__ = "farmers"

    id:                 Mapped[str]                = mapped_column(String, primary_key=True)
    registration_id:    Mapped[str]                = mapped_column(String, unique=True, nullable=False)
    full_name:          Mapped[str]                = mapped_column(String, nullable=False)
    father_name:        Mapped[str]                = mapped_column(String, nullable=False)
    gender:             Mapped[Gender]             = mapped_column(SAEnum(Gender, name="gender"), nullable=False)
    date_of_birth:      Mapped[datetime]           = mapped_column(DateTime, nullable=False)
    mobile_number:      Mapped[str]                = mapped_column(String, unique=True, nullable=False)
    aadhaar_hash:       Mapped[Optional[str]]      = mapped_column(String, nullable=True)
    district:           Mapped[str]                = mapped_column(String, nullable=False)
    tehsil:             Mapped[str]                = mapped_column(String, nullable=False)
    village:            Mapped[str]                = mapped_column(String, nullable=False)
    address:            Mapped[str]                = mapped_column(Text, nullable=False)
    registration_date:  Mapped[datetime]           = mapped_column(DateTime, default=datetime.utcnow)
    registration_status:Mapped[RegistrationStatus] = mapped_column(
        SAEnum(RegistrationStatus, name="registrationstatus"),
        default=RegistrationStatus.PENDING
    )
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relations
    land_records:     Mapped[List["FarmerLandRecord"]]    = relationship(back_populates="farmer", cascade="all, delete-orphan")
    crop_records:     Mapped[List["FarmerCropRecord"]]    = relationship(back_populates="farmer", cascade="all, delete-orphan")
    preferred_centres:Mapped[List["FarmerPreferredCentre"]] = relationship(back_populates="farmer", cascade="all, delete-orphan")
    schedules:        Mapped[List["ProcurementSchedule"]] = relationship(back_populates="farmer")
    tokens:           Mapped[List["Token"]]               = relationship(back_populates="farmer")
    queue_records:    Mapped[List["QueueRecord"]]         = relationship(back_populates="farmer")
    transactions:     Mapped[List["ProcurementTransaction"]] = relationship(back_populates="farmer")
    notifications:    Mapped[List["Notification"]]        = relationship(back_populates="farmer", cascade="all, delete-orphan")


# ── Farmer Land Records ───────────────────────────────────────

class FarmerLandRecord(Base):
    __tablename__ = "farmer_land_records"

    id:             Mapped[str]            = mapped_column(String, primary_key=True)
    farmer_id:      Mapped[str]            = mapped_column(String, ForeignKey("farmers.id", ondelete="CASCADE"))
    survey_number:  Mapped[str]            = mapped_column(String, nullable=False)
    land_area:      Mapped[Decimal]        = mapped_column(Numeric(10, 4), nullable=False)
    land_unit:      Mapped[str]            = mapped_column(String, default="HECTARES")
    ownership_type: Mapped[OwnershipType]  = mapped_column(SAEnum(OwnershipType, name="ownershiptype"), nullable=False)
    irrigation_type:Mapped[IrrigationType] = mapped_column(SAEnum(IrrigationType, name="irrigationtype"), nullable=False)
    district:       Mapped[str]            = mapped_column(String, nullable=False)
    tehsil:         Mapped[str]            = mapped_column(String, nullable=False)
    village:        Mapped[str]            = mapped_column(String, nullable=False)
    created_at:     Mapped[datetime]       = mapped_column(DateTime, default=datetime.utcnow)
    updated_at:     Mapped[datetime]       = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    farmer: Mapped["Farmer"] = relationship(back_populates="land_records")


# ── Farmer Crop Records ───────────────────────────────────────

class FarmerCropRecord(Base):
    __tablename__ = "farmer_crop_records"

    id:                          Mapped[str]            = mapped_column(String, primary_key=True)
    farmer_id:                   Mapped[str]            = mapped_column(String, ForeignKey("farmers.id", ondelete="CASCADE"))
    crop_name:                   Mapped[str]            = mapped_column(String, nullable=False)
    season:                      Mapped[CropSeason]     = mapped_column(SAEnum(CropSeason, name="cropseason"), nullable=False)
    cultivated_area:             Mapped[Decimal]        = mapped_column(Numeric(10, 4), nullable=False)
    estimated_quantity:          Mapped[Decimal]        = mapped_column(Numeric(10, 4), nullable=False)
    productivity_norm_reference: Mapped[Optional[str]]  = mapped_column(String, nullable=True)
    created_at:                  Mapped[datetime]       = mapped_column(DateTime, default=datetime.utcnow)
    updated_at:                  Mapped[datetime]       = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    farmer:      Mapped["Farmer"]              = relationship(back_populates="crop_records")
    schedules:   Mapped[List["ProcurementSchedule"]] = relationship(back_populates="crop")
    transactions:Mapped[List["ProcurementTransaction"]] = relationship(back_populates="crop")


# ── Procurement Centres ───────────────────────────────────────

class ProcurementCentre(Base):
    __tablename__ = "procurement_centres"

    id:                  Mapped[str]          = mapped_column(String, primary_key=True)
    centre_code:         Mapped[str]          = mapped_column(String, unique=True, nullable=False)
    centre_name:         Mapped[str]          = mapped_column(String, nullable=False)
    district:            Mapped[str]          = mapped_column(String, nullable=False)
    tehsil:              Mapped[str]          = mapped_column(String, nullable=False)
    village:             Mapped[Optional[str]]= mapped_column(String, nullable=True)
    address:             Mapped[str]          = mapped_column(Text, nullable=False)
    latitude:            Mapped[Optional[Decimal]] = mapped_column(Numeric(10, 8), nullable=True)
    longitude:           Mapped[Optional[Decimal]] = mapped_column(Numeric(11, 8), nullable=True)
    contact_number:      Mapped[Optional[str]]= mapped_column(String, nullable=True)
    operational_status:  Mapped[CentreStatus] = mapped_column(SAEnum(CentreStatus, name="centrestatus"), default=CentreStatus.ACTIVE)
    created_at:          Mapped[datetime]     = mapped_column(DateTime, default=datetime.utcnow)
    updated_at:          Mapped[datetime]     = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    farmer_preferences: Mapped[List["FarmerPreferredCentre"]] = relationship(back_populates="centre")
    capacity_records:   Mapped[List["ProcurementCapacity"]]   = relationship(back_populates="centre")
    schedules:          Mapped[List["ProcurementSchedule"]]   = relationship(back_populates="centre")
    tokens:             Mapped[List["Token"]]                 = relationship(back_populates="centre")
    queue_records:      Mapped[List["QueueRecord"]]           = relationship(back_populates="centre")
    transactions:       Mapped[List["ProcurementTransaction"]]= relationship(back_populates="centre")
    operators:          Mapped[List["User"]]                  = relationship(back_populates="centre")


# ── Farmer Preferred Centres ──────────────────────────────────

class FarmerPreferredCentre(Base):
    __tablename__ = "farmer_preferred_centres"
    __table_args__ = (
        UniqueConstraint("farmer_id", "priority",   name="uq_farmer_priority"),
        UniqueConstraint("farmer_id", "centre_id",  name="uq_farmer_centre"),
        CheckConstraint("priority BETWEEN 1 AND 5", name="chk_priority_range"),
    )

    id:        Mapped[str] = mapped_column(String, primary_key=True)
    farmer_id: Mapped[str] = mapped_column(String, ForeignKey("farmers.id", ondelete="CASCADE"))
    centre_id: Mapped[str] = mapped_column(String, ForeignKey("procurement_centres.id"))
    priority:  Mapped[int] = mapped_column(Integer, nullable=False)

    farmer: Mapped["Farmer"]            = relationship(back_populates="preferred_centres")
    centre: Mapped["ProcurementCentre"] = relationship(back_populates="farmer_preferences")


# ── Procurement Capacity ──────────────────────────────────────

class ProcurementCapacity(Base):
    __tablename__ = "procurement_capacity"
    __table_args__ = (UniqueConstraint("centre_id", "date", name="uq_centre_date"),)

    id:                 Mapped[str]           = mapped_column(String, primary_key=True)
    centre_id:          Mapped[str]           = mapped_column(String, ForeignKey("procurement_centres.id"))
    date:               Mapped[date]          = mapped_column(Date, nullable=False)
    total_capacity:     Mapped[int]           = mapped_column(Integer, nullable=False)
    reserved_capacity:  Mapped[int]           = mapped_column(Integer, default=0)
    allocated_capacity: Mapped[int]           = mapped_column(Integer, default=0)
    utilized_capacity:  Mapped[int]           = mapped_column(Integer, default=0)
    remaining_capacity: Mapped[int]           = mapped_column(Integer, nullable=False)
    capacity_status:    Mapped[CapacityStatus]= mapped_column(SAEnum(CapacityStatus, name="capacitystatus"), default=CapacityStatus.NORMAL)
    created_at:         Mapped[datetime]      = mapped_column(DateTime, default=datetime.utcnow)
    updated_at:         Mapped[datetime]      = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    centre: Mapped["ProcurementCentre"] = relationship(back_populates="capacity_records")


# ── Procurement Schedules ─────────────────────────────────────

class ProcurementSchedule(Base):
    __tablename__ = "procurement_schedules"
    __table_args__ = (UniqueConstraint("farmer_id", "primary_date", name="uq_farmer_primary_date"),)

    id:                   Mapped[str]              = mapped_column(String, primary_key=True)
    farmer_id:            Mapped[str]              = mapped_column(String, ForeignKey("farmers.id"))
    centre_id:            Mapped[str]              = mapped_column(String, ForeignKey("procurement_centres.id"))
    crop_id:              Mapped[str]              = mapped_column(String, ForeignKey("farmer_crop_records.id"))
    primary_date:         Mapped[date]             = mapped_column(Date, nullable=False)
    reporting_start_time: Mapped[str]              = mapped_column(String, nullable=False)
    reporting_end_time:   Mapped[str]              = mapped_column(String, nullable=False)
    buffer_day_1:         Mapped[date]             = mapped_column(Date, nullable=False)
    buffer_day_2:         Mapped[date]             = mapped_column(Date, nullable=False)
    current_window:       Mapped[WindowStatus]     = mapped_column(SAEnum(WindowStatus, name="windowstatus"), default=WindowStatus.PRIMARY)
    schedule_status:      Mapped[ScheduleStatus]   = mapped_column(SAEnum(ScheduleStatus, name="schedulestatus"), default=ScheduleStatus.PENDING)
    assignment_source:    Mapped[AssignmentSource] = mapped_column(SAEnum(AssignmentSource, name="assignmentsource"), default=AssignmentSource.SYSTEM)
    created_at:           Mapped[datetime]         = mapped_column(DateTime, default=datetime.utcnow)
    updated_at:           Mapped[datetime]         = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    farmer:      Mapped["Farmer"]               = relationship(back_populates="schedules")
    centre:      Mapped["ProcurementCentre"]    = relationship(back_populates="schedules")
    crop:        Mapped["FarmerCropRecord"]     = relationship(back_populates="schedules")
    tokens:      Mapped[List["Token"]]          = relationship(back_populates="schedule")
    transactions:Mapped[List["ProcurementTransaction"]] = relationship(back_populates="schedule")


# ── Tokens ────────────────────────────────────────────────────

class Token(Base):
    __tablename__ = "tokens"

    id:             Mapped[str]         = mapped_column(String, primary_key=True)
    token_number:   Mapped[str]         = mapped_column(String, unique=True, nullable=False)
    farmer_id:      Mapped[str]         = mapped_column(String, ForeignKey("farmers.id"))
    schedule_id:    Mapped[str]         = mapped_column(String, ForeignKey("procurement_schedules.id"))
    centre_id:      Mapped[str]         = mapped_column(String, ForeignKey("procurement_centres.id"))
    token_date:     Mapped[date]        = mapped_column(Date, nullable=False)
    token_status:   Mapped[TokenStatus] = mapped_column(SAEnum(TokenStatus, name="tokenstatus"), default=TokenStatus.GENERATED)
    queue_position: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    issued_at:      Mapped[datetime]    = mapped_column(DateTime, default=datetime.utcnow)
    called_at:      Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    completed_at:   Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    created_at:     Mapped[datetime]    = mapped_column(DateTime, default=datetime.utcnow)
    updated_at:     Mapped[datetime]    = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    farmer:      Mapped["Farmer"]              = relationship(back_populates="tokens")
    schedule:    Mapped["ProcurementSchedule"] = relationship(back_populates="tokens")
    centre:      Mapped["ProcurementCentre"]   = relationship(back_populates="tokens")
    queue_record:Mapped[Optional["QueueRecord"]] = relationship(back_populates="token", uselist=False)
    transaction: Mapped[Optional["ProcurementTransaction"]] = relationship(back_populates="token", uselist=False)


# ── Queue Records ─────────────────────────────────────────────

class QueueRecord(Base):
    __tablename__ = "queue_records"

    id:               Mapped[str]           = mapped_column(String, primary_key=True)
    centre_id:        Mapped[str]           = mapped_column(String, ForeignKey("procurement_centres.id"))
    farmer_id:        Mapped[str]           = mapped_column(String, ForeignKey("farmers.id"))
    token_id:         Mapped[str]           = mapped_column(String, ForeignKey("tokens.id"), unique=True)
    queue_date:       Mapped[date]          = mapped_column(Date, nullable=False)
    queue_position:   Mapped[int]           = mapped_column(Integer, nullable=False)
    arrival_status:   Mapped[ArrivalStatus] = mapped_column(SAEnum(ArrivalStatus, name="arrivalstatus"), default=ArrivalStatus.NOT_ARRIVED)
    queue_status:     Mapped[QueueStatus]   = mapped_column(SAEnum(QueueStatus, name="queuestatus"), default=QueueStatus.WAITING)
    arrival_time:     Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    service_start_time:Mapped[Optional[datetime]]= mapped_column(DateTime, nullable=True)
    service_end_time: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    created_at:       Mapped[datetime]      = mapped_column(DateTime, default=datetime.utcnow)
    updated_at:       Mapped[datetime]      = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    centre: Mapped["ProcurementCentre"] = relationship(back_populates="queue_records")
    farmer: Mapped["Farmer"]            = relationship(back_populates="queue_records")
    token:  Mapped["Token"]             = relationship(back_populates="queue_record")


# ── Procurement Transactions ──────────────────────────────────

class ProcurementTransaction(Base):
    __tablename__ = "procurement_transactions"

    id:                 Mapped[str]               = mapped_column(String, primary_key=True)
    farmer_id:          Mapped[str]               = mapped_column(String, ForeignKey("farmers.id"))
    centre_id:          Mapped[str]               = mapped_column(String, ForeignKey("procurement_centres.id"))
    schedule_id:        Mapped[str]               = mapped_column(String, ForeignKey("procurement_schedules.id"))
    token_id:           Mapped[Optional[str]]     = mapped_column(String, ForeignKey("tokens.id"), unique=True, nullable=True)
    crop_id:            Mapped[str]               = mapped_column(String, ForeignKey("farmer_crop_records.id"))
    procurement_date:   Mapped[date]              = mapped_column(Date, nullable=False)
    quantity_mt:        Mapped[Decimal]           = mapped_column(Numeric(10, 4), nullable=False)
    transaction_status: Mapped[TransactionStatus] = mapped_column(SAEnum(TransactionStatus, name="transactionstatus"), default=TransactionStatus.PENDING)
    completed_at:       Mapped[Optional[datetime]]= mapped_column(DateTime, nullable=True)
    created_at:         Mapped[datetime]          = mapped_column(DateTime, default=datetime.utcnow)
    updated_at:         Mapped[datetime]          = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    farmer:   Mapped["Farmer"]               = relationship(back_populates="transactions")
    centre:   Mapped["ProcurementCentre"]    = relationship(back_populates="transactions")
    schedule: Mapped["ProcurementSchedule"]  = relationship(back_populates="transactions")
    token:    Mapped[Optional["Token"]]      = relationship(back_populates="transaction")
    crop:     Mapped["FarmerCropRecord"]     = relationship(back_populates="transactions")


# ── Notifications ─────────────────────────────────────────────

class Notification(Base):
    __tablename__ = "notifications"

    id:                Mapped[str]              = mapped_column(String, primary_key=True)
    farmer_id:         Mapped[str]              = mapped_column(String, ForeignKey("farmers.id", ondelete="CASCADE"))
    title:             Mapped[str]              = mapped_column(String, nullable=False)
    message:           Mapped[str]              = mapped_column(Text, nullable=False)
    notification_type: Mapped[NotificationType] = mapped_column(SAEnum(NotificationType, name="notificationtype"), nullable=False)
    is_read:           Mapped[bool]             = mapped_column(Boolean, default=False)
    created_at:        Mapped[datetime]         = mapped_column(DateTime, default=datetime.utcnow)

    farmer: Mapped["Farmer"] = relationship(back_populates="notifications")


# ── Users ─────────────────────────────────────────────────────

class User(Base):
    __tablename__ = "users"

    id:            Mapped[str]             = mapped_column(String, primary_key=True)
    name:          Mapped[str]             = mapped_column(String, nullable=False)
    mobile_number: Mapped[Optional[str]]   = mapped_column(String, unique=True, nullable=True)
    email:         Mapped[Optional[str]]   = mapped_column(String, unique=True, nullable=True)
    role:          Mapped[UserRole]        = mapped_column(SAEnum(UserRole, name="userrole"), nullable=False)
    centre_id:     Mapped[Optional[str]]   = mapped_column(String, ForeignKey("procurement_centres.id"), nullable=True)
    status:        Mapped[UserStatus]      = mapped_column(SAEnum(UserStatus, name="userstatus"), default=UserStatus.ACTIVE)
    created_at:    Mapped[datetime]        = mapped_column(DateTime, default=datetime.utcnow)
    updated_at:    Mapped[datetime]        = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    centre:     Mapped[Optional["ProcurementCentre"]] = relationship(back_populates="operators")
    audit_logs: Mapped[List["AuditLog"]]              = relationship(back_populates="user")


# ── Audit Logs ────────────────────────────────────────────────

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id:          Mapped[str]           = mapped_column(String, primary_key=True)
    user_id:     Mapped[Optional[str]] = mapped_column(String, ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    action:      Mapped[str]           = mapped_column(String, nullable=False)
    entity_type: Mapped[str]           = mapped_column(String, nullable=False)
    entity_id:   Mapped[str]           = mapped_column(String, nullable=False)
    description: Mapped[str]           = mapped_column(Text, nullable=False)
    created_at:  Mapped[datetime]      = mapped_column(DateTime, default=datetime.utcnow)

    user: Mapped[Optional["User"]] = relationship(back_populates="audit_logs")
