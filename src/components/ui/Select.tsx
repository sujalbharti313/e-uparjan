// ============================================================
// e-Uparjan Sprint 1 — Select Component
// Government Portal Style
// ============================================================

import React, { forwardRef } from 'react';
import { AlertCircle } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label:       string;
  options:     SelectOption[];
  error?:      string;
  helpText?:   string;
  required?:   boolean;
  placeholder?: string;
  wrapperClassName?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      options,
      error,
      helpText,
      required,
      placeholder = '-- Select --',
      wrapperClassName,
      id,
      className,
      ...props
    },
    ref
  ) => {
    const selectId   = id ?? label.toLowerCase().replace(/\s+/g, '-');
    const errorId    = `${selectId}-error`;
    const helpTextId = `${selectId}-help`;

    return (
      <div className={cn('flex flex-col gap-1', wrapperClassName)}>
        {/* Label */}
        <label
          htmlFor={selectId}
          className="text-sm font-medium text-gov-gray-700"
        >
          {label}
          {required && (
            <span className="text-red-600 ml-1" aria-label="required">*</span>
          )}
        </label>

        {/* Select */}
        <select
          ref={ref}
          id={selectId}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={
            [error ? errorId : null, helpText ? helpTextId : null]
              .filter(Boolean)
              .join(' ') || undefined
          }
          className={cn(
            'w-full px-3 py-2.5 text-sm text-gov-gray-800 bg-white',
            'border rounded appearance-none',
            'focus:outline-none focus:border-gov-blue-500 focus:ring-2 focus:ring-gov-blue-500 focus:ring-opacity-20',
            'disabled:bg-gov-gray-100 disabled:text-gov-gray-500 disabled:cursor-not-allowed',
            error
              ? 'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-500'
              : 'border-gov-gray-300',
            className
          )}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 0.5rem center',
            backgroundSize: '1.5em 1.5em',
            paddingRight: '2.5rem',
          }}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Help Text */}
        {helpText && !error && (
          <p id={helpTextId} className="text-xs text-gov-gray-500 mt-0.5">
            {helpText}
          </p>
        )}

        {/* Error */}
        {error && (
          <p
            id={errorId}
            role="alert"
            className="flex items-center gap-1 text-xs text-red-600 mt-0.5"
          >
            <AlertCircle size={12} aria-hidden="true" />
            {error}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';
