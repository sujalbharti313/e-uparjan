// ============================================================
// e-Uparjan Sprint 3A — Procurement Centre Dashboard Mock Data
// Source: Government of Madhya Pradesh e-Uparjan Research
// ============================================================

// ─── Types ────────────────────────────────────────────────────

export type CentreOperatingStatus = 'active' | 'inactive' | 'maintenance' | 'closed';
export type CentreCapacityStatus  = 'normal' | 'moderate' | 'high-load' | 'critical';
export type FarmerArrivalStatus   = 'scheduled' | 'arrived' | 'completed' | 'pending' | 'absent';

export interface CentreInfo {
  centreId:         string;
  centreName:       string;
  district:         string;
  tehsil:           string;
  location:         string;
  address:          string;
  procurementSeason:string;
  operatingStatus:  CentreOperatingStatus;
  operatorName:     string;
  operatorId:       string;
  contactNumber:    string;
}

export interface CentreDailyStats {
  scheduledFarmers:    number;
  farmersExpected:     number;
  farmersArrived:      number;
  procurementCompleted:number;
  remainingCapacity:   number;
  capacityUtilizationPct: number;
}

export interface CentreCapacityInfo {
  totalDailyCapacity:  number;  // trolleys
  scheduledCapacity:   number;
  arrivedCapacity:     number;
  completedCapacity:   number;
  remainingCapacity:   number;
  utilizationPct:      number;
  capacityStatus:      CentreCapacityStatus;
  unit:                string;
}

export interface ScheduledFarmer {
  id:                 string;
  registrationId:     string;
  farmerName:         string;
  mobileNumber:       string;
  district:           string;
  tehsil:             string;
  village:            string;
  crop:               string;
  cultivatedAreaHa:   number;
  estimatedQtyMT:     number;
  assignedCentre:     string;
  procurementDate:    string;
  reportingWindow:    string;
  graceWindow:        string;
  status:             FarmerArrivalStatus;
  // Preferred centres
  preference1:        string;
  preference2:        string;
  preference3:        string;
  preference4:        string;
  preference5:        string;
}

// ─── Centre Information ───────────────────────────────────────

export const CENTRE_INFO: CentreInfo = {
  centreId:          'MP-WHT-001',
  centreName:        'Government Wheat Procurement Centre',
  district:          'Bhopal',
  tehsil:            'Bhopal City',
  location:          'Karond Bypass Road, Bhopal',
  address:           'Karond Bypass Road, Bhopal – 462038, Madhya Pradesh',
  procurementSeason: 'Rabi 2025–26',
  operatingStatus:   'active',
  operatorName:      'Suresh Kumar Verma',
  operatorId:        'OPR-BPL-047',
  contactNumber:     '0755-244-1234',
};

// ─── Daily Statistics ─────────────────────────────────────────

export const CENTRE_DAILY_STATS: CentreDailyStats = {
  scheduledFarmers:     150,
  farmersExpected:      150,
  farmersArrived:        92,
  procurementCompleted:  64,
  remainingCapacity:     86,
  capacityUtilizationPct: 43,
};

// ─── Capacity Information ─────────────────────────────────────

export const CENTRE_CAPACITY: CentreCapacityInfo = {
  totalDailyCapacity: 150,
  scheduledCapacity:  150,
  arrivedCapacity:     92,
  completedCapacity:   64,
  remainingCapacity:   86,
  utilizationPct:      43,
  capacityStatus:      'normal',
  unit:               'Trolleys',
};

// ─── Capacity status thresholds ──────────────────────────────

export const getCapacityStatus = (pct: number): CentreCapacityStatus => {
  if (pct >= 91) return 'critical';
  if (pct >= 76) return 'high-load';
  if (pct >= 51) return 'moderate';
  return 'normal';
};

// ─── Today's Scheduled Farmers ────────────────────────────────

