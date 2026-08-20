// ============================================================
// e-Uparjan Sprint 1 — Application Constants
// ============================================================

import type { WizardStep, NavItem } from '@/types';

// ─── Portal Identity ──────────────────────────────────────────

export const PORTAL_NAME = 'e-Uparjan Portal';
export const PORTAL_SUBTITLE = 'AI-Enabled Procurement Decision Support System';
export const GOVERNMENT_NAME = 'Government of Madhya Pradesh';
export const DEPARTMENT_NAME = 'Department of Agriculture & Farmers Welfare';
export const COPYRIGHT_YEAR = '2024';

// ─── Navigation ───────────────────────────────────────────────

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home',                    path: '/' },
  { label: 'Farmer Registration',     path: '/register' },
  { label: 'Farmer Login',            path: '/login' },
  { label: 'Government Login',        path: '/gov-login' },
  { label: 'Procurement Center Login',path: '/center-login' },
  { label: 'Help',                    path: '/help' },
  { label: 'Contact',                 path: '/contact' },
];

// ─── Registration Wizard Steps ────────────────────────────────

export const WIZARD_STEPS: WizardStep[] = [
  { id: 1, label: 'Personal Details',                 shortLabel: 'Personal',   path: '/register/personal' },
  { id: 2, label: 'Land Details',                     shortLabel: 'Land',       path: '/register/land' },
  { id: 3, label: 'Crop Details',                     shortLabel: 'Crop',       path: '/register/crop' },
  { id: 4, label: 'Preferred Procurement Centers',    shortLabel: 'Centers',    path: '/register/centers' },
  { id: 5, label: 'Declaration',                      shortLabel: 'Declaration',path: '/register/declaration' },
];

// ─── Select Options ───────────────────────────────────────────

export const GENDER_OPTIONS = [
  { value: 'male',   label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other',  label: 'Other' },
];

export const OWNERSHIP_TYPE_OPTIONS = [
  { value: 'self',   label: 'Self Owned' },
  { value: 'leased', label: 'Leased' },
  { value: 'shared', label: 'Shared / Joint Ownership' },
];

export const IRRIGATION_TYPE_OPTIONS = [
  { value: 'rainfed',   label: 'Rain-fed' },
  { value: 'canal',     label: 'Canal Irrigation' },
  { value: 'borewell',  label: 'Borewell / Tubewell' },
  { value: 'drip',      label: 'Drip Irrigation' },
  { value: 'sprinkler', label: 'Sprinkler Irrigation' },
];

export const CROP_TYPE_OPTIONS = [
  { value: 'wheat',      label: 'Wheat (Gehun)' },
  { value: 'paddy',      label: 'Paddy (Dhan)' },
  { value: 'soybean',    label: 'Soybean' },
  { value: 'maize',      label: 'Maize (Makka)' },
  { value: 'gram',       label: 'Gram (Chana)' },
  { value: 'urad',       label: 'Urad Dal' },
  { value: 'moong',      label: 'Moong Dal' },
  { value: 'groundnut',  label: 'Groundnut (Moongfali)' },
  { value: 'mustard',    label: 'Mustard (Sarso)' },
  { value: 'sunflower',  label: 'Sunflower (Surajmukhi)' },
];

export const CROP_SEASON_OPTIONS = [
  { value: 'kharif', label: 'Kharif (June – October)' },
  { value: 'rabi',   label: 'Rabi (November – April)' },
  { value: 'zaid',   label: 'Zaid (March – June)' },
];

// ─── Preference Labels ────────────────────────────────────────

export const PREFERENCE_LABELS: Record<string, string> = {
  preference1: 'Preference 1 (Primary – Required)',
  preference2: 'Preference 2 (Optional)',
  preference3: 'Preference 3 (Optional)',
  preference4: 'Preference 4 (Optional)',
  preference5: 'Preference 5 (Optional)',
};

// ─── Validation Messages ──────────────────────────────────────

export const VALIDATION_MESSAGES = {
  required:         'This field is required.',
  invalidMobile:    'Enter a valid 10-digit mobile number.',
  invalidAadhaar:   'Enter a valid 12-digit Aadhaar number.',
  invalidDate:      'Enter a valid date.',
  minAge:           'Farmer must be at least 18 years old.',
  invalidLandArea:  'Enter a valid land area (e.g., 2.5).',
  invalidYield:     'Enter a valid expected yield (e.g., 10.5).',
  duplicateCenter:  'This procurement center is already selected. Please choose a different center.',
  declarationRequired: 'You must agree to the declaration to proceed.',
};

// ─── Re-exports from mockData for convenience ─────────────────

export { DISTRICT_OPTIONS, PROCUREMENT_CENTER_OPTIONS } from './mockData';
