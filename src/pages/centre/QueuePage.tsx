// ============================================================
// e-Uparjan Sprint 3B — Queue Page /centre/queue
// ============================================================

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { List, Users, CheckCircle, Clock, AlertTriangle, Search, Filter } from 'lucide-react';
import { StatCard }           from '@/components/admin/StatCard';
import { QueueTable }         from '@/components/centre/QueueTable';
import { QueueVisualizer }    from '@/components/centre/QueueVisualizer';
import { CurrentTokenCard }   from '@/components/centre/CurrentTokenCard';
import { NotificationPanel }  from '@/components/centre/NotificationPanel';
import { Input }              from '@/components/ui/Input';
import { Select }             from '@/components/ui/Select';
import { INITIAL_QUEUE }      from '@/data/centreQueueMockData';
import { INITIAL_ALERTS }     from '@/data/centreAlertMockData';
import type { QueueEntry }    from '@/data/centreQueueMockData';
import type { CentreAlert }   from '@/data/centreAlertMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

const ARRIVAL_OPTIONS = [
  { value: 'not-arrived',    label: 'Not Arrived'     },
  { value: 'arrived',        label: 'Arrived'         },
  { value: 'waiting',        label: 'Waiting'         },
  { value: 'in-procurement', label: 'In Procurement'  },
  { value: 'completed',      label: 'Completed'       },
];

export const QueuePage: React.FC = () => {
  const [queue,    setQueue]    = useState<QueueEntry[]>(INITIAL_QUEUE);
  const [alerts,   setAlerts]   = useState<CentreAlert[]>(INITIAL_ALERTS);
  const [selected, setSelected] = useState<QueueEntry | null>(null);
  const [search,   setSearch]   = useState('');
  const [arrFilter,setArrFilter]= useState('');

  // Counts
  const arrived       = queue.filter((e) => e.arrivalStatus !== 'not-arrived').length;
  const waiting       = queue.filter((e) => e.arrivalStatus === 'waiting').length;
  const inProc        = queue.filter((e) => e.arrivalStatus === 'in-procurement').length;
  const completed     = queue.filter((e) => e.arrivalStatus === 'completed' || e.procurementStatus === 'completed').length;
  const notArrived    = queue.filter((e) => e.arrivalStatus === 'not-arrived').length;
  const currentToken  = queue.find((e) => e.arrivalStatus === 'in-procurement') ?? null;

  // Filter
  const filtered = useMemo(() => queue.filter((e) => {
    const q = search.toLowerCase();
    const matchSearch = !search || [e.farmerName, e.registrationId, e.tokenNumber].some((v) => v.toLowerCase().includes(q));
    const matchArr    = !arrFilter || e.arrivalStatus === arrFilter;
    return matchSearch && matchArr;
  }), [queue, search, arrFilter]);

  const markArrived = (tokenNumber: string) => {
    setQueue((prev) => prev.map((e) =>
      e.tokenNumber === tokenNumber ? { ...e, arrivalStatus: 'waiting' as const } : e
    ));
    const entry = queue.find((e) => e.tokenNumber === tokenNumber);
    if (entry) {
      setAlerts((prev) => [{
        id: `AL-NEW-${Date.now()}`,
        severity: 'success',
        message: `Farmer ${entry.farmerName} has arrived. Token ${tokenNumber} is ready.`,
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        read: false,
      }, ...prev]);
    }
  };

  const callToken = (tokenNumber: string) => {
    setQueue((prev) => prev.map((e) =>
      e.tokenNumber === tokenNumber ? { ...e, arrivalStatus: 'in-procurement' as const, procurementStatus: 'in-progress' as const } : e
    ));
  };

  const startProcurement  = () => { if (currentToken) callToken(currentToken.tokenNumber); };

  const completeProcurement = () => {
    if (!currentToken) return;
    setQueue((prev) => prev.map((e) =>
      e.tokenNumber === currentToken.tokenNumber
        ? { ...e, arrivalStatus: 'completed' as const, procurementStatus: 'completed' as const }
        : e
    ));
    setAlerts((prev) => [{
      id: `AL-DONE-${Date.now()}`,
      severity: 'success',
      message: `Procurement completed for ${currentToken.farmerName} (${currentToken.tokenNumber}).`,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      read: false,
    }, ...prev]);
  };

  const dismissAlert = (id: string) => setAlerts((prev) => prev.filter((a) => a.id !== id));

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger}
      className="p-5 lg:p-6 space-y-6 max-w-screen-2xl mx-auto">

      <motion.div variants={fadeIn}>
        <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
          {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Centre &rsaquo; Queue
        </p>
        <h1 className="text-xl font-bold text-gov-blue-900">Today's Procurement Queue</h1>
        <p className="text-sm text-gov-gray-500 mt-1">Monitor farmer arrivals and manage today's queue.</p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={fadeIn}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <StatCard title="Total Scheduled" value={queue.length}    icon={List}          variant="blue"   />
          <StatCard title="Arrived"          value={arrived}         icon={Users}         variant="green"  />
          <StatCard title="Waiting"          value={waiting}         icon={Clock}         variant="orange" />
          <StatCard title="In Procurement"   value={inProc}          icon={CheckCircle}   variant="blue"   />
          <StatCard title="Completed"        value={completed}       icon={CheckCircle}   variant="green"  />
          <StatCard title="Not Arrived"      value={notArrived}      icon={AlertTriangle} variant="gray"   />
        </div>
      </motion.div>

      {/* Current Token + Queue Visual */}
      <motion.div variants={fadeIn} className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <CurrentTokenCard
            current={currentToken}
            onStartProc={startProcurement}
            onCompleteProc={completeProcurement}
          />
        </div>
        <QueueVisualizer entries={queue} />
      </motion.div>

      {/* Search + Filter */}
      <motion.div variants={fadeIn} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gov-gray-400" aria-hidden="true" />
          <input type="search" placeholder="Search by farmer name, reg. ID, or token..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-gov-gray-300 rounded focus:outline-none focus:border-gov-blue-500 focus:ring-2 focus:ring-gov-blue-500 focus:ring-opacity-20"
            aria-label="Search queue" />
        </div>
        <Select label="" options={ARRIVAL_OPTIONS} value={arrFilter}
          placeholder="Filter by arrival status" onChange={(e) => setArrFilter(e.target.value)} />
      </motion.div>

      {/* Queue Table */}
      <motion.div variants={fadeIn}>
        <QueueTable
          entries={filtered}
          selectedId={selected?.tokenNumber}
          onSelect={setSelected}
          onMarkArrived={markArrived}
        />
      </motion.div>

      {/* Notifications */}
      <motion.div variants={fadeIn}>
        <NotificationPanel alerts={alerts} onDismiss={dismissAlert} />
      </motion.div>

      <div className="h-4" aria-hidden="true" />
    </motion.div>
  );
};
