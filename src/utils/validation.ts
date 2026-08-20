// ============================================================
// e-Uparjan Sprint 1 — Zod Validation Schemas
// ============================================================

import { z } from 'zod';

// ─── Shared helpers ───────────────────────────────────────────

const mobileRegex   = /^[6-9]\d{9}$/;
const aadhaarRegex  = /^\d{12}$/;

// ─── Personal Details Schema ──────────────────────────────────

export const personalDetailsSchema = z.object({
  farmerName: z
    .string()
    .min(1, 'Farmer name is required.')
    .min(3, 'Name must be at least 3 characters.')
    .max(100, 'Name must not exceed 100 characters.')
    .regex(/^[a-zA-Z\s.]+$/, 'Name must contain only letters and spaces.'),

  fatherName: z
    .string()
    .min(1, "Father's / Husband's name is required.")
    .min(3, 'Name must be at least 3 characters.')
    .max(100, 'Name must not exceed 100 characters.')
    .regex(/^[a-zA-Z\s.]+$/, 'Name must contain only letters and spaces.'),

  gender: z.enum(['male', 'female', 'other'], {
    required_error: 'Gender is required.',
    invalid_type_error: 'Please select a valid gender.',
  }),

  dateOfBirth: z
    .string()
    .min(1, 'Date of birth is required.')
    .refine((val) => {
      const dob = new Date(val);
      if (isNaN(dob.getTime())) return false;
      const today = new Date();
      const age = today.getFullYear() - dob.getFullYear();
      const monthDiff = today.getMonth() - dob.getMonth();
      const actualAge =
        monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())
          ? age - 1
          : age;
      return actualAge >= 18;
    }, 'Farmer must be at least 18 years old.'),

  mobileNumber: z
    .string()
    .min(1, 'Mobile number is required.')
    .regex(mobileRegex, 'Enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.'),

  aadhaarNumber: z
    .string()
    .min(1, 'Aadhaar number is required.')
    .regex(aadhaarRegex, 'Enter a valid 12-digit Aadhaar number.'),

  address: z
    .string()
    .min(1, 'Address is required.')
    .min(10, 'Please enter a complete address (at least 10 characters).')
    .max(250, 'Address must not exceed 250 characters.'),

  district: z.string().min(1, 'District is required.'),
  tehsil:   z.string().min(1, 'Tehsil is required.'),
  village:  z.string().min(1, 'Village is required.'),
});

// ─── Land Details Schema ──────────────────────────────────────

export const landDetailsSchema = z.object({
  surveyNumber: z
    .string()
    .min(1, 'Survey / Khasra number is required.')
    .max(50, 'Survey number must not exceed 50 characters.'),

  landArea: z
    .string()
    .min(1, 'Land area is required.')
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num > 0 && num <= 999;
    }, 'Enter a valid land area in hectares (e.g., 2.5). Maximum 999 hectares.'),

  ownershipType: z.enum(['self', 'leased', 'shared'], {
    required_error: 'Ownership type is required.',
  }),

  irrigationType: z.enum(['rainfed', 'canal', 'borewell', 'drip', 'sprinkler'], {
    required_error: 'Irrigation type is required.',
  }),

  landDistrict: z.string().min(1, 'District is required.'),
  landVillage:  z.string().min(1, 'Village / Location is required.'),
});

// ─── Crop Details Schema ──────────────────────────────────────

export const cropDetailsSchema = z.object({
  cropType: z.enum(
    ['wheat', 'paddy', 'soybean', 'maize', 'gram', 'urad', 'moong', 'groundnut', 'mustard', 'sunflower'],
    { required_error: 'Crop type is required.' }
  ),

  season: z.enum(['kharif', 'rabi', 'zaid'], {
    required_error: 'Season is required.',
  }),

  areaUnderCultivation: z
    .string()
    .min(1, 'Area under cultivation is required.')
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num > 0 && num <= 999;
    }, 'Enter a valid cultivation area in hectares (e.g., 1.5). Maximum 999 hectares.'),

  expectedYield: z
    .string()
    .min(1, 'Expected yield is required.')
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num > 0 && num <= 99999;
    }, 'Enter a valid expected yield in quintals (e.g., 50.0). Maximum 99,999 quintals.'),
});

// ─── Procurement Center Preferences Schema ────────────────────

export const procurementCentersSchema = z
  .object({
    preference1: z.string().min(1, 'Primary preference (Preference 1) is required.'),
    preference2: z.string().optional(),
    preference3: z.string().optional(),
    preference4: z.string().optional(),
    preference5: z.string().optional(),
  })
  .refine(
    (data) => {
      const values = [
        data.preference1,
        data.preference2,
        data.preference3,
        data.preference4,
        data.preference5,
      ].filter(Boolean) as string[];
      return new Set(values).size === values.length;
    },
    {
      message: 'Duplicate procurement centers are not allowed. Each preference must be unique.',
      path: ['preference2'],
    }
  );

// ─── Declaration Schema ───────────────────────────────────────

export const declarationSchema = z.object({
  agreed: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the declaration to submit registration.' }),
  }),
});

// ─── Combined Full Schema ─────────────────────────────────────

export const registrationSchema = z.object({
  personal:    personalDetailsSchema,
  land:        landDetailsSchema,
  crop:        cropDetailsSchema,
  centers:     procurementCentersSchema,
  declaration: declarationSchema,
});

// ─── Type Exports ─────────────────────────────────────────────

export type PersonalDetailsFormValues    = z.infer<typeof personalDetailsSchema>;
export type LandDetailsFormValues        = z.infer<typeof landDetailsSchema>;
export type CropDetailsFormValues        = z.infer<typeof cropDetailsSchema>;
export type ProcurementCentersFormValues = z.infer<typeof procurementCentersSchema>;
export type DeclarationFormValues        = z.infer<typeof declarationSchema>;