export const SCHEDULED_FARMERS: ScheduledFarmer[] = [
  {
    id:               'SF-001',
    registrationId:   'EU-2025-A4X9KP',
    farmerName:       'Ramesh Kumar Yadav',
    mobileNumber:     '9876543210',
    district:         'Bhopal',
    tehsil:           'Bhopal City',
    village:          'Bairagarh',
    crop:             'Wheat',
    cultivatedAreaHa: 3.5,
    estimatedQtyMT:   3.5,
    assignedCentre:   'Government Wheat Procurement Centre',
    procurementDate:  '15 Feb 2026',
    reportingWindow:  '09:00 – 12:00',
    graceWindow:      '12:00 – 14:00',
    status:           'completed',
    preference1:      'Government Wheat Procurement Centre',
    preference2:      'Berasia Agricultural Centre',
    preference3:      '—',
    preference4:      '—',
    preference5:      '—',
  },
  {
    id:               'SF-002',
    registrationId:   'EU-2025-B7M2QR',
    farmerName:       'Sunita Devi Patel',
    mobileNumber:     '9765432109',
    district:         'Bhopal',
    tehsil:           'Bhopal City',
    village:          'Misrod',
    crop:             'Wheat',
    cultivatedAreaHa: 2.0,
    estimatedQtyMT:   2.0,
    assignedCentre:   'Government Wheat Procurement Centre',
    procurementDate:  '15 Feb 2026',
    reportingWindow:  '09:00 – 12:00',
    graceWindow:      '12:00 – 14:00',
    status:           'arrived',
    preference1:      'Government Wheat Procurement Centre',
    preference2:      'Berasia Agricultural Centre',
    preference3:      '—',
    preference4:      '—',
    preference5:      '—',
  },
  {
    id:               'SF-003',
    registrationId:   'EU-2025-C3N8TS',
    farmerName:       'Mahesh Singh Rajput',
    mobileNumber:     '9654321098',
    district:         'Bhopal',
    tehsil:           'Berasia',
    village:          'Ratibad',
    crop:             'Wheat',
    cultivatedAreaHa: 5.2,
    estimatedQtyMT:   5.2,
    assignedCentre:   'Government Wheat Procurement Centre',
    procurementDate:  '15 Feb 2026',
    reportingWindow:  '09:00 – 12:00',
    graceWindow:      '12:00 – 14:00',
    status:           'arrived',
    preference1:      'Government Wheat Procurement Centre',
    preference2:      '—',
    preference3:      '—',
    preference4:      '—',
    preference5:      '—',
  },
  {
    id:               'SF-004',
    registrationId:   'EU-2025-D6P1LW',
    farmerName:       'Laxmi Bai Verma',
    mobileNumber:     '9543210987',
    district:         'Bhopal',
    tehsil:           'Bhopal City',
    village:          'Bairagarh',
    crop:             'Wheat',
    cultivatedAreaHa: 1.8,
    estimatedQtyMT:   1.8,
    assignedCentre:   'Government Wheat Procurement Centre',
    procurementDate:  '15 Feb 2026',
    reportingWindow:  '09:00 – 12:00',
    graceWindow:      '12:00 – 14:00',
    status:           'scheduled',
    preference1:      'Government Wheat Procurement Centre',
    preference2:      'Berasia Agricultural Centre',
    preference3:      '—',
    preference4:      '—',
    preference5:      '—',
  },
  {
    id:               'SF-005',
    registrationId:   'EU-2025-E9Q4VX',
    farmerName:       'Arvind Kumar Tiwari',
    mobileNumber:     '9432109876',
    district:         'Bhopal',
    tehsil:           'Berasia',
    village:          'Raisen Road',
    crop:             'Wheat',
    cultivatedAreaHa: 4.1,
    estimatedQtyMT:   4.1,
    assignedCentre:   'Government Wheat Procurement Centre',
    procurementDate:  '15 Feb 2026',
    reportingWindow:  '13:00 – 16:00',
    graceWindow:      '16:00 – 17:30',
    status:           'scheduled',
    preference1:      'Government Wheat Procurement Centre',
    preference2:      '—',
    preference3:      '—',
    preference4:      '—',
    preference5:      '—',
  },
  {
    id:               'SF-006',
    registrationId:   'EU-2025-F2R7YZ',
    farmerName:       'Geeta Kumari Sharma',
    mobileNumber:     '9321098765',
    district:         'Bhopal',
    tehsil:           'Bhopal City',
    village:          'Misrod',
    crop:             'Wheat',
    cultivatedAreaHa: 2.7,
    estimatedQtyMT:   2.7,
    assignedCentre:   'Government Wheat Procurement Centre',
    procurementDate:  '15 Feb 2026',
    reportingWindow:  '13:00 – 16:00',
    graceWindow:      '16:00 – 17:30',
    status:           'completed',
    preference1:      'Government Wheat Procurement Centre',
    preference2:      'Berasia Agricultural Centre',
    preference3:      '—',
    preference4:      '—',
    preference5:      '—',
  },
  {
    id:               'SF-007',
    registrationId:   'EU-2025-G5S0MA',
    farmerName:       'Dinesh Prasad Gupta',
    mobileNumber:     '9210987654',
    district:         'Bhopal',
    tehsil:           'Bhopal City',
    village:          'Ratibad',
    crop:             'Wheat',
    cultivatedAreaHa: 6.0,
    estimatedQtyMT:   6.0,
    assignedCentre:   'Government Wheat Procurement Centre',
    procurementDate:  '15 Feb 2026',
    reportingWindow:  '13:00 – 16:00',
    graceWindow:      '16:00 – 17:30',
    status:           'pending',
    preference1:      'Government Wheat Procurement Centre',
    preference2:      'Berasia Agricultural Centre',
    preference3:      '—',
    preference4:      '—',
    preference5:      '—',
  },
  {
    id:               'SF-008',
    registrationId:   'EU-2025-H8T3NB',
    farmerName:       'Pradeep Singh Chauhan',
    mobileNumber:     '9109876543',
    district:         'Bhopal',
    tehsil:           'Berasia',
    village:          'Berasia',
    crop:             'Wheat',
    cultivatedAreaHa: 3.2,
    estimatedQtyMT:   3.2,
    assignedCentre:   'Government Wheat Procurement Centre',
    procurementDate:  '15 Feb 2026',
    reportingWindow:  '08:00 – 11:00',
    graceWindow:      '11:00 – 13:00',
    status:           'completed',
    preference1:      'Government Wheat Procurement Centre',
    preference2:      '—',
    preference3:      '—',
    preference4:      '—',
    preference5:      '—',
  },
  {
    id:               'SF-009',
    registrationId:   'EU-2025-I1U6PC',
    farmerName:       'Meena Devi Prajapati',
    mobileNumber:     '9098765432',
    district:         'Bhopal',
    tehsil:           'Bhopal City',
    village:          'Bairagarh',
    crop:             'Wheat',
    cultivatedAreaHa: 1.5,
    estimatedQtyMT:   1.5,
    assignedCentre:   'Government Wheat Procurement Centre',
    procurementDate:  '15 Feb 2026',
    reportingWindow:  '08:00 – 11:00',
    graceWindow:      '11:00 – 13:00',
    status:           'arrived',
    preference1:      'Government Wheat Procurement Centre',
    preference2:      'Berasia Agricultural Centre',
    preference3:      '—',
    preference4:      '—',
    preference5:      '—',
  },
  {
    id:               'SF-010',
    registrationId:   'EU-2025-J4V9QD',
    farmerName:       'Rajendra Prasad Mishra',
    mobileNumber:     '9987654321',
    district:         'Bhopal',
    tehsil:           'Bhopal City',
    village:          'Misrod',
    crop:             'Wheat',
    cultivatedAreaHa: 4.8,
    estimatedQtyMT:   4.8,
    assignedCentre:   'Government Wheat Procurement Centre',
    procurementDate:  '15 Feb 2026',
    reportingWindow:  '08:00 – 11:00',
    graceWindow:      '11:00 – 13:00',
    status:           'absent',
    preference1:      'Government Wheat Procurement Centre',
    preference2:      'Berasia Agricultural Centre',
    preference3:      '—',
    preference4:      '—',
    preference5:      '—',
  },
];

// ─── Mock last-updated ────────────────────────────────────────

export const CENTRE_LAST_UPDATED = '15 February 2026, 10:30 AM IST';
export const CENTRE_TODAY_DATE   = '15 February 2026 (Sunday)';
