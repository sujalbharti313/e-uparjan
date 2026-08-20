# Database Schema — e-Uparjan
## AI-Based Intelligent Procurement Scheduling Decision Support System

**Sprint 5 — Database Foundation & Data Model**  
**Database:** PostgreSQL  
**ORM:** Prisma 5  
**Location:** `server/prisma/schema.prisma`

---

## Architecture

```
Farmer Registration UI  (Sprint 1)
Government Dashboard    (Sprint 2)
Centre Dashboard        (Sprint 3)
Farmer Dashboard        (Sprint 4)
         ↓
   Backend API          (Sprint 6 — future)
         ↓
   This Database        (Sprint 5 — this sprint)
         ↓
   AI Scheduling Engine (Sprint 7 — future)
```

The frontend does **not** communicate directly with the database. All access goes through the Backend API layer (Sprint 6).

---

## Tables

### 1. `farmers`
Primary farmer identity record created during Kisan Panjiyan registration.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | TEXT | PK | CUID primary key |
| `registration_id` | TEXT | UNIQUE, NOT NULL | e.g. `EU-2025-A4X9KP` |
| `full_name` | TEXT | NOT NULL | Farmer's full name |
| `father_name` | TEXT | NOT NULL | Father's / husband's name |
| `gender` | ENUM | NOT NULL | MALE / FEMALE / OTHER |
| `date_of_birth` | TIMESTAMP | NOT NULL | Must be ≥ 18 years |
| `mobile_number` | TEXT | UNIQUE, NOT NULL | 10-digit Aadhaar-linked mobile |
| `aadhaar_hash` | TEXT | NULLABLE | Hash only — raw Aadhaar never stored |
| `district` | TEXT | NOT NULL | MP district |
| `tehsil` | TEXT | NOT NULL | Tehsil |
| `village` | TEXT | NOT NULL | Village |
| `address` | TEXT | NOT NULL | Full residential address |
| `registration_date` | TIMESTAMP | DEFAULT NOW() | Date of registration |
| `registration_status` | ENUM | DEFAULT PENDING | PENDING / UNDER_REVIEW / APPROVED / REJECTED |
| `created_at` | TIMESTAMP | NOT NULL | |
| `updated_at` | TIMESTAMP | NOT NULL | Auto-updated |

**Indexes:** `registration_id`, `mobile_number`, `district`

---

### 2. `farmer_land_records`
Agricultural land details linked to a farmer (Khasra/Revenue records).

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | TEXT | PK | |
| `farmer_id` | TEXT | FK → farmers.id, CASCADE | |
| `survey_number` | TEXT | NOT NULL | Khasra/Survey number |
| `land_area` | DECIMAL | NOT NULL | In hectares |
| `land_unit` | TEXT | DEFAULT 'HECTARES' | |
| `ownership_type` | ENUM | NOT NULL | SELF_OWNED / LEASED / SHARED |
| `irrigation_type` | ENUM | NOT NULL | RAINFED / CANAL / BOREWELL / DRIP / SPRINKLER |
| `district` | TEXT | NOT NULL | Land location district |
| `tehsil` | TEXT | NOT NULL | |
| `village` | TEXT | NOT NULL | |

**Relationship:** Many-to-one with `farmers`

---

### 3. `farmer_crop_records`
Crop declared by the farmer for MSP procurement.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | TEXT | PK | |
| `farmer_id` | TEXT | FK → farmers.id | |
| `crop_name` | TEXT | NOT NULL | e.g. Wheat, Paddy |
| `season` | ENUM | NOT NULL | KHARIF / RABI / ZAID |
| `cultivated_area` | DECIMAL | NOT NULL | Hectares |
| `estimated_quantity` | DECIMAL | NOT NULL | Metric tonnes |
| `productivity_norm_reference` | TEXT | NULLABLE | **READ-ONLY** — Official GOI MSP reference code |

> ⚠️ **`productivity_norm_reference`** stores the reference to the Government of India's officially declared productivity norm. This field must **never** be modified by application logic, AI, or operators after initial entry.

---

### 4. `procurement_centres`
Government MSP Procurement Centres.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | TEXT | PK | |
| `centre_code` | TEXT | UNIQUE, NOT NULL | e.g. `MP-WHT-001` |
| `centre_name` | TEXT | NOT NULL | Official centre name |
| `district` | TEXT | NOT NULL | |
| `tehsil` | TEXT | NOT NULL | |
| `address` | TEXT | NOT NULL | |
| `latitude` | DECIMAL | NULLABLE | For future mapping |
| `longitude` | DECIMAL | NULLABLE | |
| `contact_number` | TEXT | NULLABLE | |
| `operational_status` | ENUM | DEFAULT ACTIVE | ACTIVE / INACTIVE / MAINTENANCE / CLOSED |

---

