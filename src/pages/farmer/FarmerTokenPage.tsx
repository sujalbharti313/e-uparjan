// ============================================================
// e-Uparjan Sprint 4 — Farmer Token Page /farmer/token
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { Ticket } from 'lucide-react';
import { TokenCard }     from '@/components/farmer/TokenCard';
import { Alert }         from '@/components/ui/Alert';
import { FARMER_TOKEN }  from '@/data/farmerDashboardMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

export const FarmerTokenPage: React.FC = () => (
  <motion.div initial="hidden" animate="visible" variants={stagger}
    className="p-5 lg:p-6 space-y-6 max-w-screen-xl mx-auto">

    <motion.div variants={fadeIn}>
      <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
        {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Farmer Portal &rsaquo; My Token
      </p>
      <div className="flex items-center gap-3">
        <Ticket size={22} className="text-gov-blue-700" aria-hidden="true" />
        <div>
          <h1 className="text-xl font-bold text-gov-blue-900">My Token</h1>
          <p className="text-sm text-gov-gray-500 mt-0.5">Your procurement token for Rabi 2025–26.</p>
        </div>
      </div>
    </motion.div>

    <motion.div variants={fadeIn}>
      <Alert variant="info" className="text-xs">
        <span className="font-semibold">Token Information.</span> Your token is generated automatically
        by the system before your scheduled procurement date. You do not need to manually collect or request a token.
      </Alert>
    </motion.div>

    <motion.div variants={fadeIn}>
      <TokenCard token={FARMER_TOKEN} />
    </motion.div>

    {/* Token instructions */}
    <motion.div variants={fadeIn}>
      <div className="bg-white border border-gov-gray-200 shadow-sm p-5">
        <h2 className="text-sm font-bold text-gov-blue-800 mb-3">Token Instructions</h2>
        <ol className="space-y-2 text-sm text-gov-gray-600">
          {[
            'Your token number is TKN-0042. Note it for your records.',
            'Arrive at the assigned centre before the reporting window ends.',
            'The centre operator will call your token when it is your turn.',
            'Do not leave the centre once you have arrived — your token will be marked present.',
            'If you miss your primary date, you may report on Buffer Day 1 or Buffer Day 2.',
          ].map((s, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-gov-blue-100 text-gov-blue-700 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </motion.div>

    <div className="h-4" aria-hidden="true" />
  </motion.div>
);
