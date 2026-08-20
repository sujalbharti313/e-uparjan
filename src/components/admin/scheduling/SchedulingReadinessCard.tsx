// ============================================================
// e-Uparjan Sprint 2B — SchedulingReadinessCard
// ============================================================

import React from 'react';
import { CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { DashboardSection } from '../DashboardSection';
import { CapacityProgress } from '../CapacityProgress';
import { StatusBadge }      from '../StatusBadge';
import type { ReadinessSummary, RegistrationSummary } from '@/data/schedulingMockData';

interface Props {
  readiness:    ReadinessSummary;
  registration: RegistrationSummary;
  className?:   string;
}

export const SchedulingReadinessCard: React.FC<Props> = ({ readiness, registration, className }) => {
  const pct = readiness.readinessPct;
  const strokeColor = pct >= 80 ? '#15803d' : pct >= 60 ? '#f97316' : '#dc2626';

  return (
    <DashboardSection
      title="Scheduling Readiness"
      subtitle="Overall readiness before initiating AI scheduling"
      icon={TrendingUp}
      className={className}
    >
      <div className="space-y-5">
        <div className="flex items-center gap-5">
          <div className="relative w-24 h-24 flex-shrink-0" role="img" aria-label={`Scheduling readiness: ${pct}%`}>
            <svg viewBox="0 0 36 36" className="w-24 h-24 -rotate-90" aria-hidden="true">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e5e7eb" strokeWidth="3" />
              <circle cx="18" cy="18" r="15.5" fill="none" stroke={strokeColor} strokeWidth="3"
                strokeLinecap="round" strokeDasharray={`${pct} 100`} pathLength="100" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-gov-blue-900 leading-none">{pct}%</span>
              <span className="text-[9px] text-gov-gray-500 mt-0.5">Ready</span>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <StatusBadge status={readiness.status} />
              <span className="text-sm font-bold text-gov-gray-800">
                {readiness.status === 'ready' ? 'Ready for Scheduling' :
                 readiness.status === 'partial' ? 'Partially Ready' : 'Not Ready'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
              <div className="bg-gov-green-50 border border-gov-green-200 rounded p-2 text-center">
                <p className="text-gov-green-700 font-bold text-base">{readiness.farmersReady.toLocaleString('en-IN')}</p>
                <p className="text-gov-green-600 mt-0.5">Farmers Ready</p>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded p-2 text-center">
                <p className="text-amber-700 font-bold text-base">{readiness.farmersAttention.toLocaleString('en-IN')}</p>
                <p className="text-amber-600 mt-0.5">Need Attention</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <CapacityProgress label="Verified Farmers"           value={registration.verifiedFarmers}       max={registration.totalRegistered} unit="Farmers" size="sm" />
          <CapacityProgress label="With Crop Information"       value={registration.withCropInfo}          max={registration.totalRegistered} unit="Farmers" size="sm" />
          <CapacityProgress label="With Centre Preferences"     value={registration.withCentrePreferences} max={registration.totalRegistered} unit="Farmers" size="sm" />
        </div>

        <div className="p-3 bg-gov-blue-50 border border-gov-blue-200 rounded text-xs space-y-1.5">
          <div className="flex justify-between">
            <span className="text-gov-blue-600 font-medium">Available Capacity</span>
            <span className="font-bold text-gov-blue-800">{readiness.availableCapacity.toLocaleString('en-IN')} MT</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gov-blue-600 font-medium">Estimated Demand</span>
            <span className="font-bold text-gov-blue-800">{readiness.estimatedDemand.toLocaleString('en-IN')} MT</span>
          </div>
          <div className={cn('flex items-center gap-1.5 mt-1 font-semibold',
            readiness.availableCapacity >= readiness.estimatedDemand ? 'text-gov-green-700' : 'text-red-700')}>
            {readiness.availableCapacity >= readiness.estimatedDemand
              ? <><CheckCircle size={12} aria-hidden="true" /> Sufficient capacity available</>
              : <><AlertTriangle size={12} aria-hidden="true" /> Capacity deficit detected</>}
          </div>
        </div>
      </div>
    </DashboardSection>
  );
};
