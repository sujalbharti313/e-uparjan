// ============================================================
// e-Uparjan Sprint 2A — SystemStatusCard
// System operational status panel
// ============================================================

import React from 'react';
import { Activity, CheckCircle, AlertTriangle, XCircle, WifiOff } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { DashboardSection } from './DashboardSection';
import type { SystemStatusItem, SystemStatus } from '@/data/adminDashboardMockData';

const STATUS_ICONS: Record<SystemStatus, React.ReactNode> = {
  'operational':   <CheckCircle   size={14} className="text-gov-green-600" aria-hidden="true" />,
  'degraded':      <AlertTriangle size={14} className="text-amber-500"     aria-hidden="true" />,
  'down':          <XCircle       size={14} className="text-red-600"       aria-hidden="true" />,
  'not-connected': <WifiOff       size={14} className="text-gov-gray-400"  aria-hidden="true" />,
};

const STATUS_TEXT: Record<SystemStatus, string> = {
  'operational':   'text-gov-green-700',
  'degraded':      'text-amber-700',
  'down':          'text-red-700',
  'not-connected': 'text-gov-gray-500',
};

const STATUS_LABEL: Record<SystemStatus, string> = {
  'operational':   'Operational',
  'degraded':      'Degraded',
  'down':          'Down',
  'not-connected': 'Not Connected',
};

interface SystemStatusCardProps {
  items:      SystemStatusItem[];
  className?: string;
}

export const SystemStatusCard: React.FC<SystemStatusCardProps> = ({ items, className }) => {
  const hasIssue = items.some((i) => i.status === 'degraded' || i.status === 'down');

  return (
    <DashboardSection
      title="System Status"
      subtitle="Operational health of platform components"
      icon={Activity}
      className={className}
    >
      {/* Overall status pill */}
      <div
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded mb-4 text-xs font-semibold border',
          hasIssue
            ? 'bg-red-50 border-red-200 text-red-700'
            : 'bg-gov-green-50 border-gov-green-200 text-gov-green-700'
        )}
        role="status"
        aria-live="polite"
      >
        {hasIssue
          ? <AlertTriangle size={13} aria-hidden="true" />
          : <CheckCircle   size={13} aria-hidden="true" />}
        {hasIssue ? 'System Issues Detected' : 'All Systems Operational'}
      </div>

      {/* Individual items */}
      <ul className="space-y-2.5" aria-label="System component status">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex items-center justify-between gap-3 py-1.5 border-b border-gov-gray-100 last:border-0"
          >
            <div className="flex items-center gap-2 min-w-0">
              {STATUS_ICONS[item.status]}
              <span className="text-sm text-gov-gray-700 truncate">{item.label}</span>
            </div>
            <div className="flex flex-col items-end flex-shrink-0">
              <span className={cn('text-xs font-semibold', STATUS_TEXT[item.status])}>
                {STATUS_LABEL[item.status]}
              </span>
              {item.note && (
                <span className="text-[10px] text-gov-gray-400 mt-0.5">{item.note}</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </DashboardSection>
  );
};
