// ============================================================
// e-Uparjan Sprint 1 — Step 5: Declaration & Submit
// ============================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  FileCheck,
  ChevronLeft,
  AlertCircle,
  User,
  Map,
  Wheat,
  MapPin,
  Eye,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, FormSection } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { Alert } from '@/components/ui/Alert';
import { useRegistration } from '@/features/registration/context/RegistrationContext';
import { useStepGuard } from '@/hooks/useStepGuard';
import { declarationSchema, type DeclarationFormValues } from '@/utils/validation';
import { PROCUREMENT_CENTERS, MP_DISTRICTS } from '@/constants/mockData';
import {
  GENDER_OPTIONS,
  OWNERSHIP_TYPE_OPTIONS,
  IRRIGATION_TYPE_OPTIONS,
  CROP_TYPE_OPTIONS,
  CROP_SEASON_OPTIONS,
} from '@/constants';
import { formatDisplayDate, maskAadhaar } from '@/utils/helpers';

// ─── Helper: label from options array ────────────────────────

const getLabel = (options: { value: string; label: string }[], value: string) =>
  options.find((o) => o.value === value)?.label ?? value;

// ─── Helper: district label ───────────────────────────────────

const getDistrictLabel = (id: string) =>
  MP_DISTRICTS.find((d) => d.id === id)?.name ?? id;

// ─── Review Row ───────────────────────────────────────────────

const ReviewRow: React.FC<{ label: string; value?: string }> = ({ label, value }) => (
  <div className="flex py-2 border-b border-gov-gray-100 last:border-0 gap-3">
    <span className="text-sm text-gov-gray-500 w-48 flex-shrink-0">{label}:</span>
    <span className="text-sm font-medium text-gov-gray-800 flex-1">{value || '—'}</span>
  </div>
);

import { useRegistrationSubmit } from '@/hooks/useRegistrationSubmit';

// ─── Component ────────────────────────────────────────────────

