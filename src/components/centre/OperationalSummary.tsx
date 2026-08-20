// ============================================================
// e-Uparjan Sprint 3A — OperationalSummary
// ============================================================

import React from 'react';
import { Activity } from 'lucide-react';
import { CapacityProgress } from '@/components/admin/CapacityProgress';
import type { CentreDailyStats } from '@/data/centreDashboardMockData';

interface Props { stats: CentreDailyStats; className?: string; }

export const OperationalSummary: React.FC<Props> = ({ stats, className }) => (
  <div className={`bg-white border border-gov-gray-200 shadow-sm ${className ?? ''}`}>
    <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
      <Activity size={17} className="text-gov-blue-700 flex-shrink-0" aria-hidden="true" />
      <div>
        <h2 className="text-sm font-bold text-gov-blue-800">Today's Operational Summary</h2>
        <p className="text-xs text-gov-gray-500 mt-0.5">Real-time workload overview for centre staff</p>
      </div>
    </div>
    <div className="p-5 space-y-4">
      {/* Progress indicators */}
      <div className="space-y-3">
        <CapacityProgress label="Farmers Scheduled"        value={stats.scheduledFarmers}     max={stats.farmersExpected}    unit="Farmers" size="sm" />
        <CapacityProgress label="Farmers Arrived"          value={stats.farmersArrived}        max={stats.farmersExpected}    unit="Farmers" size="sm" />
        <CapacityProgress label="Procurement Completed"    value={stats.procurementCompleted}  max={stats.farmersExpected}    unit="Farmers" size="sm" />
      </div>

      {/* Summary rows */}
      <div className="space-y-0 border border-gov-gray-200 rounded overflow-hidden">
        {[
          { label: 'Farmers Scheduled',       value: stats.scheduledFarmers,                          color: 'text-gov-blue-700' },
          { label: 'Farmers Arrived',          value: stats.farmersArrived,                            color: 'text-amber-700'    },
          { label: 'Pending Arrival',          value: stats.farmersExpected - stats.farmersArrived,     color: 'text-gov-gray-600' },
          { label: 'Procurement Completed',    value: stats.procurementCompleted,                      color: 'text-gov-green-700'},
          { label: 'Remaining Capacity',       value: stats.remainingCapacity,                         color: 'text-gov-gray-700' },
        ].map(({ label, value, color }) => (
          <div key={label} className="flex items-center justify-between px-4 py-2.5 border-b border-gov-gray-100 last:border-0 bg-white hover:bg-gov-gray-50 transition-colors">
            <span className="text-sm text-gov-gray-600">{label}</span>
            <span className={`text-sm font-bold tabular-nums ${color}`}>{value.toLocaleString('en-IN')}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
