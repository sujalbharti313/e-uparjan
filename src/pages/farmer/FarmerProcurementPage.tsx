// ============================================================
// e-Uparjan Sprint 4 — Farmer Procurement Page /farmer/procurement
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, ChevronRight } from 'lucide-react';
import { ProcurementStatusCard } from '@/components/farmer/ProcurementStatusCard';
import { ScheduleTimeline }      from '@/components/farmer/ScheduleTimeline';
import { cn }                    from '@/utils/helpers';
import {
  FARMER_PROCUREMENT, WORKFLOW_STEPS_FARMER, FARMER_ACTIVE_STEP, FARMER_CROP,
} from '@/data/farmerDashboardMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

// Workflow stages visible to the farmer
const PROC_STAGES = [
  { id: 1, label: 'Registration',          active: true  },
  { id: 2, label: 'Schedule Assigned',      active: true  },
  { id: 3, label: 'Centre Assigned',        active: true  },
  { id: 4, label: 'Token Generated',        active: true  },
  { id: 5, label: 'Report at Centre',       active: false },
  { id: 6, label: 'Procurement',            active: false },
  { id: 7, label: 'Completed',              active: false },
];

export const FarmerProcurementPage: React.FC = () => (
  <motion.div initial="hidden" animate="visible" variants={stagger}
    className="p-5 lg:p-6 space-y-6 max-w-screen-xl mx-auto">

    <motion.div variants={fadeIn}>
      <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
        {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Farmer Portal &rsaquo; Procurement Status
      </p>
      <div className="flex items-center gap-3">
        <ShoppingCart size={22} className="text-gov-blue-700" aria-hidden="true" />
        <div>
          <h1 className="text-xl font-bold text-gov-blue-900">Procurement Status</h1>
          <p className="text-sm text-gov-gray-500 mt-0.5">Track your current procurement progress.</p>
        </div>
      </div>
    </motion.div>

    {/* Procurement workflow */}
    <motion.div variants={fadeIn}>
      <div className="bg-white border border-gov-gray-200 shadow-sm p-5">
        <h2 className="text-sm font-bold text-gov-blue-800 mb-4">Procurement Workflow</h2>
        <div className="flex items-center flex-wrap gap-2">
          {PROC_STAGES.map((stage, idx) => (
            <React.Fragment key={stage.id}>
              <div className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border',
                stage.id < FARMER_ACTIVE_STEP
                  ? 'bg-gov-green-100 border-gov-green-300 text-gov-green-700'
                  : stage.id === FARMER_ACTIVE_STEP
                  ? 'bg-gov-blue-700 border-gov-blue-700 text-white'
                  : 'bg-gov-gray-50 border-gov-gray-200 text-gov-gray-400')}>
                <span className={cn('w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold',
                  stage.id < FARMER_ACTIVE_STEP ? 'bg-gov-green-600 text-white'
                  : stage.id === FARMER_ACTIVE_STEP ? 'bg-white text-gov-blue-700'
                  : 'bg-gov-gray-200 text-gov-gray-500')}>
                  {stage.id < FARMER_ACTIVE_STEP ? '✓' : stage.id}
                </span>
                {stage.label}
              </div>
              {idx < PROC_STAGES.length - 1 && (
                <ChevronRight size={13} className="text-gov-gray-300 flex-shrink-0" aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </motion.div>

    {/* Status card */}
    <motion.div variants={fadeIn}>
      <ProcurementStatusCard procurement={FARMER_PROCUREMENT} />
    </motion.div>

    {/* Crop summary */}
    <motion.div variants={fadeIn}>
      <div className="bg-white border border-gov-gray-200 shadow-sm p-5">
        <h2 className="text-sm font-bold text-gov-blue-800 mb-3">Crop Summary</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {[
            ['Crop',             FARMER_CROP.cropType],
            ['Season',           FARMER_CROP.season],
            ['Cultivated Area',  `${FARMER_CROP.areaUnderCultivation} Ha`],
            ['Expected Yield',   `${FARMER_CROP.expectedYieldMT} MT`],
          ].map(([label, val]) => (
            <div key={label} className="bg-gov-gray-50 border border-gov-gray-200 rounded p-3">
              <p className="text-gov-gray-500 font-medium">{label}</p>
              <p className="font-bold text-gov-blue-800 mt-0.5">{val}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>

    {/* Journey timeline */}
    <motion.div variants={fadeIn}>
      <ScheduleTimeline steps={WORKFLOW_STEPS_FARMER} activeStep={FARMER_ACTIVE_STEP} />
    </motion.div>

    <div className="h-4" aria-hidden="true" />
  </motion.div>
);
