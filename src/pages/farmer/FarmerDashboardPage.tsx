// ============================================================
// e-Uparjan Sprint 4 — Farmer Dashboard /farmer/dashboard
// ============================================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileText, MapPin, CalendarDays, Ticket, ShoppingCart, ChevronRight } from 'lucide-react';
import { StatusBadge }           from '@/components/admin/StatusBadge';
import { RegistrationStatusCard }from '@/components/farmer/RegistrationStatusCard';
import { ScheduleCard }          from '@/components/farmer/ScheduleCard';
import { ScheduleTimeline }      from '@/components/farmer/ScheduleTimeline';
import { TokenCard }             from '@/components/farmer/TokenCard';
import { ProcurementStatusCard } from '@/components/farmer/ProcurementStatusCard';
import { FarmerNotificationCard }from '@/components/farmer/FarmerNotificationCard';
import {
  FARMER_PROFILE, FARMER_CROP, FARMER_LAND,
  FARMER_SCHEDULE, FARMER_TOKEN, FARMER_PROCUREMENT,
  WORKFLOW_STEPS_FARMER, FARMER_ACTIVE_STEP,
} from '@/data/farmerDashboardMockData';
import { FARMER_NOTIFICATIONS }  from '@/data/farmerNotificationMockData';
import type { FarmerNotification } from '@/data/farmerNotificationMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

const QuickLink: React.FC<{ to: string; icon: React.ReactNode; label: string; desc: string; color: string }> = ({
  to, icon, label, desc, color,
}) => (
  <Link to={to} className={`flex items-center gap-3 p-4 border rounded transition-colors ${color}`}>
    <span className="flex-shrink-0" aria-hidden="true">{icon}</span>
    <div className="min-w-0">
      <p className="text-sm font-semibold text-gov-gray-800">{label}</p>
      <p className="text-xs text-gov-gray-500 truncate">{desc}</p>
    </div>
    <ChevronRight size={14} className="ml-auto text-gov-gray-400 flex-shrink-0" aria-hidden="true" />
  </Link>
);

export const FarmerDashboardPage: React.FC = () => {
  const [notifications, setNotifications] = useState<FarmerNotification[]>(FARMER_NOTIFICATIONS);
  const dismissNotif = (id: string) => setNotifications((p) => p.filter((n) => n.id !== id));

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger}
      className="p-5 lg:p-6 space-y-6 max-w-screen-xl mx-auto">

      {/* Welcome */}
      <motion.div variants={fadeIn}>
        <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
          {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Farmer Portal
        </p>
        <h1 className="text-xl font-bold text-gov-blue-900">Welcome, {FARMER_PROFILE.farmerName.split(' ')[0]}</h1>
        <p className="text-sm text-gov-gray-500 mt-1">
          View your e-Uparjan registration, procurement schedule, and current status.
        </p>
        {/* Context bar */}
        <div className="mt-4 flex flex-wrap items-center gap-3 p-3 bg-gov-blue-50 border border-gov-blue-200 rounded">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gov-blue-500 font-medium">Reg. ID:</span>
            <span className="text-xs font-mono font-bold text-gov-blue-800">{FARMER_PROFILE.registrationId}</span>
          </div>
          <span className="text-gov-blue-300 hidden sm:inline">|</span>
          <span className="text-xs text-gov-blue-700">{FARMER_PROFILE.district}, {FARMER_PROFILE.village}</span>
          <span className="text-gov-blue-300 hidden sm:inline">|</span>
          <span className="text-xs text-gov-blue-700">{FARMER_CROP.cropType} · {FARMER_CROP.season}</span>
          <span className="ml-auto">
            <StatusBadge status={FARMER_PROFILE.registrationStatus} />
          </span>
        </div>
      </motion.div>

      {/* Quick Links */}
      <motion.div variants={fadeIn}>
        <p className="text-xs font-semibold text-gov-gray-500 uppercase tracking-wider mb-3">Quick Access</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <QuickLink to="/farmer/registration" icon={<FileText size={20} className="text-gov-blue-700" />}
            label="My Registration" desc="View registration details" color="bg-gov-blue-50 border-gov-blue-200 hover:bg-gov-blue-100" />
          <QuickLink to="/farmer/schedule" icon={<CalendarDays size={20} className="text-gov-green-600" />}
            label="My Schedule" desc={`Primary: ${FARMER_SCHEDULE.primaryDate}`} color="bg-gov-green-50 border-gov-green-200 hover:bg-gov-green-100" />
          <QuickLink to="/farmer/token" icon={<Ticket size={20} className="text-gov-orange-500" />}
            label="My Token" desc={`Token: ${FARMER_TOKEN.tokenNumber}`} color="bg-orange-50 border-orange-200 hover:bg-orange-100" />
        </div>
      </motion.div>

      {/* Registration + Schedule */}
      <motion.div variants={fadeIn} className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <RegistrationStatusCard profile={FARMER_PROFILE} crop={FARMER_CROP} land={FARMER_LAND} />
        <ScheduleCard schedule={FARMER_SCHEDULE} />
      </motion.div>

      {/* Timeline */}
      <motion.div variants={fadeIn}>
        <ScheduleTimeline steps={WORKFLOW_STEPS_FARMER} activeStep={FARMER_ACTIVE_STEP} />
      </motion.div>

      {/* Token + Procurement */}
      <motion.div variants={fadeIn} className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <TokenCard token={FARMER_TOKEN} />
        <ProcurementStatusCard procurement={FARMER_PROCUREMENT} />
      </motion.div>

      {/* Notifications */}
      <motion.div variants={fadeIn}>
        <FarmerNotificationCard notifications={notifications} onDismiss={dismissNotif} maxShow={4} />
      </motion.div>

      <div className="h-4" aria-hidden="true" />
    </motion.div>
  );
};
