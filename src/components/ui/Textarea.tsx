// ============================================================
// e-Uparjan Sprint 1 — Textarea Component
// Government Portal Style
// ============================================================

import React, { forwardRef } from 'react';
import { AlertCircle } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label:     string;
  error?:    string;
  helpText?: string;
  required?: boolean;
  wrapperClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helpText, required, wrapperClassName, id, className, ...props }, ref) => {
    const fieldId   = id ?? label.toLowerCase().replace(/\s+/g, '-');
    const errorId   = `${fieldId}-error`;
    const helpId    = `${fieldId}-help`;

    return (
      <div className={cn('flex flex-col gap-1', wrapperClassName)}>
        <label htmlFor={fieldId} className="text-sm font-medium text-gov-gray-700">
          {label}
          {required && <span className="text-red-600 ml-1" aria-label="required">*</span>}
        </label>

        <textarea
          ref={ref}
          id={fieldId}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={
            [error ? errorId : null, helpText ? helpId : null].filter(Boolean).join(' ') || undefined
          }
          rows={3}
          className={cn(
            'w-full px-3 py-2.5 text-sm text-gov-gray-800 bg-white',
            'border rounded resize-y',
            'placeholder:text-gov-gray-400',
            'focus:outline-none focus:border-gov-blue-500 focus:ring-2 focus:ring-gov-blue-500 focus:ring-opacity-20',
            'disabled:bg-gov-gray-100 disabled:text-gov-gray-500 disabled:cursor-not-allowed',
            error
              ? 'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-500'
              : 'border-gov-gray-300',
            className
          )}
          {...props}
        />

        {helpText && !error && (
          <p id={helpId} className="text-xs text-gov-gray-500 mt-0.5">{helpText}</p>
        )}

        {error && (
          <p id={errorId} role="alert" className="flex items-center gap-1 text-xs text-red-600 mt-0.5">
            <AlertCircle size={12} aria-hidden="true" />
            {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
