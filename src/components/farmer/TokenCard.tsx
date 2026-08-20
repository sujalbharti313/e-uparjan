// ============================================================
// e-Uparjan Sprint 4 — TokenCard
// ============================================================

import React from 'react';
import { Ticket, Info } from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import type { FarmerToken } from '@/data/farmerDashboardMockData';

interface Props { token: FarmerToken; className?: string; }

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex py-2 border-b border-gov-gray-100 last:border-0 gap-3">
    <span className="text-xs text-gov-gray-500 w-36 flex-shrink-0">{label}:</span>
    <span className="text-xs font-medium text-gov-gray-800 flex-1">{value}</span>
  </div>
);

export const TokenCard: React.FC<Props> = ({ token, className }) => {
  const isGenerated = token.tokenStatus !== 'not-generated';

  return (
    <div className={`bg-white border border-gov-gray-200 shadow-sm border-t-4 ${isGenerated ? 'border-t-gov-green-600' : 'border-t-gov-gray-300'} ${className ?? ''}`}>
      <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
        <div className="flex items-center gap-2.5">
          <Ticket size={17} className="text-gov-blue-700" aria-hidden="true" />
          <h2 className="text-sm font-bold text-gov-blue-800">My Token</h2>
        </div>
        <StatusBadge status={token.tokenStatus} />
      </div>
      <div className="p-5">
        {!isGenerated ? (
          <div className="text-center py-6">
            <Ticket size={36} className="text-gov-gray-300 mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm font-semibold text-gov-gray-500 mb-1">Token Not Yet Generated</p>
            <p className="text-xs text-gov-gray-400 leading-relaxed">Your token will be generated before your scheduled procurement date.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-gov-green-100 border-4 border-gov-green-300 flex flex-col items-center justify-center flex-shrink-0">
                <span className="text-[10px] text-gov-green-600 font-semibold leading-none">Token</span>
                <span className="text-base font-bold text-gov-green-800 leading-tight">{token.tokenNumber.replace('TKN-', '')}</span>
              </div>
              <div>
                <p className="text-lg font-bold text-gov-blue-900 font-mono">{token.tokenNumber}</p>
                <p className="text-xs text-gov-gray-500 mt-0.5">Queue Position: <span className="font-semibold text-gov-blue-700">#{token.queuePosition}</span></p>
              </div>
            </div>
            <Row label="Token Status"    value={<StatusBadge status={token.tokenStatus} />} />
            <Row label="Assigned Centre" value={token.assignedCentre} />
            <Row label="Date"            value={token.procurementDate} />
            <Row label="Window"          value={token.reportingWindow} />
            <div className="flex items-start gap-2 p-3 bg-gov-blue-50 border border-gov-blue-100 rounded mt-2 text-xs text-gov-blue-700">
              <Info size={12} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>Please arrive at your assigned centre within the reporting window and carry this token for identification.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
