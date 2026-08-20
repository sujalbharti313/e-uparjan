// ============================================================
// e-Uparjan Sprint 3C — Reports Page /centre/reports
// ============================================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Download, Eye } from 'lucide-react';
import { Button }  from '@/components/ui/Button';
import { Alert }   from '@/components/ui/Alert';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';
import { CENTRE_INFO } from '@/data/centreDashboardMockData';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

const REPORTS = [
  { id: 'R001', title: "Today's Procurement Report",          desc: 'Summary of all procurement transactions for 15 Feb 2026.',    count: '10 records' },
  { id: 'R002', title: 'Daily Capacity Report',               desc: 'Capacity utilization, remaining capacity, and status.',       count: '6 metrics'  },
  { id: 'R003', title: 'Farmer Attendance Report',            desc: 'Farmer arrival, absence, and completion summary.',            count: '10 farmers' },
  { id: 'R004', title: 'Token Report',                        desc: 'Token generation, call, and completion log.',                 count: '10 tokens'  },
  { id: 'R005', title: 'Three-Day Procurement Window Report', desc: 'Primary day + Buffer Day 1 + Buffer Day 2 utilization overview.', count: '3 days' },
];

export const CentreReportsPage: React.FC = () => {
  const [message, setMessage] = useState('');

  const handleAction = (title: string, action: 'view' | 'download') => {
    setMessage(`${action === 'view' ? 'Viewing' : 'Downloading'} "${title}" — Backend required for full functionality. This is a prototype interface.`);
    setTimeout(() => setMessage(''), 4000);
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger}
      className="p-5 lg:p-6 space-y-6 max-w-screen-2xl mx-auto">

      <motion.div variants={fadeIn}>
        <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
          {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Centre &rsaquo; Reports
        </p>
        <h1 className="text-xl font-bold text-gov-blue-900">Reports</h1>
        <p className="text-sm text-gov-gray-500 mt-1">
          Centre-level procurement reports — {CENTRE_INFO.centreName}
        </p>
      </motion.div>

      <motion.div variants={fadeIn}>
        <Alert variant="info" className="text-xs">
          <span className="font-semibold">Prototype Reports Interface.</span> View and Download
          actions are available in the UI. Full server-side report generation will be implemented
          when the backend is connected.
        </Alert>
      </motion.div>

      {message && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Alert variant="warning" className="text-xs">{message}</Alert>
        </motion.div>
      )}

      <motion.div variants={fadeIn}>
        <div className="space-y-4">
          {REPORTS.map((r) => (
            <div key={r.id} className="bg-white border border-gov-gray-200 shadow-sm p-5 flex items-center gap-5">
              <div className="w-10 h-10 bg-gov-blue-100 rounded flex items-center justify-center flex-shrink-0" aria-hidden="true">
                <BarChart2 size={20} className="text-gov-blue-700" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gov-blue-900">{r.title}</p>
                <p className="text-xs text-gov-gray-500 mt-0.5">{r.desc}</p>
                <p className="text-[10px] text-gov-gray-400 mt-0.5">{r.count}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Button size="sm" variant="outline" icon={<Eye size={13} />}
                  onClick={() => handleAction(r.title, 'view')}>
                  View
                </Button>
                <Button size="sm" variant="ghost" icon={<Download size={13} />}
                  onClick={() => handleAction(r.title, 'download')}>
                  Download
                </Button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="h-4" aria-hidden="true" />
    </motion.div>
  );
};
