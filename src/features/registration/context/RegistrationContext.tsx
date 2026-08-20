// ============================================================
// e-Uparjan Sprint 1 — Registration Wizard Context
// Manages multi-step form state without Redux
// ============================================================

import React, { createContext, useContext, useState, useCallback } from 'react';
import type {
  PersonalDetails,
  LandDetails,
  CropDetails,
  ProcurementCenterPreferences,
  DeclarationDetails,
  RegistrationResult,
} from '@/types';
import { generateRegistrationId, formatSubmissionDate } from '@/utils/helpers';

// ─── State Interface ──────────────────────────────────────────

interface RegistrationState {
  currentStep: number;
  personal:    Partial<PersonalDetails>;
  land:        Partial<LandDetails>;
  crop:        Partial<CropDetails>;
  centers:     Partial<ProcurementCenterPreferences>;
  declaration: Partial<DeclarationDetails>;
  result:      RegistrationResult | null;
}

// ─── Context Interface ────────────────────────────────────────

interface RegistrationContextType {
  state: RegistrationState;
  setCurrentStep:  (step: number) => void;
  savePersonal:    (data: PersonalDetails) => void;
  saveLand:        (data: LandDetails) => void;
  saveCrop:        (data: CropDetails) => void;
  saveCenters:     (data: ProcurementCenterPreferences) => void;
  saveDeclaration: (data: DeclarationDetails) => void;
  submitRegistration: () => RegistrationResult;
  resetRegistration:  () => void;
}

// ─── Initial State ────────────────────────────────────────────

const initialState: RegistrationState = {
  currentStep: 1,
  personal:    {},
  land:        {},
  crop:        {},
  centers:     {},
  declaration: {},
  result:      null,
};

// ─── Context Creation ─────────────────────────────────────────

const RegistrationContext = createContext<RegistrationContextType | undefined>(undefined);

// ─── Provider ─────────────────────────────────────────────────

export const RegistrationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<RegistrationState>(initialState);

  const setCurrentStep = useCallback((step: number) => {
    setState((prev) => ({ ...prev, currentStep: step }));
  }, []);

  const savePersonal = useCallback((data: PersonalDetails) => {
    setState((prev) => ({ ...prev, personal: data }));
  }, []);

  const saveLand = useCallback((data: LandDetails) => {
    setState((prev) => ({ ...prev, land: data }));
  }, []);

  const saveCrop = useCallback((data: CropDetails) => {
    setState((prev) => ({ ...prev, crop: data }));
  }, []);

  const saveCenters = useCallback((data: ProcurementCenterPreferences) => {
    setState((prev) => ({ ...prev, centers: data }));
  }, []);

  const saveDeclaration = useCallback((data: DeclarationDetails) => {
    setState((prev) => ({ ...prev, declaration: data }));
  }, []);

  const submitRegistration = useCallback((): RegistrationResult => {
    const result: RegistrationResult = {
      registrationId: generateRegistrationId(),
      submittedAt:    formatSubmissionDate(),
      farmerName:     state.personal.farmerName ?? 'Unknown',
      district:       state.personal.district    ?? 'Unknown',
    };
    setState((prev) => ({ ...prev, result }));
    return result;
  }, [state.personal]);

  const resetRegistration = useCallback(() => {
    ['euparjan_step1_personal', 'euparjan_step2_land', 'euparjan_step3_crop', 'euparjan_step4_centers']
      .forEach((key) => sessionStorage.removeItem(key));
    setState(initialState);
  }, []);

  return (
    <RegistrationContext.Provider
      value={{
        state,
        setCurrentStep,
        savePersonal,
        saveLand,
        saveCrop,
        saveCenters,
        saveDeclaration,
        submitRegistration,
        resetRegistration,
      }}
    >
      {children}
    </RegistrationContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────

export const useRegistration = (): RegistrationContextType => {
  const context = useContext(RegistrationContext);
  if (!context) {
    throw new Error('useRegistration must be used within a RegistrationProvider');
  }
  return context;
};
