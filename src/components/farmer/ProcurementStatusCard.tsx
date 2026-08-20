// ============================================================
// e-Uparjan Sprint 4 — ProcurementStatusCard
// ============================================================

import React from 'react';
import { ShoppingCart, CheckCircle } from 'lucide-react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import type { FarmerProcurement } from '@/data/farmerDashboardMockData';

interface Props { procurement: FarmerProcurement; className?: string; }

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex py-2 border-b border-gov-gray-100 last:border-0 gap-3">
    <span className="text-xs text-gov-gray-500 w-36 flex-shrink-0">{label}:</span>
    <span className="text-xs font-medium text-gov-gray-800 flex-1">{value}</span>
  </div>
);

const STATUS_LABEL: Record<string, string> = {
  'scheduled':        'Your procurement is scheduled.',
  'awaiting-arrival': 'Please report to your assigned centre on your scheduled date.',
  'arrived':          'You have arrived at the centre. Please wait for your token to be called.',
  'in-queue':         'You are in the queue. Please wait for your token.',
  'in-procurement':   'Your procurement is in progress.',
  'completed':        'Your procurement has been completed successfully.',
};

export const ProcurementStatusCard: React.FC<Props> = ({ procurement, className }) => {
  const isCompleted = procurement.procurementStatus === 'completed';
  const statusMessage = STATUS_LABEL[procurement.procurementStatus] ?? '';

  return (
    <div className={`bg-white border border-gov-gray-200 shadow-sm border-t-4 ${isCompleted ? 'border-t-gov-green-600' : 'border-t-gov-blue-700'} ${className ?? ''}`}>
      <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
        <div className="flex items-center gap-2.5">
          <ShoppingCart size={17} className="text-gov-blue-700" aria-hidden="true" />
          <h2 className="text-sm font-bold text-gov-blue-800">Procurement Status</h2>
        </div>
        <StatusBadge status={procurement.procurementStatus === 'awaiting-arrival' ? 'pending' : procurement.procurementStatus} />
      </div>
      <div className="p-5">
        {isCompleted ? (
          <div className="text-center py-4">
            <CheckCircle size={36} className="text-gov-green-500 mx-auto mb-3" aria-hidden="true" />
            <p className="text-base font-bold text-gov-green-700 mb-1">Procurement Completed</p>
            <p className="text-xs text-gov-gray-500 mb-4">Your wheat has been procured successfully.</p>
          </div>
        ) : (
          <div className="p-3 bg-gov-blue-50 border border-gov-blue-200 rounded text-sm text-gov-blue-800 font-medium mb-4">
            {statusMessage}
          </div>
        )}
        <Row label="Current Status"  value={<StatusBadge status={procurement.procurementStatus === 'awaiting-arrival' ? 'pending' : procurement.procurementStatus} />} />
        <Row label="Scheduled Date"  value={procurement.scheduledDate} />
        <Row label="Assigned Centre" value={procurement.assignedCentre} />
        <Row label="Token"           value={<span className="font-mono text-gov-green-700">{procurement.tokenNumber}</span>} />
        <Row label="Quantity"        value={`${procurement.estimatedQtyMT} MT`} />
        {isCompleted && <Row label="Completion Date" value={procurement.completionDate} />}
      </div>
    </div>
  );
};
