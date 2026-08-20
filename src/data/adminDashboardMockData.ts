// ============================================================
// e-Uparjan Sprint 2A — Admin Dashboard Mock Data
// Government Administrator Decision Support Dashboard
// All values are demonstration data only.
// ============================================================

// ─── Types ────────────────────────────────────────────────────

export type SeasonStatus   = 'active' | 'pending' | 'completed' | 'not-started';
export type CentreStatus   = 'normal' | 'moderate' | 'high-load' | 'critical';
export type SystemStatus   = 'operational' | 'degraded' | 'down' | 'not-connected';
export type FarmerStatus   = 'verified' | 'pending' | 'incomplete' | 'rejected';

export interface AdminStats {
  registeredFarmers:       number;
  farmersReadyForSchedule: number;
  procurementCentres:      number;
  totalDailyCapacity:      number; // in trolleys
  pendingScheduling:       number;
  highLoadCentres:         number;
}

export interface ProcurementSeason {
  name:                string;
  year:                string;
  crop:                string;
  registrationStatus:  SeasonStatus;
  schedulingStatus:    SeasonStatus;
  procurementStatus:   SeasonStatus;
  registrationOpen:    string;
  registrationClose:   string;
  procurementStart:    string;
  procurementEnd:      string;
  totalRegistered:     number;
  targetProcurement:   number; // metric tonnes
}

export interface SchedulingReadiness {
  totalRegistered:          number;
  verifiedFarmers:          number;
  withCropInfo:             number;
  withCentrePreferences:    number;
  availableCapacityMT:      number;
  readinessPercent:         number;
  status:                   'ready' | 'partial' | 'not-ready';
}

export interface AdminCentreRow {
  id:                string;
  name:              string;
  district:          string;
  dailyCapacityMT:   number;
  allocatedMT:       number;
  remainingMT:       number;
  utilizationPct:    number;
  status:            CentreStatus;
}

export interface AdminFarmerRow {
  registrationId:  string;
  farmerName:      string;
  district:        string;
  crop:            string;
  landAreaHa:      number;
  preferredCentre: string;
  status:          FarmerStatus;
  registeredOn:    string;
}

export interface SystemStatusItem {
  label:   string;
  status:  SystemStatus;
  note?:   string;
}

// ─── Dashboard Statistics ─────────────────────────────────────

export const ADMIN_STATS: AdminStats = {
  registeredFarmers:       12450,
  farmersReadyForSchedule: 10820,
  procurementCentres:      125,
  totalDailyCapacity:      7500,
  pendingScheduling:       2570,
  highLoadCentres:         18,
};

// ─── Current Procurement Season ───────────────────────────────

export const CURRENT_SEASON: ProcurementSeason = {
  name:               'Rabi Season',
  year:               '2025–26',
  crop:               'Wheat (Gehun)',
  registrationStatus: 'completed',
  schedulingStatus:   'pending',
  procurementStatus:  'not-started',
  registrationOpen:   '01 November 2025',
  registrationClose:  '31 December 2025',
  procurementStart:   '01 February 2026',
  procurementEnd:     '31 May 2026',
  totalRegistered:    12450,
  targetProcurement:  450000,
};

// ─── Scheduling Readiness ─────────────────────────────────────

export const SCHEDULING_READINESS: SchedulingReadiness = {
  totalRegistered:          12450,
  verifiedFarmers:          11890,
  withCropInfo:             12100,
  withCentrePreferences:    11430,
  availableCapacityMT:      227500,
  readinessPercent:         92,
  status:                   'ready',
};

// ─── Procurement Centre Overview ──────────────────────────────

