// ============================================================
// e-Uparjan Sprint 4 — Farmer Notification Mock Data
// ============================================================

export type FarmerNotifSeverity = 'info' | 'success' | 'warning';

export interface FarmerNotification {
  id:       string;
  severity: FarmerNotifSeverity;
  title:    string;
  message:  string;
  date:     string;
  read:     boolean;
}

export const FARMER_NOTIFICATIONS: FarmerNotification[] = [
  {
    id: 'FN-001', severity: 'success', read: false,
    title:   'Token Generated',
    message: 'Your token TKN-0042 has been generated. Please report to Government Wheat Procurement Centre on 15 February 2026.',
    date:    '14 Feb 2026, 06:00 PM',
  },
  {
    id: 'FN-002', severity: 'success', read: false,
    title:   'Procurement Date Assigned',
    message: 'Your procurement date is 15 February 2026. Reporting window: 09:00 AM – 12:00 PM.',
    date:    '10 Feb 2026, 10:00 AM',
  },
  {
    id: 'FN-003', severity: 'info', read: true,
    title:   'Procurement Centre Assigned',
    message: 'You have been assigned to Government Wheat Procurement Centre, Bhopal (MP-WHT-001) as your primary centre.',
    date:    '08 Feb 2026, 09:00 AM',
  },
  {
    id: 'FN-004', severity: 'info', read: true,
    title:   'Scheduling Completed',
    message: 'The Government of Madhya Pradesh has completed procurement scheduling for Rabi 2025–26. Your schedule has been assigned.',
    date:    '05 Feb 2026, 11:00 AM',
  },
  {
    id: 'FN-005', severity: 'success', read: true,
    title:   'Registration Approved',
    message: 'Your Kisan Panjiyan registration (EU-2025-A4X9KP) has been approved. Your preferred procurement centres have been recorded.',
    date:    '29 Dec 2025, 10:30 AM',
  },
  {
    id: 'FN-006', severity: 'warning', read: true,
    title:   'Reporting Reminder',
    message: 'Please arrive at your assigned centre within the reporting window. A 2-day buffer window is available if needed.',
    date:    '13 Feb 2026, 08:00 PM',
  },
];
