// ============================================================
// e-Uparjan Sprint 4 — PreferredCentreList
// ============================================================

import React from 'react';
import { MapPin, Star } from 'lucide-react';
import type { FarmerPreferredCentres } from '@/data/farmerDashboardMockData';

interface Props { centres: FarmerPreferredCentres; assignedCentre?: string; className?: string; }

export const PreferredCentreList: React.FC<Props> = ({ centres, assignedCentre, className }) => {
  const list = [
    { priority: 1, label: 'Priority 1 — Primary',      value: centres.preference1, primary: true  },
    { priority: 2, label: 'Priority 2 — Second Choice', value: centres.preference2, primary: false },
    { priority: 3, label: 'Priority 3 — Third Choice',  value: centres.preference3, primary: false },
    { priority: 4, label: 'Priority 4',                 value: centres.preference4, primary: false },
    { priority: 5, label: 'Priority 5',                 value: centres.preference5, primary: false },
  ];

  return (
    <div className={`bg-white border border-gov-gray-200 shadow-sm ${className ?? ''}`}>
      <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
        <MapPin size={17} className="text-gov-blue-700" aria-hidden="true" />
        <h2 className="text-sm font-bold text-gov-blue-800">My Preferred Procurement Centres</h2>
      </div>
      <div className="p-5">
        <p className="text-xs text-gov-gray-500 mb-4 leading-relaxed">
          You selected these centres in order of priority during registration.
          The scheduling system assigned your centre based on capacity and your preferences.
        </p>
        <div className="space-y-2.5">
          {list.map((item) => {
            const isEmpty   = !item.value || item.value === '—';
            const isAssigned = assignedCentre && item.value === assignedCentre;
            return (
              <div key={item.priority}
                className={`flex items-start gap-3 p-3 rounded border ${
                  isAssigned ? 'bg-gov-green-50 border-gov-green-300'
                  : isEmpty  ? 'bg-gov-gray-50 border-gov-gray-100 opacity-50'
                             : 'bg-white border-gov-gray-200'
                }`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5 ${
                  item.primary ? 'bg-gov-green-600 text-white' : 'bg-gov-blue-100 text-gov-blue-700'
                }`} aria-hidden="true">
                  {item.primary ? <Star size={13} /> : item.priority}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gov-gray-500">{item.label}</p>
                  <p className={`text-sm font-medium mt-0.5 ${isEmpty ? 'text-gov-gray-400 italic' : isAssigned ? 'text-gov-green-800' : 'text-gov-gray-800'}`}>
                    {isEmpty ? 'Not selected' : item.value}
                  </p>
                </div>
                {isAssigned && (
                  <span className="text-[10px] bg-gov-green-600 text-white px-2 py-0.5 rounded font-semibold flex-shrink-0">
                    Assigned
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