export const ADMIN_CENTRE_ROWS: AdminCentreRow[] = [
  {
    id:              'PC-BPL-001',
    name:            'Bhopal Central Mandi Centre',
    district:        'Bhopal',
    dailyCapacityMT: 25000,
    allocatedMT:     18500,
    remainingMT:     6500,
    utilizationPct:  74,
    status:          'normal',
  },
  {
    id:              'PC-IND-001',
    name:            'Indore Krishak Mandi Centre',
    district:        'Indore',
    dailyCapacityMT: 30000,
    allocatedMT:     28200,
    remainingMT:     1800,
    utilizationPct:  94,
    status:          'critical',
  },
  {
    id:              'PC-GWA-001',
    name:            'Gwalior Regional Grain Centre',
    district:        'Gwalior',
    dailyCapacityMT: 28000,
    allocatedMT:     23500,
    remainingMT:     4500,
    utilizationPct:  84,
    status:          'high-load',
  },
  {
    id:              'PC-UJJ-001',
    name:            'Ujjain MP State Cooperative Centre',
    district:        'Ujjain',
    dailyCapacityMT: 20000,
    allocatedMT:     13800,
    remainingMT:     6200,
    utilizationPct:  69,
    status:          'normal',
  },
  {
    id:              'PC-JBP-001',
    name:            'Jabalpur Divisional Procurement Hub',
    district:        'Jabalpur',
    dailyCapacityMT: 22000,
    allocatedMT:     19100,
    remainingMT:     2900,
    utilizationPct:  87,
    status:          'high-load',
  },
  {
    id:              'PC-REW-001',
    name:            'Rewa Vindhyachal Centre',
    district:        'Rewa',
    dailyCapacityMT: 18000,
    allocatedMT:     11200,
    remainingMT:     6800,
    utilizationPct:  62,
    status:          'normal',
  },
  {
    id:              'PC-SAG-001',
    name:            'Sagar Bundelkhand Kendra',
    district:        'Sagar',
    dailyCapacityMT: 15000,
    allocatedMT:     12800,
    remainingMT:     2200,
    utilizationPct:  85,
    status:          'moderate',
  },
  {
    id:              'PC-HOS-001',
    name:            'Hoshangabad Narmada Valley Centre',
    district:        'Hoshangabad',
    dailyCapacityMT: 16000,
    allocatedMT:     8900,
    remainingMT:     7100,
    utilizationPct:  56,
    status:          'normal',
  },
];

// ─── Recently Registered / Pending Farmers ────────────────────

export const ADMIN_FARMER_ROWS: AdminFarmerRow[] = [
  {
    registrationId: 'EU-2025-A4X9KP',
    farmerName:     'Ramesh Kumar Yadav',
    district:       'Bhopal',
    crop:           'Wheat',
    landAreaHa:     3.5,
    preferredCentre:'Bhopal Central Mandi Centre',
    status:         'verified',
    registeredOn:   '28 Dec 2025',
  },
  {
    registrationId: 'EU-2025-B7M2QR',
    farmerName:     'Sunita Devi Patel',
    district:       'Indore',
    crop:           'Wheat',
    landAreaHa:     2.0,
    preferredCentre:'Indore Krishak Mandi Centre',
    status:         'pending',
    registeredOn:   '29 Dec 2025',
  },
  {
    registrationId: 'EU-2025-C3N8TS',
    farmerName:     'Mahesh Singh Rajput',
    district:       'Gwalior',
    crop:           'Mustard',
    landAreaHa:     5.2,
    preferredCentre:'Gwalior Regional Grain Centre',
    status:         'verified',
    registeredOn:   '29 Dec 2025',
  },
  {
    registrationId: 'EU-2025-D6P1LW',
    farmerName:     'Laxmi Bai Verma',
    district:       'Ujjain',
    crop:           'Wheat',
    landAreaHa:     1.8,
    preferredCentre:'Ujjain MP State Cooperative Centre',
    status:         'incomplete',
    registeredOn:   '30 Dec 2025',
  },
  {
    registrationId: 'EU-2025-E9Q4VX',
    farmerName:     'Arvind Kumar Tiwari',
    district:       'Jabalpur',
    crop:           'Gram',
    landAreaHa:     4.1,
    preferredCentre:'Jabalpur Divisional Procurement Hub',
    status:         'verified',
    registeredOn:   '30 Dec 2025',
  },
  {
    registrationId: 'EU-2025-F2R7YZ',
    farmerName:     'Geeta Kumari Sharma',
    district:       'Rewa',
    crop:           'Wheat',
    landAreaHa:     2.7,
    preferredCentre:'Rewa Vindhyachal Centre',
    status:         'pending',
    registeredOn:   '31 Dec 2025',
  },
  {
    registrationId: 'EU-2025-G5S0MA',
    farmerName:     'Dinesh Prasad Gupta',
    district:       'Sagar',
    crop:           'Wheat',
    landAreaHa:     6.0,
    preferredCentre:'Sagar Bundelkhand Kendra',
    status:         'verified',
    registeredOn:   '31 Dec 2025',
  },
];

// ─── System Status ────────────────────────────────────────────

export const SYSTEM_STATUS_ITEMS: SystemStatusItem[] = [
  { label: 'Registration System',       status: 'operational' },
  { label: 'Farmer Data',               status: 'operational' },
  { label: 'Procurement Centre Data',   status: 'operational' },
  { label: 'Scheduling Data',           status: 'operational', note: 'Ready for AI processing' },
  { label: 'AI Engine',                 status: 'not-connected', note: 'Available in Sprint 2B' },
];

// ─── Last updated (mock) ──────────────────────────────────────

export const LAST_UPDATED = '31 December 2025, 11:45 AM IST';
