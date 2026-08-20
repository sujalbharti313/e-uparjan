// ============================================================
// e-Uparjan Sprint 3A — ScheduledFarmersTable
// ============================================================

import React from 'react';
import { Users } from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { cn }          from '@/utils/helpers';
import type { ScheduledFarmer } from '@/data/centreDashboardMockData';

interface Props {
  farmers:       ScheduledFarmer[];
  selectedId?:   string;
  onSelect:      (f: ScheduledFarmer) => void;
  className?:    string;
}

// Map farmer arrival statuses to StatusBadge keys
const STATUS_MAP: Record<string, string> = {
  scheduled: 'scheduled',
  arrived:   'arrived',
  completed: 'completed',
  pending:   'pending',
  absent:    'absent',
};

export const ScheduledFarmersTable: React.FC<Props> = ({
  farmers, selectedId, onSelect, className,
}) => (
  <div className={`bg-white border border-gov-gray-200 shadow-sm ${className ?? ''}`}>
    {/* Header */}
    <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
      <div className="flex items-center gap-2.5">
        <Users size={17} className="text-gov-blue-700 flex-shrink-0" aria-hidden="true" />
        <div>
          <h2 className="text-sm font-bold text-gov-blue-800">Today's Scheduled Farmers</h2>
          <p className="text-xs text-gov-gray-500 mt-0.5">
            {farmers.length} farmer{farmers.length !== 1 ? 's' : ''} assigned today — click a row for details
          </p>
        </div>
      </div>
      <span className="text-xs text-gov-gray-400">{farmers.length} records</span>
    </div>

    {/* Empty state */}
    {farmers.length === 0 ? (
      <div className="py-12 text-center text-sm text-gov-gray-400">No farmers scheduled today.</div>
    ) : (
      <div className="overflow-x-auto">
        <table className="w-full text-sm" aria-label="Today's scheduled farmers">
          <thead>
            <tr className="bg-gov-gray-50 border-b border-gov-gray-200">
              {['Reg. ID','Farmer Name','District','Crop','Qty (MT)','Assigned Centre','Date','Window','Status'].map((h) => (
                <th key={h} scope="col"
                  className="px-4 py-3 text-left text-xs font-semibold text-gov-gray-600 uppercase tracking-wider whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gov-gray-100">
            {farmers.map((f) => {
              const isSelected = selectedId === f.id;
              return (
                <tr key={f.id}
                  onClick={() => onSelect(f)}
                  tabIndex={0}
                  role="row"
                  aria-selected={isSelected}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onSelect(f); }}
                  className={cn(
                    'cursor-pointer transition-colors',
                    isSelected
                      ? 'bg-gov-blue-50 border-l-4 border-gov-blue-500'
                      : 'hover:bg-gov-gray-50'
                  )}>
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-gov-blue-600 bg-gov-blue-50 px-1.5 py-0.5 rounded whitespace-nowrap">
                      {f.registrationId}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-gov-gray-800 whitespace-nowrap">{f.farmerName}</td>
                  <td className="px-4 py-3 text-xs text-gov-gray-600 whitespace-nowrap">{f.district}</td>
                  <td className="px-4 py-3 text-xs text-gov-gray-700 whitespace-nowrap">{f.crop}</td>
                  <td className="px-4 py-3 text-xs text-gov-gray-700 text-right tabular-nums whitespace-nowrap">{f.estimatedQtyMT}</td>
                  <td className="px-4 py-3 text-xs text-gov-gray-600 max-w-[140px] truncate">{f.assignedCentre}</td>
                  <td className="px-4 py-3 text-xs text-gov-gray-700 whitespace-nowrap">{f.procurementDate}</td>
                  <td className="px-4 py-3 text-xs text-gov-gray-600 whitespace-nowrap">{f.reportingWindow}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <StatusBadge status={STATUS_MAP[f.status] ?? f.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    )}
  </div>
);
