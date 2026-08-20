// ============================================================
// e-Uparjan Sprint 1 — ProgressBar Component
// Shows wizard completion progress
// ============================================================

import React from 'react';
import { cn } from '@/utils/helpers';

interface ProgressBarProps {
  /** Current step (1-based) */
  currentStep:  number;
  /** Total steps */
  totalSteps:   number;
  /** Show percentage label */
  showLabel?:   boolean;
  /** Visual size */
  size?:        'sm' | 'md';
  className?:   string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentStep,
  totalSteps,
  showLabel = true,
  size      = 'md',
  className,
}) => {
  const pct     = Math.round(((currentStep - 1) / totalSteps) * 100);
  const display = Math.min(Math.max(pct, 0), 100);

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex items-center justify-between mb-1.5 text-xs text-gov-gray-500">
          <span>
            Step {currentStep} of {totalSteps}
          </span>
          <span className="font-medium text-gov-blue-700">{display}% Complete</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={display}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Registration progress: ${display}% complete`}
        className={cn(
          'w-full bg-gov-gray-200 rounded-full overflow-hidden',
          size === 'sm' ? 'h-1.5' : 'h-2.5'
        )}
      >
        <div
          className="h-full bg-gov-green-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${display}%` }}
        />
      </div>
    </div>
  );
};
