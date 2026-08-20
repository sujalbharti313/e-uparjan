// ============================================================
// e-Uparjan Sprint 1 — Registration Wizard Layout
// Wraps all registration steps with Stepper and Breadcrumb
// ============================================================

import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { Stepper }     from '@/components/ui/Stepper';
import { Breadcrumb }  from '@/components/ui/Breadcrumb';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { WIZARD_STEPS, PORTAL_NAME, GOVERNMENT_NAME } from '@/constants';
import { RegistrationProvider, useRegistration } from '@/features/registration/context/RegistrationContext';

// ─── Inner layout (needs context) ────────────────────────────

const RegistrationLayoutInner: React.FC = () => {
  const { state } = useRegistration();
  const location  = useLocation();

  // Determine current step from URL
  const stepPathMap: Record<string, number> = {
    '/register/personal':    1,
    '/register/land':        2,
    '/register/crop':        3,
    '/register/centers':     4,
    '/register/declaration': 5,
  };
  const currentStep = stepPathMap[location.pathname] ?? state.currentStep;
  const isIndex = location.pathname === '/register';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Page banner — shown only in wizard steps */}
      {!isIndex && (
        <>
          <div className="bg-gov-blue-800 text-white py-6">
            <div className="gov-container">
              <Breadcrumb
                items={[
                  { label: 'Farmer Registration', path: '/register' },
                  { label: WIZARD_STEPS.find((s) => s.id === currentStep)?.label ?? 'Registration' },
                ]}
                className="text-gov-blue-200 mb-2"
              />
              <div className="flex items-center gap-3">
                <FileText size={24} aria-hidden="true" className="text-gov-blue-200" />
                <div>
                  <h1 className="text-2xl font-bold">Kisan Panjiyan</h1>
                  <p className="text-gov-blue-200 text-sm mt-0.5">
                    {PORTAL_NAME} — {GOVERNMENT_NAME}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Stepper */}
          <div className="bg-white border-b border-gov-gray-200 shadow-sm">
            <div className="gov-container py-5">
              <Stepper steps={WIZARD_STEPS} currentStep={currentStep} />
              <div className="mt-4">
                <ProgressBar
                  currentStep={currentStep}
                  totalSteps={WIZARD_STEPS.length}
                  size="sm"
                />
              </div>
            </div>
          </div>

          {/* Important notice */}
          <div className="bg-blue-50 border-b border-blue-200">
            <div className="gov-container py-2.5">
              <p className="text-xs text-blue-700 flex items-center gap-1.5">
                <span className="font-semibold">Note:</span>
                Fields marked with <span className="text-red-600 font-bold mx-0.5">*</span> are mandatory.
                All information must match your Aadhaar and land records.
              </p>
            </div>
          </div>
        </>
      )}

      {/* Step Content */}
      {isIndex ? (
        <Outlet />
      ) : (
        <div className="gov-container py-8">
          <div className="max-w-3xl mx-auto">
            <Outlet />
          </div>
        </div>
      )}
    </motion.div>
  );
};

// ─── Exported layout with provider ───────────────────────────

export const RegistrationLayout: React.FC = () => {
  return (
    <RegistrationProvider>
      <RegistrationLayoutInner />
    </RegistrationProvider>
  );
};
