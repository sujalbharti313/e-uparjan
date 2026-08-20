# ============================================================
# e-Uparjan Sprint 7 — Recommendation Engine
#
# Ranks feasible candidates and produces the final
# explainable recommendation object.
# ============================================================

from typing import List
from app.ai.schemas import (
    Candidate, AIRecommendation, RejectedCandidate,
    ConfidenceLevel, CandidateStatus, SchedulingRequest,
)
from app.ai.config import SchedulingConfig


def _rank_candidates(candidates: List[Candidate]) -> List[Candidate]:
    """
    Deterministic ranking:
    1. Primary sort: final_score descending (higher = better).
    2. Tie-break 1: lower priority number (more preferred centre).
    3. Tie-break 2: lower utilization ratio (less loaded centre).
    4. Tie-break 3: earlier primary_date.
    """
    return sorted(
        candidates,
        key=lambda c: (
            -(c.scores.final_score if c.scores else 0),
            c.priority,
            c.utilization_ratio,
            c.primary_date,
        )
    )


def _classify_confidence(
    feasible_count:    int,
    winner:            Candidate,
    config:            SchedulingConfig,
) -> ConfidenceLevel:
    """
    Explainable confidence classification.
    NOT a machine-learning probability score.
    Based on: score level + number of feasible options + preference rank.

    HIGH:   Strong preference (P1/P2) + score >= 70 + multiple feasible options.
    MEDIUM: Feasible but P3+ or score 40–70 or single feasible option.
    LOW:    Very limited options or score below 40.
    """
    score = winner.scores.final_score if winner.scores else 0

    if score >= 70 and winner.priority <= 2 and feasible_count >= 2:
        return ConfidenceLevel.HIGH
    if score >= 40:
        return ConfidenceLevel.MEDIUM
    return ConfidenceLevel.LOW


def _build_reasons(winner: Candidate, all_feasible: List[Candidate]) -> List[str]:
    """Build a human-readable explanation for the recommendation."""
    reasons = []
    s = winner.scores

    reasons.append(
        f"Centre '{winner.centre_name}' is the farmer's Priority {winner.priority} preferred centre."
    )

    if s:
        reasons.append(
            f"Preference score: {s.preference_score:.1f}/100 "
            f"(weight: {40}%)"  # noqa — kept readable
        )
        reasons.append(
            f"Capacity availability score: {s.capacity_score:.1f}/100 "
            f"— Remaining capacity: {winner.remaining_capacity} trolleys."
        )
        reasons.append(
            f"Load balance score: {s.load_balance_score:.1f}/100 "
            f"— Centre utilization: {winner.utilization_ratio:.0%}."
        )
        reasons.append(
            f"Date suitability score: {s.date_score:.1f}/100 "
            f"— Procurement date: {winner.primary_date}."
        )
        reasons.append(
            f"Final weighted score: {s.final_score:.2f}/100."
        )

    if len(all_feasible) > 1:
        runner_up = all_feasible[1]
        reasons.append(
            f"Next best option was '{runner_up.centre_name}' "
            f"(score: {runner_up.scores.final_score:.2f}) — not selected due to "
            f"{'lower preference rank' if runner_up.priority > winner.priority else 'lower overall score'}."
        )
    return reasons


def produce_recommendation(
    request:   SchedulingRequest,
    feasible:  List[Candidate],
    rejected:  List[RejectedCandidate],
    config:    SchedulingConfig,
) -> AIRecommendation:
    """
    Rank feasible candidates and produce the final recommendation.
    If no feasible candidates exist, return an unfeasible recommendation.
    """
    rec = AIRecommendation(
        farmer_id          = request.farmer_id,
        farmer_name        = request.farmer_name,
        all_candidates     = feasible,
        rejected_candidates= rejected,
    )

    if not feasible:
        # No feasible option
        rec.is_feasible = False
        rec.confidence  = ConfidenceLevel.LOW
        if not request.preferred_centres:
            rec.reasons = ["No preferred procurement centre information available for this farmer."]
        else:
            rec.reasons = [
                "No feasible procurement centre is currently available for this farmer.",
                "All preferred centres either have insufficient capacity or are inactive.",
                "Government review required to determine an alternative arrangement.",
            ]
        return rec

    ranked    = _rank_candidates(feasible)
    winner    = ranked[0]
    confidence = _classify_confidence(len(feasible), winner, config)

    rec.recommended_centre_id   = winner.centre_id
    rec.recommended_centre_name = winner.centre_name
    rec.recommended_date        = winner.primary_date
    rec.buffer_day_1            = winner.buffer_day_1
    rec.buffer_day_2            = winner.buffer_day_2
    rec.reporting_start_time    = "09:00"
    rec.reporting_end_time      = "12:00"
    rec.final_score             = winner.scores.final_score if winner.scores else 0.0
    rec.confidence              = confidence
    rec.is_feasible             = True
    rec.component_scores        = winner.scores
    rec.reasons                 = _build_reasons(winner, ranked)
    rec.all_candidates          = ranked   # return in ranked order

    return rec