### 5. `farmer_preferred_centres`
**Critical AI input** — the 5 ordered procurement centre preferences captured during Kisan Panjiyan.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | TEXT | PK | |
| `farmer_id` | TEXT | FK → farmers.id, CASCADE | |
| `centre_id` | TEXT | FK → procurement_centres.id | |
| `priority` | INTEGER | CHECK (1–5) | 1 = most preferred |

**Unique constraints:**
- `(farmer_id, priority)` — no duplicate priorities per farmer
- `(farmer_id, centre_id)` — no duplicate centre selections per farmer

> This table is the primary input for the future AI scheduling engine.

---

### 6. `procurement_capacity`
Daily operational capacity for each centre. Used by the scheduling engine.

| Column | Type | Description |
|--------|------|-------------|
| `centre_id` | TEXT | FK → procurement_centres.id |
| `date` | DATE | Specific procurement date |
| `total_capacity` | INTEGER | In trolleys |
| `reserved_capacity` | INTEGER | Reserved but not yet allocated |
| `allocated_capacity` | INTEGER | Allocated to scheduled farmers |
| `utilized_capacity` | INTEGER | Actually used on the day |
| `remaining_capacity` | INTEGER | Total minus allocated |
| `capacity_status` | ENUM | NORMAL / MODERATE / HIGH_LOAD / CRITICAL |

**Unique:** `(centre_id, date)`

---

### 7. `procurement_schedules`
The assigned procurement schedule including primary date + 2-day buffer window.

| Column | Type | Description |
|--------|------|-------------|
| `farmer_id` | TEXT | FK → farmers.id |
| `centre_id` | TEXT | FK → procurement_centres.id |
| `crop_id` | TEXT | FK → farmer_crop_records.id |
| `primary_date` | DATE | Assigned procurement date |
| `reporting_start_time` | TEXT | e.g. "09:00" |
| `reporting_end_time` | TEXT | e.g. "12:00" |
| `buffer_day_1` | DATE | First buffer day |
| `buffer_day_2` | DATE | Second buffer day |
| `current_window` | ENUM | PRIMARY / BUFFER_1 / BUFFER_2 / COMPLETED |
| `schedule_status` | ENUM | PENDING / ASSIGNED / IN_PROGRESS / COMPLETED / CANCELLED |
| `assignment_source` | ENUM | MANUAL / SYSTEM / **AI** (future) |

---

### 8. `tokens`
Procurement tokens assigned to farmers.

| Column | Type | Description |
|--------|------|-------------|
| `token_number` | TEXT | UNIQUE — e.g. `TKN-0042` |
| `farmer_id` | TEXT | FK → farmers.id |
| `schedule_id` | TEXT | FK → procurement_schedules.id |
| `centre_id` | TEXT | FK → procurement_centres.id |
| `token_date` | DATE | Procurement date |
| `token_status` | ENUM | GENERATED / WAITING / CALLED / IN_PROGRESS / COMPLETED / EXPIRED |
| `queue_position` | INTEGER | Position in the day's queue |
| `issued_at` | TIMESTAMP | When the token was generated |
| `called_at` | TIMESTAMP | When the token was called |
| `completed_at` | TIMESTAMP | When procurement completed |

---

### 9. `queue_records`
Tracks farmer arrival and queue progression at the centre on procurement day.

| Column | Type | Description |
|--------|------|-------------|
| `centre_id` | TEXT | FK → procurement_centres.id |
| `farmer_id` | TEXT | FK → farmers.id |
| `token_id` | TEXT | UNIQUE FK → tokens.id |
| `queue_date` | DATE | |
| `queue_position` | INTEGER | |
| `arrival_status` | ENUM | NOT_ARRIVED / ARRIVED |
| `queue_status` | ENUM | WAITING / IN_SERVICE / COMPLETED / CANCELLED |
| `arrival_time` | TIMESTAMP | When farmer arrived |
| `service_start_time` | TIMESTAMP | When procurement started |
| `service_end_time` | TIMESTAMP | When procurement finished |

---

### 10. `procurement_transactions`
The actual procurement event — crop sold at MSP.

| Column | Type | Description |
|--------|------|-------------|
| `farmer_id` | TEXT | FK → farmers.id |
| `centre_id` | TEXT | FK → procurement_centres.id |
| `schedule_id` | TEXT | FK → procurement_schedules.id |
| `token_id` | TEXT | UNIQUE FK → tokens.id |
| `crop_id` | TEXT | FK → farmer_crop_records.id |
| `procurement_date` | DATE | |
| `quantity_mt` | DECIMAL | Metric tonnes procured |
| `transaction_status` | ENUM | PENDING / IN_PROGRESS / COMPLETED / CANCELLED |
| `completed_at` | TIMESTAMP | |

---

### 11. `notifications`
Farmer-facing notifications generated by the system.

