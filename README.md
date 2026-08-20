# e-Uparjan Portal
## AI-Based Intelligent Procurement Scheduling & Capacity Optimization Decision Support System

**Government of Madhya Pradesh — Department of Agriculture & Farmers Welfare**

> Full-stack government enterprise system built across 8 sprints — from farmer registration to AI-powered procurement scheduling and completion.

---

## 🔗 Quick Links

| Portal | URL |
|--------|-----|
| 🏠 Landing Page | `http://localhost:5173/` |
| 👨‍🌾 Farmer Registration | `http://localhost:5173/register` |
| 👨‍🌾 Farmer Dashboard | `http://localhost:5173/farmer` |
| 🏛️ Government Admin Dashboard | `http://localhost:5173/admin` |
| 🏪 Procurement Centre Dashboard | `http://localhost:5173/centre` |
| 🎯 Full System Demo | `http://localhost:5173/demo` |

---

## Project Overview

e-Uparjan is an AI-enabled digital platform for farmer registration and intelligent procurement scheduling under the Minimum Support Price (MSP) scheme of Madhya Pradesh. The system covers the complete lifecycle — from **Kisan Panjiyan (farmer registration)** to **procurement completion** — with a deterministic, explainable AI scheduling engine at its core.

### Key Capabilities
- 5-step farmer registration wizard (Kisan Panjiyan)
- Farmer preference-based procurement centre selection
- AI decision-support scheduling engine (multi-criteria scoring)
- Government admin dashboard with scheduling simulation
- Procurement centre queue and token management
- Farmer portal with real-time schedule and token tracking
- FastAPI backend with full REST API
- PostgreSQL database with Prisma ORM
- End-to-end integration with workflow lifecycle management

---

## Sprint Summary

### Sprint 1 — Enhanced Farmer Registration
**Type:** Frontend only

The complete **Kisan Panjiyan (Farmer Registration)** module — a 5-step wizard for farmers to register personal, land, crop, preferred centres, and declaration details.

**New Feature: Preferred Procurement Centres (Step 4)**
- Farmer selects up to 5 preferred procurement centres in priority order
- Priority 1 is mandatory; Priorities 2–5 are optional
- No duplicate selections allowed
- Centre capacity and operational months shown on selection
- This preference data feeds directly into the AI scheduling engine

**Pages:** Landing, Login, Help, Contact, Registration (5 steps), Success, Privacy, Terms, Disclaimer, Accessibility

---

### Sprint 2A — Government Admin Dashboard
**Type:** Frontend only

Admin portal for government officers managing the procurement season.

**Features:**
- KPI cards (registered farmers, scheduled, completed, pending)
- Centre overview table with capacity utilization
- Farmer overview table
- System status monitoring
- Sidebar navigation with role-based sections

---

### Sprint 2B — Scheduling, Schedule & Token Monitoring
**Type:** Frontend only

Advanced admin tools for procurement scheduling management.

**Features:**
- AI scheduling simulation page — trigger and observe the scheduling engine
- Schedule table with filters (status, district, centre, date)
- Schedule detail panel with full farmer and centre info
- Token monitoring dashboard with live queue stats
- AI workflow visualization (step-by-step processing view)

---

### Sprint 3A — Procurement Centre Dashboard
**Type:** Frontend only

Centre operator portal for the day-to-day procurement operations.

