# ============================================================
# e-Uparjan Sprint 7 — AI Engine Configuration
#
# IMPORTANT: These are PROTOTYPE / CONFIGURABLE decision-support
# parameters. They are NOT official Government of Madhya Pradesh
# policy weights. They can be tuned by domain experts and
# validated against real procurement data in future sprints.
#
# The weights must always sum to 1.0
# ============================================================

from dataclasses import dataclass


@dataclass(frozen=True)
class SchedulingWeights:
    """
    Scoring weights for the multi-criteria scheduling engine.
    Each weight represents the relative importance of that criterion.
    Must sum to 1.0.
    """
    preference:           float = 0.40  # Farmer's preferred centre priority
    capacity_availability:float = 0.30  # Remaining capacity at the centre
    load_balancing:       float = 0.20  # Prefer lower-loaded centres
    date_suitability:     float = 0.10  # Prefer earlier feasible dates

    def __post_init__(self):
        total = round(
            self.preference + self.capacity_availability +
            self.load_balancing + self.date_suitability, 6
        )
        if abs(total - 1.0) > 1e-5:
            raise ValueError(f"Weights must sum to 1.0 — got {total}")


@dataclass(frozen=True)
class SchedulingConfig:
    """
    Complete configuration for the AI scheduling engine.
    Centralised so no magic numbers are scattered through code.
    """
    weights: SchedulingWeights = None  # type: ignore

    # Maximum number of candidate dates to evaluate per centre
    max_candidate_dates: int = 3  # primary + 2 buffer days

    # Minimum remaining capacity a centre must have to be considered feasible
    minimum_capacity_buffer: int = 0  # 0 = exact fit is acceptable

    # Preference scores per priority (1 = highest = 100, 5 = lowest = 20)
    preference_score_map: dict = None  # type: ignore

    def __post_init__(self):
        # Use default weights if not provided
        if self.weights is None:
            object.__setattr__(self, 'weights', SchedulingWeights())
        # Default preference score map
        if self.preference_score_map is None:
            object.__setattr__(self, 'preference_score_map', {
                1: 100,
                2:  80,
                3:  60,
                4:  40,
                5:  20,
            })

    def get_preference_score(self, priority: int) -> float:
        """Return the normalised preference score for a given priority (1–5)."""
        return float(self.preference_score_map.get(priority, 0))


# ── Singleton instance ────────────────────────────────────────

DEFAULT_CONFIG = SchedulingConfig()
