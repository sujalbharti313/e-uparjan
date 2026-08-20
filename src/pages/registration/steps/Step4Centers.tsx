// ============================================================
// e-Uparjan Sprint 1 — Step 4: Preferred Procurement Centers
// THE NEW FEATURE — AI Procurement Center Preference Selection
// ============================================================

import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  Info,
  Star,
  AlertTriangle,
  CheckCircle,
  Building2,
} from 'lucide-react';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, FormSection } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { Alert } from '@/components/ui/Alert';
import { Badge } from '@/components/ui/Badge';
import { useRegistration }    from '@/features/registration/context/RegistrationContext';
import { useStepGuard }       from '@/hooks/useStepGuard';
import { useFormPersistence } from '@/hooks/useFormPersistence';
import { procurementCentersSchema, type ProcurementCentersFormValues } from '@/utils/validation';
import { PROCUREMENT_CENTER_OPTIONS, PROCUREMENT_CENTERS } from '@/constants/mockData';
import type { ProcurementCenterPreferences } from '@/types';

// ─── Preference Field Config ──────────────────────────────────

const PREFERENCE_FIELDS = [
  {
    key:       'preference1' as const,
    label:     'Preference 1',
    sublabel:  'Primary Choice (Required)',
    required:  true,
    icon:      '★',
    badgeVariant: 'green' as const,
  },
  {
    key:       'preference2' as const,
    label:     'Preference 2',
    sublabel:  'Second Choice (Optional)',
    required:  false,
    icon:      '2',
    badgeVariant: 'blue' as const,
  },
  {
    key:       'preference3' as const,
    label:     'Preference 3',
    sublabel:  'Third Choice (Optional)',
    required:  false,
    icon:      '3',
    badgeVariant: 'blue' as const,
  },
  {
    key:       'preference4' as const,
    label:     'Preference 4',
    sublabel:  'Fourth Choice (Optional)',
    required:  false,
    icon:      '4',
    badgeVariant: 'blue' as const,
  },
  {
    key:       'preference5' as const,
    label:     'Preference 5',
    sublabel:  'Fifth Choice (Optional)',
    required:  false,
    icon:      '5',
    badgeVariant: 'blue' as const,
  },
] as const;

// ─── Center Info Card ─────────────────────────────────────────

interface CenterInfoProps {
  centerId: string;
  rank:     number;
}

