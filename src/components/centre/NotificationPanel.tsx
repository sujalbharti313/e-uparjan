// ============================================================
// e-Uparjan Sprint 3B — NotificationPanel
// ============================================================

import React from 'react';
import { Bell, CheckCircle, AlertTriangle, Info, XCircle, X } from 'lucide-react';
import { cn } from '@/utils/helpers';
import type { CentreAlert, AlertSeverity } from '@/data/centreAlertMockData';

const ALERT_CONFIG: Record<AlertSeverity, { icon: React.ReactNode; cls: string }> = {
  info:     { icon: <Info     size={14} className="text-blue-500"       aria-hidden="true" />, cls: 'bg-blue-50 border-blue-200' },
  success:  { icon: <CheckCircle size={14} className="text-gov-green-600" aria-hidden="true" />, cls: 'bg-gov-green-50 border-gov-green-200' },
  warning:  { icon: <AlertTriangle size={14} className="text-amber-600"  aria-hidden="true" />, cls: 'bg-amber-50 border-amber-200' },
  critical: { icon: <XCircle  size={14} className="text-red-600"         aria-hidden="true" />, cls: 'bg-red-50 border-red-200' },
};

interface Props {
  alerts:    CentreAlert[];
  onDismiss: (id: string) => void;
  className?:string;
}

export const NotificationPanel: React.FC<Props> = ({ alerts, onDismiss, className }) => (
  <div className={`bg-white border border-gov-gray-200 shadow-sm ${className ?? ''}`}>
    <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
      <div className="flex items-center gap-2">
        <Bell size={16} className="text-gov-blue-700" aria-hidden="true" />
        <h2 className="text-sm font-bold text-gov-blue-800">Centre Notifications</h2>
      </div>
      <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-medium">
        {alerts.filter((a) => !a.read).length} new
      </span>
    </div>
    <div className="p-4 space-y-2 max-h-72 overflow-y-auto">
      {alerts.length === 0 ? (
        <p className="text-center text-sm text-gov-gray-400 py-4">No notifications.</p>
      ) : (
        alerts.map((alert) => {
          const cfg = ALERT_CONFIG[alert.severity];
          return (
            <div key={alert.id}
              className={cn('flex items-start gap-2.5 p-3 rounded border text-xs', cfg.cls, !alert.read && 'ring-1 ring-offset-1 ring-gov-blue-200')}>
              <span className="flex-shrink-0 mt-0.5">{cfg.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-gov-gray-800 leading-relaxed">{alert.message}</p>
                <p className="text-gov-gray-400 mt-0.5">{alert.time}</p>
              </div>
              <button type="button" onClick={() => onDismiss(alert.id)}
                aria-label="Dismiss notification"
                className="flex-shrink-0 p-0.5 rounded text-gov-gray-400 hover:text-gov-gray-600 hover:bg-white transition-colors">
                <X size={12} />
              </button>
            </div>
          );
        })
      )}
    </div>
  </div>
);
