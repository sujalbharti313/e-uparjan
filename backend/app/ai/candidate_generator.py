# ============================================================
# e-Uparjan Sprint 7 — Candidate Generator
#
# Generates centre-date candidate combinations for a farmer,
# applies hard constraints, and scores feasible candidates.
# ============================================================

from datetime import date, timedelta
from typing import List, Dict, Tuple
from app.ai.schemas import (
    SchedulingRequest, Candidate, CandidateStatus,
    CentreCapacityInput, RejectedCandidate,
)
from app.ai.constraints import apply_hard_constraints
from app.ai.scoring     import score_candidate
from app.ai.config      import SchedulingConfig


def _buffer_dates(primary: date) -> Tuple[date, date]:
    """Buffer Day 1 = primary + 1, Buffer Day 2 = primary + 2."""
    return primary + timedelta(days=1), primary + timedelta(days=2)


def generate_and_evaluate_candidates(
    request:           SchedulingRequest,
    config:            SchedulingConfig,
) -> Tuple[List[Candidate], List[RejectedCandidate]]:
    """
    For every preferred centre × every procurement date:
    1. Look up capacity from request.capacity_map.
    2. Build a Candidate object.
    3. Apply hard constraints.
    4. Score feasible candidates.
    5. Return (feasible_candidates, rejected_candidates).

    If no capacity record exists for a centre/date, the candidate is rejected.

    The function is deterministic: same inputs → same outputs.
    No randomness. No external API calls.
    """
    feasible:  List[Candidate]        = []
    rejected:  List[RejectedCandidate] = []
    all_dates  = sorted(request.procurement_dates)

    # Build a lookup: centre_id → priority
    priority_map: Dict[str, int] = {
        pc.centre_id: pc.priority
        for pc in request.preferred_centres
    }
    centre_name_map: Dict[str, str] = {
        pc.centre_id: pc.centre_name
        for pc in request.preferred_centres
    }

    for pref_centre in sorted(request.preferred_centres, key=lambda x: x.priority):
        centre_id   = pref_centre.centre_id
        centre_name = pref_centre.centre_name
        priority    = pref_centre.priority

        for primary_date in all_dates:
            buf1, buf2 = _buffer_dates(primary_date)

            # Look up capacity record
            cap: CentreCapacityInput | None = request.capacity_map.get((centre_id, primary_date))

            # No capacity data → reject
            if cap is None:
                rejected.append(RejectedCandidate(
                    centre_id    = centre_id,
                    centre_name  = centre_name,
                    primary_date = primary_date,
                    status       = CandidateStatus.INFEASIBLE,
                    reason       = "No capacity data available for this centre and date.",
                ))
                continue

            candidate = Candidate(
                centre_id          = centre_id,
                centre_name        = centre_name,
                centre_district    = cap.centre_district,
                primary_date       = primary_date,
                buffer_day_1       = buf1,
                buffer_day_2       = buf2,
                priority           = priority,
                remaining_capacity = cap.remaining_capacity,
                utilization_ratio  = cap.utilization_ratio,
            )

            # Apply hard constraints
            candidate = apply_hard_constraints(
                candidate, cap, request.estimated_quantity, config
            )

            if candidate.status == CandidateStatus.INFEASIBLE:
                rejected.append(RejectedCandidate(
                    centre_id    = centre_id,
                    centre_name  = centre_name,
                    primary_date = primary_date,
                    status       = CandidateStatus.INFEASIBLE,
                    reason       = candidate.rejection_reason or "Hard constraint failed.",
                ))
                continue

            # Score the feasible candidate
            candidate = score_candidate(candidate, cap, all_dates, config)
            feasible.append(candidate)

    return feasible, rejected
