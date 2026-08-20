// ============================================================
// e-Uparjan Sprint 2A/2B — StatusBadge (extended)
// ============================================================

import React from 'react';
import { cn } from '@/utils/helpers';
import type { SeasonStatus, CentreStatus, SystemStatus, FarmerStatus } from '@/data/adminDashboardMockData';

type StatusType = SeasonStatus | CentreStatus | SystemStatus | FarmerStatus;

const STATUS_CONFIG: Record<string, { label: string; className: string; dot: string }> = {
  // Season
  'active':           { label: 'Active',           className: 'bg-gov-green-100 text-gov-green-700 border border-gov-green-300',  dot: 'bg-gov-green-500' },
  'pending':          { label: 'Pending',          className: 'bg-amber-100 text-amber-700 border border-amber-300',              dot: 'bg-amber-500'     },
  'completed':        { label: 'Completed',        className: 'bg-gov-blue-100 text-gov-blue-700 border border-gov-blue-200',      dot: 'bg-gov-blue-500'  },
  'not-started':      { label: 'Not Started',      className: 'bg-gov-gray-100 text-gov-gray-600 border border-gov-gray-300',      dot: 'bg-gov-gray-400'  },
  // Centre
  'normal':           { label: 'Normal',           className: 'bg-gov-green-100 text-gov-green-700 border border-gov-green-300',  dot: 'bg-gov-green-500' },
  'moderate':         { label: 'Moderate',         className: 'bg-amber-100 text-amber-700 border border-amber-300',              dot: 'bg-amber-500'     },
  'high-load':        { label: 'High Load',        className: 'bg-orange-100 text-orange-700 border border-orange-300',           dot: 'bg-gov-orange-500'},
  'critical':         { label: 'Critical',         className: 'bg-red-100 text-red-700 border border-red-300',                    dot: 'bg-red-500'       },
  // System
  'operational':      { label: 'Operational',      className: 'bg-gov-green-100 text-gov-green-700 border border-gov-green-300',  dot: 'bg-gov-green-500' },
  'degraded':         { label: 'Degraded',         className: 'bg-amber-100 text-amber-700 border border-amber-300',              dot: 'bg-amber-500'     },
  'down':             { label: 'Down',             className: 'bg-red-100 text-red-700 border border-red-300',                    dot: 'bg-red-500'       },
  'not-connected':    { label: 'Not Connected',    className: 'bg-gov-gray-100 text-gov-gray-500 border border-gov-gray-300',      dot: 'bg-gov-gray-400'  },
  // Farmer
  'verified':         { label: 'Verified',         className: 'bg-gov-green-100 text-gov-green-700 border border-gov-green-300',  dot: 'bg-gov-green-500' },
  'incomplete':       { label: 'Incomplete',       className: 'bg-amber-100 text-amber-700 border border-amber-300',              dot: 'bg-amber-500'     },
  'rejected':         { label: 'Rejected',         className: 'bg-red-100 text-red-700 border border-red-300',                    dot: 'bg-red-500'       },
  // Readiness
  'ready':            { label: 'Ready',            className: 'bg-gov-green-100 text-gov-green-700 border border-gov-green-300',  dot: 'bg-gov-green-500' },
  'partial':          { label: 'Partial',          className: 'bg-amber-100 text-amber-700 border border-amber-300',              dot: 'bg-amber-500'     },
  'not-ready':        { label: 'Not Ready',        className: 'bg-red-100 text-red-700 border border-red-300',                    dot: 'bg-red-500'       },
  // Sprint 2B — Schedule entry
  'scheduled':        { label: 'Scheduled',        className: 'bg-gov-green-100 text-gov-green-700 border border-gov-green-300',  dot: 'bg-gov-green-500' },
  'pending-review':   { label: 'Pending Review',   className: 'bg-amber-100 text-amber-700 border border-amber-300',              dot: 'bg-amber-500'     },
  'capacity-limited': { label: 'Capacity Limited', className: 'bg-orange-100 text-orange-700 border border-orange-300',           dot: 'bg-gov-orange-500'},
  'waiting':          { label: 'Waiting',          className: 'bg-gov-gray-100 text-gov-gray-600 border border-gov-gray-300',      dot: 'bg-gov-gray-400'  },
  // Sprint 2B — Publish
  'draft':            { label: 'Draft',            className: 'bg-gov-gray-100 text-gov-gray-600 border border-gov-gray-300',      dot: 'bg-gov-gray-400'  },
  'generated':        { label: 'Generated',        className: 'bg-gov-blue-100 text-gov-blue-700 border border-gov-blue-200',      dot: 'bg-gov-blue-500'  },
  'under-review':     { label: 'Under Review',     className: 'bg-amber-100 text-amber-700 border border-amber-300',              dot: 'bg-amber-500'     },
  'published':        { label: 'Published',        className: 'bg-gov-green-100 text-gov-green-700 border border-gov-green-300',  dot: 'bg-gov-green-500' },
  // Sprint 2B — Token
  'called':           { label: 'Called',           className: 'bg-gov-blue-100 text-gov-blue-700 border border-gov-blue-200',      dot: 'bg-gov-blue-500'  },
  'in-progress':      { label: 'In Progress',      className: 'bg-amber-100 text-amber-700 border border-amber-300',              dot: 'bg-amber-500'     },
  'expired':          { label: 'Expired',          className: 'bg-red-100 text-red-600 border border-red-200',                    dot: 'bg-red-400'       },
  // Sprint 3A — Centre operating status
  'inactive':         { label: 'Inactive',         className: 'bg-gov-gray-100 text-gov-gray-600 border border-gov-gray-300',     dot: 'bg-gov-gray-400'  },
  'maintenance':      { label: 'Maintenance',      className: 'bg-amber-100 text-amber-700 border border-amber-300',             dot: 'bg-amber-500'     },
  'closed':           { label: 'Closed',           className: 'bg-red-100 text-red-700 border border-red-300',                   dot: 'bg-red-500'       },
  // Sprint 3A — Farmer arrival
  'arrived':          { label: 'Arrived',          className: 'bg-gov-blue-100 text-gov-blue-700 border border-gov-blue-200',     dot: 'bg-gov-blue-500'  },
  'absent':           { label: 'Absent',           className: 'bg-red-100 text-red-600 border border-red-200',                   dot: 'bg-red-400'       },
  // Sprint 4 — Farmer dashboard statuses
  'approved':           { label: 'Approved',          className: 'bg-gov-green-100 text-gov-green-700 border border-gov-green-300',  dot: 'bg-gov-green-500' },
  'scheduling-pending': { label: 'Scheduling Pending',className: 'bg-amber-100 text-amber-700 border border-amber-300',              dot: 'bg-amber-500'     },
  'awaiting-arrival':   { label: 'Awaiting Arrival',  className: 'bg-gov-blue-100 text-gov-blue-700 border border-gov-blue-200',     dot: 'bg-gov-blue-500'  },
  'in-queue':           { label: 'In Queue',          className: 'bg-amber-100 text-amber-700 border border-amber-300',              dot: 'bg-amber-500'     },
  'not-generated':      { label: 'Not Generated',     className: 'bg-gov-gray-100 text-gov-gray-600 border border-gov-gray-300',     dot: 'bg-gov-gray-400'  },
};

interface StatusBadgeProps {
  status:     StatusType | string;
  showDot?:   boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, showDot = true, className }) => {
  const cfg = STATUS_CONFIG[status] ?? {
    label:     status,
    className: 'bg-gov-gray-100 text-gov-gray-600 border border-gov-gray-300',
    dot:       'bg-gov-gray-400',
  };
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium', cfg.className, className)}
      aria-label={`Status: ${cfg.label}`}
    >
      {showDot && <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', cfg.dot)} aria-hidden="true" />}
      {cfg.label}
    </span>
  );
};
