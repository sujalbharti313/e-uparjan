// ============================================================
// e-Uparjan Sprint 2B — Government Scheduling Page
// /admin/scheduling
// ============================================================

import React, { useState } from 'react';
import { motion }          from 'framer-motion';
import { useNavigate }     from 'react-router-dom';
import {
  Play, CalendarDays, RefreshCw,
  Users, Building2, Wheat, AlertTriangle, CheckCircle, Clock,
} from 'lucide-react';

import { Button }        from '@/components/ui/Button';
import { Alert }         from '@/components/ui/Alert';
import { StatCard }      from '@/components/admin/StatCard';
import { CapacitySummary } from '@/components/admin/CapacityProgress';
import {
  SchedulingReadinessCard,
  PreferenceDistributionCard,
  CentreCapacityTable,
  LoadAlert,
  AISimulationModal,
  DecisionSupportSummary,
  AIWorkflowVisualization,
} from '@/components/admin';

import {
  REGISTRATION_SUMMARY,
  CAPACITY_SUMMARY,
  READINESS_SUMMARY,
  PREFERENCE_DISTRIBUTION,
  CENTRE_CAPACITY_ROWS,
  SIMULATION_RESULT,
  HIGH_LOAD_CENTRES,
} from '@/data/schedulingMockData';
import type { SimulationResult } from '@/data/schedulingMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

