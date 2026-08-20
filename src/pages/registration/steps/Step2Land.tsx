// ============================================================
// e-Uparjan Sprint 1 — Step 2: Land Details
// ============================================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Map, ChevronLeft, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, FormSection } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { Alert } from '@/components/ui/Alert';
import { useRegistration } from '@/features/registration/context/RegistrationContext';
import { useStepGuard }       from '@/hooks/useStepGuard';
import { useFormPersistence } from '@/hooks/useFormPersistence';
import { landDetailsSchema, type LandDetailsFormValues } from '@/utils/validation';
import {
  OWNERSHIP_TYPE_OPTIONS,
  IRRIGATION_TYPE_OPTIONS,
  DISTRICT_OPTIONS,
} from '@/constants';
import type { LandDetails } from '@/types';

export const Step2Land: React.FC = () => {
  const navigate = useNavigate();
  const { state, saveLand } = useRegistration();

  useStepGuard(!!state.personal.farmerName, '/register/personal', 2);

  const form = useForm<LandDetailsFormValues>({
    resolver: zodResolver(landDetailsSchema),
    defaultValues: state.land as LandDetailsFormValues,
  });

  const { register, handleSubmit, formState: { errors } } = form;

  useFormPersistence(form, 'euparjan_step2_land');

  const onSubmit = (data: LandDetailsFormValues) => {
    saveLand(data as LandDetails);
    navigate('/register/crop');
  };

  return (
    <div>
      <PageHeader
        title="Land Details"
        subtitle="Provide details of your agricultural land as per Revenue / Khasra records."
        icon={<Map size={22} />}
        className="mb-6"
      />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Card padding="lg" className="border-t-4 border-t-gov-blue-700">
          <CardHeader
            title="Agricultural Land Information"
            subtitle="All fields marked * are mandatory. Enter details as per your Khasra records."
            className="mb-6"
          />

          <Alert variant="info" className="mb-6">
            Enter land details as per the Revenue / Land Records. Survey / Khasra Number
            can be found on your Patta / Khasra document issued by the Revenue Department.
          </Alert>

          {/* ── Land Identity ── */}
          <FormSection title="Land Identity" className="mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="Survey / Khasra Number"
                placeholder="Enter survey or khasra number"
                required
                error={errors.surveyNumber?.message}
                helpText="Enter the Khasra/Survey number as in land records."
                {...register('surveyNumber')}
              />
              <Input
                label="Land Area (in Hectares)"
                type="number"
                placeholder="e.g., 2.50"
                required
                error={errors.landArea?.message}
                helpText="1 Hectare = 2.47 Acres. Enter total owned/leased area."
                step="0.01"
                min="0.01"
                max="999"
                {...register('landArea')}
              />
            </div>
          </FormSection>

          {/* ── Land Characteristics ── */}
          <FormSection title="Land Characteristics" className="mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Select
                label="Ownership Type"
                options={OWNERSHIP_TYPE_OPTIONS}
                required
                error={errors.ownershipType?.message}
                placeholder="-- Select Ownership Type --"
                {...register('ownershipType')}
              />
              <Select
                label="Irrigation Type"
                options={IRRIGATION_TYPE_OPTIONS}
                required
                error={errors.irrigationType?.message}
                placeholder="-- Select Irrigation Type --"
                {...register('irrigationType')}
              />
            </div>
          </FormSection>

          {/* ── Land Location ── */}
          <FormSection title="Land Location">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Select
                label="District"
                options={DISTRICT_OPTIONS}
                required
                error={errors.landDistrict?.message}
                placeholder="-- Select District --"
                helpText="Select the district where the land is located."
                {...register('landDistrict')}
              />
              <Input
                label="Village / Location"
                placeholder="Enter village name where land is located"
                required
                error={errors.landVillage?.message}
                {...register('landVillage')}
              />
            </div>
          </FormSection>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <Button
            type="button"
            variant="outline"
            size="lg"
            icon={<ChevronLeft size={18} />}
            onClick={() => navigate('/register/personal')}
          >
            Previous
          </Button>
          <span className="text-sm text-gov-gray-400 hidden sm:block">Step 2 of 5</span>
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
