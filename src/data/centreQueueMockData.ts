// ============================================================
// e-Uparjan Sprint 3B — Centre Queue Mock Data
// ============================================================

export type QueueArrivalStatus     = 'not-arrived' | 'arrived' | 'waiting' | 'in-procurement' | 'completed';
export type QueueProcurementStatus = 'pending' | 'in-progress' | 'completed';
export type ProcurementWindow      = 'primary' | 'buffer-1' | 'buffer-2' | 'completed';

export interface QueueEntry {
  queuePosition:      number;
  tokenNumber:        string;
  registrationId:     string;
  farmerName:         string;
  mobileNumber:       string;
  district:           string;
  tehsil:             string;
  village:            string;
  crop:               string;
  cultivatedAreaHa:   number;
  estimatedQtyMT:     number;
  scheduledDate:      string;
  reportingWindow:    string;
  bufferDay1:         string;
  bufferDay2:         string;
  graceWindow:        string;
  arrivalStatus:      QueueArrivalStatus;
  procurementStatus:  QueueProcurementStatus;
  currentWindow:      ProcurementWindow;
  preference1:        string;
  preference2:        string;
  preference3:        string;
  preference4:        string;
  preference5:        string;
}

export interface QueueSummary {
  totalScheduled:    number;
  arrived:           number;
  waiting:           number;
  inProcurement:     number;
  completed:         number;
  notArrived:        number;
}

// ─── Queue Entries ────────────────────────────────────────────

