// ============================================================
// e-Uparjan Sprint 2B — Schedule Mock Data
// ============================================================

export type ScheduleEntryStatus = 'scheduled' | 'pending-review' | 'capacity-limited' | 'waiting';
export type PublishStatus       = 'draft' | 'generated' | 'under-review' | 'published';

export interface ScheduleEntry {
  id:               string;
  registrationId:   string;
  farmerName:       string;
  district:         string;
  village:          string;
  crop:             string;
  estimatedQtyMT:   number;
  preferredCentre:  string;
  assignedCentre:   string;
  procurementDate:  string;
  reportingWindow:  string;
  graceWindow:      string;
  status:           ScheduleEntryStatus;
  preference1:      string;
  preference2:      string;
  preference3:      string;
  preference4:      string;
  preference5:      string;
}

export interface PublishedScheduleInfo {
  publishStatus:    PublishStatus;
  publicationDate:  string;
  farmersScheduled: number;
  centresIncluded:  number;
  datesRange:       string;
  avgUtilization:   number;
}

export const SCHEDULE_ENTRIES: ScheduleEntry[] = [
  { id: 'SCH-001', registrationId: 'EU-2025-A4X9KP', farmerName: 'Ramesh Kumar Yadav',    district: 'Bhopal',      village: 'Bairagarh', crop: 'Wheat',   estimatedQtyMT: 3.5, preferredCentre: 'Bhopal Central Mandi Centre',        assignedCentre: 'Bhopal Central Mandi Centre',        procurementDate: '15 Feb 2026', reportingWindow: '09:00 – 12:00', graceWindow: '12:00 – 14:00', status: 'scheduled',        preference1: 'Bhopal Central Mandi Centre',       preference2: 'Berasia Agricultural Centre',         preference3: '—', preference4: '—', preference5: '—' },
  { id: 'SCH-002', registrationId: 'EU-2025-B7M2QR', farmerName: 'Sunita Devi Patel',     district: 'Indore',      village: 'Mhow',      crop: 'Wheat',   estimatedQtyMT: 2.0, preferredCentre: 'Indore Krishak Mandi Centre',         assignedCentre: 'Depalpur Gram Uparjan Kendra',       procurementDate: '16 Feb 2026', reportingWindow: '10:00 – 13:00', graceWindow: '13:00 – 15:00', status: 'capacity-limited', preference1: 'Indore Krishak Mandi Centre',        preference2: 'Depalpur Gram Uparjan Kendra',        preference3: 'Ujjain MP State Cooperative Centre', preference4: '—', preference5: '—' },
  { id: 'SCH-003', registrationId: 'EU-2025-C3N8TS', farmerName: 'Mahesh Singh Rajput',   district: 'Gwalior',     village: 'Lashkar',   crop: 'Mustard', estimatedQtyMT: 5.2, preferredCentre: 'Gwalior Regional Grain Centre',       assignedCentre: 'Gwalior Regional Grain Centre',      procurementDate: '17 Feb 2026', reportingWindow: '08:00 – 11:00', graceWindow: '11:00 – 13:00', status: 'scheduled',        preference1: 'Gwalior Regional Grain Centre',      preference2: '—',                                   preference3: '—', preference4: '—', preference5: '—' },
  { id: 'SCH-004', registrationId: 'EU-2025-D6P1LW', farmerName: 'Laxmi Bai Verma',      district: 'Ujjain',      village: 'Maksi',     crop: 'Wheat',   estimatedQtyMT: 1.8, preferredCentre: 'Ujjain MP State Cooperative Centre', assignedCentre: 'Ujjain MP State Cooperative Centre', procurementDate: '18 Feb 2026', reportingWindow: '09:00 – 12:00', graceWindow: '12:00 – 14:00', status: 'pending-review',   preference1: 'Ujjain MP State Cooperative Centre', preference2: 'Tarana Kisan Seva Centre',             preference3: '—', preference4: '—', preference5: '—' },
  { id: 'SCH-005', registrationId: 'EU-2025-E9Q4VX', farmerName: 'Arvind Kumar Tiwari',  district: 'Jabalpur',    village: 'Sihora',    crop: 'Gram',    estimatedQtyMT: 4.1, preferredCentre: 'Jabalpur Divisional Procurement Hub', assignedCentre: 'Jabalpur Divisional Procurement Hub', procurementDate: '19 Feb 2026', reportingWindow: '10:00 – 13:00', graceWindow: '13:00 – 15:00', status: 'scheduled',        preference1: 'Jabalpur Divisional Procurement Hub', preference2: '—',                                  preference3: '—', preference4: '—', preference5: '—' },
  { id: 'SCH-006', registrationId: 'EU-2025-F2R7YZ', farmerName: 'Geeta Kumari Sharma',  district: 'Rewa',        village: 'Mauganj',   crop: 'Wheat',   estimatedQtyMT: 2.7, preferredCentre: 'Rewa Vindhyachal Centre',             assignedCentre: 'Rewa Vindhyachal Centre',             procurementDate: '20 Feb 2026', reportingWindow: '09:00 – 12:00', graceWindow: '12:00 – 14:00', status: 'scheduled',        preference1: 'Rewa Vindhyachal Centre',            preference2: 'Satna Kisan Procurement Centre',       preference3: '—', preference4: '—', preference5: '—' },
  { id: 'SCH-007', registrationId: 'EU-2025-G5S0MA', farmerName: 'Dinesh Prasad Gupta',  district: 'Sagar',       village: 'Khurai',    crop: 'Wheat',   estimatedQtyMT: 6.0, preferredCentre: 'Sagar Bundelkhand Kendra',            assignedCentre: 'Sagar Bundelkhand Kendra',            procurementDate: '21 Feb 2026', reportingWindow: '08:00 – 11:00', graceWindow: '11:00 – 13:00', status: 'scheduled',        preference1: 'Sagar Bundelkhand Kendra',           preference2: '—',                                   preference3: '—', preference4: '—', preference5: '—' },
  { id: 'SCH-008', registrationId: 'EU-2025-H8T3NB', farmerName: 'Pradeep Singh Chauhan',district: 'Indore',      village: 'Palda',     crop: 'Soybean', estimatedQtyMT: 3.2, preferredCentre: 'Indore Krishak Mandi Centre',         assignedCentre: 'Indore Krishak Mandi Centre',         procurementDate: '15 Feb 2026', reportingWindow: '14:00 – 17:00', graceWindow: '17:00 – 18:00', status: 'capacity-limited', preference1: 'Indore Krishak Mandi Centre',        preference2: 'Depalpur Gram Uparjan Kendra',        preference3: 'Dewas Industrial Procurement Centre', preference4: '—', preference5: '—' },
  { id: 'SCH-009', registrationId: 'EU-2025-I1U6PC', farmerName: 'Meena Devi Prajapati', district: 'Bhopal',      village: 'Misrod',    crop: 'Wheat',   estimatedQtyMT: 1.5, preferredCentre: 'Bhopal Central Mandi Centre',        assignedCentre: 'Berasia Agricultural Centre',         procurementDate: '22 Feb 2026', reportingWindow: '09:00 – 12:00', graceWindow: '12:00 – 14:00', status: 'waiting',          preference1: 'Bhopal Central Mandi Centre',       preference2: 'Berasia Agricultural Centre',         preference3: 'Hoshangabad Narmada Valley Centre', preference4: '—', preference5: '—' },
  { id: 'SCH-010', registrationId: 'EU-2025-J4V9QD', farmerName: 'Rajendra Prasad Mishra',district:'Hoshangabad', village: 'Itarsi',    crop: 'Wheat',   estimatedQtyMT: 4.8, preferredCentre: 'Hoshangabad Narmada Valley Centre',  assignedCentre: 'Hoshangabad Narmada Valley Centre',   procurementDate: '18 Feb 2026', reportingWindow: '10:00 – 13:00', graceWindow: '13:00 – 15:00', status: 'scheduled',        preference1: 'Hoshangabad Narmada Valley Centre', preference2: 'Sagar Bundelkhand Kendra',             preference3: '—', preference4: '—', preference5: '—' },
];

