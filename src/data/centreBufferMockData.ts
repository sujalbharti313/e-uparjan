// ============================================================
// e-Uparjan Sprint 3B — Centre Buffer Window Mock Data
// Three-day procurement window monitoring
// ============================================================

import { getCapacityStatus } from '@/data/centreDashboardMockData';
import type { CentreCapacityStatus } from '@/data/centreDashboardMockData';

export interface DayWindowStats {
  label:             string;
  date:              string;
  expectedFarmers:   number;
  availableCapacity: number;
  projectedUtil:     number;
  status:            CentreCapacityStatus;
  description:       string;
}

export interface ProcurementWindowData {
  primaryDay:  DayWindowStats;
  bufferDay1:  DayWindowStats;
  bufferDay2:  DayWindowStats;
}

export const PROCUREMENT_WINDOW: ProcurementWindowData = {
  primaryDay: {
    label:             'Primary Procurement Day',
    date:              '15 Feb 2026',
    expectedFarmers:   150,
    availableCapacity: 150,
    projectedUtil:     82,
    status:            getCapacityStatus(82),
    description:       'Assigned procurement date for all scheduled farmers.',
  },
  bufferDay1: {
    label:             'Buffer Day 1',
    date:              '16 Feb 2026',
    expectedFarmers:   38,
    availableCapacity: 150,
    projectedUtil:     25,
    status:            getCapacityStatus(25),
    description:       'First buffer day for farmers unable to complete on primary date.',
  },
  bufferDay2: {
    label:             'Buffer Day 2',
    date:              '17 Feb 2026',
    expectedFarmers:   12,
    availableCapacity: 150,
    projectedUtil:     8,
    status:            getCapacityStatus(8),
    description:       'Second and final buffer day. Farmers not served will require rescheduling.',
  },
};

export const BUFFER_WINDOW_NOTE =
  'If procurement cannot be completed during the primary assigned day, the farmer may be handled during the permitted buffer window according to the system schedule. Buffer days are managed by the centre operator within the assigned scheduling constraints.';
