# ============================================================
# e-Uparjan Sprint 7 — Hard Constraint Evaluation
#
# Hard constraints are evaluated BEFORE scoring.
# A candidate that fails ANY hard constraint is INFEASIBLE
# and must NOT be recommended.
# ============================================================

from app.ai.schemas import Candidate, CandidateStatus, CentreCapacityInput
from app.ai.config  import SchedulingConfig


def check_centre_active(candidate: Candidate, capacity: CentreCapacityInput) -> tuple[bool, str]:
    """Centre must be operationally ACTIVE."""
    if not capacity.is_active:
        return False, "Centre is not operationally active."
    return True, ""


def check_capacity_available(
    candidate:          Candidate,
    capacity:           CentreCapacityInput,
    required_quantity:  float,
    config:             SchedulingConfig,
) -> tuple[bool, str]:
    """
    Remaining capacity must be >= required quantity + minimum buffer.
    NOTE: This does NOT modify any government productivity norm.
    The required_quantity is taken directly from the farmer's crop record.
    """
    effective_minimum = required_quantity + config.minimum_capacity_buffer
    if capacity.remaining_capacity < effective_minimum:
        return False, (
            f"Insufficient remaining capacity. "
            f"Required: {required_quantity} MT, "
            f"Available: {capacity.remaining_capacity} MT."
        )
    return True, ""


def check_capacity_not_exceeded(
    capacity: CentreCapacityInput,
    required_quantity: float,
) -> tuple[bool, str]:
    """Allocation must not push total beyond capacity."""
    if capacity.allocated_capacity + required_quantity > capacity.total_capacity:
        return False, (
            f"Allocation would exceed total daily capacity. "
            f"Total: {capacity.total_capacity}, "
            f"Already allocated: {capacity.allocated_capacity}, "
            f"Required: {required_quantity}."
        )
    return True, ""


def apply_hard_constraints(
    candidate:         Candidate,
    capacity:          CentreCapacityInput,
    required_quantity: float,
    config:            SchedulingConfig,
) -> Candidate:
    """
    Apply all hard constraints to a candidate.
    Returns the candidate with status set to INFEASIBLE if any constraint fails.
    Constraints are checked in priority order — first failure wins.
    """
    checks = [
        check_centre_active(candidate, capacity),
        check_capacity_available(candidate, capacity, required_quantity, config),
        check_capacity_not_exceeded(capacity, required_quantity),
    ]

    for passed, reason in checks:
        if not passed:
            candidate.status           = CandidateStatus.INFEASIBLE
            candidate.rejection_reason = reason
            return candidate

    candidate.status = CandidateStatus.FEASIBLE
    return candidate
