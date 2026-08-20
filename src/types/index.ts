// ============================================================
// e-Uparjan Sprint 1 — Type Definitions
// ============================================================

// ─── Enumerations ───────────────────────────────────────────

export type Gender = 'male' | 'female' | 'other';
export type OwnershipType = 'self' | 'leased' | 'shared';
export type IrrigationType = 'rainfed' | 'canal' | 'borewell' | 'drip' | 'sprinkler';
export type CropSeason = 'kharif' | 'rabi' | 'zaid';
export type CropType =
  | 'wheat'
  | 'paddy'
  | 'soybean'
  | 'maize'
  | 'gram'
  | 'urad'
  | 'moong'
  | 'groundnut'
  | 'mustard'
  | 'sunflower';

// ─── Form Data Types ─────────────────────────────────────────

export interface PersonalDetails {
  farmerName: string;
  fatherName: string;
  gender: Gender;
  dateOfBirth: string;
  mobileNumber: string;
  aadhaarNumber: string;
  address: string;
  district: string;
  tehsil: string;
  village: string;
}

export interface LandDetails {
  surveyNumber: string;
  landArea: string;
  ownershipType: OwnershipType;
  irrigationType: IrrigationType;
  landDistrict: string;
  landVillage: string;
}

export interface CropDetails {
  cropType: CropType;
  season: CropSeason;
  areaUnderCultivation: string;
  expectedYield: string;
}

export interface ProcurementCenterPreferences {
  preference1: string;
  preference2?: string;
  preference3?: string;
  preference4?: string;
  preference5?: string;
}

export interface DeclarationDetails {
  agreed: boolean;
}

export interface RegistrationFormData {
  personal: PersonalDetails;
  land: LandDetails;
  crop: CropDetails;
  centers: ProcurementCenterPreferences;
  declaration: DeclarationDetails;
}

// ─── Domain Models ────────────────────────────────────────────

export interface ProcurementCenter {
  id: string;
  name: string;
  district: string;
  tehsil: string;
  address: string;
  capacity: number; // metric tonnes
  operationalMonths: string[];
}

export interface District {
  id: string;
  name: string;
  tehsils: Tehsil[];
}

export interface Tehsil {
  id: string;
  name: string;
  villages: Village[];
}

export interface Village {
  id: string;
  name: string;
}

// ─── Registration Result ──────────────────────────────────────

export interface RegistrationResult {
  registrationId: string;
  submittedAt: string;
  farmerName: string;
  district: string;
}

// ─── Wizard Step ──────────────────────────────────────────────

export interface WizardStep {
  id: number;
  label: string;
  shortLabel: string;
  path: string;
}

// ─── Navigation Item ──────────────────────────────────────────

export interface NavItem {
  label: string;
  path: string;
  external?: boolean;
}

// ─── Sprint 2A — Admin Dashboard Types ───────────────────────

export type AdminModule =
  | 'dashboard'
  | 'season'
  | 'farmers'
  | 'centres'
  | 'scheduling'
  | 'reports'
  | 'notifications'
  | 'settings';

export interface AdminUser {
  name:       string;
  ssoid:      string;
  role:       string;
  department: string;
  district:   string;
}
