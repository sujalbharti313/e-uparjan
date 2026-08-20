// ============================================================
// e-Uparjan Sprint 2B — LoadAlert
// ============================================================

import React, { useState } from 'react';
import { AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import { StatusBadge } from '../StatusBadge';
import type { CentreCapacityRow } from '@/data/schedulingMockData';

interface Props { centres: CentreCapacityRow[]; }

export const LoadAlert: React.FC<Props> = ({ centres }) => {
  const [expanded, setExpanded] = useState(false);
  if (centres.length === 0) return null;
  const criticalCount = centres.filter((c) => c.status === 'critical').length;
  const highLoadCount = centres.filter((c) => c.status === 'high-load').length;

  return (
    <div className="border border-red-300 rounded overflow-hidden" role="alert">
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-red-50">
        <div className="flex items-center gap-2.5">
          <AlertTriangle size={16} className="text-red-600 flex-shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-red-800">
              {centres.length} Procurement Centre{centres.length > 1 ? 's' : ''} at High or Critical Load
            </p>
            <p className="text-xs text-red-600 mt-0.5">
              {criticalCount > 0 && <span>{criticalCount} critical{highLoadCount > 0 ? ', ' : ''}</span>}
              {highLoadCount > 0 && <span>{highLoadCount} high-load</span>}
              {' '}— review capacity before initiating scheduling.
            </p>
          </div>
        </div>
        <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}
          className="text-xs text-red-600 hover:text-red-800 flex items-center gap-1 flex-shrink-0 font-medium">
          {expanded ? <><ChevronUp size={13} />Hide</> : <><ChevronDown size={13} />Show Centres</>}
        </button>
      </div>
      {expanded && (
        <div className="bg-white border-t border-red-200 px-4 py-3">
          <div className="space-y-2">
            {centres.map((c) => (
              <div key={c.id} className="flex items-center justify-between gap-3 py-1.5 border-b border-gov-gray-100 last:border-0 text-xs">
                <div>
                  <span className="font-medium text-gov-gray-800">{c.name}</span>
                  <span className="text-gov-gray-500 ml-2">— {c.district}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gov-gray-600 tabular-nums">{c.utilizationPct}% utilized</span>
                  <StatusBadge status={c.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
