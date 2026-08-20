// ============================================================
// e-Uparjan Sprint 2B — Token Monitoring Page
// /admin/tokens
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { Ticket, CheckCircle, Clock, Users, AlertTriangle } from 'lucide-react';

import { StatCard }         from '@/components/admin/StatCard';
import { DashboardSection } from '@/components/admin/DashboardSection';
import { Alert }            from '@/components/ui/Alert';
import { TokenTable }       from '@/components/admin/scheduling/TokenTable';

import { TOKEN_SUMMARY, TOKEN_ROWS } from '@/data/tokenMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

export const TokensPage: React.FC = () => (
  <motion.div initial="hidden" animate="visible" variants={stagger}
    className="p-5 lg:p-6 space-y-6 max-w-screen-2xl mx-auto">

    {/* ── Page Header ── */}
    <motion.div variants={fadeIn}>
      <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
        {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Administration &rsaquo; Token Monitoring
      </p>
      <h1 className="text-xl font-bold text-gov-blue-900">Token Monitoring</h1>
      <p className="text-sm text-gov-gray-500 mt-1">
        Monitor procurement token status across all assigned farmers and centres.
      </p>
    </motion.div>

    {/* ── Prototype Notice ── */}
    <motion.div variants={fadeIn}>
      <Alert variant="info">
        <span className="font-semibold">Prototype Monitoring Interface.</span>{' '}
        Token data is mock data. Real token generation, SMS dispatch, and live status updates will be
        implemented when the backend is connected in a future sprint.
      </Alert>
    </motion.div>

    {/* ── Summary Cards ── */}
    <motion.div variants={fadeIn}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Tokens Generated"           value={TOKEN_SUMMARY.tokensGenerated}     icon={Ticket}       variant="blue"   footnote="Total issued for Rabi 2025–26" />
        <StatCard title="Tokens Used"                 value={TOKEN_SUMMARY.tokensUsed}          icon={CheckCircle}  variant="green"
          trend={{ direction: 'up', label: `${Math.round((TOKEN_SUMMARY.tokensUsed / TOKEN_SUMMARY.tokensGenerated) * 100)}% utilization` }} />
        <StatCard title="Tokens Pending"              value={TOKEN_SUMMARY.tokensPending}       icon={Clock}        variant="orange" />
        <StatCard title="Farmers Awaiting Procurement"value={TOKEN_SUMMARY.farmersAwaitingProc} icon={Users}        variant="gray"  />
      </div>
    </motion.div>

    {/* ── Token Utilization Visual ── */}
    <motion.div variants={fadeIn}>
      <DashboardSection title="Token Utilization Overview"
        subtitle="Breakdown of token status for Rabi Season 2025–26" icon={Ticket}>
        <div className="space-y-3">
          {[
            { label: 'Generated', value: TOKEN_SUMMARY.tokensGenerated, color: 'bg-gov-blue-500'   },
            { label: 'Used',      value: TOKEN_SUMMARY.tokensUsed,      color: 'bg-gov-green-500'  },
            { label: 'Pending',   value: TOKEN_SUMMARY.tokensPending,   color: 'bg-gov-orange-500' },
          ].map((item) => {
            const pct = Math.round((item.value / TOKEN_SUMMARY.tokensGenerated) * 100);
            return (
              <div key={item.label}>
                <div className="flex justify-between text-xs mb-1 text-gov-gray-600">
                  <span className="font-medium">{item.label}</span>
                  <span className="tabular-nums">{item.value.toLocaleString('en-IN')} ({pct}%)</span>
                </div>
                <div className="w-full h-2.5 bg-gov-gray-200 rounded-full overflow-hidden"
                  role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}
                  aria-label={`${item.label}: ${pct}%`}>
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${pct}%` }} aria-hidden="true" />
                </div>
              </div>
            );
          })}
        </div>
      </DashboardSection>
    </motion.div>

    {/* ── Token Table ── */}
    <motion.div variants={fadeIn}>
      <DashboardSection title="Token Registry"
        subtitle="All generated tokens with current procurement status"
        icon={Ticket} noPadding
        actions={
          <div className="flex items-center gap-2 text-xs text-gov-gray-400">
            <AlertTriangle size={12} className="text-amber-500" aria-hidden="true" />
            <span>Mock data — no real tokens generated</span>
          </div>
        }>
        <TokenTable rows={TOKEN_ROWS} />
      </DashboardSection>
    </motion.div>

    {/* ── Future Implementation ── */}
    <motion.div variants={fadeIn}>
      <DashboardSection title="Future Implementation"
        subtitle="What will be available when the backend is connected" icon={AlertTriangle}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gov-gray-600">
          {[
            'Real token generation via backend API',
            'Automatic SMS dispatch to farmers with token details',
            'Live token status updates from procurement centres',
            'Token scanning / QR code verification at centres',
            'Daily procurement progress reports',
            'Expired token re-issuance workflow',
          ].map((item) => (
            <div key={item} className="flex items-start gap-2 p-3 bg-gov-gray-50 border border-gov-gray-200 rounded">
              <span className="text-gov-blue-500 flex-shrink-0 mt-0.5">→</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </DashboardSection>
    </motion.div>

    <div className="h-4" aria-hidden="true" />
  </motion.div>
);
