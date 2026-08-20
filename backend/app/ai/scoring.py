# ============================================================
# e-Uparjan Sprint 7 — Scoring Functions
#
# Each component score is normalised to 0–100.
# The weighted final score is computed by SchedulingConfig weights.
#
# IMPORTANT: These are explainable, deterministic calculations.
# No trained ML model. No random numbers.
# ============================================================

from typing import List
from datetime import date
from app.ai.schemas import Candidate, ComponentScores, CentreCapacityInput
from app.ai.config  import SchedulingConfig


def score_preference(priority: int, config: SchedulingConfig) -> float:
    """
    Higher preference (lower priority number) → higher score.
    Scores come from the configurable preference_score_map.
    Priority 1 = 100, Priority 2 = 80, ..., Priority 5 = 20.
    """
    return config.get_preference_score(priority)


def score_capacity_availability(remaining: int, total: int) -> float:
    """
    More remaining capacity → higher score.
    Normalised: (remaining / total) × 100
    Returns 0 if total capacity is 0.
    """
    if total <= 0:
        return 0.0
    ratio = min(remaining / total, 1.0)
    return round(ratio * 100, 4)


def score_load_balancing(utilization_ratio: float) -> float:
    """
    Lower utilization → higher load-balance score.
    We want to prefer centres that are less loaded, to distribute demand.
    Score = (1 - utilization_ratio) × 100
    """
    ratio = max(0.0, min(utilization_ratio, 1.0))
    return round((1.0 - ratio) * 100, 4)


def score_date_suitability(query_date: date, available_dates: List[date]) -> float:
    """
    Earlier dates in the available procurement window score higher.
    The earliest available date = 100, latest = 0 (linearly interpolated).
    If only one date, returns 100.
    """
    if not available_dates:
        return 0.0
    sorted_dates = sorted(set(available_dates))
    if len(sorted_dates) == 1:
        return 100.0
    earliest = sorted_dates[0]
    latest   = sorted_dates[-1]
    span = (latest - earliest).days
    if span == 0:
        return 100.0
    days_from_earliest = (query_date - earliest).days
    ratio = max(0.0, min(days_from_earliest / span, 1.0))
    return round((1.0 - ratio) * 100, 4)


def compute_weighted_score(scores: ComponentScores, config: SchedulingConfig) -> float:
    """
    Compute the final weighted score from component scores.
    final = W1*preference + W2*capacity + W3*load + W4*date
    """
    w = config.weights
    final = (
        w.preference           * scores.preference_score   +
        w.capacity_availability * scores.capacity_score     +
        w.load_balancing       * scores.load_balance_score  +
        w.date_suitability     * scores.date_score
    )
    return round(final, 4)


def score_candidate(
    candidate:         Candidate,
    capacity:          CentreCapacityInput,
    available_dates:   List[date],
    config:            SchedulingConfig,
) -> Candidate:
    """
    Score a single feasible candidate.
    Updates candidate.scores and returns the candidate.
    """
    pref_score  = score_preference(candidate.priority, config)
    cap_score   = score_capacity_availability(capacity.remaining_capacity, capacity.total_capacity)
    load_score  = score_load_balancing(capacity.utilization_ratio)
    date_score  = score_date_suitability(candidate.primary_date, available_dates)

    scores = ComponentScores(
        preference_score   = pref_score,
        capacity_score     = cap_score,
        load_balance_score = load_score,
        date_score         = date_score,
    )
    scores.final_score = compute_weighted_score(scores, config)
    candidate.scores   = scores
    return candidate
