# Backend Architecture — e-Uparjan Sprint 6

## Overview

```
┌─────────────────────────────────────────────┐
│              FRONTEND (React)               │
│  Farmer / Government / Centre Dashboards    │
│  src/services/api/  ←─ API client layer     │
└──────────────────┬──────────────────────────┘
                   │ HTTP REST (JSON)
                   ▼
┌─────────────────────────────────────────────┐
│           FASTAPI BACKEND                   │
│  backend/app/                               │
│  ├── api/routes/     ← HTTP route handlers  │
│  ├── services/       ← Business logic       │
│  ├── repositories/   ← Database queries     │
│  ├── models/         ← SQLAlchemy ORM       │
│  ├── schemas/        ← Pydantic I/O         │
│  └── config/         ← Settings             │
└──────────────────┬──────────────────────────┘
                   │ SQLAlchemy
                   ▼
┌─────────────────────────────────────────────┐
│           POSTGRESQL DATABASE               │
│  (Schema defined in Sprint 5 — Prisma)      │
└─────────────────────────────────────────────┘
                   │ Future Sprint 7
                   ▼
┌─────────────────────────────────────────────┐
│        AI SCHEDULING ENGINE                 │
│  (NOT implemented — Sprint 7 integration)   │
└─────────────────────────────────────────────┘
```

---

## Directory Structure

```
backend/
├── app/
│   ├── main.py              FastAPI app, CORS, routers, startup
│   ├── config/
│   │   └── settings.py      Pydantic settings (DATABASE_URL, CORS, etc.)
│   ├── database/
│   │   └── connection.py    SQLAlchemy engine, session, health check
│   ├── models/
│   │   ├── enums.py         All enums + state transition maps
│   │   └── orm.py           SQLAlchemy ORM models (13 tables)
│   ├── schemas/
│   │   ├── common.py        APIResponse, PaginatedResponse
│   │   ├── farmer.py        Farmer, Land, Crop, Preferred Centre schemas
│   │   ├── centre.py        Centre, Capacity schemas
│   │   ├── schedule.py      Schedule, Token, Queue, Transaction, Notification
│   │   └── dashboard.py     Government / Centre / Farmer dashboard schemas
│   ├── repositories/
│   │   ├── farmer_repo.py   All farmer database queries
│   │   ├── centre_repo.py   Centre + capacity queries
│   │   └── schedule_repo.py Schedule, Token, Queue, Transaction, Notification
│   ├── services/
│   │   ├── farmer_service.py    Farmer registration + preference business logic
│   │   ├── schedule_service.py  Token transitions, queue, procurement workflow
│   │   └── dashboard_service.py Dashboard aggregation queries
│   ├── api/
│   │   └── routes/
│   │       ├── health.py        GET /api/v1/health
│   │       ├── farmers.py       Farmer CRUD + preferred centres
│   │       ├── centres.py       Centre CRUD + capacity
│   │       ├── schedules.py     Schedules + Tokens + Queue + Procurement
│   │       ├── notifications.py Notification CRUD
│   │       └── dashboard.py     Government + Centre + Farmer dashboards
│   └── utils/
│       ├── id_gen.py        CUID / registration ID / token number generation
│       └── exceptions.py    Custom HTTP exceptions
├── migrations/              Alembic migrations
│   ├── env.py
│   └── script.py.mako
├── tests/
│   ├── conftest.py          SQLite test DB, TestClient fixtures
│   ├── test_health.py
│   ├── test_farmers.py
│   ├── test_centres.py
│   ├── test_dashboard.py
│   └── test_tokens.py
├── alembic.ini
├── requirements.txt
└── .env.example
```

---

## Key Design Principles

| Principle | Implementation |
|-----------|---------------|
| Routes → Services → Repositories | Strictly enforced. No DB queries in routes. |
| Government productivity norms | `productivity_norm_reference` is read-only. Set once, never modified. |
| State transition validation | `VALID_TOKEN_TRANSITIONS` and `VALID_PROCUREMENT_TRANSITIONS` enforced in services. |
| No AI in Sprint 6 | `AssignmentSource.AI` exists in schema but is never invoked. |
| No real auth | Users table exists as foundation. Auth added in Sprint 8. |
| Consistent API responses | `APIResponse[T]` and `PaginatedResponse[T]` everywhere. |
| CORS configured | Via `CORS_ORIGINS` env variable. Frontend origins allowed. |
| Secrets via env | `DATABASE_URL` never hardcoded. |

---

## State Transitions

### Token
```
GENERATED → WAITING → CALLED → IN_PROGRESS → COMPLETED
GENERATED → EXPIRED
WAITING   → EXPIRED
```

### Procurement Transaction
```
PENDING → IN_PROGRESS → COMPLETED
PENDING → CANCELLED
IN_PROGRESS → CANCELLED
```

---

## Running the Backend

```bash
cd backend

# Create virtual environment
python -m venv .venv
.venv\Scripts\activate        # Windows
# source .venv/bin/activate   # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your PostgreSQL credentials

# Run migrations (uses Sprint 5 Prisma schema — tables already exist)
# If starting fresh, Prisma created the tables. Alembic is for future changes.

# Start server
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

# API docs: http://localhost:8000/docs
# Health:   http://localhost:8000/api/v1/health
```

---

## Running Tests

```bash
cd backend
pip install -r requirements.txt
pytest tests/ -v
# Uses SQLite in-memory — no real database needed for tests
```

---

## Future AI Integration Point (Sprint 7)

The scheduling service has a natural integration point for the AI engine:

```python
# backend/app/services/schedule_service.py
# Future Sprint 7 hook:

def create_ai_schedule(db: Session, farmer_id: str):
    # 1. Load farmer + preferences from DB
    # 2. Load centre capacities
    # 3. Call AI engine:
    #    result = ai_engine.recommend_schedule(farmer, preferences, capacities)
    # 4. Store result as ProcurementSchedule with assignment_source=AI
    # 5. Return schedule
    pass
```

The `assignment_source` field in `procurement_schedules` already supports `AI` as a value, so no schema change is needed in Sprint 7.
