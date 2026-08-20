// ============================================================
// e-Uparjan Sprint 4 — FarmerNotificationCard
// ============================================================

import React from 'react';
import { Bell, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';
import { cn } from '@/utils/helpers';
import type { FarmerNotification, FarmerNotifSeverity } from '@/data/farmerNotificationMockData';

const CFG: Record<FarmerNotifSeverity, { icon: React.ReactNode; cls: string }> = {
  info:    { icon: <Info      size={14} className="text-blue-500"       aria-hidden="true" />, cls: 'bg-blue-50 border-blue-200' },
  success: { icon: <CheckCircle size={14} className="text-gov-green-600" aria-hidden="true" />, cls: 'bg-gov-green-50 border-gov-green-200' },
  warning: { icon: <AlertTriangle size={14} className="text-amber-600"  aria-hidden="true" />, cls: 'bg-amber-50 border-amber-200' },
};

interface Props { notifications: FarmerNotification[]; onDismiss: (id: string) => void; maxShow?: number; }

export const FarmerNotificationCard: React.FC<Props> = ({ notifications, onDismiss, maxShow = 6 }) => {
  const shown = notifications.slice(0, maxShow);
  return (
    <div className="bg-white border border-gov-gray-200 shadow-sm">
      <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
        <div className="flex items-center gap-2.5">
          <Bell size={17} className="text-gov-blue-700" aria-hidden="true" />
          <h2 className="text-sm font-bold text-gov-blue-800">Notifications</h2>
        </div>
        {notifications.filter((n) => !n.read).length > 0 && (
          <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-medium">
            {notifications.filter((n) => !n.read).length} new
          </span>
        )}
      </div>
      <div className="p-4 space-y-2.5 max-h-80 overflow-y-auto">
        {shown.length === 0 ? (
          <p className="text-center text-sm text-gov-gray-400 py-4">No notifications.</p>
        ) : shown.map((n) => {
          const cfg = CFG[n.severity];
          return (
            <div key={n.id}
              className={cn('flex items-start gap-2.5 p-3 rounded border text-xs', cfg.cls, !n.read && 'ring-1 ring-offset-1 ring-gov-blue-300')}>
              <span className="flex-shrink-0 mt-0.5">{cfg.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gov-gray-800">{n.title}</p>
                <p className="text-gov-gray-600 mt-0.5 leading-relaxed">{n.message}</p>
                <p className="text-gov-gray-400 mt-1">{n.date}</p>
              </div>
              <button type="button" onClick={() => onDismiss(n.id)} aria-label="Dismiss"
                className="flex-shrink-0 p-0.5 rounded text-gov-gray-400 hover:text-gov-gray-600 hover:bg-white transition-colors">
                <X size={12} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
