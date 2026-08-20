// ============================================================
// e-Uparjan Sprint 1 — Step 3: Crop Details
// ============================================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Wheat, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, FormSection } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { Alert } from '@/components/ui/Alert';
import { useRegistration } from '@/features/registration/context/RegistrationContext';
import { useStepGuard }       from '@/hooks/useStepGuard';
import { useFormPersistence } from '@/hooks/useFormPersistence';
import { cropDetailsSchema, type CropDetailsFormValues } from '@/utils/validation';
import { CROP_TYPE_OPTIONS, CROP_SEASON_OPTIONS } from '@/constants';
import type { CropDetails } from '@/types';

// ─── MSP Reference Table ──────────────────────────────────────

const MSP_REFERENCE = [
  { crop: 'Wheat (Gehun)',    season: 'Rabi',   msp: '₹2,275/quintal',  year: '2024-25' },
  { crop: 'Paddy (Dhan)',     season: 'Kharif', msp: '₹2,183/quintal',  year: '2024-25' },
  { crop: 'Soybean',         season: 'Kharif', msp: '₹4,892/quintal',  year: '2024-25' },
  { crop: 'Gram (Chana)',     season: 'Rabi',   msp: '₹5,440/quintal',  year: '2024-25' },
  { crop: 'Mustard (Sarso)', season: 'Rabi',   msp: '₹5,650/quintal',  year: '2024-25' },
];

// ─── Component ────────────────────────────────────────────────

export const Step3Crop: React.FC = () => {
  const navigate = useNavigate();
  const { state, saveCrop } = useRegistration();

  useStepGuard(!!state.land.surveyNumber, '/register/land', 3);

  const form = useForm<CropDetailsFormValues>({
    resolver: zodResolver(cropDetailsSchema),
    defaultValues: state.crop as CropDetailsFormValues,
  });

  const { register, handleSubmit, formState: { errors } } = form;

  useFormPersistence(form, 'euparjan_step3_crop');

  const onSubmit = (data: CropDetailsFormValues) => {
    saveCrop(data as CropDetails);
    navigate('/register/centers');
  };

  return (
    <div>
      <PageHeader
        title="Crop Details"
        subtitle="Provide details of the crop you intend to sell under the MSP procurement scheme."
        icon={<Wheat size={22} />}
        className="mb-6"
      />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Card padding="lg" className="border-t-4 border-t-gov-blue-700">
          <CardHeader
            title="Crop Information"
            subtitle="All fields marked * are mandatory."
            className="mb-6"
          />

          <Alert variant="info" className="mb-6">
            <div className="flex items-start gap-2">
              <Info size={14} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Only crops covered under the Government's Minimum Support Price (MSP) scheme are
                eligible for procurement. Register only the primary crop you intend to sell.
              </span>
            </div>
          </Alert>

          {/* ── Crop Information ── */}
          <FormSection title="Crop Details" className="mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Select
                label="Crop Type"
                options={CROP_TYPE_OPTIONS}
                required
                error={errors.cropType?.message}
                placeholder="-- Select Crop --"
                helpText="Select the primary crop for MSP procurement."
                {...register('cropType')}
              />
              <Select
                label="Crop Season"
                options={CROP_SEASON_OPTIONS}
                required
                error={errors.season?.message}
                placeholder="-- Select Season --"
                {...register('season')}
              />
            </div>
          </FormSection>

          {/* ── Production Details ── */}
          <FormSection title="Production Details" className="mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="Area Under Cultivation (Hectares)"
                type="number"
                placeholder="e.g., 1.50"
                required
                error={errors.areaUnderCultivation?.message}
                helpText="Total area sown with this crop. Must not exceed total land area."
                step="0.01"
                min="0.01"
                max="999"
                {...register('areaUnderCultivation')}
              />
              <Input
                label="Expected Yield (Quintals)"
                type="number"
                placeholder="e.g., 50.00"
                required
                error={errors.expectedYield?.message}
                helpText="Estimated total production from the above area."
                step="0.01"
                min="0.01"
                {...register('expectedYield')}
              />
            </div>
          </FormSection>

          {/* ── MSP Reference ── */}
          <FormSection title="MSP Reference (Indicative — 2024-25)">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gov-gray-200">
                <thead>
                  <tr className="bg-gov-blue-50">
                    <th className="text-left px-3 py-2 text-gov-blue-800 font-semibold border-b border-gov-gray-200">
                      Crop
                    </th>
                    <th className="text-left px-3 py-2 text-gov-blue-800 font-semibold border-b border-gov-gray-200">
                      Season
                    </th>
                    <th className="text-right px-3 py-2 text-gov-blue-800 font-semibold border-b border-gov-gray-200">
                      MSP Rate
                    </th>
                    <th className="text-left px-3 py-2 text-gov-blue-800 font-semibold border-b border-gov-gray-200">
                      Year
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MSP_REFERENCE.map((row, i) => (
                    <tr
                      key={i}
                      className="border-b border-gov-gray-100 hover:bg-gov-gray-50 transition-colors"
                    >
                      <td className="px-3 py-2 text-gov-gray-700">{row.crop}</td>
                      <td className="px-3 py-2 text-gov-gray-600">{row.season}</td>
                      <td className="px-3 py-2 text-gov-gray-800 font-semibold text-right">{row.msp}</td>
                      <td className="px-3 py-2 text-gov-gray-500 text-xs">{row.year}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gov-gray-400 mt-2">
              * Rates are indicative. Final MSP rates are decided by the Government of India.
            </p>
          </FormSection>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <Button
            type="button"
            variant="outline"
            size="lg"
            icon={<ChevronLeft size={18} />}
            onClick={() => navigate('/register/land')}
          >
            Previous
          </Button>
          <span className="text-sm text-gov-gray-400 hidden sm:block">Step 3 of 5</span>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            iconRight={<ChevronRight size={18} />}
          >
            Save &amp; Continue
          </Button>
        </div>
      </form>
    </div>
  );
};