const CenterInfoBadge: React.FC<CenterInfoProps> = ({ centerId, rank }) => {
  const center = PROCUREMENT_CENTERS.find((c) => c.id === centerId);
  if (!center) return null;

  return (
    <div className="mt-2 p-3 bg-gov-blue-50 border border-gov-blue-200 rounded text-xs">
      <div className="flex items-start gap-2">
        <Building2 size={14} className="text-gov-blue-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
        <div className="flex-1">
          <p className="font-semibold text-gov-blue-800">{center.name}</p>
          <p className="text-gov-gray-500 mt-0.5">{center.address}</p>
          <div className="flex flex-wrap gap-3 mt-1.5">
            <span className="text-gov-gray-600">
              <span className="font-medium">Capacity:</span>{' '}
              {center.capacity.toLocaleString('en-IN')} MT
            </span>
            <span className="text-gov-gray-600">
              <span className="font-medium">Operational:</span>{' '}
              {center.operationalMonths.join(', ')}
            </span>
          </div>
        </div>
        <Badge variant={rank === 1 ? 'green' : 'blue'} className="flex-shrink-0">
          P{rank}
        </Badge>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────

export const Step4Centers: React.FC = () => {
  const navigate = useNavigate();
  const { state, saveCenters } = useRegistration();

  useStepGuard(!!state.crop.cropType, '/register/crop', 4);

  const form = useForm<ProcurementCentersFormValues>({
    resolver: zodResolver(procurementCentersSchema),
    defaultValues: {
      preference1: state.centers.preference1 ?? '',
      preference2: state.centers.preference2 ?? '',
      preference3: state.centers.preference3 ?? '',
      preference4: state.centers.preference4 ?? '',
      preference5: state.centers.preference5 ?? '',
    },
  });

  const { register, handleSubmit, control, formState: { errors } } = form;

  useFormPersistence(form, 'euparjan_step4_centers');

  // Watch all preferences for duplicate detection and info display
  const watchedValues = useWatch({ control });

  // Determine which center IDs are already selected (to disable duplicates)
  const selectedIds = useMemo(() => {
    return [
      watchedValues.preference1,
      watchedValues.preference2,
      watchedValues.preference3,
      watchedValues.preference4,
      watchedValues.preference5,
    ].filter(Boolean) as string[];
  }, [watchedValues]);

  // Build options for each dropdown, disabling centers already selected elsewhere
  const getOptionsForSlot = (currentKey: keyof ProcurementCentersFormValues) => {
    const currentValue = watchedValues[currentKey];
    return PROCUREMENT_CENTER_OPTIONS.map((opt) => {
      const isSelectedElsewhere =
        selectedIds.includes(opt.value) && opt.value !== currentValue;
      return {
        ...opt,
        label: isSelectedElsewhere ? `${opt.label} (Already Selected)` : opt.label,
      };
    });
  };

  // Check for cross-field duplicates
  const hasDuplicates = useMemo(() => {
    const filled = selectedIds;
    return new Set(filled).size !== filled.length;
  }, [selectedIds]);

  const onSubmit = (data: ProcurementCentersFormValues) => {
    const cleaned: ProcurementCenterPreferences = {
      preference1: data.preference1,
      ...(data.preference2 && { preference2: data.preference2 }),
      ...(data.preference3 && { preference3: data.preference3 }),
      ...(data.preference4 && { preference4: data.preference4 }),
      ...(data.preference5 && { preference5: data.preference5 }),
    };
    saveCenters(cleaned);
    navigate('/register/declaration');
  };

  return (
    <div>
      <PageHeader
        title="Preferred Procurement Centers"
        subtitle="Select up to 5 procurement centers in order of priority for MSP crop procurement."
        icon={<MapPin size={22} />}
        className="mb-6"
      />

      {/* New Feature Banner */}
      <div className="bg-gov-green-50 border border-gov-green-300 rounded p-3 mb-6 flex items-start gap-2">
        <Star size={16} className="text-gov-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-sm text-gov-green-800">
          <span className="font-semibold">New Feature:</span> This step is part of the AI-Based
          Procurement Decision Support System. Your center preferences will be used by the AI
          scheduling engine to allocate the best available center based on operational capacity.
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Card padding="lg" className="border-t-4 border-t-gov-green-600">
          <CardHeader
            title="Procurement Center Preferences"
            subtitle="Preference 1 (Primary) is mandatory. Preferences 2–5 are optional."
            icon={<Building2 size={20} />}
            className="mb-6"
          />

          {/* Info Box */}
          <Alert variant="info" className="mb-6">
            <div className="space-y-1 text-xs">
              <p className="font-semibold">How the AI Scheduling System Uses Your Preferences:</p>
              <ul className="list-disc list-inside space-y-0.5 text-blue-700 mt-1">
                <li>The AI system will first try to allocate your Preference 1 center.</li>
                <li>If Preference 1 is at full capacity, it will attempt Preference 2, and so on.</li>
                <li>Allocation happens only after the Government announces the procurement season.</li>
                <li>You will receive an SMS notification with your allocated center and time slot.</li>
              </ul>
            </div>
          </Alert>

          {/* Duplicate Warning */}
          {hasDuplicates && (
            <Alert variant="error" className="mb-5">
              <div className="flex items-center gap-1.5">
                <AlertTriangle size={14} aria-hidden="true" />
                <span>
                  Duplicate procurement centers detected. Each preference must be a unique center.
                </span>
              </div>
            </Alert>
          )}

          {/* Preference Dropdowns */}
          <FormSection title="Select Centers in Order of Priority">
            <div className="space-y-6">
              {PREFERENCE_FIELDS.map((field) => {
                const currentVal = watchedValues[field.key];
                return (
                  <div key={field.key}>
                    {/* Slot Header */}
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                          field.required
                            ? 'bg-gov-green-600 text-white'
                            : 'bg-gov-blue-100 text-gov-blue-700'
                        }`}
                        aria-hidden="true"
                      >
                        {field.icon}
                      </div>
                      <div>
                        <span className="text-sm font-semibold text-gov-gray-800">
                          {field.label}
                        </span>
                        <span className="text-xs text-gov-gray-500 ml-2">
                          {field.sublabel}
                        </span>
                        {field.required && (
                          <span className="text-red-600 ml-1 text-xs">*</span>
                        )}
                      </div>
                    </div>

                    {/* Dropdown */}
                    <Select
                      label=""
                      options={getOptionsForSlot(field.key)}
                      required={field.required}
                      error={
                        field.key === 'preference1'
                          ? errors.preference1?.message
                          : field.key === 'preference2'
                          ? errors.preference2?.message
                          : undefined
                      }
                      placeholder={`-- Select ${field.label} Center --`}
                      {...register(field.key)}
                    />

                    {/* Selected center info card */}
                    {currentVal && (
                      <CenterInfoBadge
                        centerId={currentVal}
                        rank={PREFERENCE_FIELDS.findIndex((f) => f.key === field.key) + 1}
                      />
                    )}

                    {/* Visual separator */}
                    {field.key !== 'preference5' && (
                      <div className="flex items-center gap-2 mt-4" aria-hidden="true">
                        <div className="flex-1 border-b border-dashed border-gov-gray-200" />
                        <span className="text-xs text-gov-gray-300">↓ Next Priority</span>
                        <div className="flex-1 border-b border-dashed border-gov-gray-200" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </FormSection>

          {/* Summary of selected centers */}
          {selectedIds.length > 0 && (
            <div className="mt-6 p-4 bg-gov-gray-50 border border-gov-gray-200 rounded">
              <h3 className="text-sm font-semibold text-gov-gray-700 mb-3 flex items-center gap-1.5">
                <CheckCircle size={15} className="text-gov-green-600" aria-hidden="true" />
                Your Selection Summary ({selectedIds.length} center
                {selectedIds.length > 1 ? 's' : ''} selected)
              </h3>
              <ol className="space-y-1.5">
                {selectedIds.map((id, idx) => {
                  const center = PROCUREMENT_CENTERS.find((c) => c.id === id);
                  return (
                    <li
                      key={id}
                      className="flex items-center gap-2 text-sm text-gov-gray-700"
                    >
                      <Badge
                        variant={idx === 0 ? 'green' : 'blue'}
                        className="text-xs flex-shrink-0"
                      >
                        P{idx + 1}
                      </Badge>
                      <span>{center?.name ?? id}</span>
                      <span className="text-gov-gray-400 text-xs">— {center?.district}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <Button
            type="button"
            variant="outline"
            size="lg"
            icon={<ChevronLeft size={18} />}
            onClick={() => navigate('/register/crop')}
          >
            Previous
          </Button>
          <span className="text-sm text-gov-gray-400 hidden sm:block">Step 4 of 5</span>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            iconRight={<ChevronRight size={18} />}
            disabled={hasDuplicates}
          >
            Save &amp; Continue
          </Button>
        </div>
      </form>
    </div>
  );
};
