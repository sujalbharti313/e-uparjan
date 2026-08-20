# ============================================================
# e-Uparjan Sprint 7 — AI Engine Unit Tests
#
# All tests are deterministic and use no external AI APIs.
# Test data is fictional — no real personal information.
# ============================================================

import pytest
from datetime import date, timedelta

from app.ai.config              import SchedulingConfig, SchedulingWeights, DEFAULT_CONFIG
from app.ai.schemas             import (
    SchedulingRequest, PreferredCentreInput,
    CentreCapacityInput, Candidate, CandidateStatus, ConfidenceLevel,
)
from app.ai.scoring             import (
    score_preference, score_capacity_availability,
    score_load_balancing, score_date_suitability, compute_weighted_score,
)
from app.ai.constraints         import apply_hard_constraints
from app.ai.candidate_generator import generate_and_evaluate_candidates
from app.ai.recommendation      import produce_recommendation, _rank_candidates


# ─── Helpers ──────────────────────────────────────────────────

PRIMARY = date(2026, 2, 15)
BUF1    = PRIMARY + timedelta(days=1)
BUF2    = PRIMARY + timedelta(days=2)


def _make_capacity(
    centre_id:   str,
    name:        str = "Test Centre",
    total:       int = 150,
    allocated:   int = 50,
    utilized:    int = 10,
    remaining:   int = 90,
    is_active:   bool = True,
    query_date:  date = PRIMARY,
) -> CentreCapacityInput:
    return CentreCapacityInput(
        centre_id          = centre_id,
        centre_name        = name,
        centre_district    = "Bhopal",
        query_date         = query_date,
        total_capacity     = total,
        reserved_capacity  = 0,
        allocated_capacity = allocated,
        utilized_capacity  = utilized,
        remaining_capacity = remaining,
        is_active          = is_active,
    )


def _make_candidate(
    centre_id: str = "C1",
    name:      str = "Centre 1",
    priority:  int = 1,
    remaining: int = 90,
    util:      float = 0.4,
) -> Candidate:
    return Candidate(
        centre_id          = centre_id,
        centre_name        = name,
        centre_district    = "Bhopal",
        primary_date       = PRIMARY,
        buffer_day_1       = BUF1,
        buffer_day_2       = BUF2,
        priority           = priority,
        remaining_capacity = remaining,
        utilization_ratio  = util,
    )


# ─── Config tests ─────────────────────────────────────────────

def test_default_weights_sum_to_one():
    w = SchedulingWeights()
    total = w.preference + w.capacity_availability + w.load_balancing + w.date_suitability
    assert abs(total - 1.0) < 1e-9


def test_invalid_weights_raises():
    with pytest.raises(ValueError):
        SchedulingWeights(preference=0.5, capacity_availability=0.5,
                          load_balancing=0.5, date_suitability=0.5)


def test_preference_score_map():
    config = DEFAULT_CONFIG
    assert config.get_preference_score(1) == 100
    assert config.get_preference_score(5) == 20
    assert config.get_preference_score(3) == 60
    assert config.get_preference_score(99) == 0   # unknown priority → 0


# ─── Scoring tests ────────────────────────────────────────────

def test_preference_scoring():
    config = DEFAULT_CONFIG
    assert score_preference(1, config) == 100
    assert score_preference(2, config) == 80
    assert score_preference(5, config) == 20


def test_capacity_availability_full():
    assert score_capacity_availability(150, 150) == 100.0


def test_capacity_availability_half():
    result = score_capacity_availability(75, 150)
    assert abs(result - 50.0) < 0.01


def test_capacity_availability_zero_total():
    assert score_capacity_availability(0, 0) == 0.0


def test_load_balancing_low_util():
    # Low utilization → high score
    assert score_load_balancing(0.0) == 100.0


def test_load_balancing_high_util():
    assert score_load_balancing(1.0) == 0.0


def test_load_balancing_mid():
    result = score_load_balancing(0.5)
    assert abs(result - 50.0) < 0.01


def test_date_suitability_earliest():
    dates = [PRIMARY, BUF1, BUF2]
    assert score_date_suitability(PRIMARY, dates) == 100.0


