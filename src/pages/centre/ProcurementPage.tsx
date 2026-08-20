// ============================================================
// e-Uparjan Sprint 3C — Procurement Page /centre/procurement
// ============================================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingCart, CheckCircle, Users, Clock,
  Layers, AlertTriangle,
} from 'lucide-react';
import { StatCard }                from '@/components/admin/StatCard';
import { StatusBadge }             from '@/components/admin/StatusBadge';
import { CapacityProgress }        from '@/components/admin/CapacityProgress';
import { ProcurementDetailCard }   from '@/components/centre/ProcurementDetailCard';
import { ProcurementCompletionCard } from '@/components/centre/ProcurementCompletionCard';
import { ProcurementWindowCard }   from '@/components/centre/ProcurementWindowCard';
import { Button }                  from '@/components/ui/Button';
import { Alert }                   from '@/components/ui/Alert';
import { INITIAL_QUEUE }           from '@/data/centreQueueMockData';
import { PROCUREMENT_WINDOW, BUFFER_WINDOW_NOTE } from '@/data/centreBufferMockData';
import type { QueueEntry }         from '@/data/centreQueueMockData';
import { getCapacityStatus }       from '@/data/centreDashboardMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

const WORKFLOW_STEPS = ['Scheduled','Farmer Arrived','Token Called','Verification','In Progress','Completed'];

