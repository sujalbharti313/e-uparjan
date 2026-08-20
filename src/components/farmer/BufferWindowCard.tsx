// ============================================================
// e-Uparjan Sprint 4 — BufferWindowCard
// ============================================================

import React from 'react';
import { CalendarDays, Info } from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { CapacityProgress } from '@/components/admin/CapacityProgress';
import type { FarmerSchedule, ProcurementWindow4 } from '@/data/farmerDashboardMockData';

interface Props { schedule: FarmerSchedule; className?: string; }

const dayConfig = (window: ProcurementWindow4, current: ProcurementWindow4) => {
  if (window === current) return 'bg-gov-blue-50 border-gov-blue-300';
  if (
    (window === 'primary' && (current === 'buffer-1' || current === 'buffer-2' || current === 'completed')) ||
    (window === 'buffer-1' && (current === 'buffer-2' || current === 'completed'))
  ) return 'bg-gov-green-50 border-gov-green-200 opacity-70';
  return 'bg-white border-gov-gray-200';
};

export const BufferWindowCard: React.FC<Props> = ({ schedule, className }) => {
  const days: { key: ProcurementWindow4; label: string; date: string; desc: string }[] = [
    { key: 'primary',  label: 'Primary Procurement Day', date: schedule.primaryDate,  desc: 'Your assigned procurement date.' },
    { key: 'buffer-1', label: 'Buffer Day 1',             date: schedule.bufferDay1,   desc: 'Available if primary day is not completed.' },
    { key: 'buffer-2', label: 'Buffer Day 2',             date: schedule.bufferDay2,   desc: 'Final buffer day. Please plan accordingly.' },
  ];

  return (
    <div className={`bg-white border border-gov-gray-200 shadow-sm ${className ?? ''}`}>
      <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
        <CalendarDays size={17} className="text-gov-blue-700" aria-hidden="true" />
        <h2 className="text-sm font-bold text-gov-blue-800">Your Procurement Window</h2>
      </div>
      <div className="p-5 space-y-3">
        {days.map((day) => {
          const isCurrent = day.key === schedule.currentWindow;
          return (
            <div key={day.key} className={`border rounded p-4 ${dayConfig(day.key, schedule.currentWindow)}`}>
              <div className="flex items-center justify-between gap-2 mb-2">
                <p className="text-sm font-semibold text-gov-blue-800">{day.label}</p>
                {isCurrent && <StatusBadge status="active" />}
              </div>
              <p className="text-base font-bold text-gov-blue-900">{day.date}</p>
              <p className="text-xs text-gov-gray-500 mt-1">{day.desc}</p>
            </div>
          );
        })}
        <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-700 mt-2">
          <Info size={12} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            If procurement is not completed on the primary date, you may use Buffer Day 1 or Buffer Day 2 as permitted by the system schedule. The dashboard only displays the schedule — dates cannot be changed manually.
          </span>
        </div>
      </div>
    </div>
  );
};
