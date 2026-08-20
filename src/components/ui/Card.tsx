// ============================================================
// e-Uparjan Sprint 1 — Card Component
// Government Portal Style
// ============================================================

import React from 'react';
import { cn } from '@/utils/helpers';

interface CardProps {
  children:  React.ReactNode;
  className?: string;
  padding?:   'none' | 'sm' | 'md' | 'lg';
}

const paddingClasses = {
  none: '',
  sm:   'p-4',
  md:   'p-6',
  lg:   'p-8',
};

export const Card: React.FC<CardProps> = ({
  children,
  className,
  padding = 'md',
}) => {
  return (
    <div
      className={cn(
        'bg-white border border-gov-gray-200 shadow-sm',
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </div>
  );
};

// ─── Card Header ──────────────────────────────────────────────

interface CardHeaderProps {
  title:       string;
  subtitle?:   string;
  icon?:       React.ReactNode;
  className?:  string;
  actions?:    React.ReactNode;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  title,
  subtitle,
  icon,
  className,
  actions,
}) => {
  return (
    <div className={cn('flex items-start justify-between gap-4', className)}>
      <div className="flex items-center gap-3">
        {icon && (
          <div className="text-gov-blue-700 flex-shrink-0" aria-hidden="true">
            {icon}
          </div>
        )}
        <div>
          <h2 className="text-lg font-semibold text-gov-blue-800">{title}</h2>
          {subtitle && (
            <p className="text-sm text-gov-gray-500 mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>
      {actions && <div className="flex-shrink-0">{actions}</div>}
    </div>
  );
};

// ─── Form Section ─────────────────────────────────────────────

interface FormSectionProps {
  title:      string;
  children:   React.ReactNode;
  className?: string;
}

export const FormSection: React.FC<FormSectionProps> = ({
  title,
  children,
  className,
}) => {
  return (
    <div className={cn('', className)}>
      <h3 className="text-sm font-semibold text-gov-blue-800 uppercase tracking-wide border-b border-gov-blue-100 pb-2 mb-4">
        {title}
      </h3>
      {children}
    </div>
  );
};
