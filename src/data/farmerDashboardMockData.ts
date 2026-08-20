// ============================================================
// e-Uparjan Sprint 4 — Farmer Dashboard Mock Data
// ============================================================

export type RegistrationStatus    = 'pending' | 'approved' | 'rejected' | 'under-review';
export type SchedulingStatus      = 'scheduling-pending' | 'scheduled' | 'completed';
export type TokenStatus4          = 'not-generated' | 'generated' | 'waiting' | 'called' | 'in-procurement' | 'completed';
export type ProcurementStatus4    = 'scheduled' | 'awaiting-arrival' | 'arrived' | 'in-queue' | 'in-procurement' | 'completed';
export type ProcurementWindow4    = 'primary' | 'buffer-1' | 'buffer-2' | 'completed';

export interface FarmerProfile {
  registrationId:   string;
  farmerName:       string;
  fatherName:       string;
  gender:           string;
  dateOfBirth:      string;
  mobileNumber:     string;
  aadhaarLast4:     string;
  district:         string;
  tehsil:           string;
  village:          string;
  address:          string;
  registrationDate: string;
  registrationStatus: RegistrationStatus;
}

export interface FarmerLandInfo {
  surveyNumber:    string;
  landAreaHa:      number;
  ownershipType:   string;
  irrigationType:  string;
  landDistrict:    string;
  landVillage:     string;
}

export interface FarmerCropInfo {
  cropType:             string;
  season:               string;
  areaUnderCultivation: number;
  expectedYieldMT:      number;
}

export interface FarmerPreferredCentres {
  preference1: string;
  preference2: string;
  preference3: string;
  preference4: string;
  preference5: string;
}

export interface FarmerSchedule {
  schedulingStatus:   SchedulingStatus;
  assignedCentreId:   string;
  assignedCentreName: string;
  assignedCentreDistrict: string;
  assignedCentreTehsil:   string;
  assignedCentreAddress:  string;
  assignedCentreContact:  string;
  primaryDate:        string;
  reportingWindow:    string;
  graceWindow:        string;
  bufferDay1:         string;
  bufferDay2:         string;
  currentWindow:      ProcurementWindow4;
}

export interface FarmerToken {
  tokenStatus:     TokenStatus4;
  tokenNumber:     string;
  queuePosition:   number;
  assignedCentre:  string;
  procurementDate: string;
  reportingWindow: string;
}

export interface FarmerProcurement {
  procurementStatus: ProcurementStatus4;
  scheduledDate:     string;
  assignedCentre:    string;
  tokenNumber:       string;
  estimatedQtyMT:    number;
  completionDate:    string;
  completionStatus:  string;
}

// ─── Farmer Profile ────────────────────────────────────────────

export const FARMER_PROFILE: FarmerProfile = {
  registrationId:    'EU-2025-A4X9KP',
  farmerName:        'Ramesh Kumar Yadav',
  fatherName:        'Shyam Kumar Yadav',
  gender:            'Male',
  dateOfBirth:       '15 March 1978',
  mobileNumber:      '9876543210',
  aadhaarLast4:      '3210',
  district:          'Bhopal',
  tehsil:            'Bhopal City',
  village:           'Bairagarh',
  address:           'House No. 42, Gram Bairagarh, Bhopal – 462038',
  registrationDate:  '28 December 2025',
  registrationStatus:'approved',
};

export const FARMER_LAND: FarmerLandInfo = {
  surveyNumber:   'KH/BPL/2024/0847',
  landAreaHa:     3.5,
  ownershipType:  'Self Owned',
  irrigationType: 'Canal Irrigation',
  landDistrict:   'Bhopal',
  landVillage:    'Bairagarh',
};

export const FARMER_CROP: FarmerCropInfo = {
  cropType:             'Wheat (Gehun)',
  season:               'Rabi 2025–26',
  areaUnderCultivation: 3.5,
  expectedYieldMT:      3.5,
};

export const FARMER_PREFERRED_CENTRES: FarmerPreferredCentres = {
  preference1: 'Government Wheat Procurement Centre, Bhopal',
  preference2: 'Berasia Agricultural Procurement Centre, Bhopal',
  preference3: 'Hoshangabad Narmada Valley Centre',
  preference4: '—',
  preference5: '—',
};

export const FARMER_SCHEDULE: FarmerSchedule = {
  schedulingStatus:       'scheduled',
  assignedCentreId:       'MP-WHT-001',
  assignedCentreName:     'Government Wheat Procurement Centre',
  assignedCentreDistrict: 'Bhopal',
  assignedCentreTehsil:   'Bhopal City',
  assignedCentreAddress:  'Karond Bypass Road, Bhopal – 462038',
  assignedCentreContact:  '0755-244-1234',
  primaryDate:            '15 February 2026',
  reportingWindow:        '09:00 AM – 12:00 PM',
  graceWindow:            '12:00 PM – 02:00 PM',
  bufferDay1:             '16 February 2026',
  bufferDay2:             '17 February 2026',
  currentWindow:          'primary',
};

export const FARMER_TOKEN: FarmerToken = {
  tokenStatus:     'generated',
  tokenNumber:     'TKN-0042',
  queuePosition:   2,
  assignedCentre:  'Government Wheat Procurement Centre',
  procurementDate: '15 February 2026',
  reportingWindow: '09:00 AM – 12:00 PM',
};

export const FARMER_PROCUREMENT: FarmerProcurement = {
  procurementStatus: 'awaiting-arrival',
  scheduledDate:     '15 February 2026',
  assignedCentre:    'Government Wheat Procurement Centre',
  tokenNumber:       'TKN-0042',
  estimatedQtyMT:    3.5,
  completionDate:    '—',
  completionStatus:  '—',
};

// ─── Schedule workflow steps ───────────────────────────────────

export const WORKFLOW_STEPS_FARMER = [
  { id: 1, label: 'Registration',         desc: 'Kisan Panjiyan completed'              },
  { id: 2, label: 'Schedule Assigned',    desc: 'Date and centre assigned automatically' },
  { id: 3, label: 'Centre Assigned',      desc: 'Procurement centre confirmed'           },
  { id: 4, label: 'Token Generated',      desc: 'Your token is ready'                   },
  { id: 5, label: 'Report at Centre',     desc: 'Arrive at assigned centre'              },
  { id: 6, label: 'Procurement',          desc: 'Crop procurement process'               },
  { id: 7, label: 'Completed',            desc: 'Procurement successfully completed'     },
];

// Active step: 1=Registration done, 2=Scheduled, 3=Centre, 4=Token, 5=Report, 6=In-proc, 7=Done
export const FARMER_ACTIVE_STEP = 4; // Token Generated
