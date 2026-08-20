// ============================================================
// e-Uparjan Sprint 3B — CurrentTokenCard
// ============================================================

import React from 'react';
import { Ticket, Play } from 'lucide-react';
import { Button }      from '@/components/ui/Button';
import { StatusBadge } from '@/components/admin/StatusBadge';
import type { QueueEntry } from '@/data/centreQueueMockData';

interface Props {
  current:          QueueEntry | null;
  onStartProc:      () => void;
  onCompleteProc:   () => void;
  className?:       string;
}

export const CurrentTokenCard: React.FC<Props> = ({
  current, onStartProc, onCompleteProc, className,
}) => (
  <div className={`bg-white border border-gov-gray-200 shadow-sm border-t-4 border-t-gov-green-600 ${className ?? ''}`}>
    <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
      <Ticket size={17} className="text-gov-green-600" aria-hidden="true" />
      <h2 className="text-sm font-bold text-gov-blue-800">Currently Serving</h2>
    </div>
    <div className="p-5">
      {!current ? (
        <div className="py-6 text-center">
          <Ticket size={32} className="text-gov-gray-300 mx-auto mb-2" aria-hidden="true" />
          <p className="text-sm text-gov-gray-500 font-medium">No farmer is currently being served.</p>
          <p className="text-xs text-gov-gray-400 mt-1">Call the next token to begin.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gov-green-100 border-4 border-gov-green-300 flex flex-col items-center justify-center flex-shrink-0">
              <span className="text-[10px] text-gov-green-600 font-semibold leading-none">Token</span>
              <span className="text-sm font-bold text-gov-green-800 leading-tight">{current.tokenNumber.replace('TKN-', '')}</span>
            </div>
            <div className="flex-1">
              <p className="text-base font-bold text-gov-blue-900">{current.farmerName}</p>
              <p className="text-xs text-gov-gray-500 font-mono mt-0.5">{current.registrationId}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <StatusBadge status={current.arrivalStatus === 'in-procurement' ? 'in-progress' : current.arrivalStatus} />
                <span className="text-xs text-gov-gray-500">Queue #{current.queuePosition}</span>
              </div>
            </div>
          </div>

          <div className="bg-gov-gray-50 border border-gov-gray-200 rounded p-3 space-y-1.5 text-xs">
            {[
              ['Crop',           current.crop],
              ['Est. Quantity',  `${current.estimatedQtyMT} MT`],
              ['Reporting Window', current.reportingWindow],
            ].map(([l, v]) => (
              <div key={l} className="flex justify-between">
                <span className="text-gov-gray-500">{l}</span>
                <span className="font-medium text-gov-gray-800">{v}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            {current.arrivalStatus === 'waiting' && (
              <Button variant="secondary" fullWidth icon={<Play size={14} />} onClick={onStartProc}>
                Start Procurement
              </Button>
            )}
            {current.arrivalStatus === 'in-procurement' && (
              <Button variant="primary" fullWidth onClick={onCompleteProc}>
                Complete Procurement
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  </div>
);
