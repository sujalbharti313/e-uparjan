// ============================================================
// e-Uparjan Sprint 1 — Alert Component
// ============================================================

import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { cn } from '@/utils/helpers';

type AlertVariant = 'info' | 'success' | 'warning' | 'error';

interface AlertProps {
  variant?:   AlertVariant;
  title?:     string;
  children:   React.ReactNode;
  className?: string;
}

const variantConfig: Record<
  AlertVariant,
  { containerClass: string; iconClass: string; Icon: LucideIcon }
> = {
  info: {
    containerClass: 'bg-blue-50 border-blue-300 text-blue-800',
    iconClass:      'text-blue-600',
    Icon:           Info,
  },
  success: {
    containerClass: 'bg-green-50 border-green-300 text-green-800',
    iconClass:      'text-green-600',
    Icon:           CheckCircle,
  },
  warning: {
    containerClass: 'bg-amber-50 border-amber-300 text-amber-800',
    iconClass:      'text-amber-600',
    Icon:           AlertTriangle,
  },
  error: {
    containerClass: 'bg-red-50 border-red-300 text-red-800',
    iconClass:      'text-red-600',
    Icon:           AlertCircle,
  },
};

export const Alert: React.FC<AlertProps> = ({
  variant   = 'info',
  title,
  children,
  className,
}) => {
  const { containerClass, iconClass, Icon } = variantConfig[variant];

  return (
    <div
      role="alert"
      className={cn(
        'flex gap-3 p-4 border rounded text-sm',
        containerClass,
        className
      )}
    >
      <Icon size={16} className={cn('mt-0.5 flex-shrink-0', iconClass)} aria-hidden="true" />
      <div>
        {title && <p className="font-semibold mb-0.5">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
};
