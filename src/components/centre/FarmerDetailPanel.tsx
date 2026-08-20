// ============================================================
// e-Uparjan Sprint 3A — FarmerDetailPanel
// ============================================================

import React from 'react';
import { X, User, Wheat, Star, Building2 } from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import type { ScheduledFarmer } from '@/data/centreDashboardMockData';

interface Props { farmer: ScheduledFarmer | null; onClose: () => void; }

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex py-2 border-b border-gov-gray-100 last:border-0 gap-3">
    <span className="text-xs text-gov-gray-500 w-32 flex-shrink-0">{label}:</span>
    <span className="text-xs font-medium text-gov-gray-800 flex-1">{value ?? '—'}</span>
  </div>
);

const SectionTitle: React.FC<{ icon: React.ReactNode; title: string }> = ({ icon, title }) => (
  <div className="flex items-center gap-2 py-2 mb-1 border-b border-gov-blue-100">
    <span className="text-gov-blue-600" aria-hidden="true">{icon}</span>
    <h3 className="text-xs font-bold text-gov-blue-800 uppercase tracking-wider">{title}</h3>
  </div>
);

const STATUS_MAP: Record<string, string> = {
  scheduled: 'scheduled', arrived: 'arrived',
  completed: 'completed', pending: 'pending', absent: 'absent',
};

export const FarmerDetailPanel: React.FC<Props> = ({ farmer, onClose }) => {
  if (!farmer) return null;

  return (
    <aside
      className="flex flex-col w-full lg:w-96 bg-white border-l border-gov-gray-200 shadow-lg overflow-y-auto flex-shrink-0"
      aria-label="Farmer details"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gov-blue-800 text-white flex-shrink-0">
        <div>
          <p className="text-xs text-gov-blue-300 leading-none">Farmer Detail</p>
          <p className="text-sm font-bold text-white mt-0.5">{farmer.registrationId}</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close detail panel"
          className="p-1.5 rounded text-gov-blue-200 hover:text-white hover:bg-gov-blue-700">
          <X size={16} />
        </button>
      </div>

      {/* Status strip */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-gov-gray-50 border-b border-gov-gray-200">
        <span className="text-xs text-gov-gray-500">Status:</span>
        <StatusBadge status={STATUS_MAP[farmer.status] ?? farmer.status} />
      </div>

      {/* Content */}
      <div className="flex-1 px-4 py-3 space-y-4 overflow-y-auto">

        {/* Farmer Information */}
        <div>
          <SectionTitle icon={<User size={13} />} title="Farmer Information" />
          <Row label="Registration ID" value={farmer.registrationId} />
          <Row label="Farmer Name"     value={farmer.farmerName} />
          <Row label="Mobile Number"   value={
            <a href={`tel:${farmer.mobileNumber}`} className="text-gov-blue-600 hover:underline">{farmer.mobileNumber}</a>
          } />
          <Row label="District"        value={farmer.district} />
          <Row label="Tehsil"          value={farmer.tehsil} />
          <Row label="Village"         value={farmer.village} />
        </div>

        {/* Crop Information */}
        <div>
          <SectionTitle icon={<Wheat size={13} />} title="Crop Information" />
          <Row label="Crop"             value={farmer.crop} />
          <Row label="Cultivated Area"  value={`${farmer.cultivatedAreaHa} Hectares`} />
          <Row label="Est. Quantity"    value={`${farmer.estimatedQtyMT} MT`} />
        </div>

        {/* Preferred Centres */}
        <div>
          <SectionTitle icon={<Star size={13} />} title="Preferred Procurement Centres" />
          {[
            { label: 'Priority 1', value: farmer.preference1 },
            { label: 'Priority 2', value: farmer.preference2 },
            { label: 'Priority 3', value: farmer.preference3 },
            { label: 'Priority 4', value: farmer.preference4 },
            { label: 'Priority 5', value: farmer.preference5 },
          ].map((p) => (
            <Row key={p.label} label={p.label} value={
              <span className={p.value === farmer.assignedCentre && p.value !== '—'
                ? 'text-gov-green-700 font-semibold' : ''}>
                {p.value}
              </span>
            } />
          ))}
        </div>

        {/* Scheduling Information */}
        <div>
          <SectionTitle icon={<Building2 size={13} />} title="Current Scheduling Information" />
          <Row label="Assigned Centre"   value={farmer.assignedCentre} />
          <Row label="Procurement Date"  value={farmer.procurementDate} />
          <Row label="Reporting Window"  value={farmer.reportingWindow} />
          <Row label="Grace Window"      value={farmer.graceWindow} />
          <Row label="Current Status"    value={<StatusBadge status={STATUS_MAP[farmer.status] ?? farmer.status} />} />
        </div>

      </div>
    </aside>
  );
};
