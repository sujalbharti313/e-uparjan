// ============================================================
// e-Uparjan Sprint 2A — FarmerOverviewTable
// Recently Registered / Pending Farmers Table
// ============================================================

import React, { useState } from 'react';
import { Users, ChevronRight } from 'lucide-react';
import { StatusBadge }    from './StatusBadge';
import { DashboardSection }from './DashboardSection';
import type { AdminFarmerRow } from '@/data/adminDashboardMockData';

interface FarmerOverviewTableProps {
  rows:       AdminFarmerRow[];
  className?: string;
}

export const FarmerOverviewTable: React.FC<FarmerOverviewTableProps> = ({
  rows,
  className,
}) => {
  const [showComingSoon, setShowComingSoon] = useState(false);

  if (rows.length === 0) {
    return (
      <DashboardSection title="Recently Registered / Pending Farmers" icon={Users} className={className}>
        <div className="py-10 text-center text-sm text-gov-gray-400">
          No farmer records available.
        </div>
      </DashboardSection>
    );
  }

  return (
    <DashboardSection
      title="Recently Registered / Pending Farmers"
      subtitle="Latest registrations pending verification and scheduling"
      icon={Users}
      className={className}
      noPadding
      actions={
        <button
          type="button"
          onClick={() => setShowComingSoon(true)}
          className="flex items-center gap-1 text-xs text-gov-blue-600 hover:underline font-medium"
          aria-label="View all farmers (coming in next sprint)"
        >
          View All Farmers
          <ChevronRight size={12} aria-hidden="true" />
        </button>
      }
    >
      {/* Coming soon toast */}
      {showComingSoon && (
        <div className="mx-5 mt-4 p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-700 flex items-center justify-between">
          <span>Full Farmers module is coming in Sprint 2B.</span>
          <button
            type="button"
            onClick={() => setShowComingSoon(false)}
            className="text-amber-500 hover:text-amber-700 ml-3 font-semibold"
            aria-label="Dismiss notice"
          >
            ×
          </button>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm" aria-label="Recently registered farmers">
          <thead>
            <tr className="bg-gov-gray-50 border-b border-gov-gray-200">
              {[
                'Registration ID',
                'Farmer Name',
                'District',
                'Crop',
                'Area (Ha)',
                'Preferred Centre',
                'Status',
                'Registered On',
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
              <tr key={row.registrationId} className="hover:bg-gov-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <span className="font-mono text-xs text-gov-blue-600 bg-gov-blue-50 px-1.5 py-0.5 rounded whitespace-nowrap">
                    {row.registrationId}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium text-gov-gray-800 text-xs whitespace-nowrap">
                  {row.farmerName}
                </td>
                <td className="px-4 py-3 text-xs text-gov-gray-600 whitespace-nowrap">
                  {row.district}
                </td>
                <td className="px-4 py-3 text-xs text-gov-gray-700 whitespace-nowrap">
                  {row.crop}
                </td>
                <td className="px-4 py-3 text-xs text-gov-gray-700 text-right tabular-nums whitespace-nowrap">
                  {row.landAreaHa.toFixed(1)}
                </td>
                <td className="px-4 py-3 text-xs text-gov-gray-600 max-w-[180px] truncate">
                  {row.preferredCentre}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <StatusBadge status={row.status} />
                </td>
                <td className="px-4 py-3 text-xs text-gov-gray-500 whitespace-nowrap">
                  {row.registeredOn}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardSection>
  );
};
