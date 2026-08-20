// ============================================================
// e-Uparjan Sprint 2A — DashboardSection
// Reusable section wrapper with title and optional actions
// ============================================================

import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface DashboardSectionProps {
  title:      string;
  subtitle?:  string;
  icon?:      LucideIcon;
  actions?:   React.ReactNode;
  children:   React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export const DashboardSection: React.FC<DashboardSectionProps> = ({
  title,
  subtitle,
  icon: Icon,
  actions,
  children,
  className,
  noPadding = false,
}) => {
  return (
    <section
      className={cn('bg-white border border-gov-gray-200 shadow-sm', className)}
      aria-labelledby={`section-${title.replace(/\s+/g, '-').toLowerCase()}`}
    >
      {/* Section header */}
      <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
        <div className="flex items-center gap-2.5 min-w-0">
          {Icon && (
            <Icon size={17} className="text-gov-blue-700 flex-shrink-0" aria-hidden="true" />
          )}
          <div className="min-w-0">
            <h2
              id={`section-${title.replace(/\s+/g, '-').toLowerCase()}`}
              className="text-sm font-bold text-gov-blue-800 truncate"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-gov-gray-500 mt-0.5 truncate">{subtitle}</p>
            )}
          </div>
        </div>
        {actions && (
          <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>
        )}
      </div>

      {/* Content */}
      <div className={cn(!noPadding && 'p-5')}>{children}</div>
    </section>
  );
};
