// ============================================================
// e-Uparjan Sprint 4 — ScheduleTimeline
// ============================================================

import React from 'react';
import { CheckCircle, Circle } from 'lucide-react';
import { cn } from '@/utils/helpers';

// Re-export type here so components can use it — matches farmerDashboardMockData shape
export interface WorkflowStep { id: number; label: string; desc: string; }

// Alias for the imported type structure
interface Step { id: number; label: string; desc: string; }

interface Props { steps: Step[]; activeStep: number; className?: string; }

export const ScheduleTimeline: React.FC<Props> = ({ steps, activeStep, className }) => (
  <div className={`bg-white border border-gov-gray-200 shadow-sm p-5 ${className ?? ''}`}>
    <h2 className="text-sm font-bold text-gov-blue-800 mb-4">Your Procurement Journey</h2>
    <div className="space-y-0">
      {steps.map((step, idx) => {
        const isDone    = step.id < activeStep;
        const isCurrent = step.id === activeStep;
        const isLast    = idx === steps.length - 1;
        return (
          <div key={step.id} className="flex flex-col items-start">
            <div className="flex items-start gap-3 w-full">
              {/* Icon */}
              <div className="flex flex-col items-center">
                <div className={cn('w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border-2',
                  isDone    ? 'bg-gov-green-600 border-gov-green-600 text-white'
                  : isCurrent ? 'bg-gov-blue-700 border-gov-blue-700 text-white'
                             : 'bg-white border-gov-gray-300 text-gov-gray-400')}>
                  {isDone
                    ? <CheckCircle size={16} aria-hidden="true" />
                    : isCurrent
                    ? <span className="text-xs font-bold">{step.id}</span>
                    : <Circle size={14} aria-hidden="true" />}
                </div>
                {!isLast && (
                  <div className={cn('w-0.5 h-6 mt-1', isDone ? 'bg-gov-green-400' : 'bg-gov-gray-200')} aria-hidden="true" />
                )}
              </div>
              {/* Label */}
              <div className={cn('flex-1 pb-4', isLast && 'pb-0')}>
                <p className={cn('text-sm font-semibold leading-tight',
                  isDone ? 'text-gov-green-700' : isCurrent ? 'text-gov-blue-800' : 'text-gov-gray-400')}>
                  {step.label}
                  {isCurrent && <span className="ml-2 text-[10px] bg-gov-blue-700 text-white px-1.5 py-0.5 rounded font-medium">Current</span>}
                </p>
                <p className={cn('text-xs mt-0.5 leading-relaxed',
                  isDone ? 'text-gov-green-600' : isCurrent ? 'text-gov-blue-600' : 'text-gov-gray-400')}>
                  {step.desc}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
