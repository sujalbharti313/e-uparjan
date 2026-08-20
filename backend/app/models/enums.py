# ============================================================
# e-Uparjan Sprint 6 — SQLAlchemy Enum Definitions
# Mirrors the Prisma enums from Sprint 5 schema.
# ============================================================

import enum


class RegistrationStatus(str, enum.Enum):
    PENDING      = "PENDING"
    UNDER_REVIEW = "UNDER_REVIEW"
    APPROVED     = "APPROVED"
    REJECTED     = "REJECTED"


class Gender(str, enum.Enum):
    MALE   = "MALE"
    FEMALE = "FEMALE"
    OTHER  = "OTHER"


class OwnershipType(str, enum.Enum):
    SELF_OWNED = "SELF_OWNED"
    LEASED     = "LEASED"
    SHARED     = "SHARED"


class IrrigationType(str, enum.Enum):
    RAINFED    = "RAINFED"
    CANAL      = "CANAL"
    BOREWELL   = "BOREWELL"
    DRIP       = "DRIP"
    SPRINKLER  = "SPRINKLER"


class CropSeason(str, enum.Enum):
    KHARIF = "KHARIF"
    RABI   = "RABI"
    ZAID   = "ZAID"


class CentreStatus(str, enum.Enum):
    ACTIVE      = "ACTIVE"
    INACTIVE    = "INACTIVE"
    MAINTENANCE = "MAINTENANCE"
    CLOSED      = "CLOSED"


class CapacityStatus(str, enum.Enum):
    NORMAL    = "NORMAL"
    MODERATE  = "MODERATE"
    HIGH_LOAD = "HIGH_LOAD"
    CRITICAL  = "CRITICAL"


class ScheduleStatus(str, enum.Enum):
    PENDING     = "PENDING"
    ASSIGNED    = "ASSIGNED"
    IN_PROGRESS = "IN_PROGRESS"
    COMPLETED   = "COMPLETED"
    CANCELLED   = "CANCELLED"


class AssignmentSource(str, enum.Enum):
    MANUAL = "MANUAL"
    SYSTEM = "SYSTEM"
    AI     = "AI"          # Future — Sprint 7


class WindowStatus(str, enum.Enum):
    PRIMARY   = "PRIMARY"
    BUFFER_1  = "BUFFER_1"
    BUFFER_2  = "BUFFER_2"
    COMPLETED = "COMPLETED"


class TokenStatus(str, enum.Enum):
    GENERATED   = "GENERATED"
    WAITING     = "WAITING"
    CALLED      = "CALLED"
    IN_PROGRESS = "IN_PROGRESS"
    COMPLETED   = "COMPLETED"
    EXPIRED     = "EXPIRED"


class ArrivalStatus(str, enum.Enum):
    NOT_ARRIVED = "NOT_ARRIVED"
    ARRIVED     = "ARRIVED"


class QueueStatus(str, enum.Enum):
    WAITING    = "WAITING"
    IN_SERVICE = "IN_SERVICE"
    COMPLETED  = "COMPLETED"
    CANCELLED  = "CANCELLED"


class TransactionStatus(str, enum.Enum):
    PENDING     = "PENDING"
    IN_PROGRESS = "IN_PROGRESS"
    COMPLETED   = "COMPLETED"
    CANCELLED   = "CANCELLED"


class NotificationType(str, enum.Enum):
    REGISTRATION = "REGISTRATION"
    SCHEDULE     = "SCHEDULE"
    TOKEN        = "TOKEN"
    PROCUREMENT  = "PROCUREMENT"
    CAPACITY     = "CAPACITY"
    SYSTEM       = "SYSTEM"


class UserRole(str, enum.Enum):
    FARMER          = "FARMER"
    CENTRE_OPERATOR = "CENTRE_OPERATOR"
    DISTRICT_OFFICER= "DISTRICT_OFFICER"
    STATE_ADMIN     = "STATE_ADMIN"
    SYSTEM_ADMIN    = "SYSTEM_ADMIN"


class UserStatus(str, enum.Enum):
    ACTIVE    = "ACTIVE"
    INACTIVE  = "INACTIVE"
    SUSPENDED = "SUSPENDED"


# ── Valid state transitions ────────────────────────────────────
# Enforced in the service layer. The AI is NOT involved here.

VALID_TOKEN_TRANSITIONS = {
    TokenStatus.GENERATED:   {TokenStatus.WAITING, TokenStatus.EXPIRED},
    TokenStatus.WAITING:     {TokenStatus.CALLED,  TokenStatus.EXPIRED},
    TokenStatus.CALLED:      {TokenStatus.IN_PROGRESS},
    TokenStatus.IN_PROGRESS: {TokenStatus.COMPLETED},
    TokenStatus.COMPLETED:   set(),
    TokenStatus.EXPIRED:     set(),
}

VALID_PROCUREMENT_TRANSITIONS = {
    TransactionStatus.PENDING:     {TransactionStatus.IN_PROGRESS, TransactionStatus.CANCELLED},
    TransactionStatus.IN_PROGRESS: {TransactionStatus.COMPLETED,   TransactionStatus.CANCELLED},
    TransactionStatus.COMPLETED:   set(),
    TransactionStatus.CANCELLED:   set(),
}