def test_date_suitability_latest():
    dates = [PRIMARY, BUF1, BUF2]
    assert score_date_suitability(BUF2, dates) == 0.0


def test_date_suitability_single():
    assert score_date_suitability(PRIMARY, [PRIMARY]) == 100.0


def test_weighted_final_score():
    from app.ai.schemas import ComponentScores
    scores = ComponentScores(
        preference_score   = 100,
        capacity_score     = 80,
        load_balance_score = 70,
        date_score         = 90,
    )
    config = DEFAULT_CONFIG
    final = compute_weighted_score(scores, config)
    expected = 0.40*100 + 0.30*80 + 0.20*70 + 0.10*90
    assert abs(final - expected) < 0.01


# ─── Constraint tests ─────────────────────────────────────────

def test_inactive_centre_rejected():
    cap = _make_capacity("C1", is_active=False)
    c   = _make_candidate("C1")
    result = apply_hard_constraints(c, cap, required_quantity=5.0, config=DEFAULT_CONFIG)
    assert result.status == CandidateStatus.INFEASIBLE
    assert "active" in result.rejection_reason.lower()


def test_insufficient_capacity_rejected():
    cap = _make_capacity("C1", remaining=3)
    c   = _make_candidate("C1", remaining=3)
    result = apply_hard_constraints(c, cap, required_quantity=10.0, config=DEFAULT_CONFIG)
    assert result.status == CandidateStatus.INFEASIBLE
    assert "insufficient" in result.rejection_reason.lower()


def test_sufficient_capacity_feasible():
    cap = _make_capacity("C1", remaining=50)
    c   = _make_candidate("C1", remaining=50)
    result = apply_hard_constraints(c, cap, required_quantity=5.0, config=DEFAULT_CONFIG)
    assert result.status == CandidateStatus.FEASIBLE


def test_exact_capacity_feasible():
    cap = _make_capacity("C1", total=10, allocated=0, utilized=0, remaining=10)
    c   = _make_candidate("C1", remaining=10)
    result = apply_hard_constraints(c, cap, required_quantity=10.0, config=DEFAULT_CONFIG)
    assert result.status == CandidateStatus.FEASIBLE


def test_exceed_total_capacity_rejected():
    cap = _make_capacity("C1", total=10, allocated=8, utilized=0, remaining=2)
    c   = _make_candidate("C1", remaining=2)
    result = apply_hard_constraints(c, cap, required_quantity=5.0, config=DEFAULT_CONFIG)
    assert result.status == CandidateStatus.INFEASIBLE


# ─── Candidate generation tests ───────────────────────────────

def _build_request(
    prefs: list, capacity_map: dict, quantity: float = 3.5
) -> SchedulingRequest:
    return SchedulingRequest(
        farmer_id          = "F-TEST-001",
        farmer_name        = "Test Farmer",
        crop_name          = "Wheat",
        season             = "RABI",
        estimated_quantity = quantity,
        preferred_centres  = prefs,
        procurement_dates  = [PRIMARY],
        capacity_map       = capacity_map,
    )


def test_all_centres_feasible():
    prefs = [
        PreferredCentreInput("C1", "Centre 1", 1),
        PreferredCentreInput("C2", "Centre 2", 2),
    ]
    cap_map = {
        ("C1", PRIMARY): _make_capacity("C1", "Centre 1", remaining=50),
        ("C2", PRIMARY): _make_capacity("C2", "Centre 2", remaining=80),
    }
    req = _build_request(prefs, cap_map, quantity=3.5)
    feasible, rejected = generate_and_evaluate_candidates(req, DEFAULT_CONFIG)
    assert len(feasible) == 2
    assert len(rejected) == 0


def test_one_centre_infeasible():
    prefs = [
        PreferredCentreInput("C1", "Centre 1", 1),
        PreferredCentreInput("C2", "Centre 2", 2),
    ]
    cap_map = {
        ("C1", PRIMARY): _make_capacity("C1", "Centre 1", remaining=1),   # too small
        ("C2", PRIMARY): _make_capacity("C2", "Centre 2", remaining=100),
    }
    req = _build_request(prefs, cap_map, quantity=3.5)
    feasible, rejected = generate_and_evaluate_candidates(req, DEFAULT_CONFIG)
    assert len(feasible) == 1
    assert feasible[0].centre_id == "C2"
    assert len(rejected) == 1


