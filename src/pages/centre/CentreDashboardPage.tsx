// ============================================================
// e-Uparjan Sprint 3A — Procurement Centre Dashboard
// /centre/dashboard
// ============================================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, CheckCircle, Clock, AlertTriangle,
  CalendarDays, RefreshCw, Layers,
} from 'lucide-react';

// Shared UI
import { StatCard }    from '@/components/admin/StatCard';
import { StatusBadge } from '@/components/admin/StatusBadge';

// Centre-specific components
import {
  CentreInfoCard,
  CapacityOverviewCard,
  OperationalSummary,
  ScheduledFarmersTable,
  FarmerDetailPanel,
} from '@/components/centre';

// Mock data
import {
  CENTRE_INFO,
  CENTRE_DAILY_STATS,
  CENTRE_CAPACITY,
  SCHEDULED_FARMERS,
  CENTRE_LAST_UPDATED,
  CENTRE_TODAY_DATE,
  getCapacityStatus,
} from '@/data/centreDashboardMockData';
import type { ScheduledFarmer } from '@/data/centreDashboardMockData';

import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

// ─── Animations ───────────────────────────────────────────────

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

// ─── Component ────────────────────────────────────────────────

export const CentreDashboardPage: React.FC = () => {
  const [selectedFarmer, setSelectedFarmer] = useState<ScheduledFarmer | null>(null);

  const capacityStatus = getCapacityStatus(CENTRE_CAPACITY.utilizationPct);

  // Farmer status counts
  const arrived   = SCHEDULED_FARMERS.filter((f) => f.status === 'arrived').length;
  const completed = SCHEDULED_FARMERS.filter((f) => f.status === 'completed').length;
  const pending   = SCHEDULED_FARMERS.filter((f) => f.status === 'pending' || f.status === 'scheduled').length;
  const absent    = SCHEDULED_FARMERS.filter((f) => f.status === 'absent').length;

  return (
    <motion.div
      initial="hidden" animate="visible" variants={stagger}
      className="p-5 lg:p-6 space-y-6 max-w-screen-2xl mx-auto"
    >

      {/* ── Page Header ── */}
      <motion.div variants={fadeIn}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
              {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Procurement Centre
            </p>
            <h1 className="text-xl font-bold text-gov-blue-900">Procurement Centre Dashboard</h1>
            <p className="text-sm text-gov-gray-500 mt-1">
              Monitor today's scheduled farmers and procurement centre capacity.
            </p>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
            <div className="flex items-center gap-2">
              <StatusBadge status={CENTRE_INFO.operatingStatus} showDot />
              <span className="text-xs text-gov-gray-500">Centre Active</span>
            </div>
            <p className="text-[11px] text-gov-gray-400 flex items-center gap-1">
              <RefreshCw size={10} aria-hidden="true" />
              Last updated: {CENTRE_LAST_UPDATED}
            </p>
          </div>
        </div>

        {/* Context bar */}
        <div className="mt-4 flex flex-wrap items-center gap-3 p-3 bg-gov-green-50 border border-gov-green-200 rounded">
          <CalendarDays size={14} className="text-gov-green-700 flex-shrink-0" aria-hidden="true" />
          <span className="text-sm font-semibold text-gov-green-800">
            {CENTRE_INFO.centreName}
          </span>
          <span className="text-gov-green-400 hidden sm:inline">|</span>
          <span className="text-sm text-gov-green-700">{CENTRE_INFO.centreId}</span>
          <span className="text-gov-green-400 hidden sm:inline">|</span>
          <span className="text-sm text-gov-green-700">Today: {CENTRE_TODAY_DATE}</span>
          <span className="text-gov-green-400 hidden sm:inline">|</span>
          <span className="text-sm text-gov-green-700">Season: {CENTRE_INFO.procurementSeason}</span>
        </div>
      </motion.div>

      {/* ── Daily Statistics Cards ── */}
      <motion.div variants={fadeIn}>
        <p className="text-xs font-semibold text-gov-gray-500 uppercase tracking-wider mb-3">Today's Statistics</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatCard title="Scheduled Farmers"    value={CENTRE_DAILY_STATS.scheduledFarmers}     icon={Users}         variant="blue"   />
          <StatCard title="Farmers Expected"      value={CENTRE_DAILY_STATS.farmersExpected}       icon={CalendarDays}  variant="blue"   />
          <StatCard title="Farmers Arrived"        value={CENTRE_DAILY_STATS.farmersArrived}        icon={CheckCircle}   variant="green"
            trend={{ direction: 'up', label: `${Math.round((arrived / CENTRE_DAILY_STATS.farmersExpected) * 100)}% of expected` }} />
          <StatCard title="Procurement Completed" value={CENTRE_DAILY_STATS.procurementCompleted} icon={CheckCircle}   variant="green"  />
          <StatCard title="Remaining Capacity"     value={CENTRE_DAILY_STATS.remainingCapacity}    icon={Layers}        variant="gray"   />
          <StatCard title="Capacity Utilization"   value={`${CENTRE_DAILY_STATS.capacityUtilizationPct}%`}
            icon={capacityStatus === 'critical' || capacityStatus === 'high-load' ? AlertTriangle : Clock}
            variant={capacityStatus === 'critical' ? 'red' : capacityStatus === 'high-load' ? 'orange' : 'blue'}
            footnote={`Status: ${capacityStatus.replace('-', ' ')}`} />
        </div>
      </motion.div>

      {/* ── Centre Info + Capacity Overview ── */}
      <motion.div variants={fadeIn} className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <CentreInfoCard info={CENTRE_INFO} />
        <CapacityOverviewCard capacity={CENTRE_CAPACITY} />
      </motion.div>

      {/* ── Operational Summary ── */}
      <motion.div variants={fadeIn}>
        <OperationalSummary stats={CENTRE_DAILY_STATS} />
      </motion.div>

      {/* ── Scheduled Farmers Table + Detail Panel ── */}
      <motion.div variants={fadeIn}>
        <div className={`flex gap-0 ${selectedFarmer ? 'flex-col lg:flex-row' : ''}`}>
          <div className="flex-1 min-w-0">
            <ScheduledFarmersTable
              farmers={SCHEDULED_FARMERS}
              selectedId={selectedFarmer?.id}
              onSelect={setSelectedFarmer}
            />
          </div>
          {selectedFarmer && (
            <FarmerDetailPanel
              farmer={selectedFarmer}
              onClose={() => setSelectedFarmer(null)}
            />
          )}
        </div>
      </motion.div>

      <div className="h-4" aria-hidden="true" />
    </motion.div>
  );
};
