// ============================================================
// e-Uparjan Sprint 4 — Farmer Centres Page /farmer/centres
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { PreferredCentreList } from '@/components/farmer/PreferredCentreList';
import { Alert } from '@/components/ui/Alert';
import { FARMER_PREFERRED_CENTRES, FARMER_SCHEDULE } from '@/data/farmerDashboardMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

export const FarmerCentresPage: React.FC = () => (
  <motion.div initial="hidden" animate="visible" variants={stagger}
    className="p-5 lg:p-6 space-y-6 max-w-screen-xl mx-auto">

    <motion.div variants={fadeIn}>
      <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
        {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Farmer Portal &rsaquo; My Preferred Centres
      </p>
      <div className="flex items-center gap-3">
        <MapPin size={22} className="text-gov-blue-700" aria-hidden="true" />
        <div>
          <h1 className="text-xl font-bold text-gov-blue-900">My Preferred Procurement Centres</h1>
          <p className="text-sm text-gov-gray-500 mt-0.5">Centres selected during Kisan Panjiyan registration.</p>
        </div>
      </div>
    </motion.div>

    <motion.div variants={fadeIn}>
      <Alert variant="info" className="text-xs">
        <span className="font-semibold">View Only.</span> Your preferred centres were recorded during registration.
        The scheduling system used your preferences to assign your procurement centre.
        Preferences cannot be changed in this sprint.
      </Alert>
    </motion.div>

    <motion.div variants={fadeIn}>
      <PreferredCentreList
        centres={FARMER_PREFERRED_CENTRES}
        assignedCentre={FARMER_SCHEDULE.assignedCentreName}
      />
    </motion.div>

    {/* Assigned result */}
    <motion.div variants={fadeIn}>
      <div className="bg-gov-green-50 border border-gov-green-200 shadow-sm p-5">
        <h2 className="text-sm font-bold text-gov-green-800 mb-2">Your Assigned Centre</h2>
        <p className="text-base font-bold text-gov-blue-900">{FARMER_SCHEDULE.assignedCentreName}</p>
        <p className="text-xs text-gov-gray-600 mt-1">{FARMER_SCHEDULE.assignedCentreAddress}</p>
        <p className="text-xs text-gov-gray-500 mt-2">
          This centre was assigned based on your Priority 1 preference and operational availability.
        </p>
      </div>
    </motion.div>

    <div className="h-4" aria-hidden="true" />
  </motion.div>
);
