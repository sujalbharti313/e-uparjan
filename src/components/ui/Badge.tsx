// ============================================================
// e-Uparjan Sprint 1 — Badge Component
// ============================================================

import React from 'react';
import { cn } from '@/utils/helpers';

type BadgeVariant = 'blue' | 'green' | 'orange' | 'red' | 'gray';

interface BadgeProps {
  children:   React.ReactNode;
  variant?:   BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  blue:   'bg-gov-blue-100 text-gov-blue-700 border border-gov-blue-200',
  green:  'bg-gov-green-100 text-gov-green-700 border border-gov-green-200',
  orange: 'bg-orange-100 text-orange-700 border border-orange-200',
  red:    'bg-red-100 text-red-700 border border-red-200',
  gray:   'bg-gov-gray-100 text-gov-gray-600 border border-gov-gray-200',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant   = 'blue',
  className,
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
