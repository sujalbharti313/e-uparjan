// ============================================================
// e-Uparjan Sprint 1 — Procurement Service (Mock)
// Sprint 2 will replace with AI scheduling API calls.
// ============================================================

import type { ProcurementCenter } from '@/types';
import { PROCUREMENT_CENTERS } from '@/constants/mockData';

// ─── Types ────────────────────────────────────────────────────

export interface CenterAvailability {
  centerId:          string;
  availableCapacity: number;  // metric tonnes remaining
  isOperational:     boolean;
  nextAvailableSlot: string;  // ISO date string
}

// ─── Mock delay ───────────────────────────────────────────────

const delay = (ms: number) => new Promise<void>((res) => setTimeout(res, ms));

// ─── Procurement Service ──────────────────────────────────────

/**
 * Fetch all procurement centres.
 * Sprint 2: GET /api/v1/centres
 */
export const getAllCentres = async (): Promise<ProcurementCenter[]> => {
  await delay(200);
  return PROCUREMENT_CENTERS;
};

/**
 * Fetch centres by district.
 * Sprint 2: GET /api/v1/centres?district={districtId}
 */
export const getCentresByDistrict = async (
  districtId: string
): Promise<ProcurementCenter[]> => {
  await delay(200);
  return PROCUREMENT_CENTERS.filter(
    (c) => c.district.toLowerCase() === districtId.toLowerCase()
  );
};

/**
 * Get centre availability (mock — always available in Sprint 1).
 * Sprint 2: GET /api/v1/centres/{centreId}/availability
 */
export const getCentreAvailability = async (
  centreId: string
): Promise<CenterAvailability | null> => {
  await delay(300);
  const centre = PROCUREMENT_CENTERS.find((c) => c.id === centreId);
  if (!centre) return null;
  return {
    centerId:          centreId,
    availableCapacity: centre.capacity,
    isOperational:     true,
    nextAvailableSlot: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  };
};
