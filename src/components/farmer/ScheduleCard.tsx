// ============================================================
// e-Uparjan Sprint 4 — ScheduleCard
// ============================================================

import React from 'react';
import { CalendarDays, Building2, Clock, Info } from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import type { FarmerSchedule } from '@/data/farmerDashboardMockData';

interface Props { schedule: FarmerSchedule; className?: string; }

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex py-2 border-b border-gov-gray-100 last:border-0 gap-3">
    <span className="text-xs text-gov-gray-500 w-36 flex-shrink-0">{label}:</span>
    <span className="text-xs font-medium text-gov-gray-800 flex-1">{value}</span>
  </div>
);

export const ScheduleCard: React.FC<Props> = ({ schedule, className }) => {
  const isPending = schedule.schedulingStatus === 'scheduling-pending';

  return (
    <div className={`bg-white border border-gov-gray-200 shadow-sm border-t-4 ${isPending ? 'border-t-amber-500' : 'border-t-gov-blue-700'} ${className ?? ''}`}>
      <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
        <div className="flex items-center gap-2.5">
          <CalendarDays size={17} className="text-gov-blue-700" aria-hidden="true" />
          <h2 className="text-sm font-bold text-gov-blue-800">My Procurement Schedule</h2>
        </div>
        <StatusBadge status={schedule.schedulingStatus === 'scheduling-pending' ? 'pending' : schedule.schedulingStatus === 'scheduled' ? 'scheduled' : 'completed'} />
      </div>
      <div className="p-5">
        {isPending ? (
          <div className="text-center py-6">
            <Clock size={36} className="text-amber-400 mx-auto mb-3" aria-hidden="true" />
            <p className="text-base font-semibold text-amber-700 mb-1">Scheduling Pending</p>
            <p className="text-sm text-gov-gray-500 leading-relaxed max-w-sm mx-auto">
              Your procurement date and centre will be assigned automatically after the Government announces the scheduling.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-gov-blue-50 border border-gov-blue-200 rounded mb-4">
              <Building2 size={20} className="text-gov-blue-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-gov-blue-900">{schedule.assignedCentreName}</p>
                <p className="text-xs text-gov-blue-600 mt-0.5">{schedule.assignedCentreAddress}</p>
              </div>
            </div>
            <Row label="Primary Date"     value={<span className="font-bold text-gov-blue-800">{schedule.primaryDate}</span>} />
            <Row label="Reporting Window" value={schedule.reportingWindow} />
            <Row label="Grace Window"     value={schedule.graceWindow} />
            <Row label="Buffer Day 1"     value={schedule.bufferDay1} />
            <Row label="Buffer Day 2"     value={schedule.bufferDay2} />
            <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded mt-2 text-xs text-amber-700">
              <Info size={12} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>If you cannot complete procurement on the primary date, you may use Buffer Day 1 or Buffer Day 2 as permitted by the system schedule.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
