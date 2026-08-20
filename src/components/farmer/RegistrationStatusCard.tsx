// ============================================================
// e-Uparjan Sprint 4 — RegistrationStatusCard
// ============================================================

import React from 'react';
import { FileText, CheckCircle } from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import type { FarmerProfile, FarmerCropInfo, FarmerLandInfo } from '@/data/farmerDashboardMockData';

interface Props { profile: FarmerProfile; crop: FarmerCropInfo; land: FarmerLandInfo; }

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex py-2 border-b border-gov-gray-100 last:border-0 gap-3">
    <span className="text-xs text-gov-gray-500 w-40 flex-shrink-0">{label}:</span>
    <span className="text-xs font-medium text-gov-gray-800 flex-1">{value ?? '—'}</span>
  </div>
);

export const RegistrationStatusCard: React.FC<Props> = ({ profile, crop, land }) => (
  <div className="bg-white border border-gov-gray-200 shadow-sm border-t-4 border-t-gov-green-600">
    <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
      <div className="flex items-center gap-2.5">
        <FileText size={17} className="text-gov-green-600" aria-hidden="true" />
        <h2 className="text-sm font-bold text-gov-blue-800">Registration Status</h2>
      </div>
      <StatusBadge status={profile.registrationStatus} />
    </div>
    <div className="p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 bg-gov-green-100 rounded-full flex items-center justify-center flex-shrink-0" aria-hidden="true">
          <CheckCircle size={24} className="text-gov-green-600" />
        </div>
        <div>
          <p className="text-base font-bold text-gov-blue-900">{profile.farmerName}</p>
          <p className="text-xs font-mono text-gov-gray-500 mt-0.5">{profile.registrationId}</p>
        </div>
      </div>
      <Row label="Registration Date"   value={profile.registrationDate} />
      <Row label="Crop"                value={crop.cropType} />
      <Row label="Season"              value={crop.season} />
      <Row label="Cultivated Area"     value={`${crop.areaUnderCultivation} Hectares`} />
      <Row label="Estimated Quantity"  value={`${crop.expectedYieldMT} Metric Tonnes`} />
      <Row label="Land Area"           value={`${land.landAreaHa} Hectares`} />
      <Row label="Registration Status" value={<StatusBadge status={profile.registrationStatus} />} />
    </div>
  </div>
);
