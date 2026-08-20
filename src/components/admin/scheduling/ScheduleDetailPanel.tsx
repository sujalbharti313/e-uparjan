// ============================================================
// e-Uparjan Sprint 2B — ScheduleDetailPanel
// ============================================================

import React from 'react';
import { X, User, Building2, Star } from 'lucide-react';
import { StatusBadge } from '../StatusBadge';
import type { ScheduleEntry } from '@/data/scheduleMockData';

interface Props { entry: ScheduleEntry | null; onClose: () => void; }

const Row: React.FC<{ label: string; value: string; highlight?: boolean }> = ({ label, value, highlight }) => (
  <div className="flex py-2 border-b border-gov-gray-100 last:border-0 gap-3">
    <span className="text-xs text-gov-gray-500 w-36 flex-shrink-0">{label}:</span>
    <span className={`text-xs font-medium flex-1 ${highlight ? 'text-amber-700' : 'text-gov-gray-800'}`}>{value || '—'}</span>
  </div>
);

const SectionTitle: React.FC<{ icon: React.ReactNode; title: string }> = ({ icon, title }) => (
  <div className="flex items-center gap-2 py-2 mb-1 border-b border-gov-blue-100">
    <span className="text-gov-blue-600" aria-hidden="true">{icon}</span>
    <h3 className="text-xs font-bold text-gov-blue-800 uppercase tracking-wider">{title}</h3>
  </div>
);

export const ScheduleDetailPanel: React.FC<Props> = ({ entry, onClose }) => {
  if (!entry) return null;
  const diffCentre = entry.preferredCentre !== entry.assignedCentre;

  return (
    <aside className="flex flex-col w-full lg:w-96 bg-white border-l border-gov-gray-200 shadow-lg overflow-y-auto flex-shrink-0" aria-label="Schedule entry details">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gov-blue-800 text-white flex-shrink-0">
        <div>
          <p className="text-xs text-gov-blue-300 leading-none">Schedule Detail</p>
          <p className="text-sm font-bold text-white mt-0.5">{entry.registrationId}</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close detail panel"
          className="p-1.5 rounded text-gov-blue-200 hover:text-white hover:bg-gov-blue-700">
          <X size={16} />
        </button>
      </div>

      {/* Status strip */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-gov-gray-50 border-b border-gov-gray-200">
        <span className="text-xs text-gov-gray-500">Status:</span>
        <StatusBadge status={entry.status as string} />
        {diffCentre && (
          <span className="ml-auto text-[10px] text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded font-medium">
            Centre reassigned
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 px-4 py-3 space-y-4 overflow-y-auto">
        <div>
          <SectionTitle icon={<User size={13} />} title="Farmer Information" />
          <Row label="Registration ID" value={entry.registrationId} />
          <Row label="Farmer Name"     value={entry.farmerName} />
          <Row label="District"        value={entry.district} />
          <Row label="Village"         value={entry.village} />
          <Row label="Crop"            value={entry.crop} />
          <Row label="Est. Quantity"   value={`${entry.estimatedQtyMT} MT`} />
        </div>

        <div>
          <SectionTitle icon={<Star size={13} />} title="Farmer Preferences" />
          {[
            { label: 'Priority 1', value: entry.preference1 },
            { label: 'Priority 2', value: entry.preference2 },
            { label: 'Priority 3', value: entry.preference3 },
            { label: 'Priority 4', value: entry.preference4 },
            { label: 'Priority 5', value: entry.preference5 },
          ].map((p) => (
            <Row key={p.label} label={p.label} value={p.value}
              highlight={p.value !== '—' && p.value === entry.assignedCentre} />
          ))}
        </div>

        <div>
          <SectionTitle icon={<Building2 size={13} />} title="Assigned Procurement" />
          <Row label="Assigned Centre"  value={entry.assignedCentre}  highlight={diffCentre} />
          {diffCentre && (
            <div className="mt-1 mb-2 p-2 bg-amber-50 border border-amber-200 rounded text-[10px] text-amber-700">
              Preferred centre was at capacity. Allocated to next available preference.
            </div>
          )}
          <Row label="Procurement Date" value={entry.procurementDate} />
          <Row label="Reporting Window" value={entry.reportingWindow} />
          <Row label="Grace Window"     value={entry.graceWindow} />
        </div>
      </div>
    </aside>
  );
};
