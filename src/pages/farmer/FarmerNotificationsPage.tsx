// ============================================================
// e-Uparjan Sprint 4 — Farmer Notifications Page /farmer/notifications
// ============================================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { FARMER_NOTIFICATIONS } from '@/data/farmerNotificationMockData';
import type { FarmerNotification } from '@/data/farmerNotificationMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

const ICONS: Record<string, React.ReactNode> = {
  info:    <Info        size={16} className="text-blue-500"       aria-hidden="true" />,
  success: <CheckCircle size={16} className="text-gov-green-600"  aria-hidden="true" />,
  warning: <AlertTriangle size={16} className="text-amber-600"   aria-hidden="true" />,
};
const CLS: Record<string, string> = {
  info:    'bg-blue-50 border-blue-200',
  success: 'bg-gov-green-50 border-gov-green-200',
  warning: 'bg-amber-50 border-amber-200',
};

export const FarmerNotificationsPage: React.FC = () => {
  const [notifs, setNotifs] = useState<FarmerNotification[]>(FARMER_NOTIFICATIONS);
  const markAllRead = () => setNotifs((p) => p.map((n) => ({ ...n, read: true })));
  const dismiss     = (id: string) => setNotifs((p) => p.filter((n) => n.id !== id));
  const unread      = notifs.filter((n) => !n.read).length;

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger}
      className="p-5 lg:p-6 space-y-6 max-w-screen-xl mx-auto">

      <motion.div variants={fadeIn}>
        <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
          {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Farmer Portal &rsaquo; Notifications
        </p>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Bell size={22} className="text-gov-blue-700" aria-hidden="true" />
            <div>
              <h1 className="text-xl font-bold text-gov-blue-900">Notifications</h1>
              <p className="text-sm text-gov-gray-500 mt-0.5">
                {unread > 0 ? `${unread} unread notification${unread > 1 ? 's' : ''}` : 'All caught up'}
              </p>
            </div>
          </div>
          {unread > 0 && (
            <button type="button" onClick={markAllRead}
              className="text-xs text-gov-blue-600 hover:underline font-medium">
              Mark all as read
            </button>
          )}
        </div>
      </motion.div>

      <motion.div variants={fadeIn} className="space-y-3">
        {notifs.length === 0 ? (
          <div className="bg-white border border-gov-gray-200 shadow-sm p-10 text-center">
            <Bell size={36} className="text-gov-gray-300 mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm text-gov-gray-500">No notifications.</p>
          </div>
        ) : (
          notifs.map((n) => (
            <div key={n.id}
              className={cn('flex items-start gap-4 p-4 rounded border shadow-sm', CLS[n.severity], !n.read && 'ring-1 ring-gov-blue-300')}>
              <span className="flex-shrink-0 mt-0.5">{ICONS[n.severity]}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-gov-gray-800">{n.title}</p>
                  {!n.read && <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded font-bold flex-shrink-0">New</span>}
                </div>
                <p className="text-sm text-gov-gray-600 mt-1 leading-relaxed">{n.message}</p>
                <p className="text-xs text-gov-gray-400 mt-1.5">{n.date}</p>
              </div>
              <button type="button" onClick={() => dismiss(n.id)}
                aria-label="Dismiss notification"
                className="text-xs text-gov-gray-400 hover:text-gov-gray-600 flex-shrink-0 mt-0.5">
                ×
              </button>
            </div>
          ))
        )}
      </motion.div>

      <div className="h-4" aria-hidden="true" />
    </motion.div>
  );
};