export const INITIAL_QUEUE: QueueEntry[] = [
  {
    queuePosition: 1,  tokenNumber: 'TKN-0041', registrationId: 'EU-2025-H8T3NB',
    farmerName: 'Pradeep Singh Chauhan',  mobileNumber: '9109876543',
    district: 'Bhopal', tehsil: 'Berasia', village: 'Berasia',
    crop: 'Wheat', cultivatedAreaHa: 3.2, estimatedQtyMT: 3.2,
    scheduledDate: '15 Feb 2026', reportingWindow: '08:00 – 11:00',
    bufferDay1: '16 Feb 2026', bufferDay2: '17 Feb 2026', graceWindow: '11:00 – 13:00',
    arrivalStatus: 'completed', procurementStatus: 'completed', currentWindow: 'completed',
    preference1: 'Government Wheat Procurement Centre', preference2: '—', preference3: '—', preference4: '—', preference5: '—',
  },
  {
    queuePosition: 2,  tokenNumber: 'TKN-0042', registrationId: 'EU-2025-A4X9KP',
    farmerName: 'Ramesh Kumar Yadav',     mobileNumber: '9876543210',
    district: 'Bhopal', tehsil: 'Bhopal City', village: 'Bairagarh',
    crop: 'Wheat', cultivatedAreaHa: 3.5, estimatedQtyMT: 3.5,
    scheduledDate: '15 Feb 2026', reportingWindow: '09:00 – 12:00',
    bufferDay1: '16 Feb 2026', bufferDay2: '17 Feb 2026', graceWindow: '12:00 – 14:00',
    arrivalStatus: 'in-procurement', procurementStatus: 'in-progress', currentWindow: 'primary',
    preference1: 'Government Wheat Procurement Centre', preference2: 'Berasia Agricultural Centre', preference3: '—', preference4: '—', preference5: '—',
  },
  {
    queuePosition: 3,  tokenNumber: 'TKN-0043', registrationId: 'EU-2025-F2R7YZ',
    farmerName: 'Geeta Kumari Sharma',    mobileNumber: '9321098765',
    district: 'Bhopal', tehsil: 'Bhopal City', village: 'Misrod',
    crop: 'Wheat', cultivatedAreaHa: 2.7, estimatedQtyMT: 2.7,
    scheduledDate: '15 Feb 2026', reportingWindow: '09:00 – 12:00',
    bufferDay1: '16 Feb 2026', bufferDay2: '17 Feb 2026', graceWindow: '12:00 – 14:00',
    arrivalStatus: 'waiting', procurementStatus: 'pending', currentWindow: 'primary',
    preference1: 'Government Wheat Procurement Centre', preference2: 'Berasia Agricultural Centre', preference3: '—', preference4: '—', preference5: '—',
  },
  {
    queuePosition: 4,  tokenNumber: 'TKN-0044', registrationId: 'EU-2025-B7M2QR',
    farmerName: 'Sunita Devi Patel',      mobileNumber: '9765432109',
    district: 'Bhopal', tehsil: 'Bhopal City', village: 'Misrod',
    crop: 'Wheat', cultivatedAreaHa: 2.0, estimatedQtyMT: 2.0,
    scheduledDate: '15 Feb 2026', reportingWindow: '09:00 – 12:00',
    bufferDay1: '16 Feb 2026', bufferDay2: '17 Feb 2026', graceWindow: '12:00 – 14:00',
    arrivalStatus: 'waiting', procurementStatus: 'pending', currentWindow: 'primary',
    preference1: 'Government Wheat Procurement Centre', preference2: 'Berasia Agricultural Centre', preference3: '—', preference4: '—', preference5: '—',
  },
  {
    queuePosition: 5,  tokenNumber: 'TKN-0045', registrationId: 'EU-2025-C3N8TS',
    farmerName: 'Mahesh Singh Rajput',    mobileNumber: '9654321098',
    district: 'Bhopal', tehsil: 'Berasia', village: 'Ratibad',
    crop: 'Wheat', cultivatedAreaHa: 5.2, estimatedQtyMT: 5.2,
    scheduledDate: '15 Feb 2026', reportingWindow: '09:00 – 12:00',
    bufferDay1: '16 Feb 2026', bufferDay2: '17 Feb 2026', graceWindow: '12:00 – 14:00',
    arrivalStatus: 'arrived', procurementStatus: 'pending', currentWindow: 'primary',
    preference1: 'Government Wheat Procurement Centre', preference2: '—', preference3: '—', preference4: '—', preference5: '—',
  },
  {
    queuePosition: 6,  tokenNumber: 'TKN-0046', registrationId: 'EU-2025-I1U6PC',
    farmerName: 'Meena Devi Prajapati',   mobileNumber: '9098765432',
    district: 'Bhopal', tehsil: 'Bhopal City', village: 'Bairagarh',
    crop: 'Wheat', cultivatedAreaHa: 1.5, estimatedQtyMT: 1.5,
    scheduledDate: '15 Feb 2026', reportingWindow: '09:00 – 12:00',
    bufferDay1: '16 Feb 2026', bufferDay2: '17 Feb 2026', graceWindow: '12:00 – 14:00',
    arrivalStatus: 'arrived', procurementStatus: 'pending', currentWindow: 'primary',
    preference1: 'Government Wheat Procurement Centre', preference2: 'Berasia Agricultural Centre', preference3: '—', preference4: '—', preference5: '—',
  },
  {
    queuePosition: 7,  tokenNumber: 'TKN-0047', registrationId: 'EU-2025-D6P1LW',
    farmerName: 'Laxmi Bai Verma',        mobileNumber: '9543210987',
    district: 'Bhopal', tehsil: 'Bhopal City', village: 'Bairagarh',
    crop: 'Wheat', cultivatedAreaHa: 1.8, estimatedQtyMT: 1.8,
    scheduledDate: '15 Feb 2026', reportingWindow: '13:00 – 16:00',
    bufferDay1: '16 Feb 2026', bufferDay2: '17 Feb 2026', graceWindow: '16:00 – 17:30',
    arrivalStatus: 'not-arrived', procurementStatus: 'pending', currentWindow: 'primary',
    preference1: 'Government Wheat Procurement Centre', preference2: 'Berasia Agricultural Centre', preference3: '—', preference4: '—', preference5: '—',
  },
  {
    queuePosition: 8,  tokenNumber: 'TKN-0048', registrationId: 'EU-2025-E9Q4VX',
    farmerName: 'Arvind Kumar Tiwari',    mobileNumber: '9432109876',
    district: 'Bhopal', tehsil: 'Berasia', village: 'Raisen Road',
    crop: 'Wheat', cultivatedAreaHa: 4.1, estimatedQtyMT: 4.1,
    scheduledDate: '15 Feb 2026', reportingWindow: '13:00 – 16:00',
    bufferDay1: '16 Feb 2026', bufferDay2: '17 Feb 2026', graceWindow: '16:00 – 17:30',
    arrivalStatus: 'not-arrived', procurementStatus: 'pending', currentWindow: 'primary',
    preference1: 'Government Wheat Procurement Centre', preference2: '—', preference3: '—', preference4: '—', preference5: '—',
  },
  {
    queuePosition: 9,  tokenNumber: 'TKN-0049', registrationId: 'EU-2025-G5S0MA',
    farmerName: 'Dinesh Prasad Gupta',    mobileNumber: '9210987654',
    district: 'Bhopal', tehsil: 'Bhopal City', village: 'Ratibad',
    crop: 'Wheat', cultivatedAreaHa: 6.0, estimatedQtyMT: 6.0,
    scheduledDate: '15 Feb 2026', reportingWindow: '13:00 – 16:00',
    bufferDay1: '16 Feb 2026', bufferDay2: '17 Feb 2026', graceWindow: '16:00 – 17:30',
    arrivalStatus: 'not-arrived', procurementStatus: 'pending', currentWindow: 'primary',
    preference1: 'Government Wheat Procurement Centre', preference2: 'Berasia Agricultural Centre', preference3: '—', preference4: '—', preference5: '—',
  },
  {
    queuePosition: 10, tokenNumber: 'TKN-0050', registrationId: 'EU-2025-J4V9QD',
    farmerName: 'Rajendra Prasad Mishra', mobileNumber: '9987654321',
    district: 'Bhopal', tehsil: 'Bhopal City', village: 'Misrod',
    crop: 'Wheat', cultivatedAreaHa: 4.8, estimatedQtyMT: 4.8,
    scheduledDate: '15 Feb 2026', reportingWindow: '08:00 – 11:00',
    bufferDay1: '16 Feb 2026', bufferDay2: '17 Feb 2026', graceWindow: '11:00 – 13:00',
    arrivalStatus: 'not-arrived', procurementStatus: 'pending', currentWindow: 'buffer-1',
    preference1: 'Government Wheat Procurement Centre', preference2: 'Berasia Agricultural Centre', preference3: '—', preference4: '—', preference5: '—',
  },
];

export const INITIAL_QUEUE_SUMMARY: QueueSummary = {
  totalScheduled: 10,
  arrived:         2,
  waiting:         2,
  inProcurement:   1,
  completed:       2,
  notArrived:      3,
};
