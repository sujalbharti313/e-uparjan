# API Documentation — e-Uparjan Sprint 6

**Base URL:** `http://localhost:8000/api/v1`  
**Auto-generated docs:** `http://localhost:8000/docs` (Swagger UI)  
**ReDoc:** `http://localhost:8000/redoc`

---

## Response Format

### Success
```json
{ "success": true, "data": { ... } }
```

### Paginated
```json
{
  "success": true,
  "data": [ ... ],
  "meta": { "page": 1, "page_size": 20, "total": 150, "total_pages": 8 }
}
```

### Error
```json
{ "success": false, "error": { "code": "NOT_FOUND", "message": "..." } }
```

---

## Endpoints

### Health
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/health` | Backend + database health check |

---

### Farmers
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/farmers` | List farmers (paginated) |
| POST | `/api/v1/farmers` | Register a farmer (full Kisan Panjiyan) |
| GET | `/api/v1/farmers/{id}` | Get farmer details |
| PUT | `/api/v1/farmers/{id}` | Update farmer |
| GET | `/api/v1/farmers/{id}/preferred-centres` | Get farmer's 5 preferred centres |

**POST /api/v1/farmers** body:
```json
{
  "full_name": "Ramesh Kumar Yadav",
  "father_name": "Shyam Kumar Yadav",
  "gender": "MALE",
  "date_of_birth": "1978-03-15T00:00:00",
  "mobile_number": "9876543210",
  "district": "Bhopal",
  "tehsil": "Bhopal City",
  "village": "Bairagarh",
  "address": "House No. 42, Bairagarh, Bhopal",
  "land": {
    "survey_number": "KH/BPL/2024/0847",
    "land_area": "3.5",
    "ownership_type": "SELF_OWNED",
    "irrigation_type": "CANAL",
    "district": "Bhopal",
    "tehsil": "Bhopal City",
    "village": "Bairagarh"
  },
  "crop": {
    "crop_name": "Wheat",
    "season": "RABI",
    "cultivated_area": "3.5",
    "estimated_quantity": "3.5"
  },
  "preferred_centres": [
    { "centre_id": "<centre_id>", "priority": 1 },
    { "centre_id": "<centre_id>", "priority": 2 }
  ]
}
```

**Validation rules:**
- `mobile_number` must match `^[6-9]\d{9}$`
- `preferred_centres` max 5, no duplicates, priority 1–5
- `productivity_norm_reference` is never accepted from clients — set server-side

---

### Procurement Centres
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/centres` | List all centres |
| POST | `/api/v1/centres` | Create centre |
| GET | `/api/v1/centres/{id}` | Get centre |
| PUT | `/api/v1/centres/{id}` | Update centre |
| GET | `/api/v1/centres/{id}/capacity?date=YYYY-MM-DD` | Get capacity |

---

### Schedules
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/schedules` | List schedules (filters: farmer_id, centre_id, status) |
| POST | `/api/v1/schedules` | Create schedule |
| GET | `/api/v1/schedules/{id}` | Get schedule |
| PUT | `/api/v1/schedules/{id}` | Update schedule status |

**Note:** AI scheduling is NOT implemented. The `assignment_source` field accepts `SYSTEM` or `MANUAL`.

---

### Tokens
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/tokens` | List tokens |
| POST | `/api/v1/tokens` | Create token |
| GET | `/api/v1/tokens/{id}` | Get token |
| PUT | `/api/v1/tokens/{id}/status` | Update token status |

**Token status transitions:**
```
GENERATED → WAITING → CALLED → IN_PROGRESS → COMPLETED
GENERATED/WAITING → EXPIRED
```

---

### Queue
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/centres/{id}/queue?date=YYYY-MM-DD` | Get centre queue for a date |
| POST | `/api/v1/queue` | Create queue record |
| PUT | `/api/v1/queue/{id}` | Update arrival/service status |

---

### Procurement
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/procurement` | List transactions |
| POST | `/api/v1/procurement` | Create transaction |
| GET | `/api/v1/procurement/{id}` | Get transaction |
| PUT | `/api/v1/procurement/{id}/status` | Update transaction status |

**Procurement status transitions:**
```
PENDING → IN_PROGRESS → COMPLETED
PENDING/IN_PROGRESS → CANCELLED
```

---

### Notifications
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/notifications/farmers/{farmer_id}` | List farmer notifications |
| PUT | `/api/v1/notifications/{id}/read` | Mark as read |
| POST | `/api/v1/notifications` | Create notification |

---

### Dashboard
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/dashboard/government/summary` | Government admin dashboard |
| GET | `/api/v1/dashboard/centre/{id}/summary?date=YYYY-MM-DD` | Centre dashboard |
| GET | `/api/v1/dashboard/farmer/{id}` | Farmer dashboard (complete profile + schedule) |

---

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request / Invalid State Transition |
| 404 | Not Found |
| 409 | Conflict / Duplicate |
| 422 | Validation Error |
| 500 | Internal Server Error |

---

## Frontend Integration

The frontend API client is at `src/services/api/`:

```typescript
import { dashboardApi, farmersApi, centresApi } from '@/services/api';

// Government dashboard
const summary = await dashboardApi.getGovernmentSummary();

// Farmer dashboard
const farmer = await dashboardApi.getFarmerDashboard(farmerId);

// List farmers
const farmers = await farmersApi.list(1, 20);
```

Set `VITE_API_URL=http://localhost:8000/api/v1` in `.env.local` to connect the frontend to the backend.
