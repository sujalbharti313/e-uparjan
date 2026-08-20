// ============================================================
// e-Uparjan Sprint 3B — Centre Farmers Page /centre/farmers
// ============================================================

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Users, Search } from 'lucide-react';
import { Select }              from '@/components/ui/Select';
import { ScheduledFarmersTable } from '@/components/centre/ScheduledFarmersTable';
import { FarmerDetailPanel }   from '@/components/centre/FarmerDetailPanel';
import { StatCard }            from '@/components/admin/StatCard';
import { CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { SCHEDULED_FARMERS }  from '@/data/centreDashboardMockData';
import type { ScheduledFarmer } from '@/data/centreDashboardMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

const STATUS_OPTIONS = [
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'arrived',   label: 'Arrived'   },
  { value: 'completed', label: 'Completed' },
  { value: 'pending',   label: 'Pending'   },
  { value: 'absent',    label: 'Absent'    },
];

export const CentreFarmersPage: React.FC = () => {
  const [selected, setSelected] = useState<ScheduledFarmer | null>(null);
  const [search,   setSearch]   = useState('');
  const [statusF,  setStatusF]  = useState('');

  const filtered = useMemo(() => SCHEDULED_FARMERS.filter((f) => {
    const q = search.toLowerCase();
    const matchSearch = !search || [f.farmerName, f.registrationId, f.district].some((v) => v.toLowerCase().includes(q));
    const matchStatus = !statusF || f.status === statusF;
    return matchSearch && matchStatus;
  }), [search, statusF]);

  const arrived   = SCHEDULED_FARMERS.filter((f) => f.status === 'arrived').length;
  const completed = SCHEDULED_FARMERS.filter((f) => f.status === 'completed').length;
  const absent    = SCHEDULED_FARMERS.filter((f) => f.status === 'absent').length;

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger}
      className="p-5 lg:p-6 space-y-6 max-w-screen-2xl mx-auto">

      <motion.div variants={fadeIn}>
        <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
          {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Centre &rsaquo; Today's Farmers
        </p>
        <h1 className="text-xl font-bold text-gov-blue-900">Today's Farmers</h1>
        <p className="text-sm text-gov-gray-500 mt-1">
          All farmers assigned to this centre for today's procurement session.
        </p>
      </motion.div>

      <motion.div variants={fadeIn}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard title="Total Scheduled" value={SCHEDULED_FARMERS.length} icon={Users}         variant="blue"   />
          <StatCard title="Arrived"          value={arrived}                  icon={CheckCircle}   variant="green"  />
          <StatCard title="Completed"        value={completed}                icon={CheckCircle}   variant="green"  />
          <StatCard title="Absent"           value={absent}                   icon={AlertTriangle} variant="red"    />
        </div>
      </motion.div>

      {/* Search + Filter */}
      <motion.div variants={fadeIn} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gov-gray-400" aria-hidden="true" />
          <input type="search" placeholder="Search by farmer name, registration ID..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-gov-gray-300 rounded focus:outline-none focus:border-gov-blue-500 focus:ring-2 focus:ring-gov-blue-500 focus:ring-opacity-20"
            aria-label="Search farmers" />
        </div>
        <Select label="" options={STATUS_OPTIONS} value={statusF}
          placeholder="Filter by status" onChange={(e) => setStatusF(e.target.value)} />
      </motion.div>

      {/* Table + Detail */}
      <motion.div variants={fadeIn}>
        <div className={`flex gap-0 ${selected ? 'flex-col lg:flex-row' : ''}`}>
          <div className="flex-1 min-w-0">
            <ScheduledFarmersTable
              farmers={filtered}
              selectedId={selected?.id}
              onSelect={setSelected}
            />
          </div>
          {selected && (
            <FarmerDetailPanel farmer={selected} onClose={() => setSelected(null)} />
          )}
        </div>
      </motion.div>

      <div className="h-4" aria-hidden="true" />
    </motion.div>
  );
};
