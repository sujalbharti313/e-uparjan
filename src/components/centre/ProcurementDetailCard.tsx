// ============================================================
// e-Uparjan Sprint 3B — ProcurementDetailCard
// Farmer detail during active procurement
// ============================================================

import React from 'react';
import { User, Wheat, Building2, Star } from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import type { QueueEntry } from '@/data/centreQueueMockData';

interface Props { entry: QueueEntry | null; }

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex py-1.5 border-b border-gov-gray-100 last:border-0 gap-3">
    <span className="text-xs text-gov-gray-500 w-32 flex-shrink-0">{label}:</span>
    <span className="text-xs font-medium text-gov-gray-800 flex-1">{value ?? '—'}</span>
  </div>
);

const Sec: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div>
    <div className="flex items-center gap-2 py-1.5 mb-1 border-b border-gov-blue-100">
      <span className="text-gov-blue-600" aria-hidden="true">{icon}</span>
      <h3 className="text-xs font-bold text-gov-blue-800 uppercase tracking-wider">{title}</h3>
    </div>
    {children}
  </div>
);

export const ProcurementDetailCard: React.FC<Props> = ({ entry }) => {
  if (!entry) return (
    <div className="bg-white border border-gov-gray-200 shadow-sm p-6 text-center text-sm text-gov-gray-400">
      No farmer selected for procurement.
    </div>
  );

  return (
    <div className="bg-white border border-gov-gray-200 shadow-sm">
      <div className="px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50 flex items-center justify-between">
        <h2 className="text-sm font-bold text-gov-blue-800">Procurement Detail</h2>
        <StatusBadge status={entry.arrivalStatus === 'in-procurement' ? 'in-progress' : entry.procurementStatus} />
      </div>
      <div className="p-5 space-y-4">
        <Sec icon={<User size={13} />} title="Farmer Information">
          <Row label="Registration ID" value={<span className="font-mono">{entry.registrationId}</span>} />
          <Row label="Farmer Name"     value={entry.farmerName} />
          <Row label="Mobile"          value={<a href={`tel:${entry.mobileNumber}`} className="text-gov-blue-600 hover:underline">{entry.mobileNumber}</a>} />
          <Row label="District"        value={entry.district} />
          <Row label="Tehsil"          value={entry.tehsil} />
          <Row label="Village"         value={entry.village} />
        </Sec>
        <Sec icon={<Wheat size={13} />} title="Crop Information">
          <Row label="Crop"           value={entry.crop} />
          <Row label="Cultivated Area" value={`${entry.cultivatedAreaHa} Ha`} />
          <Row label="Est. Quantity"  value={`${entry.estimatedQtyMT} MT`} />
        </Sec>
        <Sec icon={<Star size={13} />} title="Preferred Centres">
          {[1,2,3,4,5].map((n) => {
            const val = entry[`preference${n}` as keyof QueueEntry] as string;
            return <Row key={n} label={`Priority ${n}`} value={
              <span className={val !== '—' && val === entry.preference1 ? 'text-gov-green-700 font-semibold' : ''}>{val}</span>
            } />;
          })}
        </Sec>
        <Sec icon={<Building2 size={13} />} title="Procurement Schedule">
          <Row label="Assigned Centre"  value={entry.preference1} />
          <Row label="Primary Date"     value={entry.scheduledDate} />
          <Row label="Reporting Window" value={entry.reportingWindow} />
          <Row label="Grace Window"     value={entry.graceWindow} />
          <Row label="Buffer Day 1"     value={entry.bufferDay1} />
          <Row label="Buffer Day 2"     value={entry.bufferDay2} />
          <Row label="Token Number"     value={<span className="font-mono text-gov-green-700">{entry.tokenNumber}</span>} />
          <Row label="Current Window"   value={<StatusBadge status={entry.currentWindow === 'primary' ? 'scheduled' : entry.currentWindow === 'buffer-1' ? 'pending' : entry.currentWindow === 'buffer-2' ? 'waiting' : 'completed'} />} />
          <Row label="Status"           value={<StatusBadge status={entry.arrivalStatus === 'in-procurement' ? 'in-progress' : entry.procurementStatus} />} />
        </Sec>
      </div>
    </div>
  );
};
