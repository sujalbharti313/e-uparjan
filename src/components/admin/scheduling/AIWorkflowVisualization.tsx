// ============================================================
// e-Uparjan Sprint 2B — AIWorkflowVisualization
// ============================================================

import React from 'react';
import { Brain, ChevronDown } from 'lucide-react';
import { DashboardSection } from '../DashboardSection';

const WORKFLOW_STEPS = [
  { step: '01', label: 'Farmer Registration Data',    desc: 'Verified farmer records from Kisan Panjiyan' },
  { step: '02', label: 'Farmer Preferred Centres',    desc: 'Priority 1–5 preferences submitted during registration' },
  { step: '03', label: 'Expected Crop Quantity',       desc: 'Declared yield in quintals per farmer' },
  { step: '04', label: 'Procurement Centre Capacity', desc: 'Daily MT capacity per registered centre' },
  { step: '05', label: 'Operational Load',            desc: 'Current allocation and availability per centre' },
  { step: '06', label: 'Scheduling Optimization',     desc: 'AI engine assigns optimal centre based on preferences + capacity' },
  { step: '07', label: 'Assigned Procurement Centre', desc: 'Best available centre allocated to farmer' },
  { step: '08', label: 'Assigned Procurement Date',   desc: 'Date window calculated based on centre schedule' },
  { step: '09', label: 'Token / Reporting Window',    desc: 'Token number and time slot generated for farmer' },
];

export const AIWorkflowVisualization: React.FC<{ className?: string }> = ({ className }) => (
  <DashboardSection title="AI Scheduling Engine — Workflow"
    subtitle="Visual explanation of how the future AI engine will process scheduling"
    icon={Brain} className={className}
    actions={<span className="text-xs font-semibold px-2 py-0.5 bg-gov-blue-100 text-gov-blue-700 border border-gov-blue-200 rounded">Future Sprint</span>}>
    <div className="space-y-0">
      {WORKFLOW_STEPS.map((item, idx) => {
        const isLast = idx === WORKFLOW_STEPS.length - 1;
        const isKey  = [5, 6, 7, 8].includes(idx);
        return (
          <div key={item.step} className="flex flex-col items-center">
            <div className={`w-full flex items-start gap-3 px-4 py-3 border rounded transition-colors ${isKey ? 'bg-gov-blue-50 border-gov-blue-200' : 'bg-white border-gov-gray-200'}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 ${isKey ? 'bg-gov-blue-700 text-white' : 'bg-gov-gray-200 text-gov-gray-600'}`} aria-hidden="true">
                {item.step}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold ${isKey ? 'text-gov-blue-800' : 'text-gov-gray-800'}`}>{item.label}</p>
                <p className="text-xs text-gov-gray-500 mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
              {idx === 5 && <span className="flex-shrink-0 text-[10px] font-bold px-1.5 py-0.5 bg-gov-blue-700 text-white rounded self-center">AI</span>}
            </div>
            {!isLast && (
              <div className="flex flex-col items-center py-1" aria-hidden="true">
                <ChevronDown size={16} className="text-gov-gray-400" />
              </div>
            )}
          </div>
        );
      })}
    </div>
    <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-700">
      <span className="font-semibold">Note:</span> This workflow is a visual prototype only. Step 6 (AI Scheduling Optimization) will be implemented as a real AI service in a future sprint.
    </div>
  </DashboardSection>
);
