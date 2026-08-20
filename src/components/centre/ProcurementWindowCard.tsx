// ============================================================
// e-Uparjan Sprint 3B — ProcurementWindowCard
// Three-day buffer window monitoring
// ============================================================

import React from 'react';
import { CalendarDays, AlertTriangle, Info } from 'lucide-react';
import { StatusBadge }    from '@/components/admin/StatusBadge';
import { CapacityProgress } from '@/components/admin/CapacityProgress';
import type { DayWindowStats } from '@/data/centreBufferMockData';

interface Props { data: DayWindowStats; variant: 'primary' | 'buffer'; className?: string; }

const BORDER: Record<string, string> = {
  primary:  'border-t-4 border-t-gov-blue-700',
  buffer:   'border-t-4 border-t-amber-500',
};

export const ProcurementWindowCard: React.FC<Props> = ({ data, variant, className }) => (
  <div className={`bg-white border border-gov-gray-200 shadow-sm ${BORDER[variant]} ${className ?? ''}`}>
    <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
      <div className="flex items-center gap-2">
        <CalendarDays size={15} className={variant === 'primary' ? 'text-gov-blue-700' : 'text-amber-600'} aria-hidden="true" />
        <div>
          <p className="text-xs font-bold text-gov-blue-800">{data.label}</p>
          <p className="text-[10px] text-gov-gray-500 mt-0.5">{data.date}</p>
        </div>
      </div>
      <StatusBadge status={data.status} />
    </div>
    <div className="p-5 space-y-3">
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="bg-gov-gray-50 border border-gov-gray-200 rounded p-2 text-center">
          <p className="text-base font-bold text-gov-blue-800">{data.expectedFarmers}</p>
          <p className="text-gov-gray-500 mt-0.5">Expected Farmers</p>
        </div>
        <div className="bg-gov-gray-50 border border-gov-gray-200 rounded p-2 text-center">
          <p className="text-base font-bold text-gov-green-700">{data.availableCapacity}</p>
          <p className="text-gov-gray-500 mt-0.5">Available Capacity</p>
        </div>
      </div>
      <CapacityProgress
        label="Projected Utilization"
        value={data.projectedUtil}
        max={100}
        unit="%"
        size="sm"
      />
      {data.status === 'high-load' || data.status === 'critical' ? (
        <div className="flex items-start gap-2 p-2 bg-orange-50 border border-orange-200 rounded text-xs text-orange-700">
          <AlertTriangle size={11} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>{data.description}</span>
        </div>
      ) : (
        <div className="flex items-start gap-2 p-2 bg-gov-blue-50 border border-gov-blue-100 rounded text-xs text-gov-blue-600">
          <Info size={11} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>{data.description}</span>
        </div>
      )}
    </div>
  </div>
);
