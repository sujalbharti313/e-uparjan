// ============================================================
// e-Uparjan Sprint 1 — Registration Start Page
// Shown at /register — introduces the wizard and prerequisites
// ============================================================

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  UserPlus,
  FileText,
  Wheat,
  MapPin,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Smartphone,
  Star,
  ShieldCheck,
} from 'lucide-react';
import { Button }    from '@/components/ui/Button';
import { Card }      from '@/components/ui/Card';
import { Alert }     from '@/components/ui/Alert';
import { Breadcrumb }from '@/components/ui/Breadcrumb';
import { Badge }     from '@/components/ui/Badge';
import { PORTAL_NAME, GOVERNMENT_NAME, WIZARD_STEPS } from '@/constants';

// ─── Prerequisites data ────────────────────────────────────────

const PREREQUISITES = [
  {
    Icon: Smartphone,
    text: 'Aadhaar-linked active mobile number (for OTP verification)',
    required: true,
  },
  {
    Icon: ShieldCheck,
    text: 'Aadhaar Card — 12-digit Aadhaar number',
    required: true,
  },
  {
    Icon: Wheat,
    text: 'Land / Khasra records — Survey/Khasra Number, Land Area in Hectares',
    required: true,
  },
  {
    Icon: MapPin,
    text: 'Bank passbook or account number linked to Aadhaar (for MSP payment)',
    required: true,
  },
  {
    Icon: FileText,
    text: 'Crop details — type of crop, area under cultivation, expected yield',
    required: true,
  },
];

// ─── Component ────────────────────────────────────────────────

export const RegistrationIndex: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Page Banner */}
      <div className="bg-gov-blue-800 text-white py-6">
        <div className="gov-container">
          <Breadcrumb
            items={[{ label: 'Farmer Registration' }]}
            className="text-gov-blue-200 mb-2"
          />
          <div className="flex items-center gap-3">
            <UserPlus size={24} className="text-gov-blue-200" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold">Kisan Panjiyan — New Farmer Registration</h1>
              <p className="text-gov-blue-200 text-sm mt-0.5">
                {PORTAL_NAME} — {GOVERNMENT_NAME}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="gov-container py-10">
        <div className="max-w-3xl mx-auto space-y-6">

          {/* Important Notice */}
          <Alert variant="warning">
            <p className="font-semibold mb-1">Before You Begin</p>
            <p className="text-sm">
              Ensure you have all required documents ready. The registration process must be
              completed in one session. Incomplete forms cannot be saved mid-way in this version.
            </p>
          </Alert>

          {/* Prerequisites */}
          <Card padding="md">
            <div className="flex items-center gap-2 pb-2 mb-4 border-b border-gov-blue-100">
              <FileText size={17} className="text-gov-blue-700" aria-hidden="true" />
              <h2 className="text-base font-semibold text-gov-blue-800">
                Documents &amp; Information Required
              </h2>
            </div>
            <ul className="space-y-3">
              {PREREQUISITES.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <CheckCircle
                    size={16}
                    className="text-gov-green-600 flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-gov-gray-700">{item.text}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Registration Steps Overview */}
          <Card padding="md">
            <div className="flex items-center gap-2 pb-2 mb-4 border-b border-gov-blue-100">
              <UserPlus size={17} className="text-gov-blue-700" aria-hidden="true" />
              <h2 className="text-base font-semibold text-gov-blue-800">
                Registration Steps Overview
              </h2>
            </div>
            <ol className="space-y-3">
              {WIZARD_STEPS.map((step) => (
                <li key={step.id} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-gov-blue-700 text-white flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    {step.id}
                  </div>
                  <div className="flex-1 pt-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-gov-gray-800">{step.label}</p>
                      {step.id === 4 && (
                        <Badge variant="green">
                          <Star size={10} className="mr-1" aria-hidden="true" />
                          New AI Feature
                        </Badge>
                      )}
                    </div>
                    {step.id === 4 && (
                      <p className="text-xs text-gov-gray-500 mt-0.5">
                        Select up to 5 preferred procurement centers in order of priority.
                        The AI system uses these preferences for center allocation.
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          {/* Important declarations */}
          <div className="bg-gov-gray-50 border border-gov-gray-200 rounded p-4">
            <div className="flex items-start gap-2">
              <AlertCircle size={16} className="text-gov-orange-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs text-gov-gray-600 space-y-1">
                <p className="font-semibold text-gov-gray-700">Important:</p>
                <ul className="list-disc list-inside space-y-0.5">
                  <li>All information must match your official Aadhaar and Revenue records.</li>
                  <li>False information will result in cancellation of registration.</li>
                  <li>One registration per farmer per season. Duplicate registrations will be rejected.</li>
                  <li>Registration does not guarantee procurement. Allocation subject to Government announcement.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <Link to="/register/personal" className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                icon={<UserPlus size={18} />}
                iconRight={<ChevronRight size={16} />}
              >
                Begin Registration
              </Button>
            </Link>
            <Link
              to="/login"
              className="text-sm text-gov-blue-600 hover:underline font-medium"
            >
              Already registered? Login here →
            </Link>
          </div>

        </div>
      </div>
    </motion.div>
  );
};
