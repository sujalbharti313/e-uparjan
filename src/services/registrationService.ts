// ============================================================
// e-Uparjan Sprint 1 — Registration Service (Mock)
// Sprint 2 will replace these with real API calls.
// All functions currently return mock data after a simulated delay.
// ============================================================

import type { RegistrationFormData, RegistrationResult } from '@/types';
import { generateRegistrationId, formatSubmissionDate } from '@/utils/helpers';

// ─── Types ────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data?:   T;
  error?:  string;
  code?:   number;
}

// ─── Mock delay helper ────────────────────────────────────────

const delay = (ms: number) => new Promise<void>((res) => setTimeout(res, ms));

// ─── Registration Service ─────────────────────────────────────

/**
 * Submit a completed registration form.
 * Sprint 1: returns a mock result.
 * Sprint 2: POST /api/v1/registrations
 */
export const submitRegistration = async (
  _data: RegistrationFormData
): Promise<ApiResponse<RegistrationResult>> => {
  await delay(1500);

  // Mock success
  return {
    success: true,
    data: {
      registrationId: generateRegistrationId(),
      submittedAt:    formatSubmissionDate(),
      farmerName:     _data.personal.farmerName,
      district:       _data.personal.district,
    },
  };
};

/**
 * Validate if a mobile number is already registered.
 * Sprint 2: GET /api/v1/registrations/check?mobile={mobile}
 */
export const checkDuplicateMobile = async (
  _mobile: string
): Promise<ApiResponse<{ exists: boolean }>> => {
  await delay(400);
  return { success: true, data: { exists: false } };
};

/**
 * Validate Aadhaar number (mock — no real UIDAI call in Sprint 1).
 * Sprint 2: POST /api/v1/aadhaar/verify
 */
export const verifyAadhaar = async (
  _aadhaar: string
): Promise<ApiResponse<{ verified: boolean }>> => {
  await delay(600);
  return { success: true, data: { verified: true } };
};