export const Step5Declaration: React.FC = () => {
  const navigate  = useNavigate();
  const { state, saveDeclaration } = useRegistration();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showReview, setShowReview]     = useState(true);
  const [submitError, setSubmitError]   = useState<string | null>(null);
  const { submit: submitToApi } = useRegistrationSubmit();

  useStepGuard(!!state.centers.preference1, '/register/centers', 5);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DeclarationFormValues>({
    resolver: zodResolver(declarationSchema),
  });

  const onSubmit = async (_data: DeclarationFormValues) => {
    saveDeclaration({ agreed: true });
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      // Sprint 8: submit to real backend (fallback to mock if unavailable)
      const formData = {
        personal:    state.personal    as import('@/types').PersonalDetails,
        land:        state.land        as import('@/types').LandDetails,
        crop:        state.crop        as import('@/types').CropDetails,
        centers:     state.centers     as import('@/types').ProcurementCenterPreferences,
        declaration: { agreed: true }  as import('@/types').DeclarationDetails,
      };
      const result = await submitToApi(formData);
      ['euparjan_step1_personal', 'euparjan_step2_land', 'euparjan_step3_crop', 'euparjan_step4_centers']
        .forEach((key) => sessionStorage.removeItem(key));
      navigate('/register/success', { state: result });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Submission failed. Please try again.';
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const p  = state.personal;
  const l  = state.land;
  const c  = state.crop;
  const ct = state.centers;

  const selectedCenters = [
    ct.preference1,
    ct.preference2,
    ct.preference3,
    ct.preference4,
    ct.preference5,
  ]
    .filter(Boolean)
    .map((id, idx) => {
      const center = PROCUREMENT_CENTERS.find((cc) => cc.id === id);
      return { rank: idx + 1, name: center?.name ?? id, district: center?.district ?? '' };
    });

  return (
    <div>
      <PageHeader
        title="Declaration & Submit"
        subtitle="Review your registration details and submit after agreeing to the declaration."
        icon={<FileCheck size={22} />}
        className="mb-6"
      />

      {/* Review Summary */}
      <div className="space-y-4 mb-6">
        {/* Toggle */}
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-gov-blue-800">
            Registration Summary
          </h2>
          <button
            type="button"
            onClick={() => setShowReview(!showReview)}
            className="flex items-center gap-1.5 text-sm text-gov-blue-600 hover:underline"
            aria-expanded={showReview}
          >
            <Eye size={14} aria-hidden="true" />
            {showReview ? 'Hide Details' : 'Review Details'}
          </button>
        </div>

        {showReview && (
          <>
            {/* Personal */}
            <Card padding="md" className="border-l-4 border-l-gov-blue-500">
              <div className="flex items-center gap-2 mb-3">
                <User size={16} className="text-gov-blue-600" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-gov-blue-800">Personal Details</h3>
                <button
                  type="button"
                  onClick={() => navigate('/register/personal')}
                  className="ml-auto text-xs text-gov-blue-500 hover:underline"
                >
                  Edit
                </button>
              </div>
              <ReviewRow label="Farmer Name"   value={p.farmerName} />
              <ReviewRow label="Father's Name" value={p.fatherName} />
              <ReviewRow label="Gender"        value={getLabel(GENDER_OPTIONS, p.gender ?? '')} />
              <ReviewRow label="Date of Birth" value={formatDisplayDate(p.dateOfBirth ?? '')} />
              <ReviewRow label="Mobile"        value={p.mobileNumber} />
              <ReviewRow label="Aadhaar"       value={maskAadhaar(p.aadhaarNumber ?? '')} />
              <ReviewRow label="Address"       value={p.address} />
              <ReviewRow label="District"      value={getDistrictLabel(p.district ?? '')} />
              <ReviewRow label="Village"       value={p.village} />
            </Card>

            {/* Land */}
            <Card padding="md" className="border-l-4 border-l-gov-green-500">
              <div className="flex items-center gap-2 mb-3">
                <Map size={16} className="text-gov-green-600" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-gov-blue-800">Land Details</h3>
                <button
                  type="button"
                  onClick={() => navigate('/register/land')}
                  className="ml-auto text-xs text-gov-blue-500 hover:underline"
                >
                  Edit
                </button>
              </div>
              <ReviewRow label="Survey / Khasra No." value={l.surveyNumber} />
              <ReviewRow label="Land Area"           value={`${l.landArea} Hectares`} />
              <ReviewRow label="Ownership Type"      value={getLabel(OWNERSHIP_TYPE_OPTIONS, l.ownershipType ?? '')} />
              <ReviewRow label="Irrigation Type"     value={getLabel(IRRIGATION_TYPE_OPTIONS, l.irrigationType ?? '')} />
              <ReviewRow label="Land District"       value={getDistrictLabel(l.landDistrict ?? '')} />
              <ReviewRow label="Land Village"        value={l.landVillage} />
            </Card>

            {/* Crop */}
            <Card padding="md" className="border-l-4 border-l-gov-orange-500">
              <div className="flex items-center gap-2 mb-3">
                <Wheat size={16} className="text-gov-orange-500" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-gov-blue-800">Crop Details</h3>
                <button
                  type="button"
                  onClick={() => navigate('/register/crop')}
                  className="ml-auto text-xs text-gov-blue-500 hover:underline"
                >
                  Edit
                </button>
              </div>
              <ReviewRow label="Crop Type"              value={getLabel(CROP_TYPE_OPTIONS, c.cropType ?? '')} />
              <ReviewRow label="Season"                 value={getLabel(CROP_SEASON_OPTIONS, c.season ?? '')} />
              <ReviewRow label="Area Under Cultivation" value={`${c.areaUnderCultivation} Hectares`} />
              <ReviewRow label="Expected Yield"         value={`${c.expectedYield} Quintals`} />
            </Card>

            {/* Procurement Centers */}
            <Card padding="md" className="border-l-4 border-l-gov-green-600">
              <div className="flex items-center gap-2 mb-3">
                <MapPin size={16} className="text-gov-green-600" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-gov-blue-800">
                  Preferred Procurement Centers
                </h3>
                <button
                  type="button"
                  onClick={() => navigate('/register/centers')}
                  className="ml-auto text-xs text-gov-blue-500 hover:underline"
                >
                  Edit
                </button>
              </div>
              {selectedCenters.map((ctr) => (
                <ReviewRow
                  key={ctr.rank}
                  label={`Preference ${ctr.rank}`}
                  value={`${ctr.name} (${ctr.district})`}
                />
              ))}
            </Card>
          </>
        )}
      </div>

      {/* Declaration Form */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Card padding="lg" className="border-t-4 border-t-gov-blue-700">
          <CardHeader
            title="Farmer Declaration"
            subtitle="Please read the declaration carefully before submitting."
            icon={<FileCheck size={20} />}
            className="mb-5"
          />

          {/* Declaration Text */}
          <div className="bg-gov-gray-50 border border-gov-gray-200 rounded p-4 mb-5 text-sm text-gov-gray-700 leading-relaxed">
            <p className="font-semibold text-gov-gray-800 mb-2">Declaration by the Farmer:</p>
            <p>
              I, the undersigned, hereby solemnly declare that:
            </p>
            <ol className="list-decimal list-inside space-y-1.5 mt-2 text-gov-gray-600">
              <li>All information provided in this registration form is true and correct to the best of my knowledge and belief.</li>
              <li>The land and crop details are as per the official Revenue / Khasra records.</li>
              <li>I am the rightful owner or authorized cultivator of the land mentioned.</li>
              <li>I understand that providing false information may result in cancellation of registration and legal action.</li>
              <li>I consent to the Government of Madhya Pradesh verifying my Aadhaar and land records.</li>
              <li>I understand that procurement center allocation by the AI system is subject to center capacity and Government policy.</li>
            </ol>
          </div>

          {/* Checkbox */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="declaration-agreed"
              className="mt-1 w-5 h-5 rounded border-gov-gray-400 text-gov-blue-600 focus:ring-gov-blue-500 cursor-pointer flex-shrink-0"
              aria-required="true"
              {...register('agreed')}
            />
            <div>
              <label
                htmlFor="declaration-agreed"
                className="text-sm font-medium text-gov-gray-800 cursor-pointer"
              >
                I hereby declare that the above information is true and correct.
                I accept the terms and conditions of the e-Uparjan portal.{' '}
                <span className="text-red-600">*</span>
              </label>
              {errors.agreed && (
                <p role="alert" className="flex items-center gap-1 text-xs text-red-600 mt-1">
                  <AlertCircle size={12} aria-hidden="true" />
                  {errors.agreed.message}
                </p>
              )}
            </div>
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <Button
            type="button"
            variant="outline"
            size="lg"
            icon={<ChevronLeft size={18} />}
            onClick={() => navigate('/register/centers')}
            disabled={isSubmitting}
          >
            Previous
          </Button>
          <span className="text-sm text-gov-gray-400 hidden sm:block">Step 5 of 5</span>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={isSubmitting}
            icon={<FileCheck size={18} />}
          >
            Submit Registration
          </Button>
        </div>
        {submitError && (
          <p role="alert" className="mt-3 text-xs text-red-600 flex items-center gap-1 text-center justify-center">
            <span aria-hidden="true">⚠</span> {submitError}
          </p>
        )}
      </form>
    </div>
  );
};
