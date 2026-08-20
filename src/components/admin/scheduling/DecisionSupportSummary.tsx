// ============================================================
// e-Uparjan Sprint 2B — DecisionSupportSummary
// ============================================================

import React from 'react';
import { Brain, AlertTriangle } from 'lucide-react';
import { DashboardSection } from '../DashboardSection';
import { StatusBadge }      from '../StatusBadge';
import type { SimulationResult } from '@/data/schedulingMockData';

interface Props { result: SimulationResult; className?: string; }

export const DecisionSupportSummary: React.FC<Props> = ({ result, className }) => {
  const scheduledPct = result.farmersProcessed > 0 ? Math.round((result.farmersScheduled / result.farmersProcessed) * 100) : 0;

  return (
    <DashboardSection title="AI Decision-Support Summary"
      subtitle="Results from the scheduling simulation prototype"
      icon={Brain} className={className}
      actions={<span className="text-xs font-semibold px-2 py-0.5 bg-amber-100 text-amber-700 border border-amber-300 rounded">Prototype Simulation</span>}>
      <div className="space-y-5">
        <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-800">
          <AlertTriangle size={13} className="flex-shrink-0 mt-0.5 text-amber-600" aria-hidden="true" />
          <span>This summary is generated from simulated data only. The real AI Decision-Support Engine will be connected in a future sprint.</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { label: 'Total Farmers Processed',        value: result.farmersProcessed.toLocaleString('en-IN'), color: 'text-gov-blue-800'  },
            { label: 'Farmers Successfully Scheduled', value: result.farmersScheduled.toLocaleString('en-IN'),  color: 'text-gov-green-700' },
            { label: 'Farmers Pending',                value: result.farmersPending.toLocaleString('en-IN'),    color: 'text-amber-700'     },
            { label: 'Centres Used',                   value: result.centresUtilized.toLocaleString('en-IN'),   color: 'text-gov-blue-700'  },
            { label: 'Avg Centre Utilization',         value: `${result.avgCapacityUtilization}%`,              color: 'text-gov-blue-700'  },
            { label: 'High Load Centres',              value: result.highLoadCentres.toLocaleString('en-IN'),   color: 'text-red-700'       },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-gov-gray-50 border border-gov-gray-200 rounded p-3 text-center">
              <p className={`text-xl font-bold tabular-nums ${color}`}>{value}</p>
              <p className="text-xs text-gov-gray-500 mt-1 leading-tight">{label}</p>
            </div>
          ))}
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1 text-gov-gray-600">
            <span>Scheduling Success Rate</span>
            <span className="font-bold text-gov-green-700">{scheduledPct}%</span>
          </div>
          <div className="w-full h-3 bg-gov-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-gov-green-500 rounded-full" style={{ width: `${scheduledPct}%` }} aria-hidden="true" />
          </div>
          <div className="flex justify-between text-[10px] text-gov-gray-400 mt-1">
            <span>{result.farmersScheduled.toLocaleString('en-IN')} scheduled</span>
            <span>{result.farmersPending.toLocaleString('en-IN')} pending</span>
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-gov-gray-100 text-xs">
          <span className="text-gov-gray-500">Simulation completed at</span>
          <span className="font-medium text-gov-gray-700">{result.completedAt}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-gov-gray-500">Simulation Status</span>
          <StatusBadge status="completed" />
        </div>
      </div>
    </DashboardSection>
  );
};
