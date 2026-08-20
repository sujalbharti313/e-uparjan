// ============================================================
// e-Uparjan Sprint 1 — Button Component
// Government Portal Style
// ============================================================

import React from 'react';
import { cn } from '@/utils/helpers';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
type ButtonSize    = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:   ButtonVariant;
  size?:      ButtonSize;
  loading?:   boolean;
  icon?:      React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-gov-green-600 text-white border border-gov-green-700 hover:bg-gov-green-700 focus:ring-2 focus:ring-gov-green-500 active:bg-gov-green-800',
  secondary:
    'bg-gov-blue-700 text-white border border-gov-blue-800 hover:bg-gov-blue-800 focus:ring-2 focus:ring-gov-blue-500 active:bg-gov-blue-900',
  outline:
    'bg-white text-gov-blue-700 border border-gov-blue-700 hover:bg-gov-blue-50 focus:ring-2 focus:ring-gov-blue-500 active:bg-gov-blue-100',
  danger:
    'bg-red-600 text-white border border-red-700 hover:bg-red-700 focus:ring-2 focus:ring-red-500 active:bg-red-800',
  ghost:
    'bg-transparent text-gov-blue-700 border border-transparent hover:bg-gov-blue-50 focus:ring-2 focus:ring-gov-blue-500',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant    = 'primary',
  size       = 'md',
  loading    = false,
  icon,
  iconRight,
  fullWidth  = false,
  disabled,
  className,
  ...props
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      {...props}
      disabled={isDisabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold rounded focus:outline-none focus:ring-offset-1 transition-colors duration-150',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        isDisabled && 'opacity-60 cursor-not-allowed pointer-events-none',
        className
      )}
      aria-disabled={isDisabled}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <span>Processing...</span>
        </>
      ) : (
        <>
          {icon && <span aria-hidden="true">{icon}</span>}
          {children}
          {iconRight && <span aria-hidden="true">{iconRight}</span>}
        </>
      )}
    </button>
  );
};
