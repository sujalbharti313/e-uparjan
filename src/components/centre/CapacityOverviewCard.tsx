// ============================================================
// e-Uparjan Sprint 3A — CapacityOverviewCard
// ============================================================

import React from 'react';
import { Layers } from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { CapacityProgress } from '@/components/admin/CapacityProgress';
import type { CentreCapacityInfo } from '@/data/centreDashboardMockData';
import { getCapacityStatus } from '@/data/centreDashboardMockData';

interface Props { capacity: CentreCapacityInfo; className?: string; }

export const CapacityOverviewCard: React.FC<Props> = ({ capacity, className }) => {
  const status = getCapacityStatus(capacity.utilizationPct);

  return (
    <div className={`bg-white border border-gov-gray-200 shadow-sm ${className ?? ''}`}>
      {/* Header */}
      <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
        <div className="flex items-center gap-2.5">
          <Layers size={17} className="text-gov-blue-700 flex-shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-bold text-gov-blue-800">Today's Capacity</h2>
            <p className="text-xs text-gov-gray-500 mt-0.5">Daily allocation for {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
          </div>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="p-5 space-y-5">
        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { label: 'Total Daily Capacity', value: capacity.totalDailyCapacity, color: 'text-gov-blue-800'  },
            { label: 'Scheduled',            value: capacity.scheduledCapacity,  color: 'text-gov-blue-700'  },
            { label: 'Arrived',              value: capacity.arrivedCapacity,    color: 'text-amber-700'     },
            { label: 'Completed',            value: capacity.completedCapacity,  color: 'text-gov-green-700' },
            { label: 'Remaining',            value: capacity.remainingCapacity,  color: 'text-gov-gray-700'  },
            { label: 'Utilization',          value: `${capacity.utilizationPct}%`, color: status === 'critical' ? 'text-red-700' : status === 'high-load' ? 'text-orange-700' : 'text-gov-blue-700' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-gov-gray-50 border border-gov-gray-200 rounded p-3 text-center">
              <p className={`text-xl font-bold tabular-nums ${color}`}>{typeof value === 'number' ? value.toLocaleString('en-IN') : value}</p>
              <p className="text-xs text-gov-gray-500 mt-0.5">{label}</p>
              {label === 'Total Daily Capacity' && <p className="text-[10px] text-gov-gray-400">{capacity.unit}</p>}
            </div>
          ))}
        </div>

        {/* Progress bars */}
        <div className="space-y-3">
          <CapacityProgress label="Scheduled"  value={capacity.scheduledCapacity}  max={capacity.totalDailyCapacity} unit={capacity.unit} size="sm" />
          <CapacityProgress label="Arrived"    value={capacity.arrivedCapacity}    max={capacity.totalDailyCapacity} unit={capacity.unit} size="sm" />
          <CapacityProgress label="Completed"  value={capacity.completedCapacity}  max={capacity.totalDailyCapacity} unit={capacity.unit} size="sm" />
        </div>

        {/* Status label */}
        <div className="flex items-center justify-between text-xs pt-2 border-t border-gov-gray-100">
          <span className="text-gov-gray-500">Operational Status</span>
          <StatusBadge status={status} />
        </div>
      </div>
    </div>
  );
};
