// ============================================================
// e-Uparjan Sprint 1 — Step 1: Personal Details
// ============================================================

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, FormSection } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { useRegistration } from '@/features/registration/context/RegistrationContext';
import { useStepGuard }        from '@/hooks/useStepGuard';
import { useFormPersistence }  from '@/hooks/useFormPersistence';
import { personalDetailsSchema, type PersonalDetailsFormValues } from '@/utils/validation';
import {
  GENDER_OPTIONS,
  DISTRICT_OPTIONS,
} from '@/constants';
import { getTehsilsByDistrict, getVillagesByTehsil } from '@/constants/mockData';
import type { PersonalDetails } from '@/types';

export const Step1Personal: React.FC = () => {
  const navigate = useNavigate();
  const { state, savePersonal } = useRegistration();

  // Step 1 is always accessible
  useStepGuard(true, '/register', 1);

  const form = useForm<PersonalDetailsFormValues>({
    resolver: zodResolver(personalDetailsSchema),
    defaultValues: state.personal as PersonalDetailsFormValues,
  });

  const { register, handleSubmit, watch, setValue, formState: { errors } } = form;

  useFormPersistence(form, 'euparjan_step1_personal');

  // Watch for cascaded dropdowns
  const selectedDistrict = watch('district');
  const selectedTehsil   = watch('tehsil');

  const tehsilOptions = selectedDistrict ? getTehsilsByDistrict(selectedDistrict) : [];
  const villageOptions =
    selectedDistrict && selectedTehsil
      ? getVillagesByTehsil(selectedDistrict, selectedTehsil)
      : [];

  // Reset dependent fields when parent changes
  useEffect(() => {
    setValue('tehsil',  '');
    setValue('village', '');
  }, [selectedDistrict, setValue]);

  useEffect(() => {
    setValue('village', '');
  }, [selectedTehsil, setValue]);

  const onSubmit = (data: PersonalDetailsFormValues) => {
    savePersonal(data as PersonalDetails);
    navigate('/register/land');
  };

  return (
    <div>
      <PageHeader
        title="Personal Details"
        subtitle="Provide your personal information as per government records."
        icon={<User size={22} />}
        className="mb-6"
      />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Card padding="lg" className="border-t-4 border-t-gov-blue-700">
          <CardHeader
            title="Farmer Personal Information"
            subtitle="All fields marked * are mandatory"
            className="mb-6"
          />

          {/* ── Basic Information ── */}
          <FormSection title="Basic Information" className="mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="Farmer Name (as per Aadhaar)"
                placeholder="Enter full name"
                required
                error={errors.farmerName?.message}
                autoComplete="name"
                {...register('farmerName')}
              />
              <Input
                label="Father's / Husband's Name"
                placeholder="Enter father's or husband's name"
                required
                error={errors.fatherName?.message}
                {...register('fatherName')}
              />
              <Select
                label="Gender"
                options={GENDER_OPTIONS}
                required
                error={errors.gender?.message}
                placeholder="-- Select Gender --"
                {...register('gender')}
              />
              <Input
                label="Date of Birth"
                type="date"
                required
                error={errors.dateOfBirth?.message}
                helpText="Farmer must be at least 18 years old."
                max={new Date().toISOString().split('T')[0]}
                {...register('dateOfBirth')}
              />
            </div>
          </FormSection>

          {/* ── Contact & Identity ── */}
          <FormSection title="Contact &amp; Identity" className="mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="Mobile Number"
                type="tel"
                placeholder="10-digit mobile number"
                required
                error={errors.mobileNumber?.message}
                helpText="This number will be used for OTP verification."
                maxLength={10}
                autoComplete="tel"
                {...register('mobileNumber')}
              />
              <Input
                label="Aadhaar Number"
                type="text"
                placeholder="12-digit Aadhaar number"
                required
                error={errors.aadhaarNumber?.message}
                helpText="Enter 12-digit Aadhaar number without spaces."
                maxLength={12}
                inputMode="numeric"
                {...register('aadhaarNumber')}
              />
            </div>
          </FormSection>

          {/* ── Address ── */}
          <FormSection title="Residential Address">
            <div className="grid grid-cols-1 gap-5">
              <Input
                label="Full Address"
                placeholder="House No., Street, Ward / Mohalla"
                required
                error={errors.address?.message}
                {...register('address')}
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <Select
                  label="District"
                  options={DISTRICT_OPTIONS}
                  required
                  error={errors.district?.message}
                  placeholder="-- Select District --"
                  {...register('district')}
                />
                <Select
                  label="Tehsil"
                  options={tehsilOptions}
                  required
                  error={errors.tehsil?.message}
                  placeholder={selectedDistrict ? '-- Select Tehsil --' : '-- Select District First --'}
                  disabled={!selectedDistrict}
                  {...register('tehsil')}
                />
                <Select
                  label="Village"
                  options={villageOptions}
                  required
                  error={errors.village?.message}
                  placeholder={selectedTehsil ? '-- Select Village --' : '-- Select Tehsil First --'}
                  disabled={!selectedTehsil}
                  {...register('village')}
                />
              </div>
            </div>
          </FormSection>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <span className="text-sm text-gov-gray-400">Step 1 of 5</span>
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
