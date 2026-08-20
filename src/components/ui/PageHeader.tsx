// ============================================================
// e-Uparjan Sprint 1 — Page Header Component
// ============================================================

import React from 'react';
import { cn } from '@/utils/helpers';

interface PageHeaderProps {
  title:       string;
  subtitle?:   string;
  icon?:       React.ReactNode;
  className?:  string;
  actions?:    React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  icon,
  className,
  actions,
}) => {
  return (
    <div className={cn('border-b border-gov-blue-100 pb-4 mb-6', className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          {icon && (
            <div className="text-gov-blue-700" aria-hidden="true">
              {icon}
            </div>
          )}
          <div>
            <h1 className="text-xl font-bold text-gov-blue-900">{title}</h1>
            {subtitle && (
              <p className="text-sm text-gov-gray-500 mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>
        {actions && <div>{actions}</div>}
      </div>
    </div>
  );
};
