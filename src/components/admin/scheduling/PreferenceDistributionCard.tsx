// ============================================================
// e-Uparjan Sprint 2B — PreferenceDistributionCard
// ============================================================

import React from 'react';
import { Star } from 'lucide-react';
import { DashboardSection } from '../DashboardSection';
import type { PreferenceDistribution } from '@/data/schedulingMockData';

interface Props { data: PreferenceDistribution[]; className?: string; }

const PREF_COLORS = [
  { bar: 'bg-gov-green-600', text: 'text-gov-green-700' },
  { bar: 'bg-gov-blue-600',  text: 'text-gov-blue-700'  },
  { bar: 'bg-gov-blue-400',  text: 'text-gov-blue-600'  },
  { bar: 'bg-gov-gray-400',  text: 'text-gov-gray-600'  },
  { bar: 'bg-gov-gray-300',  text: 'text-gov-gray-500'  },
];

export const PreferenceDistributionCard: React.FC<Props> = ({ data, className }) => {
  const total = data.reduce((s, d) => s + d.farmers, 0);
  return (
    <DashboardSection title="Farmer Preference Distribution"
      subtitle="How registered farmers ranked their preferred procurement centres"
      icon={Star} className={className}>
      <div className="space-y-3.5">
        {data.map((item, idx) => {
          const colors = PREF_COLORS[idx] ?? PREF_COLORS[4];
          const pct = total > 0 ? Math.round((item.farmers / total) * 100) : 0;
          return (
            <div key={item.preference}>
              <div className="flex items-center justify-between mb-1 text-xs">
                <div className="flex items-center gap-2">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${
                    idx === 0 ? 'bg-gov-green-600 text-white' : 'bg-gov-blue-100 text-gov-blue-700'}`} aria-hidden="true">
                    {idx === 0 ? '★' : item.preference}
                  </span>
                  <span className="text-gov-gray-700 font-medium">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`font-bold text-sm ${colors.text}`}>{item.farmers.toLocaleString('en-IN')}</span>
                  <span className="text-gov-gray-400">({pct}%)</span>
                </div>
              </div>
              <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}
                aria-label={`${item.label}: ${item.farmers.toLocaleString('en-IN')} farmers`}
                className="w-full h-2 bg-gov-gray-200 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-500 ${colors.bar}`} style={{ width: `${pct}%` }} aria-hidden="true" />
              </div>
            </div>
          );
        })}
        <div className="pt-2 border-t border-gov-gray-100 text-xs text-gov-gray-500 flex justify-between">
          <span>Total farmers with preferences</span>
          <span className="font-semibold text-gov-gray-700">{total.toLocaleString('en-IN')}</span>
        </div>
        <div className="p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-700">
          <span className="font-semibold">Note:</span> Counts are cumulative. The AI engine allocates based on priority order and centre availability.
        </div>
      </div>
    </DashboardSection>
  );
};
