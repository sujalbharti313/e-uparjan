// ============================================================
// e-Uparjan Sprint 2A — Government Administration Dashboard
// /admin/dashboard
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Building2,
  Clock,
  AlertTriangle,
  CheckCircle,
  CalendarDays,
  RefreshCw,
  Activity,
  Wheat,
  TrendingUp,
} from 'lucide-react';

// Sprint 1 reusable components
import { Alert } from '@/components/ui/Alert';
import { Badge } from '@/components/ui/Badge';

// Sprint 2A admin components
import {
  StatCard,
  StatusBadge,
  CapacityProgress,
  CapacitySummary,
  DashboardSection,
  CentreOverviewTable,
  FarmerOverviewTable,
  SystemStatusCard,
} from '@/components/admin';

// Mock data
import {
  ADMIN_STATS,
  CURRENT_SEASON,
  SCHEDULING_READINESS,
  ADMIN_CENTRE_ROWS,
  ADMIN_FARMER_ROWS,
  SYSTEM_STATUS_ITEMS,
  LAST_UPDATED,
} from '@/data/adminDashboardMockData';

import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

// ─── Animation ────────────────────────────────────────────────

const fadeIn = {
  hidden:  { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.07 } },
};

// ─── Component ────────────────────────────────────────────────

export const AdminDashboardPage: React.FC = () => {
  // Computed values from readiness
  const {
    totalRegistered,
    verifiedFarmers,
    withCropInfo,
    withCentrePreferences,
    availableCapacityMT,
    readinessPercent,
    status: readinessStatus,
  } = SCHEDULING_READINESS;

  // Total allocated across all centres
  const totalAllocated = ADMIN_CENTRE_ROWS.reduce((s, r) => s + r.allocatedMT, 0);
  const totalCapacity  = ADMIN_CENTRE_ROWS.reduce((s, r) => s + r.dailyCapacityMT, 0);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="p-5 lg:p-6 space-y-6 max-w-screen-2xl mx-auto"
    >

      {/* ── Page Header ── */}
      <motion.div variants={fadeIn}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            {/* Breadcrumb-style label */}
            <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
              {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Administration
            </p>
            <h1 className="text-xl font-bold text-gov-blue-900">
              Government Administration Dashboard
            </h1>
            <p className="text-sm text-gov-gray-500 mt-1">
              Monitor farmer registrations, procurement centre capacity, and procurement readiness.
            </p>
          </div>

          {/* Status summary pill */}
          <div className="flex flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
            <div className="flex items-center gap-2">
              <StatusBadge status="operational" showDot />
              <span className="text-xs text-gov-gray-500">System Active</span>
            </div>
            <p className="text-[11px] text-gov-gray-400 flex items-center gap-1">
              <RefreshCw size={10} aria-hidden="true" />
              Last updated: {LAST_UPDATED}
            </p>
          </div>
        </div>

        {/* Season + system info bar */}
        <div className="mt-4 flex flex-wrap items-center gap-3 p-3 bg-gov-blue-50 border border-gov-blue-200 rounded">
          <CalendarDays size={15} className="text-gov-blue-600 flex-shrink-0" aria-hidden="true" />
          <span className="text-sm font-semibold text-gov-blue-800">
            Current Season: {CURRENT_SEASON.name} {CURRENT_SEASON.year}
          </span>
          <span className="text-gov-blue-300 hidden sm:inline">|</span>
          <span className="text-sm text-gov-blue-600">
            Crop: {CURRENT_SEASON.crop}
          </span>
          <span className="text-gov-blue-300 hidden sm:inline">|</span>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-gov-blue-500">Procurement:</span>
            <StatusBadge status={CURRENT_SEASON.procurementStatus} showDot />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-gov-blue-500">Scheduling:</span>
            <StatusBadge status={CURRENT_SEASON.schedulingStatus} showDot />
          </div>
        </div>
      </motion.div>

      {/* ── KPI Stat Cards ── */}
      <motion.div variants={fadeIn}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatCard
            title="Registered Farmers"
            value={ADMIN_STATS.registeredFarmers}
            icon={Users}
            variant="blue"
            trend={{ direction: 'up', label: '+1,240 this week' }}
            footnote={`${CURRENT_SEASON.name} ${CURRENT_SEASON.year}`}
          />
          <StatCard
            title="Farmers Ready for Scheduling"
            value={ADMIN_STATS.farmersReadyForSchedule}
            icon={CheckCircle}
            variant="green"
            trend={{ direction: 'up', label: '86.9% of total' }}
          />
          <StatCard
            title="Procurement Centres"
            value={ADMIN_STATS.procurementCentres}
            icon={Building2}
            variant="blue"
            footnote="Across all 52 districts"
          />
          <StatCard
            title="Total Daily Capacity"
            value={ADMIN_STATS.totalDailyCapacity}
            unit="Trolleys"
            icon={Wheat}
            variant="orange"
          />
          <StatCard
            title="Pending Scheduling"
            value={ADMIN_STATS.pendingScheduling}
            icon={Clock}
            variant="gray"
            trend={{ direction: 'neutral', label: 'Awaiting season announcement' }}
          />
          <StatCard
            title="High-Load Centres"
            value={ADMIN_STATS.highLoadCentres}
            icon={AlertTriangle}
            variant="red"
            trend={{ direction: 'up', label: 'Requires attention' }}
          />
        </div>
      </motion.div>

      {/* ── Row: Season Status + Scheduling Readiness ── */}
      <motion.div variants={fadeIn} className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Procurement Season Status */}
        <DashboardSection
          title="Procurement Season Status"
          subtitle={`${CURRENT_SEASON.name} ${CURRENT_SEASON.year}`}
          icon={CalendarDays}
        >
          <div className="space-y-4">
            {/* Season header */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-bold text-gov-blue-900">
                  {CURRENT_SEASON.name} {CURRENT_SEASON.year}
                </p>
                <p className="text-sm text-gov-gray-500 mt-0.5">{CURRENT_SEASON.crop}</p>
              </div>
              <Badge variant="orange">
                {CURRENT_SEASON.totalRegistered.toLocaleString('en-IN')} Farmers
              </Badge>
            </div>

            {/* Status rows */}
            <div className="space-y-2.5">
              {[
                { label: 'Registration Status',   status: CURRENT_SEASON.registrationStatus  },
                { label: 'Scheduling Status',      status: CURRENT_SEASON.schedulingStatus    },
                { label: 'Procurement Status',     status: CURRENT_SEASON.procurementStatus   },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between py-2 border-b border-gov-gray-100 last:border-0"
                >
                  <span className="text-sm text-gov-gray-600">{row.label}</span>
                  <StatusBadge status={row.status} />
                </div>
              ))}
            </div>

            {/* Key dates */}
            <div className="bg-gov-gray-50 border border-gov-gray-200 rounded p-3 space-y-1.5">
              <p className="text-xs font-semibold text-gov-gray-600 uppercase tracking-wider mb-2">
                Key Dates
              </p>
              {[
                { label: 'Registration Period', value: `${CURRENT_SEASON.registrationOpen} – ${CURRENT_SEASON.registrationClose}` },
                { label: 'Procurement Period',  value: `${CURRENT_SEASON.procurementStart} – ${CURRENT_SEASON.procurementEnd}` },
                { label: 'Target Procurement',  value: `${CURRENT_SEASON.targetProcurement.toLocaleString('en-IN')} MT` },
              ].map((item) => (
                <div key={item.label} className="flex items-start justify-between gap-2 text-xs">
                  <span className="text-gov-gray-500">{item.label}:</span>
                  <span className="text-gov-gray-800 font-medium text-right">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </DashboardSection>

        {/* Scheduling Readiness */}
        <DashboardSection
          title="Scheduling Readiness"
          subtitle="Farmer and centre data verification status"
          icon={TrendingUp}
        >
          <div className="space-y-4">
            {/* Readiness ring / percentage */}
            <div className="flex items-center gap-5">
              {/* CSS-only donut */}
              <div
                className="relative w-20 h-20 flex-shrink-0"
                role="img"
                aria-label={`Scheduling readiness: ${readinessPercent}%`}
              >
                <svg viewBox="0 0 36 36" className="w-20 h-20 -rotate-90" aria-hidden="true">
                  {/* Background circle */}
                  <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                  {/* Progress circle */}
                  <circle
                    cx="18" cy="18" r="15.5"
                    fill="none"
                    stroke={readinessPercent >= 80 ? '#15803d' : readinessPercent >= 60 ? '#f97316' : '#dc2626'}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={`${readinessPercent} 100`}
                    pathLength="100"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-bold text-gov-blue-900 leading-none">{readinessPercent}%</span>
                  <span className="text-[9px] text-gov-gray-500 leading-none mt-0.5">Ready</span>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <StatusBadge status={readinessStatus} />
                  <span className="text-sm font-semibold text-gov-gray-800">
                    {readinessStatus === 'ready' ? 'Ready for Scheduling' :
                     readinessStatus === 'partial' ? 'Partially Ready' : 'Not Ready'}
                  </span>
                </div>
                <p className="text-xs text-gov-gray-500 leading-relaxed">
                  {readinessPercent}% of registered farmers meet all criteria for AI scheduling.
                </p>
              </div>
            </div>

            {/* Breakdown bars */}
            <div className="space-y-3">
              {[
                { label: 'Verified Farmers',           value: verifiedFarmers,       max: totalRegistered },
                { label: 'With Crop Information',       value: withCropInfo,          max: totalRegistered },
                { label: 'With Centre Preferences',     value: withCentrePreferences, max: totalRegistered },
              ].map((item) => (
                <CapacityProgress
                  key={item.label}
                  label={item.label}
                  value={item.value}
                  max={item.max}
                  unit="Farmers"
                  size="sm"
                />
              ))}
            </div>

            {/* Available capacity note */}
            <div className="p-3 bg-gov-green-50 border border-gov-green-200 rounded flex items-start gap-2 text-xs text-gov-green-700">
              <CheckCircle size={13} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Available centre capacity:{' '}
                <strong>{availableCapacityMT.toLocaleString('en-IN')} MT</strong> across all registered centres.
              </span>
            </div>

            {/* AI Engine note */}
            <Alert variant="info" className="text-xs">
              <span className="font-semibold">Note:</span> This readiness display is based on
              registration data only. The AI scheduling engine will be connected in Sprint 2B.
            </Alert>
          </div>
        </DashboardSection>
      </motion.div>

      {/* ── Capacity Visualization ── */}
      <motion.div variants={fadeIn}>
        <DashboardSection
          title="Total Capacity vs Allocated Capacity"
          subtitle="Aggregated across all registered procurement centres"
          icon={Building2}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Summary stacked bar */}
            <div>
              <p className="text-xs font-semibold text-gov-gray-600 uppercase tracking-wider mb-3">
                Overall Allocation
              </p>
              <CapacitySummary
                totalCapacity={totalCapacity}
                allocatedCapacity={totalAllocated}
                unit="MT"
              />
            </div>

            {/* Top 5 centre utilization */}
            <div>
              <p className="text-xs font-semibold text-gov-gray-600 uppercase tracking-wider mb-3">
                Centre Utilization (Top 5)
              </p>
              <div className="space-y-2.5">
                {[...ADMIN_CENTRE_ROWS]
                  .sort((a, b) => b.utilizationPct - a.utilizationPct)
                  .slice(0, 5)
                  .map((centre) => (
                    <CapacityProgress
                      key={centre.id}
                      label={centre.name.replace('Procurement Centre', 'Centre').replace('Procurement Hub', 'Hub')}
                      value={centre.allocatedMT}
                      max={centre.dailyCapacityMT}
                      unit="MT"
                      size="sm"
                    />
                  ))}
              </div>
            </div>
          </div>
        </DashboardSection>
      </motion.div>

      {/* ── Centre Overview Table ── */}
      <motion.div variants={fadeIn}>
        <CentreOverviewTable rows={ADMIN_CENTRE_ROWS} />
      </motion.div>

      {/* ── Farmer Overview + System Status ── */}
      <motion.div variants={fadeIn} className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <FarmerOverviewTable rows={ADMIN_FARMER_ROWS} />
        </div>
        <div>
          <SystemStatusCard items={SYSTEM_STATUS_ITEMS} />
        </div>
      </motion.div>

      {/* ── Bottom padding ── */}
      <div className="h-4" aria-hidden="true" />
    </motion.div>
  );
};
