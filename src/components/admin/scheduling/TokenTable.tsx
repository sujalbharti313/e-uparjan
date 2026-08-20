// ============================================================
// e-Uparjan Sprint 2B — TokenTable
// ============================================================

import React from 'react';
import { StatusBadge } from '../StatusBadge';
import type { TokenRow } from '@/data/tokenMockData';

interface Props { rows: TokenRow[]; className?: string; }

export const TokenTable: React.FC<Props> = ({ rows, className }) => {
  if (rows.length === 0) {
    return <p className="py-8 text-center text-sm text-gov-gray-400">No token data available.</p>;
  }
  return (
    <div className={className}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm" aria-label="Token monitoring table">
          <thead>
            <tr className="bg-gov-gray-50 border-b border-gov-gray-200">
              {['Token Number','Registration ID','Farmer Name','Centre','Procurement Date','Status'].map((h) => (
                <th key={h} scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gov-gray-600 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gov-gray-100">
            {rows.map((row) => (
              <tr key={row.tokenNumber} className="hover:bg-gov-gray-50 transition-colors">
                <td className="px-4 py-3"><span className="font-mono text-xs text-gov-blue-600 bg-gov-blue-50 px-1.5 py-0.5 rounded whitespace-nowrap">{row.tokenNumber}</span></td>
                <td className="px-4 py-3"><span className="font-mono text-xs text-gov-gray-600 bg-gov-gray-100 px-1.5 py-0.5 rounded">{row.registrationId}</span></td>
                <td className="px-4 py-3 text-xs font-medium text-gov-gray-800 whitespace-nowrap">{row.farmerName}</td>
                <td className="px-4 py-3 text-xs text-gov-gray-600 max-w-[160px] truncate">{row.centre}</td>
                <td className="px-4 py-3 text-xs text-gov-gray-700 whitespace-nowrap">{row.procurementDate}</td>
                <td className="px-4 py-3 whitespace-nowrap"><StatusBadge status={row.status as string} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