export const SchedulingPage: React.FC = () => {
  const navigate = useNavigate();
  const [modalOpen,    setModalOpen]    = useState(false);
  const [simResult,    setSimResult]    = useState<SimulationResult | null>(null);
  const [simCompleted, setSimCompleted] = useState(false);

  const handleSimComplete = (result: SimulationResult) => {
    setSimResult(result);
    setSimCompleted(true);
  };

  return (
    <>
      <motion.div initial="hidden" animate="visible" variants={stagger}
        className="p-5 lg:p-6 space-y-6 max-w-screen-2xl mx-auto">

        {/* ── Page Header ── */}
        <motion.div variants={fadeIn}>
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
                {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Administration &rsaquo; Scheduling
              </p>
              <h1 className="text-xl font-bold text-gov-blue-900">Government Scheduling</h1>
              <p className="text-sm text-gov-gray-500 mt-1">
                Review readiness and initiate the AI procurement scheduling simulation.
              </p>
            </div>
            <p className="text-[11px] text-gov-gray-400 flex items-center gap-1 flex-shrink-0 mt-1">
              <RefreshCw size={10} aria-hidden="true" /> Rabi Season 2025–26
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 p-3 bg-gov-blue-50 border border-gov-blue-200 rounded">
            <CalendarDays size={14} className="text-gov-blue-600 flex-shrink-0" aria-hidden="true" />
            <span className="text-sm font-semibold text-gov-blue-800">Rabi Season 2025–26 — Wheat Procurement</span>
            <span className="text-gov-blue-300 hidden sm:inline">|</span>
            <span className="text-sm text-gov-blue-600">Procurement: 01 Feb – 31 May 2026</span>
          </div>
        </motion.div>

        {/* ── Registration Summary Cards ── */}
        <motion.div variants={fadeIn}>
          <p className="text-xs font-semibold text-gov-gray-500 uppercase tracking-wider mb-3">Registration Summary</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <StatCard title="Total Registered"       value={REGISTRATION_SUMMARY.totalRegistered}       icon={Users}         variant="blue"   />
            <StatCard title="Verified Farmers"        value={REGISTRATION_SUMMARY.verifiedFarmers}       icon={CheckCircle}   variant="green"  />
            <StatCard title="With Crop Info"          value={REGISTRATION_SUMMARY.withCropInfo}          icon={Wheat}         variant="blue"   />
            <StatCard title="With Centre Preferences" value={REGISTRATION_SUMMARY.withCentrePreferences} icon={Building2}     variant="green"  />
            <StatCard title="Pending Verification"    value={REGISTRATION_SUMMARY.pendingVerification}   icon={Clock}         variant="gray"   />
            <StatCard title="Require Attention"       value={REGISTRATION_SUMMARY.requireAttention}      icon={AlertTriangle} variant="red"    />
          </div>
        </motion.div>

        {/* ── Capacity Overview ── */}
        <motion.div variants={fadeIn}>
          <p className="text-xs font-semibold text-gov-gray-500 uppercase tracking-wider mb-3">Procurement Capacity Overview</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <StatCard title="Total Centres"        value={CAPACITY_SUMMARY.totalCentres}                                                icon={Building2}  variant="blue"   />
            <StatCard title="Total Daily Capacity"  value={`${(CAPACITY_SUMMARY.totalDailyCapacity / 1000).toFixed(0)}K`} unit="MT"   icon={Wheat}       variant="blue"   />
            <StatCard title="Allocated Capacity"    value={`${(CAPACITY_SUMMARY.allocatedCapacity / 1000).toFixed(0)}K`}  unit="MT"   icon={CheckCircle} variant="orange" />
            <StatCard title="Remaining Capacity"    value={`${(CAPACITY_SUMMARY.remainingCapacity / 1000).toFixed(0)}K`}  unit="MT"   icon={Building2}   variant="green"  />
          </div>
          <div className="bg-white border border-gov-gray-200 shadow-sm p-5">
            <p className="text-xs font-semibold text-gov-gray-600 uppercase tracking-wider mb-3">Capacity Utilization</p>
            <CapacitySummary
              totalCapacity={CAPACITY_SUMMARY.totalDailyCapacity}
              allocatedCapacity={CAPACITY_SUMMARY.allocatedCapacity}
              unit="MT"
            />
          </div>
        </motion.div>

        {/* ── High-Load Alert ── */}
        {HIGH_LOAD_CENTRES.length > 0 && (
          <motion.div variants={fadeIn}>
            <LoadAlert centres={HIGH_LOAD_CENTRES} />
          </motion.div>
        )}

        {/* ── Readiness + Preferences ── */}
        <motion.div variants={fadeIn} className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <SchedulingReadinessCard readiness={READINESS_SUMMARY} registration={REGISTRATION_SUMMARY} />
          <PreferenceDistributionCard data={PREFERENCE_DISTRIBUTION} />
        </motion.div>

        {/* ── Centre Capacity Table ── */}
        <motion.div variants={fadeIn}>
          <CentreCapacityTable rows={CENTRE_CAPACITY_ROWS} />
        </motion.div>

        {/* ── Run AI Scheduling CTA ── */}
        <motion.div variants={fadeIn}>
          <div className="bg-white border border-gov-gray-200 shadow-sm p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
              <div>
                <h2 className="text-base font-bold text-gov-blue-900 mb-1">Initiate AI Scheduling Simulation</h2>
                <p className="text-sm text-gov-gray-600 max-w-xl">
                  Run the scheduling simulation to generate a provisional procurement schedule based on farmer
                  preferences and centre capacity. This is a <strong>frontend prototype simulation</strong> — the
                  real AI engine will be connected in a future sprint.
                </p>
              </div>
              <div className="flex flex-col items-start md:items-end gap-2 flex-shrink-0">
                <Button variant="primary" size="lg" icon={<Play size={17} />}
                  onClick={() => setModalOpen(true)} disabled={simCompleted}>
                  {simCompleted ? 'Scheduling Complete' : 'Run AI Scheduling'}
                </Button>
                {simCompleted && (
                  <button type="button" onClick={() => navigate('/admin/schedule')}
                    className="text-xs text-gov-blue-600 hover:underline">
                    View Generated Schedule →
                  </button>
                )}
              </div>
            </div>
            {!simCompleted && (
              <Alert variant="info" className="mt-4 text-xs">
                <span className="font-semibold">Before Running:</span> Ensure all verification is complete.
                The simulation will process {REGISTRATION_SUMMARY.totalRegistered.toLocaleString('en-IN')} registered
                farmers across {CAPACITY_SUMMARY.totalCentres} procurement centres.
              </Alert>
            )}
          </div>
        </motion.div>

        {/* ── Decision Support Summary (post-simulation) ── */}
        {simCompleted && simResult && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <DecisionSupportSummary result={simResult} />
          </motion.div>
        )}

        {/* ── AI Workflow Visualization ── */}
        <motion.div variants={fadeIn}>
          <AIWorkflowVisualization />
        </motion.div>

        <div className="h-4" aria-hidden="true" />
      </motion.div>

      <AISimulationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onComplete={handleSimComplete}
        mockResult={SIMULATION_RESULT}
      />
    </>
  );
};