def test_inactive_centre_rejected_in_generation():
    prefs = [PreferredCentreInput("C1", "Centre 1", 1)]
    cap_map = {("C1", PRIMARY): _make_capacity("C1", is_active=False, remaining=100)}
    req = _build_request(prefs, cap_map, quantity=3.5)
    feasible, rejected = generate_and_evaluate_candidates(req, DEFAULT_CONFIG)
    assert len(feasible) == 0
    assert len(rejected) == 1


def test_no_capacity_record_rejected():
    prefs = [PreferredCentreInput("C1", "Centre 1", 1)]
    cap_map = {}   # no capacity data at all
    req = _build_request(prefs, cap_map, quantity=3.5)
    feasible, rejected = generate_and_evaluate_candidates(req, DEFAULT_CONFIG)
    assert len(feasible) == 0
    assert len(rejected) == 1


# ─── Ranking & tie-breaking ───────────────────────────────────

def test_higher_score_wins():
    from app.ai.schemas import ComponentScores
    c1 = _make_candidate("C1", priority=1, util=0.8)
    c2 = _make_candidate("C2", priority=2, util=0.2)
    c1.scores = ComponentScores(preference_score=100, capacity_score=20, load_balance_score=20, date_score=100, final_score=66.0)
    c2.scores = ComponentScores(preference_score=80,  capacity_score=90, load_balance_score=90, date_score=100, final_score=85.0)
    ranked = _rank_candidates([c1, c2])
    assert ranked[0].centre_id == "C2"


def test_tie_broken_by_priority():
    from app.ai.schemas import ComponentScores
    c1 = _make_candidate("C1", priority=2, util=0.5)
    c2 = _make_candidate("C2", priority=1, util=0.5)
    for c in (c1, c2):
        c.scores = ComponentScores(final_score=75.0)
    ranked = _rank_candidates([c1, c2])
    assert ranked[0].centre_id == "C2"  # Priority 1 wins


def test_tie_broken_by_load():
    from app.ai.schemas import ComponentScores
    c1 = _make_candidate("C1", priority=1, util=0.8)
    c2 = _make_candidate("C2", priority=1, util=0.3)
    for c in (c1, c2):
        c.scores = ComponentScores(final_score=75.0)
    ranked = _rank_candidates([c1, c2])
    assert ranked[0].centre_id == "C2"  # Lower load wins


# ─── Recommendation object tests ─────────────────────────────

def test_no_preferences_returns_infeasible():
    req = SchedulingRequest(
        farmer_id="F1", farmer_name="Test", crop_name="Wheat",
        season="RABI", estimated_quantity=3.5,
        preferred_centres=[], procurement_dates=[PRIMARY], capacity_map={},
    )
    feasible, rejected = generate_and_evaluate_candidates(req, DEFAULT_CONFIG)
    rec = produce_recommendation(req, feasible, rejected, DEFAULT_CONFIG)
    assert rec.is_feasible is False


def test_all_infeasible_returns_unfeasible():
    prefs = [PreferredCentreInput("C1", "Centre 1", 1)]
    cap_map = {("C1", PRIMARY): _make_capacity("C1", is_active=False, remaining=0)}
    req = _build_request(prefs, cap_map, quantity=3.5)
    feasible, rejected = generate_and_evaluate_candidates(req, DEFAULT_CONFIG)
    rec = produce_recommendation(req, feasible, rejected, DEFAULT_CONFIG)
    assert rec.is_feasible is False
    assert len(rec.reasons) > 0


def test_single_feasible_recommended():
    prefs = [PreferredCentreInput("C1", "Centre 1", 1)]
    cap_map = {("C1", PRIMARY): _make_capacity("C1", remaining=100)}
    req = _build_request(prefs, cap_map, quantity=3.5)
    feasible, rejected = generate_and_evaluate_candidates(req, DEFAULT_CONFIG)
    rec = produce_recommendation(req, feasible, rejected, DEFAULT_CONFIG)
    assert rec.is_feasible is True
    assert rec.recommended_centre_id == "C1"
    assert rec.final_score > 0


