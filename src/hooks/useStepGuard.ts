// ============================================================
// e-Uparjan Sprint 1 — useStepGuard Hook
// Redirects to the correct step if user navigates out of order
// ============================================================

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRegistration } from '@/features/registration/context/RegistrationContext';

/**
 * Guards a registration step.
 * If the required previous-step data is missing, redirects to the fallback path.
 *
 * @param isReady      - boolean: true if prerequisite data is present
 * @param fallbackPath - where to redirect if not ready
 * @param stepId       - the step number to set as current
 */
export const useStepGuard = (
  isReady:      boolean,
  fallbackPath: string,
  stepId:       number
): void => {
  const navigate = useNavigate();
  const { setCurrentStep } = useRegistration();

  useEffect(() => {
    setCurrentStep(stepId);
    if (!isReady) {
      navigate(fallbackPath, { replace: true });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady, fallbackPath, stepId]);
};
