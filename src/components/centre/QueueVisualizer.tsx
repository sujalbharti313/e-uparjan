// ============================================================
// e-Uparjan Sprint 3B — QueueVisualizer
// Visual queue display
// ============================================================

import React from 'react';
import { ChevronDown } from 'lucide-react';
import { StatusBadge }  from '@/components/admin/StatusBadge';
import type { QueueEntry } from '@/data/centreQueueMockData';

interface Props { entries: QueueEntry[]; className?: string; }

export const QueueVisualizer: React.FC<Props> = ({ entries, className }) => {
  const serving    = entries.filter((e) => e.arrivalStatus === 'in-procurement');
  const waiting    = entries.filter((e) => e.arrivalStatus === 'waiting');
  const notArrived = entries.filter((e) => e.arrivalStatus === 'not-arrived');

  const Pill: React.FC<{ entry: QueueEntry; highlight?: boolean }> = ({ entry, highlight }) => (
    <div className={`flex items-center gap-2 px-3 py-2 rounded border text-xs ${
      highlight
        ? 'bg-gov-green-50 border-gov-green-300 text-gov-green-800'
        : 'bg-white border-gov-gray-200 text-gov-gray-700'
    }`}>
      <span className="font-mono font-semibold">{entry.tokenNumber}</span>
      <span className="hidden sm:inline text-gov-gray-500">—</span>
      <span className="hidden sm:inline truncate max-w-[100px]">{entry.farmerName.split(' ')[0]}</span>
    </div>
  );

  return (
    <div className={`bg-white border border-gov-gray-200 shadow-sm p-5 ${className ?? ''}`}>
      <h3 className="text-sm font-bold text-gov-blue-800 mb-4">Live Queue View</h3>
      <div className="space-y-3">

        {/* Currently serving */}
        <div>
          <p className="text-[10px] font-bold text-gov-green-700 uppercase tracking-wider mb-2">Currently Serving</p>
          {serving.length > 0 ? (
            <div className="space-y-1.5">
              {serving.map((e) => <Pill key={e.tokenNumber} entry={e} highlight />)}
            </div>
          ) : (
            <p className="text-xs text-gov-gray-400 italic">No farmer currently being served</p>
          )}
        </div>

        {waiting.length > 0 && <ChevronDown size={16} className="text-gov-gray-300 mx-auto" aria-hidden="true" />}

        {/* Waiting */}
        {waiting.length > 0 && (
          <div>
            <p className="text-[10px] font-bold text-amber-700 uppercase tracking-wider mb-2">Waiting ({waiting.length})</p>
            <div className="space-y-1.5">
              {waiting.map((e) => <Pill key={e.tokenNumber} entry={e} />)}
            </div>
          </div>
        )}

        {notArrived.length > 0 && <ChevronDown size={16} className="text-gov-gray-300 mx-auto" aria-hidden="true" />}

        {/* Not arrived */}
        {notArrived.length > 0 && (
          <div>
            <p className="text-[10px] font-bold text-gov-gray-500 uppercase tracking-wider mb-2">Not Yet Arrived ({notArrived.length})</p>
            <div className="space-y-1.5">
              {notArrived.slice(0, 4).map((e) => (
                <div key={e.tokenNumber} className="flex items-center gap-2 px-3 py-2 rounded border border-gov-gray-100 bg-gov-gray-50 text-xs opacity-60">
                  <span className="font-mono text-gov-gray-500">{e.tokenNumber}</span>
                </div>
              ))}
              {notArrived.length > 4 && (
                <p className="text-xs text-gov-gray-400 pl-3">+{notArrived.length - 4} more not yet arrived</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