export const PUBLISHED_SCHEDULE_INFO: PublishedScheduleInfo = {
  publishStatus:    'draft',
  publicationDate:  '—',
  farmersScheduled: 11430,
  centresIncluded:  118,
  datesRange:       '15 Feb 2026 – 28 May 2026',
  avgUtilization:   72,
};

export const SCHEDULE_DISTRICTS = [...new Set(SCHEDULE_ENTRIES.map((e) => e.district))].sort().map((d) => ({ value: d, label: d }));
export const SCHEDULE_CROPS     = [...new Set(SCHEDULE_ENTRIES.map((e) => e.crop))].sort().map((c) => ({ value: c, label: c }));
export const SCHEDULE_CENTRES   = [...new Set(SCHEDULE_ENTRIES.map((e) => e.assignedCentre))].sort().map((c) => ({ value: c, label: c }));
export const SCHEDULE_DATES     = [...new Set(SCHEDULE_ENTRIES.map((e) => e.procurementDate))].map((d) => ({ value: d, label: d }));
export const SCHEDULE_STATUSES  = [
  { value: 'scheduled',        label: 'Scheduled' },
  { value: 'pending-review',   label: 'Pending Review' },
  { value: 'capacity-limited', label: 'Capacity Limited' },
  { value: 'waiting',          label: 'Waiting' },
];