**Features:**
- Centre KPI cards (capacity, today's schedule, queue depth)
- Centre information card with operational status
- Notifications panel with alert categorization

---

### Sprint 3B + 3C — Queue Management & Procurement Workflow
**Type:** Frontend only

Full operational workflow for procurement centre operators.

**Features:**
- Queue management with state transitions (Arrived → Waiting → Called → In Progress → Completed)
- Token calling interface (call next, recall, skip)
- Procurement workflow page with detailed transaction tracking
- Buffer window display for rescheduling
- Centre farmers list with full schedule details
- Reports page with procurement summaries

---

### Sprint 4 — Farmer Dashboard
**Type:** Frontend only

Farmer-facing portal for tracking their registration, schedule, token, and procurement status.

**Features:**
- Registration status card with submitted details
- Preferred centres list with priority display
- Schedule card (supports "Scheduling Pending" state)
- Buffer window card with fallback dates
- Token card with queue position
- Procurement status tracker
- Notifications panel
- Help & support page

---

### Sprint 5 — Database Foundation
**Type:** Backend only

PostgreSQL database schema with 13 tables covering the complete system domain.

**Tables:**
`farmers` · `land_records` · `crop_records` · `procurement_centres` · `farmer_preferred_centres` · `procurement_capacity` · `procurement_schedules` · `tokens` · `queue_records` · `procurement_transactions` · `notifications` · `users` · `audit_logs`

**Tools:** Prisma ORM · PostgreSQL · Seed data · Migration SQL

---

### Sprint 6 — Backend API
**Type:** Backend only

FastAPI REST API with layered architecture covering all system domains.

**Routes:**
- `POST /api/v1/registrations` — Farmer registration submission
- `GET/POST /api/v1/farmers` — Farmer records management
- `GET/POST /api/v1/centres` — Procurement centre management
- `GET/POST /api/v1/schedules` — Schedule management
- `GET /api/v1/dashboard` — Admin dashboard stats
- `GET /api/v1/notifications` — Notification management

**Architecture:** Routes → Services → Repositories → Database  
**Validation:** Pydantic schemas · State machine enforcement

---

### Sprint 7 — AI Scheduling Engine
**Type:** Backend only

Deterministic, explainable multi-criteria scoring engine for procurement slot allocation.

**Scoring Components:**

| Component | Weight | Description |
|-----------|--------|-------------|
| Preference Score | 40% | Farmer's stated centre priority |
| Capacity Score | 30% | Remaining trolley capacity at centre |
| Load Balance Score | 20% | Current utilization vs. average |
| Date Suitability Score | 10% | Earliest available date preference |

**Hard Constraints (auto-reject if any fail):**
- Centre must be operationally active
- Centre must have remaining capacity > 0
- Date must be within the procurement season window
- No duplicate schedule for the same farmer in the same season

**Modes:**
- **Simulation mode** — read-only, returns ranked recommendations with explanations
- **Acceptance mode** — creates schedule, updates capacity, writes audit log

**Tests:** 33 unit tests covering all scoring components and constraint checks

---

### Sprint 8 — End-to-End Integration
**Type:** Full-stack

Complete lifecycle integration connecting frontend, backend, and AI engine.

**Backend additions:**
- `POST /api/v1/workflow/accept-recommendation` — Accept AI recommendation → create schedule
- `POST /api/v1/workflow/reject-recommendation` — Reject and trigger re-run
- `POST /api/v1/workflow/generate-token` — Generate procurement token
- `POST /api/v1/workflow/mark-arrived` — Mark farmer arrival at centre
- `POST /api/v1/workflow/call-token` — Call token to procurement counter
- `POST /api/v1/workflow/start-procurement` — Begin procurement transaction
- `POST /api/v1/workflow/complete-procurement` — Complete and close transaction
- `GET /api/v1/workflow/farmer-lifecycle/{farmer_id}` — Full farmer journey status

**Frontend additions:**
- `workflow.ts` API service — all lifecycle calls
- `ai.ts` API service — AI scheduling calls
- `useLiveData.ts` hook — polling for real-time data
- `useRegistrationSubmit.ts` hook — registration form API submission with fallback
- Step 5 Declaration now submits to `POST /api/v1/registrations` with graceful fallback

**Tests:** 16 end-to-end integration tests

**Demo Page:** `http://localhost:5173/demo` — complete 9-stage lifecycle walkthrough in one page

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI Framework |
| TypeScript | 5.5.3 | Type Safety |
| Vite | 5.3.4 | Build Tool |
| Tailwind CSS | 3.4.7 | Government Portal Styling |
| React Router DOM | 6.26.0 | Client-side Routing |
| React Hook Form | 7.52.1 | Form State Management |
| Zod | 3.23.8 | Schema Validation |
| Framer Motion | 11.3.19 | Minimal Page Transitions |
| Lucide React | 0.414.0 | Icons |

### Backend

| Technology | Purpose |
|------------|---------|
| FastAPI | REST API framework |
| SQLAlchemy | ORM |
| Pydantic | Request/response validation |
| Alembic | Database migrations |
| PostgreSQL | Primary database |
| Prisma | Schema management (Sprint 5) |
| pytest | Unit and integration testing |

---

## Getting Started

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0
- Python >= 3.11 (for backend)
- PostgreSQL (for backend)

### Frontend (All Sprints 1–8 UI)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs at `http://localhost:5173`

```bash
# Build for production
npm run build
```

### Backend (Sprints 6–8)

```bash
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Copy environment config
copy .env.example .env
# Edit .env with your DATABASE_URL

# Start the API server
uvicorn app.main:app --reload
```

Backend runs at `http://localhost:8000`  
API docs at `http://localhost:8000/docs`

### Running Backend Tests

```bash
cd backend
pytest tests/ -v
```

---

## Project Structure

```
e-uparjan-sprint1/
├── src/                          # Frontend source
│   ├── components/
│   │   ├── admin/                # Sprint 2A/2B admin components
│   │   ├── centre/               # Sprint 3A/3B/3C centre components
│   │   ├── farmer/               # Sprint 4 farmer components
│   │   ├── layouts/              # Shared layouts (Navbar, Footer)
│   │   └── ui/                   # Reusable UI components
│   ├── data/                     # Mock data for all portals
│   ├── features/
│   │   └── registration/context/ # Multi-step form state (Sprint 1)
│   ├── hooks/                    # Custom React hooks
│   ├── pages/
│   │   ├── admin/                # Sprint 2A/2B government admin pages
│   │   ├── centre/               # Sprint 3A/3B/3C centre pages
│   │   ├── farmer/               # Sprint 4 farmer pages
│   │   ├── registration/         # Sprint 1 registration wizard
│   │   └── DemoPage.tsx          # Sprint 8 full lifecycle demo
│   ├── routes/
│   │   └── AppRoutes.tsx         # All application routes
│   └── services/api/             # Sprint 8 API service layer
│
├── backend/                      # FastAPI backend (Sprints 6–8)
│   ├── app/
│   │   ├── ai/                   # Sprint 7 AI scheduling engine
│   │   ├── api/routes/           # Sprint 6/8 API routes
│   │   ├── models/               # SQLAlchemy ORM models
│   │   ├── repositories/         # Data access layer
│   │   ├── schemas/              # Pydantic schemas
│   │   └── services/             # Business logic layer
│   └── tests/                    # pytest test suite
│
├── server/                       # Sprint 5 Prisma database
│   └── prisma/
│       ├── schema.prisma         # Database schema (13 tables)
│       ├── migrations/           # SQL migration files
│       └── seed.ts               # Seed data
│
└── docs/                         # Technical documentation
    ├── ai-scheduling-engine.md
    ├── api-documentation.md
    ├── backend-architecture.md
    ├── database-schema.md
    └── system-integration.md
```

---

## All Routes

### Public Portal (Sprint 1)
| Route | Page |
|-------|------|
| `/` | Landing Page |
| `/login` | Farmer Login |
| `/register` | Registration Start |
| `/register/personal` | Step 1 — Personal Details |
| `/register/land` | Step 2 — Land Details |
| `/register/crop` | Step 3 — Crop Details |
| `/register/centers` | Step 4 — Preferred Centres |
| `/register/declaration` | Step 5 — Declaration & Submit |
| `/register/success` | Registration Successful |

### Government Admin (Sprint 2A/2B)
| Route | Page |
|-------|------|
| `/admin` | Admin Dashboard |
| `/admin/scheduling` | AI Scheduling Simulation |
| `/admin/schedule` | Schedule Management Table |
| `/admin/tokens` | Token Monitoring |

### Procurement Centre (Sprint 3A/3B/3C)
| Route | Page |
|-------|------|
| `/centre` | Centre Dashboard |
| `/centre/queue` | Queue Management |
| `/centre/tokens` | Token Calling |
| `/centre/procurement` | Procurement Workflow |
| `/centre/farmers` | Scheduled Farmers |
| `/centre/reports` | Reports |

### Farmer Portal (Sprint 4)
| Route | Page |
|-------|------|
| `/farmer` | Farmer Dashboard |
| `/farmer/registration` | Registration Details |
| `/farmer/centres` | Preferred Centres |
| `/farmer/schedule` | My Schedule |
| `/farmer/token` | My Token |
| `/farmer/procurement` | Procurement Status |
| `/farmer/notifications` | Notifications |

### Demo (Sprint 8)
| Route | Page |
|-------|------|
| `/demo` | Full lifecycle demo — 9 stages |

---

## Design Standards

The UI strictly follows Government of India / State Government portal conventions:

- White backgrounds, deep blue headers (`#1e3a8a`)
- Green primary action buttons (`#15803d`)
- Professional typography (Inter)
- No animations except minimal framer-motion fade-in transitions
- No gradients, glassmorphism, or modern startup UI patterns
- WCAG 2.1 AA accessible (labels, aria attributes, focus rings, error messages)
- Desktop-first, mobile-responsive layout

---

## Documentation

All technical documentation is in the `/docs` folder:

| Document | Contents |
|----------|----------|
| `ai-scheduling-engine.md` | AI scoring algorithm, weights, constraints, examples |
| `api-documentation.md` | Full REST API reference with request/response schemas |
| `backend-architecture.md` | System architecture, layer descriptions, design decisions |
| `database-schema.md` | All 13 tables, columns, relationships, indexes |
| `system-integration.md` | End-to-end integration guide, workflow lifecycle |

---

## License

Government of Madhya Pradesh — e-Uparjan Portal  
Internal Development Build — Sprints 1–8
