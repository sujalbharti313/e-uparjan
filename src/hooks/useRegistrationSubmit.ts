// ============================================================
// e-Uparjan Sprint 8 — Registration Submit Hook
// Calls POST /api/v1/registrations (Sprint 8 backend route)
// to persist the full Kisan Panjiyan to PostgreSQL.
//
// Fallback: if the backend is unavailable, returns a mock
// registration ID so the UI continues to work in development.
// ============================================================

import { useState } from 'react';
import type { RegistrationFormData } from '@/types';
import type { RegistrationResult }  from '@/types';
import { generateRegistrationId }   from '@/utils/helpers';
import { formatSubmissionDate }     from '@/utils/helpers';

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)
  ?? 'http://localhost:8000/api/v1';

// Map Sprint 1 form shape → Sprint 6 API schema
function buildApiPayload(data: RegistrationFormData): Record<string, unknown> {
  const { personal, land, crop, centers } = data;

  const preferred: Array<{ centre_id: string; priority: number }> = [];
  const centreFields: Array<[keyof typeof centers, number]> = [
    ['preference1', 1], ['preference2', 2], ['preference3', 3],
    ['preference4', 4], ['preference5', 5],
  ];
  for (const [field, priority] of centreFields) {
    const val = centers[field];
    if (val) preferred.push({ centre_id: val, priority });
  }

  return {
    full_name:    personal.farmerName,
    father_name:  personal.fatherName,
    gender:       personal.gender.toUpperCase(),
    date_of_birth:new Date(personal.dateOfBirth).toISOString(),
    mobile_number:personal.mobileNumber,
    district:     personal.district,
    tehsil:       personal.tehsil,
    village:      personal.village,
    address:      personal.address,
    land: {
      survey_number:   land.surveyNumber,
      land_area:       land.landArea,
      ownership_type:  land.ownershipType.toUpperCase(),
      irrigation_type: land.irrigationType.toUpperCase(),
      district:        land.landDistrict,
      tehsil:          land.landDistrict, // tehsil not separately collected in Sprint 1
      village:         land.landVillage,
    },
    crop: {
      crop_name:          crop.cropType,
      season:             crop.season.toUpperCase(),
      cultivated_area:    crop.areaUnderCultivation,
      estimated_quantity: crop.expectedYield,
    },
    preferred_centres: preferred,
  };
}

export interface UseRegistrationSubmitReturn {
  submit:    (data: RegistrationFormData) => Promise<RegistrationResult>;
  isLoading: boolean;
  error:     string | null;
}

export function useRegistrationSubmit(): UseRegistrationSubmitReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error,     setError]     = useState<string | null>(null);

  const submit = async (data: RegistrationFormData): Promise<RegistrationResult> => {
    setIsLoading(true);
    setError(null);

    try {
      const payload  = buildApiPayload(data);
      const response = await fetch(`${API_BASE}/registrations`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload),
      });

      if (response.ok) {
        const body = await response.json();
        const farmer = body.data;
        return {
          registrationId: farmer.registration_id,
          submittedAt:    formatSubmissionDate(),
          farmerName:     farmer.full_name,
          district:       farmer.district,
        };
      }

      // Backend returned an error — fall through to fallback
      const errBody = await response.json().catch(() => ({}));
      const msg = errBody?.detail?.message ?? errBody?.error?.message ?? `HTTP ${response.status}`;
      throw new Error(msg);

    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';

      // Fallback: backend unavailable → generate mock registration ID
      // This keeps the Sprint 1 UX working during development
      const isFetchError = message.includes('fetch') || message.includes('network') ||
                           message.includes('Failed to fetch') || message.includes('ECONNREFUSED');

      if (isFetchError) {
        console.warn('[Registration] Backend unavailable — using mock registration ID');
        return {
          registrationId: generateRegistrationId(),
          submittedAt:    formatSubmissionDate(),
          farmerName:     data.personal.farmerName,
          district:       data.personal.district,
        };
      }

      setError(message);
      throw err;

    } finally {
      setIsLoading(false);
    }
  };

  return { submit, isLoading, error };
}
