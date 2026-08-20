// ============================================================
// e-Uparjan Sprint 3B — Centre Alert Mock Data
// ============================================================

export type AlertSeverity = 'info' | 'success' | 'warning' | 'critical';

export interface CentreAlert {
  id:        string;
  severity:  AlertSeverity;
  message:   string;
  time:      string;
  read:      boolean;
}

export const INITIAL_ALERTS: CentreAlert[] = [
  { id: 'AL-001', severity: 'warning',  message: 'Primary day capacity has reached 82%. Monitor queue closely.', time: '10:45 AM', read: false },
  { id: 'AL-002', severity: 'info',     message: 'Buffer Day 1 (16 Feb) currently has available capacity (25% projected).', time: '10:30 AM', read: false },
  { id: 'AL-003', severity: 'success',  message: 'Procurement completed for Pradeep Singh Chauhan (TKN-0041).', time: '10:20 AM', read: true },
  { id: 'AL-004', severity: 'success',  message: 'Farmer Ramesh Kumar Yadav has arrived. Token TKN-0042 is ready.', time: '10:05 AM', read: true },
  { id: 'AL-005', severity: 'info',     message: 'Buffer Day 2 (17 Feb) has low projected utilization (8%).', time: '09:55 AM', read: true },
  { id: 'AL-006', severity: 'warning',  message: '3 farmers have not yet arrived for the 08:00–11:00 reporting window.', time: '09:30 AM', read: true },
  { id: 'AL-007', severity: 'info',     message: 'Token TKN-0043 is ready to be called. Farmer Geeta Kumari Sharma is waiting.', time: '09:15 AM', read: true },
];
