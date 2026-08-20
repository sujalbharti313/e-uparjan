// ============================================================
// e-Uparjan Sprint 3B — QueueTable
// ============================================================

import React from 'react';
import { cn }          from '@/utils/helpers';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { Button }      from '@/components/ui/Button';
import type { QueueEntry } from '@/data/centreQueueMockData';

const ARRIVAL_MAP: Record<string, string> = {
  'not-arrived':    'not-arrived',
  'arrived':        'arrived',
  'waiting':        'waiting',
  'in-procurement': 'in-progress',
  'completed':      'completed',
};

interface Props {
  entries:      QueueEntry[];
  selectedId?:  string;
  onSelect:     (e: QueueEntry) => void;
  onMarkArrived:(tokenNumber: string) => void;
  className?:   string;
}

export const QueueTable: React.FC<Props> = ({
  entries, selectedId, onSelect, onMarkArrived, className,
}) => (
  <div className={`bg-white border border-gov-gray-200 shadow-sm ${className ?? ''}`}>
    <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
      <h2 className="text-sm font-bold text-gov-blue-800">Today's Procurement Queue</h2>
      <span className="text-xs text-gov-gray-400">{entries.length} entries</span>
    </div>
    {entries.length === 0 ? (
      <p className="py-10 text-center text-sm text-gov-gray-400">No farmers waiting in queue.</p>
    ) : (
      <div className="overflow-x-auto">
        <table className="w-full text-sm" aria-label="Procurement queue">
          <thead>
            <tr className="bg-gov-gray-50 border-b border-gov-gray-200">
              {['Pos.','Token','Reg. ID','Farmer Name','Scheduled Date','Window','Arrival Status','Proc. Status','Actions'].map((h) => (
                <th key={h} scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gov-gray-600 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gov-gray-100">
            {entries.map((e) => {
              const isSelected = selectedId === e.tokenNumber;
              return (
                <tr key={e.tokenNumber}
                  onClick={() => onSelect(e)}
                  tabIndex={0}
                  onKeyDown={(k) => { if (k.key === 'Enter' || k.key === ' ') onSelect(e); }}
                  aria-selected={isSelected}
                  className={cn('cursor-pointer transition-colors',
                    isSelected ? 'bg-gov-blue-50 border-l-4 border-gov-blue-500' : 'hover:bg-gov-gray-50')}>
                  <td className="px-4 py-3">
                    <span className="w-7 h-7 rounded-full bg-gov-blue-700 text-white flex items-center justify-center text-xs font-bold">{e.queuePosition}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-gov-green-700 bg-gov-green-50 px-1.5 py-0.5 rounded whitespace-nowrap">{e.tokenNumber}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-gov-blue-600 bg-gov-blue-50 px-1.5 py-0.5 rounded">{e.registrationId}</span>
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-gov-gray-800 whitespace-nowrap">{e.farmerName}</td>
                  <td className="px-4 py-3 text-xs text-gov-gray-700 whitespace-nowrap">{e.scheduledDate}</td>
                  <td className="px-4 py-3 text-xs text-gov-gray-600 whitespace-nowrap">{e.reportingWindow}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <StatusBadge status={ARRIVAL_MAP[e.arrivalStatus] ?? e.arrivalStatus} />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <StatusBadge status={e.procurementStatus === 'in-progress' ? 'in-progress' : e.procurementStatus} />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {e.arrivalStatus === 'not-arrived' && (
                      <Button size="sm" variant="outline"
                        onClick={(ev) => { ev.stopPropagation(); onMarkArrived(e.tokenNumber); }}>
                        Mark Arrived
                      </Button>
                    )}
                    {e.arrivalStatus === 'arrived' && (
                      <span className="text-xs text-gov-green-700 font-medium">Arrived ✓</span>
                    )}
                    {e.arrivalStatus === 'waiting' && (
                      <span className="text-xs text-amber-700 font-medium">In Queue</span>
                    )}
                    {e.arrivalStatus === 'in-procurement' && (
                      <span className="text-xs text-gov-blue-700 font-medium">Processing</span>
                    )}
                    {e.arrivalStatus === 'completed' && (
                      <span className="text-xs text-gov-green-700 font-medium">Done ✓</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    )}
  </div>
);