| Column | Type | Description |
|--------|------|-------------|
| `farmer_id` | TEXT | FK → farmers.id, CASCADE |
| `title` | TEXT | Short notification title |
| `message` | TEXT | Full message |
| `notification_type` | ENUM | REGISTRATION / SCHEDULE / TOKEN / PROCUREMENT / CAPACITY / SYSTEM |
| `is_read` | BOOLEAN | DEFAULT false |
| `created_at` | TIMESTAMP | |

---

### 12. `users`
System users — foundation for Sprint 6 authentication.

| Column | Type | Description |
|--------|------|-------------|
| `name` | TEXT | Full name |
| `mobile_number` | TEXT | UNIQUE (nullable) |
| `email` | TEXT | UNIQUE (nullable) |
| `role` | ENUM | FARMER / CENTRE_OPERATOR / DISTRICT_OFFICER / STATE_ADMIN / SYSTEM_ADMIN |
| `centre_id` | TEXT | FK → procurement_centres.id (for CENTRE_OPERATOR) |
| `status` | ENUM | ACTIVE / INACTIVE / SUSPENDED |

> Full password hashing and JWT auth will be added in Sprint 6.

---

### 13. `audit_logs`
Immutable audit trail. Records are never updated or deleted.

| Column | Type | Description |
|--------|------|-------------|
| `user_id` | TEXT | FK → users.id (SET NULL on delete) |
| `action` | TEXT | e.g. FARMER_REGISTERED, SCHEDULE_ASSIGNED |
| `entity_type` | TEXT | e.g. FARMER, SCHEDULE, TOKEN |
| `entity_id` | TEXT | ID of the affected record |
| `description` | TEXT | Human-readable description |
| `created_at` | TIMESTAMP | Immutable |

---

## Entity Relationships

```
farmers
  │── farmer_land_records         (1:N)
  │── farmer_crop_records         (1:N)
  │── farmer_preferred_centres ──→ procurement_centres
  │── procurement_schedules ─────→ procurement_centres
  │                         ────→ farmer_crop_records
  │── tokens ─────────────────→ procurement_schedules
  │                         ──→ procurement_centres
  │── queue_records ──────────→ procurement_centres
  │                         ──→ tokens
  │── procurement_transactions → procurement_centres
  │                           → procurement_schedules
  │                           → tokens
  │                           → farmer_crop_records
  └── notifications

procurement_centres
  │── procurement_capacity        (1:N per date)
  └── users (CENTRE_OPERATOR)     (1:N)
```

---

## Indexes Summary

| Table | Indexed Columns | Purpose |
|-------|----------------|---------|
| farmers | registration_id | Fast lookup by reg. ID |
| farmers | mobile_number | Login / OTP |
| farmers | district | District-wise reports |
| procurement_centres | centre_code | Unique centre lookup |
| farmer_preferred_centres | farmer_id, centre_id | AI scheduling input |
| procurement_capacity | centre_id + date | Scheduling engine query |
| procurement_schedules | farmer_id | Farmer schedule lookup |
| procurement_schedules | centre_id + primary_date | Centre load analysis |
| tokens | token_number | Token lookup |
| tokens | centre_id + token_date | Daily token list |
| queue_records | centre_id + queue_date | Daily queue view |
| procurement_transactions | centre_id + date | Daily procurement report |
| notifications | farmer_id | Farmer notification feed |
| audit_logs | entity_type + entity_id | Audit trail lookup |

---

## Status Values

| Field | Values |
|-------|--------|
| `registration_status` | PENDING → UNDER_REVIEW → APPROVED / REJECTED |
| `schedule_status` | PENDING → ASSIGNED → IN_PROGRESS → COMPLETED / CANCELLED |
| `token_status` | GENERATED → WAITING → CALLED → IN_PROGRESS → COMPLETED / EXPIRED |
| `arrival_status` | NOT_ARRIVED → ARRIVED |
| `queue_status` | WAITING → IN_SERVICE → COMPLETED / CANCELLED |
| `transaction_status` | PENDING → IN_PROGRESS → COMPLETED / CANCELLED |
| `capacity_status` | NORMAL (0–50%) / MODERATE (51–75%) / HIGH_LOAD (76–90%) / CRITICAL (91–100%) |

---

## Getting Started

```bash
# 1. Install dependencies
cd server
npm install

# 2. Setup environment
cp .env.example .env
# Edit .env with your PostgreSQL credentials

# 3. Create PostgreSQL database
# psql -U postgres -c "CREATE DATABASE euparjan_db;"

# 4. Run migrations
npm run db:migrate

# 5. Seed demonstration data
npm run db:seed

# 6. Explore data (opens browser UI)
npm run db:studio
```

---

## Security Notes

- Raw Aadhaar numbers are **never stored**. Only a one-way hash (`aadhaar_hash`) is stored.
- Database credentials are stored only in `.env` — never committed to version control.
- The government-defined productivity norm (`productivity_norm_reference`) is a read-only reference field.
- All writes will use parameterized queries via Prisma (no SQL injection risk).
- Full authentication and authorization will be added in Sprint 6.
