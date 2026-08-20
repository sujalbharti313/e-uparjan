# AI Scheduling Engine — e-Uparjan Sprint 7

> **"Given this farmer's requirements, his 5 preferred centres, current centre capacity, existing demand and available procurement dates, the system evaluates the feasible options and recommends the best one — while explaining why."**

## 1. Objective

The AI-Assisted Procurement Scheduling and Decision Support Engine provides automated, explainable recommendations for assigning farmers to procurement centres and dates under the e-Uparjan MSP procurement system.

**Core principle:** Eliminate the need for farmers to manually compete for procurement slots through a first-come-first-served booking race.

---

## 2. Important Disclaimer

> This engine is a **deterministic, explainable multi-criteria decision-support prototype**. It is NOT a trained machine-learning model. The scoring weights are configurable prototype values. They do NOT represent official Government of Madhya Pradesh policy. Government review and approval is required before any AI recommendation becomes a confirmed procurement schedule.

---

## 3. Architecture

```
SchedulingRequest (inputs)
        ↓
CandidateGenerator
  ├── Hard constraint evaluation
  └── Score feasible candidates
        ↓
RecommendationEngine
  ├── Rank candidates (deterministic)
  └── Build explanation
        ↓
AIRecommendation (output)
  ├── Recommended centre + date
  ├── Component scores
  ├── Reasons
  └── Rejected candidates + reasons
```

**Files:**
```
backend/app/ai/
├── config.py            SchedulingConfig, configurable weights
├── schemas.py           Input/output dataclasses
├── constraints.py       Hard constraint checks
├── scoring.py           Component scoring functions (0–100)
├── candidate_generator.py  Generate + evaluate candidates
├── recommendation.py    Rank + produce recommendation
└── scheduler.py         Service entry point (DB + simulation + accept)
```

---

## 4. Inputs

| Input | Source | Notes |
|-------|--------|-------|
| `farmer_id` | Request | Used to load all farmer data |
| Crop name + season | `farmer_crop_records` | |
| `estimated_quantity` | `farmer_crop_records.estimated_quantity` | From farmer's own declaration — NOT modified by the engine |
| `productivity_norm_reference` | `farmer_crop_records` | Read-only reference — NEVER modified |
| Preferred centres (1–5) | `farmer_preferred_centres` | Priority order captured during Kisan Panjiyan |
| `primary_date` | Request | Government-determined procurement window start |
| Buffer Day 1 | Computed: primary + 1 day | |
| Buffer Day 2 | Computed: primary + 2 days | |
| Centre capacity | `procurement_capacity` | total, allocated, utilized, remaining |
| Centre operational status | `procurement_centres` | ACTIVE/INACTIVE/etc |

---

## 5. Hard Constraints

Applied **before** scoring. A candidate failing any hard constraint is **INFEASIBLE** and cannot be recommended.

| Constraint | Check |
|-----------|-------|
| Centre active | `operational_status == ACTIVE` |
| Sufficient remaining capacity | `remaining_capacity >= estimated_quantity` |
| Allocation won't exceed total | `allocated + quantity <= total` |
| Capacity record exists | Record must exist in `procurement_capacity` |

---

## 6. Soft Constraints (Scoring)

Soft constraints are expressed as scored components (0–100), then weighted.

| Component | Description |
|-----------|-------------|
| Preference score | Farmer's preferred centre priority (P1=100, P2=80, P3=60, P4=40, P5=20) |
| Capacity availability | Remaining capacity as % of total |
| Load balancing | Prefer less-loaded centres (1 - utilization_ratio) × 100 |
| Date suitability | Earlier dates score higher |

---

## 7. Scoring Model

```
Final Score = W₁ × Preference + W₂ × Capacity + W₃ × Load + W₄ × Date
```

All component scores normalised to 0–100 before weighting.

---

## 8. Weight Configuration

Default prototype weights (`backend/app/ai/config.py`):

| Component | Weight | Rationale |
|-----------|--------|-----------|
| Preference | **0.40** | Farmer preference is the primary driver |
| Capacity availability | **0.30** | Capacity feasibility is critical |
| Load balancing | **0.20** | Distribute demand across centres |
| Date suitability | **0.10** | Earlier is slightly better |

> ⚠️ These weights sum to **1.0** and are **configurable**. They are prototype values. Domain experts and government stakeholders should validate and adjust them once real procurement data is available.

---

## 9. Candidate Generation