export const ProcurementPage: React.FC = () => {
  const [queue,      setQueue]      = useState<QueueEntry[]>(INITIAL_QUEUE);
  const [activeEntry,setActiveEntry]= useState<QueueEntry | null>(
    INITIAL_QUEUE.find((e) => e.arrivalStatus === 'in-procurement') ?? null
  );
  const [completedEntry, setCompletedEntry] = useState<QueueEntry | null>(null);
  const [completionDate, setCompletionDate] = useState('');

  const scheduled  = queue.filter((e) => e.arrivalStatus !== 'completed').length;
  const arrived    = queue.filter((e) => ['arrived','waiting','in-procurement'].includes(e.arrivalStatus)).length;
  const inProc     = queue.filter((e) => e.arrivalStatus === 'in-procurement').length;
  const completed  = queue.filter((e) => e.procurementStatus === 'completed').length;
  const utilPct    = Math.round((completed / queue.length) * 100);

  const currentStep = activeEntry
    ? activeEntry.arrivalStatus === 'in-procurement' ? 4
    : activeEntry.arrivalStatus === 'arrived' ? 1 : 0
    : completedEntry ? 5 : 0;

  const handleStart = () => {
    if (!activeEntry) return;
    setQueue((prev) => prev.map((e) =>
      e.tokenNumber === activeEntry.tokenNumber
        ? { ...e, arrivalStatus: 'in-procurement' as const, procurementStatus: 'in-progress' as const }
        : e
    ));
    setActiveEntry((prev) => prev ? { ...prev, arrivalStatus: 'in-procurement', procurementStatus: 'in-progress' } : prev);
  };

  const handleComplete = () => {
    if (!activeEntry) return;
    const now = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    setQueue((prev) => prev.map((e) =>
      e.tokenNumber === activeEntry.tokenNumber
        ? { ...e, arrivalStatus: 'completed' as const, procurementStatus: 'completed' as const }
        : e
    ));
    setCompletedEntry(activeEntry);
    setCompletionDate(now);
    setActiveEntry(null);
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger}
      className="p-5 lg:p-6 space-y-6 max-w-screen-2xl mx-auto">

      <motion.div variants={fadeIn}>
        <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
          {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Centre &rsaquo; Procurement
        </p>
        <h1 className="text-xl font-bold text-gov-blue-900">Procurement Operations</h1>
        <p className="text-sm text-gov-gray-500 mt-1">
          Manage today's procurement workflow and monitor three-day window capacity.
        </p>
      </motion.div>

      {/* Summary Cards */}
      <motion.div variants={fadeIn}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <StatCard title="Total Scheduled"  value={queue.length} icon={Users}         variant="blue"   />
          <StatCard title="Arrived"           value={arrived}      icon={CheckCircle}   variant="green"  />
          <StatCard title="In Procurement"    value={inProc}       icon={ShoppingCart}  variant="orange" />
          <StatCard title="Completed"         value={completed}    icon={CheckCircle}   variant="green"  />
          <StatCard title="Capacity Util."    value={`${utilPct}%`}
            icon={getCapacityStatus(utilPct) === 'critical' ? AlertTriangle : Layers}
            variant={getCapacityStatus(utilPct) === 'critical' ? 'red' : getCapacityStatus(utilPct) === 'high-load' ? 'orange' : 'blue'} />
        </div>
      </motion.div>

      {/* Procurement Workflow indicator */}
      <motion.div variants={fadeIn}>
        <div className="bg-white border border-gov-gray-200 shadow-sm p-5">
          <h2 className="text-sm font-bold text-gov-blue-800 mb-4">Procurement Workflow</h2>
          <div className="flex items-center flex-wrap gap-2">
            {WORKFLOW_STEPS.map((step, idx) => (
              <React.Fragment key={step}>
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border ${
                  idx < currentStep
                    ? 'bg-gov-green-100 border-gov-green-300 text-gov-green-700'
                    : idx === currentStep
                    ? 'bg-gov-blue-700 border-gov-blue-700 text-white'
                    : 'bg-gov-gray-50 border-gov-gray-200 text-gov-gray-400'
                }`}>
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    idx < currentStep ? 'bg-gov-green-600 text-white'
                    : idx === currentStep ? 'bg-white text-gov-blue-700'
                    : 'bg-gov-gray-200 text-gov-gray-500'
                  }`}>{idx < currentStep ? '✓' : idx + 1}</span>
                  {step}
                </div>
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <span className="text-gov-gray-300 text-xs" aria-hidden="true">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Active + Completion */}
      <motion.div variants={fadeIn} className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-4">
          <ProcurementDetailCard entry={activeEntry} />
          {activeEntry && (
            <div className="flex gap-3">
              {activeEntry.arrivalStatus !== 'in-procurement' && (
                <Button variant="secondary" fullWidth onClick={handleStart}>Start Procurement</Button>
              )}
              {activeEntry.arrivalStatus === 'in-procurement' && (
                <Button variant="primary" fullWidth onClick={handleComplete}>Complete Procurement</Button>
              )}
            </div>
          )}
          {!activeEntry && !completedEntry && (
            <Alert variant="info" className="text-xs">
              No farmer is currently in procurement. Call a token from the Queue page to begin.
            </Alert>
          )}
        </div>
        <div className="space-y-4">
          {completedEntry && (
            <ProcurementCompletionCard entry={completedEntry} date={completionDate} />
          )}
          {/* Daily Capacity */}
          <div className="bg-white border border-gov-gray-200 shadow-sm p-5">
            <h2 className="text-sm font-bold text-gov-blue-800 mb-3">Daily Procurement Summary</h2>
            <div className="space-y-3">
              {[
                { label: 'Total Scheduled', value: queue.length,    max: queue.length },
                { label: 'Arrived',          value: arrived,         max: queue.length },
                { label: 'In Procurement',   value: inProc,          max: queue.length },
                { label: 'Completed',        value: completed,       max: queue.length },
              ].map((item) => (
                <CapacityProgress key={item.label} label={item.label}
                  value={item.value} max={item.max} unit="Farmers" size="sm" />
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-gov-gray-100">
              <span className="text-gov-gray-500">Capacity Status</span>
              <StatusBadge status={getCapacityStatus(utilPct)} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Three-Day Procurement Window */}
      <motion.div variants={fadeIn}>
        <div className="bg-amber-50 border border-amber-200 rounded p-4 mb-5 text-sm text-amber-800">
          <p className="font-semibold mb-1">Procurement Window — Three-Day Schedule</p>
          <p className="text-xs leading-relaxed">{BUFFER_WINDOW_NOTE}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <ProcurementWindowCard data={PROCUREMENT_WINDOW.primaryDay} variant="primary" />
          <ProcurementWindowCard data={PROCUREMENT_WINDOW.bufferDay1} variant="buffer" />
          <ProcurementWindowCard data={PROCUREMENT_WINDOW.bufferDay2} variant="buffer" />
        </div>
      </motion.div>

      <div className="h-4" aria-hidden="true" />
    </motion.div>
  );
};
