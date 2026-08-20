// ============================================================
// e-Uparjan Sprint 4 — Farmer Schedule Page /farmer/schedule
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Building2, CheckCircle } from 'lucide-react';
import { ScheduleCard }       from '@/components/farmer/ScheduleCard';
import { BufferWindowCard }   from '@/components/farmer/BufferWindowCard';
import { ScheduleTimeline }   from '@/components/farmer/ScheduleTimeline';
import { StatusBadge }        from '@/components/admin/StatusBadge';
import {
  FARMER_SCHEDULE, WORKFLOW_STEPS_FARMER, FARMER_ACTIVE_STEP,
} from '@/data/farmerDashboardMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

export const FarmerSchedulePage: React.FC = () => (
  <motion.div initial="hidden" animate="visible" variants={stagger}
    className="p-5 lg:p-6 space-y-6 max-w-screen-xl mx-auto">

    <motion.div variants={fadeIn}>
      <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
        {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Farmer Portal &rsaquo; My Procurement Schedule
      </p>
      <div className="flex items-center gap-3">
        <CalendarDays size={22} className="text-gov-blue-700" aria-hidden="true" />
        <div>
          <h1 className="text-xl font-bold text-gov-blue-900">My Procurement Schedule</h1>
          <p className="text-sm text-gov-gray-500 mt-0.5">Your assigned procurement centre, date, and buffer window.</p>
        </div>
      </div>
    </motion.div>

    <motion.div variants={fadeIn} className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <ScheduleCard schedule={FARMER_SCHEDULE} />
      <BufferWindowCard schedule={FARMER_SCHEDULE} />
    </motion.div>

    {/* Assigned Centre Detail */}
    <motion.div variants={fadeIn}>
      <div className="bg-white border border-gov-gray-200 shadow-sm border-t-4 border-t-gov-blue-700">
        <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
          <Building2 size={17} className="text-gov-blue-700" aria-hidden="true" />
          <h2 className="text-sm font-bold text-gov-blue-800">Assigned Procurement Centre</h2>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {[
            ['Centre Name',    FARMER_SCHEDULE.assignedCentreName],
            ['Centre ID',      FARMER_SCHEDULE.assignedCentreId],
            ['District',       FARMER_SCHEDULE.assignedCentreDistrict],
            ['Tehsil',         FARMER_SCHEDULE.assignedCentreTehsil],
            ['Address',        FARMER_SCHEDULE.assignedCentreAddress],
            ['Contact',        FARMER_SCHEDULE.assignedCentreContact],
          ].map(([label, val]) => (
            <div key={label} className="bg-gov-gray-50 border border-gov-gray-200 rounded p-3">
              <p className="text-gov-gray-500 font-medium">{label}</p>
              <p className="font-bold text-gov-blue-800 mt-0.5">{val}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>

    {/* What to do */}
    <motion.div variants={fadeIn}>
      <div className="bg-gov-green-50 border border-gov-green-200 shadow-sm p-5">
        <h2 className="text-sm font-bold text-gov-green-800 mb-3 flex items-center gap-2">
          <CheckCircle size={16} className="text-gov-green-600" aria-hidden="true" />
          What You Need to Do
        </h2>
        <ol className="space-y-2.5">
          {[
            'Arrive at your assigned centre on the primary procurement date.',
            'Carry your Aadhaar card, registration acknowledgement, and land records.',
            'Report within your assigned reporting window (09:00 AM – 12:00 PM).',
            'Present your token (TKN-0042) when called by the centre operator.',
            'If you cannot attend on the primary date, you may use Buffer Day 1 or Buffer Day 2.',
          ].map((step, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gov-green-800">
              <span className="w-5 h-5 rounded-full bg-gov-green-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </motion.div>

    {/* Timeline */}
    <motion.div variants={fadeIn}>
      <ScheduleTimeline steps={WORKFLOW_STEPS_FARMER} activeStep={FARMER_ACTIVE_STEP} />
    </motion.div>

    <div className="h-4" aria-hidden="true" />
  </motion.div>
);
