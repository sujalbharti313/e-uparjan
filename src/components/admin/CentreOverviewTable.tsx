// ============================================================
// e-Uparjan Sprint 2A — CentreOverviewTable
// Procurement Centre Capacity Overview Table
// ============================================================

import React from 'react';
import { Building2 } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { StatusBadge }     from './StatusBadge';
import { CapacityProgress } from './CapacityProgress';
import { DashboardSection } from './DashboardSection';
import type { AdminCentreRow } from '@/data/adminDashboardMockData';

interface CentreOverviewTableProps {
  rows:       AdminCentreRow[];
  className?: string;
}

export const CentreOverviewTable: React.FC<CentreOverviewTableProps> = ({
  rows,
  className,
}) => {
  if (rows.length === 0) {
    return (
      <DashboardSection title="Procurement Centre Capacity Overview" icon={Building2} className={className}>
        <div className="py-10 text-center text-sm text-gov-gray-400">
          No centre data available.
        </div>
      </DashboardSection>
    );
  }

  return (
    <DashboardSection
      title="Procurement Centre Capacity Overview"
      subtitle="Daily capacity utilization across all registered procurement centres"
      icon={Building2}
      className={className}
      noPadding
      actions={
        <span className="text-xs text-gov-gray-400 font-normal">
          {rows.length} centres shown
        </span>
      }
    >
      {/* Desktop table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm" aria-label="Procurement centre capacity overview">
          <thead>
            <tr className="bg-gov-gray-50 border-b border-gov-gray-200">
              {[
                'Centre ID',
                'Centre Name',
                'District',
                'Daily Capacity',
                'Allocated',
                'Remaining',
                'Utilization',
                'Status',
              ].map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="px-4 py-3 text-left text-xs font-semibold text-gov-gray-600 uppercase tracking-wider whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gov-gray-100">
            {rows.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-gov-gray-50 transition-colors"
              >
                <td className="px-4 py-3">
                  <span className="font-mono text-xs text-gov-gray-600 bg-gov-gray-100 px-1.5 py-0.5 rounded">
                    {row.id}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-medium text-gov-gray-800 text-xs">{row.name}</span>
                </td>
                <td className="px-4 py-3 text-xs text-gov-gray-600 whitespace-nowrap">
                  {row.district}
                </td>
                <td className="px-4 py-3 text-xs text-gov-gray-700 text-right whitespace-nowrap tabular-nums">
                  {row.dailyCapacityMT.toLocaleString('en-IN')} MT
                </td>
                <td className="px-4 py-3 text-xs text-gov-orange-600 font-medium text-right whitespace-nowrap tabular-nums">
                  {row.allocatedMT.toLocaleString('en-IN')} MT
                </td>
                <td className="px-4 py-3 text-xs text-gov-green-600 font-medium text-right whitespace-nowrap tabular-nums">
                  {row.remainingMT.toLocaleString('en-IN')} MT
                </td>
                <td className="px-4 py-3 min-w-[140px]">
                  <CapacityProgress
                    label=""
                    value={row.allocatedMT}
                    max={row.dailyCapacityMT}
                    unit="MT"
                    size="sm"
                  />
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardSection>
  );
};
