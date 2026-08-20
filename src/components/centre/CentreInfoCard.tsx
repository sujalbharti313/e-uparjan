// ============================================================
// e-Uparjan Sprint 3A — CentreInfoCard
// ============================================================

import React from 'react';
import { Building2, MapPin, Phone, CalendarDays } from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import type { CentreInfo } from '@/data/centreDashboardMockData';

interface Props { info: CentreInfo; className?: string; }

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex items-start gap-3 py-2 border-b border-gov-gray-100 last:border-0">
    <span className="text-xs text-gov-gray-500 w-36 flex-shrink-0">{label}:</span>
    <span className="text-xs font-medium text-gov-gray-800 flex-1">{value}</span>
  </div>
);

export const CentreInfoCard: React.FC<Props> = ({ info, className }) => (
  <div className={`bg-white border border-gov-gray-200 shadow-sm border-t-4 border-t-gov-green-600 ${className ?? ''}`}>
    <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
      <div className="flex items-center gap-2.5">
        <Building2 size={17} className="text-gov-green-600 flex-shrink-0" aria-hidden="true" />
        <h2 className="text-sm font-bold text-gov-blue-800">Centre Information</h2>
      </div>
      <StatusBadge status={info.operatingStatus} />
    </div>
    <div className="p-5">
      {/* Centre name prominent */}
      <div className="mb-4">
        <p className="text-base font-bold text-gov-blue-900">{info.centreName}</p>
        <p className="text-xs text-gov-gray-500 mt-0.5 font-mono">{info.centreId}</p>
      </div>
      <Row label="District"           value={info.district} />
      <Row label="Tehsil"             value={info.tehsil} />
      <Row label="Location"           value={
        <span className="flex items-center gap-1">
          <MapPin size={11} className="text-gov-gray-400 flex-shrink-0" aria-hidden="true" />
          {info.location}
        </span>
      } />
      <Row label="Address"            value={info.address} />
      <Row label="Procurement Season" value={
        <span className="flex items-center gap-1">
          <CalendarDays size={11} className="text-gov-gray-400 flex-shrink-0" aria-hidden="true" />
          {info.procurementSeason}
        </span>
      } />
      <Row label="Contact"            value={
        <a href={`tel:${info.contactNumber}`} className="text-gov-blue-600 hover:underline flex items-center gap-1">
          <Phone size={11} aria-hidden="true" />
          {info.contactNumber}
        </a>
      } />
      <Row label="Operator"           value={`${info.operatorName} (${info.operatorId})`} />
      <Row label="Operating Status"   value={<StatusBadge status={info.operatingStatus} />} />
    </div>
  </div>
);
