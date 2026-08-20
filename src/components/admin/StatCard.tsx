// ============================================================
// e-Uparjan Sprint 2A — StatCard
// KPI statistic card for the admin dashboard
// ============================================================

import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/helpers';

type StatCardVariant = 'blue' | 'green' | 'orange' | 'red' | 'gray';

interface StatCardProps {
  title:       string;
  value:       string | number;
  unit?:       string;
  icon:        LucideIcon;
  variant?:    StatCardVariant;
  trend?:      { direction: 'up' | 'down' | 'neutral'; label: string };
  footnote?:   string;
  className?:  string;
}

const variantConfig: Record<
  StatCardVariant,
  { border: string; iconBg: string; iconText: string; valueText: string }
> = {
  blue: {
    border:    'border-t-4 border-t-gov-blue-700',
    iconBg:    'bg-gov-blue-100',
    iconText:  'text-gov-blue-700',
    valueText: 'text-gov-blue-800',
  },
  green: {
    border:    'border-t-4 border-t-gov-green-600',
    iconBg:    'bg-gov-green-100',
    iconText:  'text-gov-green-600',
    valueText: 'text-gov-green-700',
  },
  orange: {
    border:    'border-t-4 border-t-gov-orange-500',
    iconBg:    'bg-orange-100',
    iconText:  'text-gov-orange-500',
    valueText: 'text-gov-orange-600',
  },
  red: {
    border:    'border-t-4 border-t-red-600',
    iconBg:    'bg-red-100',
    iconText:  'text-red-600',
    valueText: 'text-red-700',
  },
  gray: {
    border:    'border-t-4 border-t-gov-gray-400',
    iconBg:    'bg-gov-gray-100',
    iconText:  'text-gov-gray-500',
    valueText: 'text-gov-gray-700',
  },
};

const trendConfig = {
  up:      { text: 'text-gov-green-600', symbol: '▲' },
  down:    { text: 'text-red-600',       symbol: '▼' },
  neutral: { text: 'text-gov-gray-500',  symbol: '—' },
};

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  unit,
  icon: Icon,
  variant   = 'blue',
  trend,
  footnote,
  className,
}) => {
  const cfg = variantConfig[variant];

  const displayValue =
    typeof value === 'number' ? value.toLocaleString('en-IN') : value;

  return (
    <div
      className={cn(
        'bg-white border border-gov-gray-200 shadow-sm p-5',
        cfg.border,
        className
      )}
      role="region"
      aria-label={`${title}: ${displayValue}${unit ? ' ' + unit : ''}`}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gov-gray-500 uppercase tracking-wider truncate mb-2">
            {title}
          </p>
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className={cn('text-3xl font-bold tabular-nums leading-none', cfg.valueText)}>
              {displayValue}
            </span>
            {unit && (
              <span className="text-sm text-gov-gray-500 font-medium">{unit}</span>
            )}
          </div>
          {trend && (
            <p className={cn('text-xs mt-1.5', trendConfig[trend.direction].text)}>
              <span aria-hidden="true">{trendConfig[trend.direction].symbol} </span>
              {trend.label}
            </p>
          )}
          {footnote && (
            <p className="text-xs text-gov-gray-400 mt-1">{footnote}</p>
          )}
        </div>

        {/* Icon */}
        <div
          className={cn('w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5', cfg.iconBg)}
          aria-hidden="true"
        >
          <Icon size={20} className={cfg.iconText} />
        </div>
      </div>
    </div>
  );
};
