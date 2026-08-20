-- ============================================================
-- e-Uparjan Sprint 5 — Initial Database Migration
-- Migration: 20250101000000_initial_schema
-- Database: PostgreSQL
-- ============================================================

-- ── Enumerations ──────────────────────────────────────────────

CREATE TYPE "RegistrationStatus" AS ENUM ('PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED');
CREATE TYPE "ScheduleStatus"     AS ENUM ('PENDING', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');
CREATE TYPE "AssignmentSource"   AS ENUM ('MANUAL', 'SYSTEM', 'AI');
CREATE TYPE "TokenStatus"        AS ENUM ('GENERATED', 'WAITING', 'CALLED', 'IN_PROGRESS', 'COMPLETED', 'EXPIRED');
CREATE TYPE "ArrivalStatus"      AS ENUM ('NOT_ARRIVED', 'ARRIVED');
CREATE TYPE "QueueStatus"        AS ENUM ('WAITING', 'IN_SERVICE', 'COMPLETED', 'CANCELLED');
CREATE TYPE "TransactionStatus"  AS ENUM ('PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');
CREATE TYPE "CapacityStatus"     AS ENUM ('NORMAL', 'MODERATE', 'HIGH_LOAD', 'CRITICAL');
CREATE TYPE "NotificationType"   AS ENUM ('REGISTRATION', 'SCHEDULE', 'TOKEN', 'PROCUREMENT', 'CAPACITY', 'SYSTEM');
CREATE TYPE "UserRole"           AS ENUM ('FARMER', 'CENTRE_OPERATOR', 'DISTRICT_OFFICER', 'STATE_ADMIN', 'SYSTEM_ADMIN');
CREATE TYPE "UserStatus"         AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED');
CREATE TYPE "CentreStatus"       AS ENUM ('ACTIVE', 'INACTIVE', 'MAINTENANCE', 'CLOSED');
CREATE TYPE "Gender"             AS ENUM ('MALE', 'FEMALE', 'OTHER');
CREATE TYPE "OwnershipType"      AS ENUM ('SELF_OWNED', 'LEASED', 'SHARED');
CREATE TYPE "IrrigationType"     AS ENUM ('RAINFED', 'CANAL', 'BOREWELL', 'DRIP', 'SPRINKLER');
CREATE TYPE "CropSeason"         AS ENUM ('KHARIF', 'RABI', 'ZAID');
CREATE TYPE "WindowStatus"       AS ENUM ('PRIMARY', 'BUFFER_1', 'BUFFER_2', 'COMPLETED');

-- ── Farmers ───────────────────────────────────────────────────

CREATE TABLE "farmers" (
    "id"                  TEXT NOT NULL,
    "registration_id"     TEXT NOT NULL,
    "full_name"           TEXT NOT NULL,
    "father_name"         TEXT NOT NULL,
    "gender"              "Gender" NOT NULL,
    "date_of_birth"       TIMESTAMP(3) NOT NULL,
    "mobile_number"       TEXT NOT NULL,
    "aadhaar_hash"        TEXT,
    "district"            TEXT NOT NULL,
    "tehsil"              TEXT NOT NULL,
    "village"             TEXT NOT NULL,
    "address"             TEXT NOT NULL,
    "registration_date"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "registration_status" "RegistrationStatus" NOT NULL DEFAULT 'PENDING',
    "created_at"          TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at"          TIMESTAMP(3) NOT NULL,
    CONSTRAINT "farmers_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "farmers_registration_id_key" ON "farmers"("registration_id");
CREATE UNIQUE INDEX "farmers_mobile_number_key"   ON "farmers"("mobile_number");
CREATE INDEX "farmers_mobile_number_idx"          ON "farmers"("mobile_number");
CREATE INDEX "farmers_district_idx"               ON "farmers"("district");

-- ── Farmer Land Records ───────────────────────────────────────

CREATE TABLE "farmer_land_records" (
    "id"              TEXT NOT NULL,
    "farmer_id"       TEXT NOT NULL,
    "survey_number"   TEXT NOT NULL,
    "land_area"       DECIMAL(10,4) NOT NULL,
    "land_unit"       TEXT NOT NULL DEFAULT 'HECTARES',
    "ownership_type"  "OwnershipType" NOT NULL,
    "irrigation_type" "IrrigationType" NOT NULL,
    "district"        TEXT NOT NULL,
    "tehsil"          TEXT NOT NULL,
    "village"         TEXT NOT NULL,
    "created_at"      TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at"      TIMESTAMP(3) NOT NULL,
    CONSTRAINT "farmer_land_records_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "farmer_land_records_farmer_id_fkey"
        FOREIGN KEY ("farmer_id") REFERENCES "farmers"("id") ON DELETE CASCADE
);

CREATE INDEX "farmer_land_records_farmer_id_idx" ON "farmer_land_records"("farmer_id");

-- ── Farmer Crop Records ───────────────────────────────────────
-- NOTE: productivity_norm_reference is READ-ONLY after insertion.
-- The government-defined norm must not be modified by the system.

CREATE TABLE "farmer_crop_records" (
    "id"                           TEXT NOT NULL,
    "farmer_id"                    TEXT NOT NULL,
    "crop_name"                    TEXT NOT NULL,
    "season"                       "CropSeason" NOT NULL,
    "cultivated_area"              DECIMAL(10,4) NOT NULL,
    "estimated_quantity"           DECIMAL(10,4) NOT NULL,
    "productivity_norm_reference"  TEXT,
    "created_at"                   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at"                   TIMESTAMP(3) NOT NULL,
    CONSTRAINT "farmer_crop_records_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "farmer_crop_records_farmer_id_fkey"
        FOREIGN KEY ("farmer_id") REFERENCES "farmers"("id") ON DELETE CASCADE
);

CREATE INDEX "farmer_crop_records_farmer_id_idx" ON "farmer_crop_records"("farmer_id");

-- ── Procurement Centres ───────────────────────────────────────

CREATE TABLE "procurement_centres" (
    "id"                 TEXT NOT NULL,
    "centre_code"        TEXT NOT NULL,
    "centre_name"        TEXT NOT NULL,
    "district"           TEXT NOT NULL,
    "tehsil"             TEXT NOT NULL,
    "village"            TEXT,
    "address"            TEXT NOT NULL,
    "latitude"           DECIMAL(10,8),
    "longitude"          DECIMAL(11,8),
    "contact_number"     TEXT,
    "operational_status" "CentreStatus" NOT NULL DEFAULT 'ACTIVE',
    "created_at"         TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at"         TIMESTAMP(3) NOT NULL,
    CONSTRAINT "procurement_centres_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "procurement_centres_centre_code_key" ON "procurement_centres"("centre_code");
CREATE INDEX "procurement_centres_district_idx"           ON "procurement_centres"("district");

-- ── Farmer Preferred Centres ──────────────────────────────────
-- Critical AI input: farmer's ordered preferences (1–5)

CREATE TABLE "farmer_preferred_centres" (
    "id"         TEXT NOT NULL,
    "farmer_id"  TEXT NOT NULL,
    "centre_id"  TEXT NOT NULL,
    "priority"   INTEGER NOT NULL,
    CONSTRAINT "farmer_preferred_centres_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "farmer_preferred_centres_priority_check" CHECK ("priority" BETWEEN 1 AND 5),
    CONSTRAINT "farmer_preferred_centres_farmer_id_priority_key" UNIQUE ("farmer_id", "priority"),
    CONSTRAINT "farmer_preferred_centres_farmer_id_centre_id_key" UNIQUE ("farmer_id", "centre_id"),
    CONSTRAINT "farmer_preferred_centres_farmer_id_fkey"
        FOREIGN KEY ("farmer_id") REFERENCES "farmers"("id") ON DELETE CASCADE,
    CONSTRAINT "farmer_preferred_centres_centre_id_fkey"
        FOREIGN KEY ("centre_id") REFERENCES "procurement_centres"("id")
);

CREATE INDEX "farmer_preferred_centres_farmer_id_idx" ON "farmer_preferred_centres"("farmer_id");
CREATE INDEX "farmer_preferred_centres_centre_id_idx" ON "farmer_preferred_centres"("centre_id");

-- ── Procurement Capacity ──────────────────────────────────────

CREATE TABLE "procurement_capacity" (
    "id"                 TEXT NOT NULL,
    "centre_id"          TEXT NOT NULL,
    "date"               DATE NOT NULL,
    "total_capacity"     INTEGER NOT NULL,
    "reserved_capacity"  INTEGER NOT NULL DEFAULT 0,
    "allocated_capacity" INTEGER NOT NULL DEFAULT 0,
    "utilized_capacity"  INTEGER NOT NULL DEFAULT 0,
    "remaining_capacity" INTEGER NOT NULL,
    "capacity_status"    "CapacityStatus" NOT NULL DEFAULT 'NORMAL',
    "created_at"         TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at"         TIMESTAMP(3) NOT NULL,
    CONSTRAINT "procurement_capacity_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "procurement_capacity_centre_id_date_key" UNIQUE ("centre_id", "date"),
    CONSTRAINT "procurement_capacity_centre_id_fkey"
        FOREIGN KEY ("centre_id") REFERENCES "procurement_centres"("id")
);

CREATE INDEX "procurement_capacity_centre_id_date_idx" ON "procurement_capacity"("centre_id", "date");

-- ── Procurement Schedules ─────────────────────────────────────

CREATE TABLE "procurement_schedules" (
    "id"                   TEXT NOT NULL,
    "farmer_id"            TEXT NOT NULL,
    "centre_id"            TEXT NOT NULL,
    "crop_id"              TEXT NOT NULL,
    "primary_date"         DATE NOT NULL,
    "reporting_start_time" TEXT NOT NULL,
    "reporting_end_time"   TEXT NOT NULL,
    "buffer_day_1"         DATE NOT NULL,
    "buffer_day_2"         DATE NOT NULL,
    "current_window"       "WindowStatus" NOT NULL DEFAULT 'PRIMARY',
    "schedule_status"      "ScheduleStatus" NOT NULL DEFAULT 'PENDING',
    "assignment_source"    "AssignmentSource" NOT NULL DEFAULT 'SYSTEM',
    "created_at"           TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at"           TIMESTAMP(3) NOT NULL,
    CONSTRAINT "procurement_schedules_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "procurement_schedules_farmer_id_primary_date_key" UNIQUE ("farmer_id", "primary_date"),
    CONSTRAINT "procurement_schedules_farmer_id_fkey"
        FOREIGN KEY ("farmer_id") REFERENCES "farmers"("id"),
    CONSTRAINT "procurement_schedules_centre_id_fkey"
        FOREIGN KEY ("centre_id") REFERENCES "procurement_centres"("id"),
    CONSTRAINT "procurement_schedules_crop_id_fkey"
        FOREIGN KEY ("crop_id") REFERENCES "farmer_crop_records"("id")
);

CREATE INDEX "procurement_schedules_farmer_id_idx"          ON "procurement_schedules"("farmer_id");
CREATE INDEX "procurement_schedules_centre_id_primary_date_idx" ON "procurement_schedules"("centre_id", "primary_date");

-- ── Tokens ────────────────────────────────────────────────────

CREATE TABLE "tokens" (
    "id"             TEXT NOT NULL,
    "token_number"   TEXT NOT NULL,
    "farmer_id"      TEXT NOT NULL,
    "schedule_id"    TEXT NOT NULL,
    "centre_id"      TEXT NOT NULL,
    "token_date"     DATE NOT NULL,
    "token_status"   "TokenStatus" NOT NULL DEFAULT 'GENERATED',
    "queue_position" INTEGER,
    "issued_at"      TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "called_at"      TIMESTAMP(3),
    "completed_at"   TIMESTAMP(3),
    "created_at"     TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at"     TIMESTAMP(3) NOT NULL,
    CONSTRAINT "tokens_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "tokens_token_number_key" UNIQUE ("token_number"),
    CONSTRAINT "tokens_farmer_id_fkey"
        FOREIGN KEY ("farmer_id") REFERENCES "farmers"("id"),
    CONSTRAINT "tokens_schedule_id_fkey"
        FOREIGN KEY ("schedule_id") REFERENCES "procurement_schedules"("id"),
    CONSTRAINT "tokens_centre_id_fkey"
        FOREIGN KEY ("centre_id") REFERENCES "procurement_centres"("id")
);

CREATE INDEX "tokens_farmer_id_idx"         ON "tokens"("farmer_id");
CREATE INDEX "tokens_centre_id_token_date_idx" ON "tokens"("centre_id", "token_date");

-- ── Queue Records ─────────────────────────────────────────────

CREATE TABLE "queue_records" (
    "id"                TEXT NOT NULL,
    "centre_id"         TEXT NOT NULL,
    "farmer_id"         TEXT NOT NULL,
    "token_id"          TEXT NOT NULL,
    "queue_date"        DATE NOT NULL,
    "queue_position"    INTEGER NOT NULL,
    "arrival_status"    "ArrivalStatus" NOT NULL DEFAULT 'NOT_ARRIVED',
    "queue_status"      "QueueStatus" NOT NULL DEFAULT 'WAITING',
    "arrival_time"      TIMESTAMP(3),
    "service_start_time" TIMESTAMP(3),
    "service_end_time"  TIMESTAMP(3),
    "created_at"        TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at"        TIMESTAMP(3) NOT NULL,
    CONSTRAINT "queue_records_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "queue_records_token_id_key" UNIQUE ("token_id"),
    CONSTRAINT "queue_records_centre_id_fkey"
        FOREIGN KEY ("centre_id") REFERENCES "procurement_centres"("id"),
    CONSTRAINT "queue_records_farmer_id_fkey"
        FOREIGN KEY ("farmer_id") REFERENCES "farmers"("id"),
    CONSTRAINT "queue_records_token_id_fkey"
        FOREIGN KEY ("token_id") REFERENCES "tokens"("id")
);

CREATE INDEX "queue_records_centre_id_queue_date_idx" ON "queue_records"("centre_id", "queue_date");

-- ── Procurement Transactions ──────────────────────────────────

CREATE TABLE "procurement_transactions" (
    "id"                 TEXT NOT NULL,
    "farmer_id"          TEXT NOT NULL,
    "centre_id"          TEXT NOT NULL,
    "schedule_id"        TEXT NOT NULL,
    "token_id"           TEXT,
    "crop_id"            TEXT NOT NULL,
    "procurement_date"   DATE NOT NULL,
    "quantity_mt"        DECIMAL(10,4) NOT NULL,
    "transaction_status" "TransactionStatus" NOT NULL DEFAULT 'PENDING',
    "completed_at"       TIMESTAMP(3),
    "created_at"         TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at"         TIMESTAMP(3) NOT NULL,
    CONSTRAINT "procurement_transactions_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "procurement_transactions_token_id_key" UNIQUE ("token_id"),
    CONSTRAINT "procurement_transactions_farmer_id_fkey"
        FOREIGN KEY ("farmer_id") REFERENCES "farmers"("id"),
    CONSTRAINT "procurement_transactions_centre_id_fkey"
        FOREIGN KEY ("centre_id") REFERENCES "procurement_centres"("id"),
    CONSTRAINT "procurement_transactions_schedule_id_fkey"
        FOREIGN KEY ("schedule_id") REFERENCES "procurement_schedules"("id"),
    CONSTRAINT "procurement_transactions_token_id_fkey"
        FOREIGN KEY ("token_id") REFERENCES "tokens"("id"),
    CONSTRAINT "procurement_transactions_crop_id_fkey"
        FOREIGN KEY ("crop_id") REFERENCES "farmer_crop_records"("id")
);

CREATE INDEX "procurement_transactions_centre_id_procurement_date_idx"
    ON "procurement_transactions"("centre_id", "procurement_date");
CREATE INDEX "procurement_transactions_farmer_id_idx"
    ON "procurement_transactions"("farmer_id");

-- ── Notifications ─────────────────────────────────────────────

CREATE TABLE "notifications" (
    "id"                TEXT NOT NULL,
    "farmer_id"         TEXT NOT NULL,
    "title"             TEXT NOT NULL,
    "message"           TEXT NOT NULL,
    "notification_type" "NotificationType" NOT NULL,
    "is_read"           BOOLEAN NOT NULL DEFAULT false,
    "created_at"        TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "notifications_farmer_id_fkey"
        FOREIGN KEY ("farmer_id") REFERENCES "farmers"("id") ON DELETE CASCADE
);

CREATE INDEX "notifications_farmer_id_idx" ON "notifications"("farmer_id");

-- ── Users / Operators ─────────────────────────────────────────
-- Foundation for Sprint 6 auth. NOT implementing auth here.

CREATE TABLE "users" (
    "id"            TEXT NOT NULL,
    "name"          TEXT NOT NULL,
    "mobile_number" TEXT,
    "email"         TEXT,
    "role"          "UserRole" NOT NULL,
    "centre_id"     TEXT,
    "status"        "UserStatus" NOT NULL DEFAULT 'ACTIVE',
    "created_at"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at"    TIMESTAMP(3) NOT NULL,
    CONSTRAINT "users_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "users_centre_id_fkey"
        FOREIGN KEY ("centre_id") REFERENCES "procurement_centres"("id")
);

CREATE UNIQUE INDEX "users_mobile_number_key" ON "users"("mobile_number") WHERE "mobile_number" IS NOT NULL;
CREATE UNIQUE INDEX "users_email_key"         ON "users"("email") WHERE "email" IS NOT NULL;

-- ── Audit Logs ────────────────────────────────────────────────

CREATE TABLE "audit_logs" (
    "id"          TEXT NOT NULL,
    "user_id"     TEXT,
    "action"      TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "entity_id"   TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "created_at"  TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "audit_logs_user_id_fkey"
        FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL
);

CREATE INDEX "audit_logs_entity_type_entity_id_idx" ON "audit_logs"("entity_type", "entity_id");
CREATE INDEX "audit_logs_user_id_idx"               ON "audit_logs"("user_id");
