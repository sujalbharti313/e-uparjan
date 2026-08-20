# ============================================================
# e-Uparjan Sprint 7 — AI Scheduling API Routes
# POST /api/v1/ai/scheduling/recommend
# POST /api/v1/ai/scheduling/simulate
# POST /api/v1/ai/scheduling/accept
# ============================================================

from fastapi import APIRouter, Depends, Body
from sqlalchemy.orm import Session
from datetime import date
from pydantic import BaseModel
from typing import Optional

from app.database import get_db
from app.ai.scheduler import run_simulation, accept_recommendation
from app.ai.schemas   import AIRecommendation, ConfidenceLevel, CandidateStatus

router = APIRouter(prefix="/ai/scheduling", tags=["AI Scheduling Engine"])

# Engine tagline:
# "Given this farmer's requirements, his 5 preferred centres, current centre
#  capacity, existing demand and available procurement dates, the system
#  evaluates the feasible options and recommends the best one — while explaining why."


# ── Request / Response Pydantic models ───────────────────────

class SchedulingRecommendationRequest(BaseModel):
    farmer_id:    str
    primary_date: date


class SchedulingSimulateRequest(BaseModel):
    farmer_id:    str
    primary_date: date


class SchedulingAcceptRequest(BaseModel):
    farmer_id:    str
    primary_date: date
    user_id:      Optional[str] = None


def _serialize_recommendation(rec: AIRecommendation) -> dict:
    """Convert AIRecommendation dataclass to JSON-serialisable dict."""
    return {
        "farmer_id":               rec.farmer_id,
        "farmer_name":             rec.farmer_name,
        "is_feasible":             rec.is_feasible,
        "recommended_centre_id":   rec.recommended_centre_id,
        "recommended_centre_name": rec.recommended_centre_name,
        "recommended_date":        str(rec.recommended_date) if rec.recommended_date else None,
        "buffer_day_1":            str(rec.buffer_day_1) if rec.buffer_day_1 else None,
        "buffer_day_2":            str(rec.buffer_day_2 ) if rec.buffer_day_2 else None,
        "reporting_start_time":    rec.reporting_start_time,
        "reporting_end_time":      rec.reporting_end_time,
        "final_score":             rec.final_score,
        "confidence":              rec.confidence.value,
        "reasons":                 rec.reasons,
        "component_scores": {
            "preference_score":    rec.component_scores.preference_score   if rec.component_scores else None,
            "capacity_score":      rec.component_scores.capacity_score     if rec.component_scores else None,
            "load_balance_score":  rec.component_scores.load_balance_score if rec.component_scores else None,
            "date_score":          rec.component_scores.date_score         if rec.component_scores else None,
            "final_score":         rec.component_scores.final_score        if rec.component_scores else None,
        } if rec.component_scores else None,
        "candidate_analysis": [
            {
                "centre_id":          c.centre_id,
                "centre_name":        c.centre_name,
                "primary_date":       str(c.primary_date),
                "priority":           c.priority,
                "remaining_capacity": c.remaining_capacity,
                "utilization_pct":    round(c.utilization_ratio * 100, 1),
                "status":             c.status.value,
                "final_score":        c.scores.final_score if c.scores else None,
                "component_scores": {
                    "preference":    c.scores.preference_score   if c.scores else None,
                    "capacity":      c.scores.capacity_score     if c.scores else None,
                    "load_balance":  c.scores.load_balance_score if c.scores else None,
                    "date":          c.scores.date_score         if c.scores else None,
                } if c.scores else None,
            }
            for c in rec.all_candidates
        ],
        "rejected_candidates": [
            {
                "centre_id":    r.centre_id,
                "centre_name":  r.centre_name,
                "primary_date": str(r.primary_date),
                "status":       r.status.value,
                "reason":       r.reason,
            }
            for r in rec.rejected_candidates
        ],
        "engine_version": rec.engine_version,
        "disclaimer":     rec.disclaimer,
    }


# ── Endpoints ─────────────────────────────────────────────────

@router.post(
    "/recommend",
    summary="Generate AI scheduling recommendation (simulation — no DB changes)",
    description=(
        "Generates a scheduling recommendation for a farmer using the "
        "explainable multi-criteria decision-support engine. "
        "**This endpoint does NOT modify the database.** "
        "Use `/accept` to commit an accepted recommendation."
    ),
)
def get_recommendation(
    body: SchedulingRecommendationRequest,
    db:   Session = Depends(get_db),
):
    rec = run_simulation(db, body.farmer_id, body.primary_date)
    return {
        "success": True,
        "data": {
            "mode":           "simulation",
            "recommendation": _serialize_recommendation(rec),
        },
    }


@router.post(
    "/simulate",
    summary="Simulate scheduling for a farmer (read-only)",
    description=(
        "Same as /recommend — returns full candidate analysis and scoring detail. "
        "Safe to call multiple times. Zero database mutations."
    ),
)
def simulate_scheduling(
    body: SchedulingSimulateRequest,
    db:   Session = Depends(get_db),
):
    rec = run_simulation(db, body.farmer_id, body.primary_date)
    return {
        "success": True,
        "data": {
            "mode":           "simulation",
            "note":           "This simulation has NOT modified any database record.",
            "recommendation": _serialize_recommendation(rec),
        },
    }


@router.post(
    "/accept",
    summary="Accept recommendation and create procurement schedule",
    description=(
        "Accepts the AI recommendation and creates a confirmed "
        "ProcurementSchedule with assignment_source=AI. "
        "Updates centre capacity allocation. Writes audit log. "
        "**This endpoint DOES modify the database.**"
    ),
    status_code=201,
)
def accept_schedule(
    body: SchedulingAcceptRequest,
    db:   Session = Depends(get_db),
):
    rec, schedule = accept_recommendation(
        db, body.farmer_id, body.primary_date, user_id=body.user_id
    )
    return {
        "success": True,
        "data": {
            "mode":        "accepted",
            "schedule_id": schedule.id,
            "recommendation": _serialize_recommendation(rec),
        },
    }
