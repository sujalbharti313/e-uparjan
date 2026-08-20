// ============================================================
// e-Uparjan Sprint 2B — CentreCapacityTable
// ============================================================

import React from 'react';
import { Building2 } from 'lucide-react';
import { DashboardSection } from '../DashboardSection';
import { StatusBadge }      from '../StatusBadge';
import { CapacityProgress } from '../CapacityProgress';
import type { CentreCapacityRow } from '@/data/schedulingMockData';

interface Props { rows: CentreCapacityRow[]; className?: string; }

export const CentreCapacityTable: React.FC<Props> = ({ rows, className }) => {
  if (rows.length === 0) {
    return (
      <DashboardSection title="Procurement Centre Capacity" icon={Building2} className={className}>
        <p className="text-center py-8 text-sm text-gov-gray-400">No capacity data available.</p>
      </DashboardSection>
    );
  }
  return (
    <DashboardSection title="Procurement Centre Capacity Summary"
      subtitle="Expected farmer load vs. available capacity per centre"
      icon={Building2} className={className} noPadding
      actions={<span className="text-xs text-gov-gray-400">{rows.length} centres</span>}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm" aria-label="Procurement centre capacity summary">
          <thead>
            <tr className="bg-gov-gray-50 border-b border-gov-gray-200">
              {['Centre ID','Centre Name','District','Daily Capacity','Exp. Farmers','Allocated Load','Remaining','Utilization','Status'].map((h) => (
                <th key={h} scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gov-gray-600 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gov-gray-100">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-gov-gray-50 transition-colors">
                <td className="px-4 py-3"><span className="font-mono text-xs text-gov-gray-600 bg-gov-gray-100 px-1.5 py-0.5 rounded">{row.id}</span></td>
                <td className="px-4 py-3 text-xs font-medium text-gov-gray-800">{row.name}</td>
                <td className="px-4 py-3 text-xs text-gov-gray-600 whitespace-nowrap">{row.district}</td>
                <td className="px-4 py-3 text-xs text-gov-gray-700 text-right tabular-nums whitespace-nowrap">{row.dailyCapacity.toLocaleString('en-IN')} MT</td>
                <td className="px-4 py-3 text-xs text-gov-blue-600 font-medium text-right tabular-nums whitespace-nowrap">{row.expectedFarmers.toLocaleString('en-IN')}</td>
                <td className="px-4 py-3 text-xs text-gov-orange-600 font-medium text-right tabular-nums whitespace-nowrap">{row.allocatedLoad.toLocaleString('en-IN')} MT</td>
                <td className="px-4 py-3 text-xs text-gov-green-600 font-medium text-right tabular-nums whitespace-nowrap">{row.remaining.toLocaleString('en-IN')} MT</td>
                <td className="px-4 py-3 min-w-[130px]"><CapacityProgress label="" value={row.allocatedLoad} max={row.dailyCapacity} unit="MT" size="sm" /></td>
                <td className="px-4 py-3 whitespace-nowrap"><StatusBadge status={row.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardSection>
  );
};