For each `(preferred_centre × procurement_date)` combination:
1. Look up capacity in `procurement_capacity`.
2. Check hard constraints.
3. If feasible: score all four components.
4. If infeasible: record rejection reason.

---

## 10. Ranking (Deterministic Tie-Breaking)

1. **Primary:** `final_score` descending.
2. **Tie-break 1:** Lower `priority` number (more preferred centre).
3. **Tie-break 2:** Lower `utilization_ratio` (less loaded).
4. **Tie-break 3:** Earlier `primary_date`.

Same inputs always produce same ranking. No randomness.

---

## 11. Confidence Classification

| Level | Criteria |
|-------|---------|
| **HIGH** | Priority 1 or 2 centre + score ≥ 70 + ≥ 2 feasible options |
| **MEDIUM** | Score 40–70, or Priority 3+, or single feasible option |
| **LOW** | Score < 40 or very limited options |

> This is an **explainable classification** — not a machine-learning probability.

---

## 12. Explainability

Every recommendation includes:
- Which centre was selected and why
- Preference score, capacity score, load score, date score
- Final weighted score
- Why each rejected candidate was rejected
- Full candidate analysis table

---

## 13. API Endpoints

| Endpoint | Method | Effect |
|---------|--------|--------|
| `/api/v1/ai/scheduling/simulate` | POST | Read-only — zero DB mutations |
| `/api/v1/ai/scheduling/recommend` | POST | Read-only — alias for simulate |
| `/api/v1/ai/scheduling/accept` | POST | **Creates schedule + updates capacity** |

### Simulate request:
```json
{ "farmer_id": "...", "primary_date": "2026-02-15" }
```

### Accept request:
```json
{ "farmer_id": "...", "primary_date": "2026-02-15", "user_id": "..." }
```

---

## 14. Simulation vs Acceptance

| | Simulation | Acceptance |
|--|-----------|-----------|
| Database reads | ✅ | ✅ |
| DB mutations | ❌ None | ✅ Creates schedule, updates capacity, writes audit log |
| Safe to repeat | ✅ | ⚠️ Creates duplicate if called twice |
| Returns | Full recommendation + analysis | Same + `schedule_id` |

---

## 15. Capacity Update (on Accept)

After acceptance:
1. `allocated_capacity += estimated_quantity`
2. `remaining_capacity -= estimated_quantity` (floor: 0)
3. `capacity_status` updated based on new utilization thresholds.
4. Changes committed atomically.

---

## 16. Audit Logging

On acceptance, an `audit_logs` entry is written:
- Action: `AI_SCHEDULE_ASSIGNED`
- Entity: `SCHEDULE`
- Description: includes farmer, centre, date, score, confidence.

---

## 17. Edge Cases Handled

| Scenario | Engine Response |
|---------|----------------|
| No preferred centres | Returns infeasible — no centres invented |
| All centres at capacity | Returns infeasible |
| Centre inactive | Hard constraint rejection |
| Single feasible option | Recommended with MEDIUM confidence |
| Multiple feasible | Ranked by score → highest recommended |
| Identical scores | Deterministic tie-break (priority → load → date) |
| Quantity > all capacity | Returns infeasible |
| Missing capacity record | Zero-capacity entry → rejected |

---

## 18. Business Rules Preserved

1. ✅ Government productivity norms: stored as read-only reference, never modified.
2. ✅ Five preferred centres: all evaluated in priority order.
3. ✅ No slot-booking race: engine assigns based on system data.
4. ✅ Capacity constraints: allocations never exceed available capacity.
5. ✅ Primary + 2 buffer days: always preserved in output schedule.

---

## 19. Running Tests

```bash
cd backend
pytest tests/test_ai_engine.py -v
# All tests use in-memory SQLite — no PostgreSQL needed
```

---

## 20. Limitations

- No historical procurement data has been used to train/validate weights.
- Weights are configurable prototype values, not government-validated parameters.
- The engine does not handle intra-day slot allocation (morning vs afternoon).
- Spatial distance between farmer and centre is not currently weighted (no GPS data).
- Concurrent booking race conditions are mitigated by DB transactions but not fully eliminated at scale.

---

## 21. Future ML Possibilities

Once sufficient historical procurement data is collected (2–3 seasons), the deterministic scoring model could be evolved to:
- **Supervised learning:** Train weights using historical assignment outcomes.
- **Optimization:** Integer programming for batch scheduling of all farmers simultaneously.
- **Prediction:** Predict no-show rates and adjust capacity reservations.

The current engine's structured input/output schema and separation of concerns makes this upgrade straightforward without redesigning the API or database.
