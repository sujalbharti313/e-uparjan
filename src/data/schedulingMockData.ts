// ============================================================
// e-Uparjan Sprint 2B — Scheduling Mock Data
// ============================================================

export type SchedulingStatus = 'draft' | 'generated' | 'under-review' | 'published';

export interface RegistrationSummary {
  totalRegistered:       number;
  verifiedFarmers:       number;
  withCropInfo:          number;
  withCentrePreferences: number;
  pendingVerification:   number;
  requireAttention:      number;
}

export interface CapacitySummary {
  totalCentres:       number;
  totalDailyCapacity: number;
  allocatedCapacity:  number;
  remainingCapacity:  number;
  utilizationPct:     number;
}

export interface ReadinessSummary {
  farmersReady:       number;
  farmersAttention:   number;
  availableCapacity:  number;
  estimatedDemand:    number;
  readinessPct:       number;
  status:             'ready' | 'partial' | 'not-ready';
}

export interface PreferenceDistribution {
  preference: number;
  label:      string;
  farmers:    number;
  pct:        number;
}

export interface CentreCapacityRow {
  id:              string;
  name:            string;
  district:        string;
  dailyCapacity:   number;
  expectedFarmers: number;
  allocatedLoad:   number;
  remaining:       number;
  utilizationPct:  number;
  status:          'normal' | 'moderate' | 'high-load' | 'critical';
}

export interface SimulationResult {
  farmersProcessed:       number;
  farmersScheduled:       number;
  farmersPending:         number;
  centresUtilized:        number;
  avgCapacityUtilization: number;
  highLoadCentres:        number;
  completedAt:            string;
}

export const REGISTRATION_SUMMARY: RegistrationSummary = {
  totalRegistered:       12450,
  verifiedFarmers:       11890,
  withCropInfo:          12100,
  withCentrePreferences: 11430,
  pendingVerification:   560,
  requireAttention:      350,
};

export const CAPACITY_SUMMARY: CapacitySummary = {
  totalCentres:       125,
  totalDailyCapacity: 227500,
  allocatedCapacity:  136000,
  remainingCapacity:  91500,
  utilizationPct:     60,
};

export const READINESS_SUMMARY: ReadinessSummary = {
  farmersReady:      11430,
  farmersAttention:  1020,
  availableCapacity: 91500,
  estimatedDemand:   74500,
  readinessPct:      92,
  status:            'ready',
};

export const PREFERENCE_DISTRIBUTION: PreferenceDistribution[] = [
  { preference: 1, label: 'Preference 1 — Primary',      farmers: 5420, pct: 44 },
  { preference: 2, label: 'Preference 2 — Second Choice', farmers: 2810, pct: 23 },
  { preference: 3, label: 'Preference 3 — Third Choice',  farmers: 1640, pct: 13 },
  { preference: 4, label: 'Preference 4 — Fourth Choice', farmers:  620, pct:  5 },
  { preference: 5, label: 'Preference 5 — Fifth Choice',  farmers:  330, pct:  3 },
];

export const CENTRE_CAPACITY_ROWS: CentreCapacityRow[] = [
  { id: 'PC-BPL-001', name: 'Bhopal Central Mandi Centre',        district: 'Bhopal',       dailyCapacity: 25000, expectedFarmers: 1820, allocatedLoad: 18500, remaining: 6500,  utilizationPct: 74, status: 'normal'    },
  { id: 'PC-IND-001', name: 'Indore Krishak Mandi Centre',         district: 'Indore',       dailyCapacity: 30000, expectedFarmers: 2340, allocatedLoad: 28200, remaining: 1800,  utilizationPct: 94, status: 'critical'  },
  { id: 'PC-GWA-001', name: 'Gwalior Regional Grain Centre',       district: 'Gwalior',      dailyCapacity: 28000, expectedFarmers: 2050, allocatedLoad: 23500, remaining: 4500,  utilizationPct: 84, status: 'high-load' },
  { id: 'PC-UJJ-001', name: 'Ujjain MP State Cooperative Centre',  district: 'Ujjain',       dailyCapacity: 20000, expectedFarmers: 1200, allocatedLoad: 13800, remaining: 6200,  utilizationPct: 69, status: 'normal'    },
  { id: 'PC-JBP-001', name: 'Jabalpur Divisional Procurement Hub', district: 'Jabalpur',     dailyCapacity: 22000, expectedFarmers: 1680, allocatedLoad: 19100, remaining: 2900,  utilizationPct: 87, status: 'high-load' },
  { id: 'PC-SAG-001', name: 'Sagar Bundelkhand Kendra',            district: 'Sagar',        dailyCapacity: 15000, expectedFarmers:  980, allocatedLoad: 12800, remaining: 2200,  utilizationPct: 85, status: 'moderate'  },
  { id: 'PC-REW-001', name: 'Rewa Vindhyachal Centre',             district: 'Rewa',         dailyCapacity: 18000, expectedFarmers:  860, allocatedLoad: 11200, remaining: 6800,  utilizationPct: 62, status: 'normal'    },
  { id: 'PC-HOS-001', name: 'Hoshangabad Narmada Valley Centre',   district: 'Hoshangabad',  dailyCapacity: 16000, expectedFarmers:  720, allocatedLoad:  8900, remaining: 7100,  utilizationPct: 56, status: 'normal'    },
];

export const SIMULATION_RESULT: SimulationResult = {
  farmersProcessed:       12450,
  farmersScheduled:       11430,
  farmersPending:         1020,
  centresUtilized:        118,
  avgCapacityUtilization: 72,
  highLoadCentres:        18,
  completedAt:            '31 December 2025, 2:14 PM IST',
};

export const SIMULATION_STAGES = [
  { id: 1, label: 'Preparing farmer registration data',   durationMs: 600 },
  { id: 2, label: 'Reading procurement centre capacity',  durationMs: 500 },
  { id: 3, label: 'Evaluating farmer centre preferences', durationMs: 700 },
  { id: 4, label: 'Checking operational availability',    durationMs: 500 },
  { id: 5, label: 'Generating provisional schedule',      durationMs: 800 },
];

export const HIGH_LOAD_CENTRES = CENTRE_CAPACITY_ROWS.filter(
  (c) => c.status === 'high-load' || c.status === 'critical'
);
