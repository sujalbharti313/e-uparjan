// ============================================================
// e-Uparjan Sprint 3B — ProcurementCompletionCard
// ============================================================

import React from 'react';
import { CheckCircle } from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import type { QueueEntry } from '@/data/centreQueueMockData';

interface Props { entry: QueueEntry; date: string; className?: string; }

export const ProcurementCompletionCard: React.FC<Props> = ({ entry, date, className }) => (
  <div className={`bg-gov-green-50 border border-gov-green-200 shadow-sm ${className ?? ''}`}>
    <div className="p-6 text-center">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gov-green-100 border-4 border-gov-green-300 mb-3" aria-hidden="true">
        <CheckCircle size={26} className="text-gov-green-600" />
      </div>
      <h3 className="text-base font-bold text-gov-green-800 mb-1">Procurement Completed Successfully</h3>
      <p className="text-xs text-gov-green-600 mb-4">
        Token {entry.tokenNumber} has been processed and marked as complete.
      </p>
      <div className="grid grid-cols-2 gap-3 text-xs text-left">
        {[
          ['Farmer Name', entry.farmerName],
          ['Token Number', entry.tokenNumber],
          ['Quantity', `${entry.estimatedQtyMT} MT`],
          ['Centre', entry.preference1],
          ['Date', date],
          ['Status', null],
        ].map(([label, value]) => (
          <div key={label as string} className="bg-white border border-gov-green-200 rounded p-2">
            <p className="text-gov-green-600 font-medium">{label}</p>
            {value !== null
              ? <p className="font-bold text-gov-green-800 mt-0.5">{value}</p>
              : <div className="mt-0.5"><StatusBadge status="completed" /></div>}
          </div>
        ))}
      </div>
    </div>
  </div>
);
