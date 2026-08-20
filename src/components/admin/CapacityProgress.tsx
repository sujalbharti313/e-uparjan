// ============================================================
// e-Uparjan Sprint 2A — CapacityProgress
// Visual CSS-only capacity utilization bar
// No external chart library required
// ============================================================

import React from 'react';
import { cn } from '@/utils/helpers';

interface CapacityProgressProps {
  label:       string;
  value:       number;   // actual value
  max:         number;   // maximum value
  unit?:       string;
  showPct?:    boolean;
  size?:       'sm' | 'md';
  className?:  string;
}

const getBarColor = (pct: number): string => {
  if (pct >= 90) return 'bg-red-500';
  if (pct >= 75) return 'bg-gov-orange-500';
  if (pct >= 50) return 'bg-amber-400';
  return 'bg-gov-green-500';
};

export const CapacityProgress: React.FC<CapacityProgressProps> = ({
  label,
  value,
  max,
  unit      = 'MT',
  showPct   = true,
  size      = 'md',
  className,
}) => {
  const pct     = max > 0 ? Math.min(Math.round((value / max) * 100), 100) : 0;
  const barColor = getBarColor(pct);

  return (
    <div className={cn('', className)}>
      <div className="flex items-center justify-between mb-1 gap-2">
        <span className="text-xs text-gov-gray-600 font-medium truncate flex-1">{label}</span>
        <div className="flex items-center gap-2 flex-shrink-0">
          {showPct && (
            <span className={cn('text-xs font-bold tabular-nums', pct >= 90 ? 'text-red-600' : pct >= 75 ? 'text-orange-600' : 'text-gov-gray-700')}>
              {pct}%
            </span>
          )}
          <span className="text-xs text-gov-gray-400 tabular-nums">
            {value.toLocaleString('en-IN')} / {max.toLocaleString('en-IN')} {unit}
          </span>
        </div>
      </div>
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${label}: ${pct}% utilized`}
        className={cn(
          'w-full bg-gov-gray-200 rounded-full overflow-hidden',
          size === 'sm' ? 'h-1.5' : 'h-2.5'
        )}
      >
        <div
          className={cn('h-full rounded-full transition-all duration-500', barColor)}
          style={{ width: `${pct}%` }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
};

// ─── Capacity Summary (multi-bar overview) ────────────────────

interface CapacitySummaryProps {
  totalCapacity:    number;
  allocatedCapacity:number;
  unit?:            string;
  className?:       string;
}

export const CapacitySummary: React.FC<CapacitySummaryProps> = ({
  totalCapacity,
  allocatedCapacity,
  unit      = 'MT',
  className,
}) => {
  const remaining = totalCapacity - allocatedCapacity;
  const allocPct  = totalCapacity > 0 ? Math.round((allocatedCapacity / totalCapacity) * 100) : 0;
  const freePct   = 100 - allocPct;

  return (
    <div className={cn('space-y-3', className)}>
      {/* Stacked bar */}
      <div>
        <div className="flex items-center justify-between mb-1 text-xs text-gov-gray-500">
          <span>Total Capacity</span>
          <span className="font-semibold text-gov-gray-700 tabular-nums">
            {totalCapacity.toLocaleString('en-IN')} {unit}
          </span>
        </div>
        <div className="w-full h-4 bg-gov-gray-200 rounded overflow-hidden flex" aria-hidden="true">
          <div
            className="h-full bg-gov-orange-500 transition-all duration-500"
            style={{ width: `${allocPct}%` }}
            title={`Allocated: ${allocatedCapacity.toLocaleString('en-IN')} ${unit}`}
          />
          <div
            className="h-full bg-gov-green-500 transition-all duration-500"
            style={{ width: `${freePct}%` }}
            title={`Available: ${remaining.toLocaleString('en-IN')} ${unit}`}
          />
        </div>
        <p className="sr-only">
          {allocPct}% allocated ({allocatedCapacity.toLocaleString('en-IN')} {unit}),
          {freePct}% available ({remaining.toLocaleString('en-IN')} {unit})
        </p>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-gov-orange-500 flex-shrink-0" aria-hidden="true" />
          <span className="text-gov-gray-600">
            Allocated: <span className="font-semibold text-gov-gray-800">{allocatedCapacity.toLocaleString('en-IN')} {unit}</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-gov-green-500 flex-shrink-0" aria-hidden="true" />
          <span className="text-gov-gray-600">
            Available: <span className="font-semibold text-gov-gray-800">{remaining.toLocaleString('en-IN')} {unit}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
