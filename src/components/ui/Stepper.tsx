// ============================================================
// e-Uparjan Sprint 1 — Registration Stepper Component
// Government Portal Style
// ============================================================

import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/utils/helpers';
import type { WizardStep } from '@/types';

interface StepperProps {
  steps:       WizardStep[];
  currentStep: number;
  className?:  string;
}

export const Stepper: React.FC<StepperProps> = ({
  steps,
  currentStep,
  className,
}) => {
  return (
    <nav
      aria-label="Registration progress"
      className={cn('w-full', className)}
    >
      {/* Desktop stepper */}
      <ol className="hidden md:flex items-center w-full">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isCurrent   = currentStep === step.id;
          const isUpcoming  = currentStep < step.id;
          const isLast      = index === steps.length - 1;

          return (
            <li
              key={step.id}
              className={cn('flex items-center', !isLast && 'flex-1')}
            >
              {/* Step indicator + label */}
              <div className="flex flex-col items-center gap-1.5">
                {/* Circle */}
                <div
                  aria-current={isCurrent ? 'step' : undefined}
                  className={cn(
                    'flex items-center justify-center w-9 h-9 rounded-full border-2 text-sm font-semibold transition-colors',
                    isCompleted && 'bg-gov-green-600 border-gov-green-600 text-white',
                    isCurrent  && 'bg-gov-blue-700 border-gov-blue-700 text-white',
                    isUpcoming && 'bg-white border-gov-gray-300 text-gov-gray-400'
                  )}
                >
                  {isCompleted ? (
                    <Check size={16} aria-hidden="true" />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>

                {/* Label */}
                <span
                  className={cn(
                    'text-xs font-medium text-center max-w-[90px] leading-tight',
                    isCompleted && 'text-gov-green-700',
                    isCurrent  && 'text-gov-blue-700',
                    isUpcoming && 'text-gov-gray-400'
                  )}
                >
                  {step.shortLabel}
                </span>
              </div>

              {/* Connector line */}
              {!isLast && (
                <div
                  className={cn(
                    'flex-1 h-0.5 mx-2 mt-[-18px]',
                    isCompleted ? 'bg-gov-green-500' : 'bg-gov-gray-200'
                  )}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>

      {/* Mobile stepper — compact */}
      <div className="md:hidden flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gov-blue-700 text-white text-sm font-semibold">
            {currentStep}
          </div>
          <div>
            <p className="text-xs text-gov-gray-500 leading-none">Step {currentStep} of {steps.length}</p>
            <p className="text-sm font-semibold text-gov-blue-800 leading-tight mt-0.5">
              {steps.find((s) => s.id === currentStep)?.label}
            </p>
          </div>
        </div>
        {/* Mobile progress dots */}
        <div className="flex items-center gap-1.5">
          {steps.map((step) => (
            <div
              key={step.id}
              className={cn(
                'rounded-full',
                currentStep > step.id  && 'w-2 h-2 bg-gov-green-500',
                currentStep === step.id && 'w-3 h-3 bg-gov-blue-700',
                currentStep < step.id  && 'w-2 h-2 bg-gov-gray-300'
              )}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
    </nav>
  );
};