def test_spec_scenario():
    """
    Spec scenario from Section 40:
    Centre A (P1) — insufficient capacity → INFEASIBLE
    Centre B (P2) — sufficient capacity
    Centre C (P3) — sufficient capacity, higher load
    Centre D (P4) — sufficient capacity, lower preference
    Centre E (P5) — inactive → INFEASIBLE
    Expected: B or C selected; A and E rejected.
    """
    prefs = [
        PreferredCentreInput("A", "Centre A", 1),
        PreferredCentreInput("B", "Centre B", 2),
        PreferredCentreInput("C", "Centre C", 3),
        PreferredCentreInput("D", "Centre D", 4),
        PreferredCentreInput("E", "Centre E", 5),
    ]
    cap_map = {
        ("A", PRIMARY): _make_capacity("A", "Centre A", total=100, allocated=98, utilized=0, remaining=2),
        ("B", PRIMARY): _make_capacity("B", "Centre B", total=150, allocated=60, utilized=5,  remaining=85),
        ("C", PRIMARY): _make_capacity("C", "Centre C", total=150, allocated=120,utilized=10, remaining=20),
        ("D", PRIMARY): _make_capacity("D", "Centre D", total=150, allocated=40, utilized=5,  remaining=105),
        ("E", PRIMARY): _make_capacity("E", "Centre E", total=150, allocated=0,  utilized=0,  remaining=150, is_active=False),
    }
    req = _build_request(prefs, cap_map, quantity=5.0)
    feasible, rejected = generate_and_evaluate_candidates(req, DEFAULT_CONFIG)
    rec = produce_recommendation(req, feasible, rejected, DEFAULT_CONFIG)

    assert rec.is_feasible is True

    # A and E must be rejected
    rejected_ids = {r.centre_id for r in rec.rejected_candidates}
    assert "A" in rejected_ids
    assert "E" in rejected_ids

    # Must be one of the feasible centres
    assert rec.recommended_centre_id in {"B", "C", "D"}

    # Score must be computed
    assert rec.final_score > 0

    # Must have explanation
    assert len(rec.reasons) > 0

    # Deterministic: running again must give same result
    feasible2, rejected2 = generate_and_evaluate_candidates(req, DEFAULT_CONFIG)
    rec2 = produce_recommendation(req, feasible2, rejected2, DEFAULT_CONFIG)
    assert rec.recommended_centre_id == rec2.recommended_centre_id
    assert rec.final_score == rec2.final_score


# ─── API endpoint tests ───────────────────────────────────────

def test_ai_simulate_endpoint_no_farmer(client):
    r = client.post("/api/v1/ai/scheduling/simulate", json={
        "farmer_id": "nonexistent-farmer-id",
        "primary_date": "2026-02-15",
    })
    assert r.status_code == 404


def test_ai_recommend_endpoint_no_farmer(client):
    r = client.post("/api/v1/ai/scheduling/recommend", json={
        "farmer_id": "nonexistent-farmer-id",
        "primary_date": "2026-02-15",
    })
    assert r.status_code == 404


def test_ai_simulate_endpoint_with_farmer(client):
    # Create farmer + centre first
    from tests.test_farmers import FARMER_PAYLOAD
    from tests.test_centres import CENTRE_PAYLOAD

    centre_r  = client.post("/api/v1/centres", json={**CENTRE_PAYLOAD, "centre_code": "AI-TEST-001"})
    centre_id = centre_r.json()["data"]["id"]

    farmer_r  = client.post("/api/v1/farmers", json={
        **FARMER_PAYLOAD,
        "mobile_number": "9800000011",
        "preferred_centres": [{"centre_id": centre_id, "priority": 1}],
    })
    farmer_id = farmer_r.json()["data"]["id"]

    r = client.post("/api/v1/ai/scheduling/simulate", json={
        "farmer_id":   farmer_id,
        "primary_date":"2026-02-15",
    })
    assert r.status_code == 200
    body = r.json()
    assert body["success"] is True
    assert "recommendation" in body["data"]
    # Simulation mode — no DB mutations confirmed by mode field
    assert body["data"]["mode"] == "simulation"
