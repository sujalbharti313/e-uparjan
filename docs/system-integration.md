# System Integration — e-Uparjan Sprint 8

> **Complete end-to-end integration of all Sprints 1–8 into one coherent working prototype.**

---

## 1. Complete System Architecture

```
┌──────────────────────────────────────────────────────────┐
│                      FRONTEND (React)                     │
│                                                           │
│  Farmer Dashboard  Government Dashboard  Centre Dashboard │
│  /farmer/*         /admin/*              /centre/*        │
│                                                           │
│  src/services/api/       ← centralized API client        │
│  src/hooks/useLiveData   ← live data hooks               │
│  src/hooks/useRegistrationSubmit  ← registration hook   │
└──────────────────────────┬───────────────────────────────┘
                            │ HTTP REST / JSON
                            ▼
┌──────────────────────────────────────────────────────────┐
│                   FASTAPI BACKEND                         │
│                                                           │
│  /api/v1/registrations  → Sprint 8 registration route   │
│  /api/v1/farmers        → Sprint 6 farmer CRUD          │
│  /api/v1/centres        → Sprint 6 centre CRUD          │
│  /api/v1/schedules      → Sprint 6 schedule CRUD        │
│  /api/v1/tokens         → Sprint 6 token CRUD           │
│  /api/v1/queue          → Sprint 6 queue CRUD           │
│  /api/v1/procurement    → Sprint 6 transaction CRUD     │
│  /api/v1/notifications  → Sprint 6 notifications        │
│  /api/v1/dashboard/*    → Sprint 6 aggregated summaries │
│  /api/v1/ai/scheduling  → Sprint 7 AI engine endpoints  │
│  /api/v1/workflow/*     → Sprint 8 lifecycle routes     │
└──────────────────────────┬───────────────────────────────┘
               ┌───────────┼────────────┐
               ▼           ▼            ▼
        Farmer        Scheduling    Centre
        Service       Service       Service
               └───────────┼────────────┘
                            ▼
┌──────────────────────────────────────────────────────────┐
│              AI DECISION SUPPORT ENGINE                   │
│                                                           │
│  config.py          → configurable weights               │
│  constraints.py     → hard constraint evaluation         │
│  scoring.py         → 4-component normalised scoring     │
│  candidate_generator.py → generate + evaluate candidates │
│  recommendation.py  → rank + explain                     │
│  scheduler.py       → DB data retrieval + simulation     │
│                       + acceptance + capacity update     │
└──────────────────────────┬───────────────────────────────┘
                            ▼
┌──────────────────────────────────────────────────────────┐
│                   POSTGRESQL DATABASE                     │
│             (Schema: Sprint 5 — Prisma)                  │
│             (ORM: Sprint 6 — SQLAlchemy)                 │
└──────────────────────────────────────────────────────────┘
```

---

## 2. End-to-End Workflow

```
FARMER REGISTRATION (Sprint 1 frontend → Sprint 8 API)
  Farmer submits Step 5 Declaration
        ↓
  POST /api/v1/registrations
        ↓
  farmer_service.create_farmer()
  Creates: Farmer + LandRecord + CropRecord + PreferredCentres
  Creates: Registration notification
  Creates: Audit log
        ↓
  Returns: { registration_id, full_name, district }
        ↓
  SuccessPage displays registration_id
```

---

## 3. AI Scheduling Workflow

```
SIMULATION (read-only, safe)
  POST /api/v1/ai/scheduling/simulate
        ↓
  scheduler.run_simulation()
        ↓
  _build_request() → loads farmer, crop, prefs, capacity from DB
        ↓
  generate_and_evaluate_candidates() → hard constraints + scoring
        ↓
  produce_recommendation() → ranking + explanation
        ↓
  Returns: { recommendation, candidate_analysis, rejected_candidates }
  ⚠️ NO database changes

ACCEPTANCE (commits to DB)
  POST /api/v1/workflow/accept-recommendation
        ↓
  scheduler.accept_recommendation()  ← re-runs AI engine fresh
        ↓
  Re-checks current capacity (handles stale recommendation scenario)
        ↓
  Creates: ProcurementSchedule (assignment_source=AI)
  Updates: ProcurementCapacity (allocated, remaining, status)
  Creates: Farmer notification ("Schedule Assigned")
  Creates: Audit log ("AI_SCHEDULE_ASSIGNED")
        ↓
  Returns: schedule_id, centre_name, dates, score, confidence

REJECTION
  POST /api/v1/workflow/reject-recommendation
        ↓
  Creates: Audit log only
  ⚠️ NO schedule created
```

---

## 4. Procurement Workflow

```
Token Generation
  POST /api/v1/workflow/generate-token/{schedule_id}
  Requires schedule_status = ASSIGNED
  Creates: Token (GENERATED)
  Creates: Notification ("Token Generated")
  Creates: Audit log

Farmer Arrival
  POST /api/v1/workflow/mark-arrived/{token_id}
  Token: GENERATED → WAITING
  Creates: QueueRecord (ARRIVED, WAITING, queue_position assigned)
  Creates: Audit log

Token Called
  POST /api/v1/workflow/call-token/{token_id}
  Token: WAITING → CALLED

Procurement Started
  POST /api/v1/workflow/start-procurement
  Token: CALLED → IN_PROGRESS
  Creates: ProcurementTransaction (IN_PROGRESS)
  Queue: → IN_SERVICE

Procurement Completed  ← atomic transaction
  POST /api/v1/workflow/complete-procurement
  Token: → COMPLETED
  Transaction: → COMPLETED (stores actual quantity)
  Schedule: → COMPLETED
  Queue: → COMPLETED
  Capacity: utilized_capacity updated, capacity_status recalculated
  Creates: Notification ("Procurement Completed")
  Creates: Audit log
```

---

## 5. Cross-Dashboard Consistency

All three dashboards read from the **same backend/database**:

| Data | Government `/admin` | Farmer `/farmer` | Centre `/centre` |
|------|---------------------|------------------|------------------|
| Farmer count | `GET /dashboard/government/summary` | — | — |
| Schedule | `GET /schedules` | `GET /dashboard/farmer/{id}` | `GET /dashboard/centre/{id}/summary` |
| Capacity | `GET /centres/{id}/capacity` | — | `GET /dashboard/centre/{id}/summary` |
| Token | `GET /tokens` | `GET /workflow/farmer-lifecycle/{id}` | `GET /centres/{id}/queue` |
| Procurement | `GET /procurement` | `GET /workflow/farmer-lifecycle/{id}` | `GET /centres/{id}/queue` |

---

## 6. Capacity Safety

Before every acceptance, the AI engine **re-runs fresh** with current DB capacity data. This protects against the stale recommendation scenario:

1. AI recommends Centre A with 100 remaining.
2. Another farmer is assigned → 30 remaining.
3. Government tries to accept old recommendation for 50 MT.
4. Engine re-checks: 30 < 50 → `ValidationError: No feasible recommendation`.
5. Government is asked to generate a fresh recommendation.

---

## 7. State Transition Rules

### Token
```
GENERATED → WAITING → CALLED → IN_PROGRESS → COMPLETED
GENERATED/WAITING → EXPIRED
```
Invalid transitions (e.g., COMPLETED → GENERATED) return HTTP 400.

### Procurement Transaction
```
PENDING → IN_PROGRESS → COMPLETED
PENDING/IN_PROGRESS → CANCELLED
```
Invalid transitions return HTTP 400.

---

## 8. Sprint 8 New Files

### Backend
| File | Purpose |
|------|---------|
| `app/api/routes/workflow.py` | 8 lifecycle endpoints (accept, reject, token, arrival, call, start, complete, lifecycle) |
| `app/api/routes/registrations.py` | `POST /registrations` — called by frontend wizard |
| `tests/test_integration.py` | 16 end-to-end integration tests |

### Frontend
| File | Purpose |
|------|---------|
| `src/services/api/workflow.ts` | Workflow API client |
| `src/services/api/ai.ts` | AI engine API client |
| `src/hooks/useLiveData.ts` | Live data hooks for all 3 dashboards |
| `src/hooks/useRegistrationSubmit.ts` | Wizard submission hook (API + fallback) |

---

## 9. Running the Complete System

```bash
# 1. Database (Sprint 5)
cd server && npm install
cp .env.example .env  # set DATABASE_URL
npm run db:migrate && npm run db:seed

# 2. Backend (Sprint 6–8)
cd backend && python -m venv .venv && .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env  # set DATABASE_URL + CORS_ORIGINS
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

# 3. Frontend (Sprints 1–8)
cd <project-root>
cp .env.example .env.local  # set VITE_API_URL=http://localhost:8000/api/v1
npm run dev

# 4. Run integration tests
cd backend && pytest tests/test_integration.py -v
```

---

## 10. Business Rules Preserved

| Rule | Sprint 8 Status |
|------|----------------|
| Productivity norms: read-only | ✅ Never modified anywhere |
| 5 preferred centres preserved | ✅ Stored, read by AI engine |
| No slot-booking race | ✅ AI engine assigns automatically |
| Capacity never negative | ✅ `max(0, remaining - qty)` enforced |
| Primary + 2 buffer days | ✅ Stored in every schedule |
| State transitions validated | ✅ Enforced server-side |
| Atomic operations | ✅ DB transactions in scheduler.py + workflow.py |
| No external AI API | ✅ All local, deterministic |
| No fake ML | ✅ Explainable weighted scoring |

---

## 11. Error Handling

| Error | HTTP | Behaviour |
|-------|------|-----------|
| Farmer not found | 404 | Clear message |
| Centre not found | 404 | Clear message |
| No preferred centres | 422 | "No preferred centres" message |
| No feasible centre | 422 | Full explanation returned |
| Capacity changed | 422 | "Please generate fresh recommendation" |
| Schedule already exists | 422 | Idempotency protection |
| Invalid token transition | 400 | State machine error |
| Invalid procurement transition | 400 | State machine error |
| Backend unavailable (frontend) | — | Graceful fallback to mock data |
