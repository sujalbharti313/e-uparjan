// ============================================================
// e-Uparjan Sprint 3B — Tokens Page /centre/tokens
// ============================================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Ticket, CheckCircle, Clock, Play, XCircle } from 'lucide-react';
import { StatCard }    from '@/components/admin/StatCard';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { Button }      from '@/components/ui/Button';
import { Alert }       from '@/components/ui/Alert';
import { INITIAL_QUEUE }   from '@/data/centreQueueMockData';
import type { QueueEntry } from '@/data/centreQueueMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';
import { cn } from '@/utils/helpers';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

type TokenStatus = 'generated' | 'called' | 'waiting' | 'in-progress' | 'completed' | 'expired';

interface TokenRow extends QueueEntry { tokenStatus: TokenStatus; issueTime: string; }

const initialTokens = (): TokenRow[] => INITIAL_QUEUE.map((e, i) => ({
  ...e,
  tokenStatus: (e.procurementStatus === 'completed'
    ? 'completed'
    : e.arrivalStatus === 'in-procurement' ? 'in-progress'
    : e.arrivalStatus === 'waiting' ? 'called'
    : e.arrivalStatus === 'arrived' ? 'generated'
    : e.arrivalStatus === 'not-arrived' ? 'generated'
    : 'generated') as TokenStatus,
  issueTime: `0${7 + Math.floor(i / 3)}:${String(10 + (i * 7) % 50).padStart(2, '0')} AM`,
}));

export const CentreTokensPage: React.FC = () => {
  const [tokens,  setTokens]  = useState<TokenRow[]>(initialTokens);
  const [feedback,setFeedback]= useState('');

  const totalGenerated   = tokens.length;
  const totalCalled      = tokens.filter((t) => t.tokenStatus === 'called').length;
  const totalWaiting     = tokens.filter((t) => t.tokenStatus === 'generated').length;
  const totalInProgress  = tokens.filter((t) => t.tokenStatus === 'in-progress').length;
  const totalCompleted   = tokens.filter((t) => t.tokenStatus === 'completed').length;

  const transition = (tokenNumber: string, from: TokenStatus[], to: TokenStatus, msg: string) => {
    setTokens((prev) => prev.map((t) =>
      t.tokenNumber === tokenNumber && from.includes(t.tokenStatus) ? { ...t, tokenStatus: to } : t
    ));
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3000);
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={stagger}
      className="p-5 lg:p-6 space-y-6 max-w-screen-2xl mx-auto">

      <motion.div variants={fadeIn}>
        <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
          {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Centre &rsaquo; Tokens
        </p>
        <h1 className="text-xl font-bold text-gov-blue-900">Token Management</h1>
        <p className="text-sm text-gov-gray-500 mt-1">
          Call, start, and complete procurement tokens. Frontend simulation only.
        </p>
      </motion.div>

      {feedback && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Alert variant="success">{feedback}</Alert>
        </motion.div>
      )}

      <motion.div variants={fadeIn}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <StatCard title="Tokens Generated"  value={totalGenerated}  icon={Ticket}       variant="blue"   />
          <StatCard title="Tokens Called"      value={totalCalled}     icon={Ticket}       variant="blue"   />
          <StatCard title="Tokens Waiting"     value={totalWaiting}    icon={Clock}        variant="orange" />
          <StatCard title="In Procurement"     value={totalInProgress} icon={Play}         variant="orange" />
          <StatCard title="Tokens Completed"   value={totalCompleted}  icon={CheckCircle}  variant="green"  />
        </div>
      </motion.div>

      <motion.div variants={fadeIn}>
        <Alert variant="info" className="text-xs">
          <span className="font-semibold">Prototype Token System.</span> Token transitions are
          frontend state only. Real token generation and SMS dispatch will be implemented when
          the backend is connected.
        </Alert>
      </motion.div>

      {/* Token Table */}
      <motion.div variants={fadeIn}>
        <div className="bg-white border border-gov-gray-200 shadow-sm">
          <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
            <h2 className="text-sm font-bold text-gov-blue-800">Token Registry</h2>
            <span className="text-xs text-gov-gray-400">{tokens.length} tokens</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" aria-label="Token registry">
              <thead>
                <tr className="bg-gov-gray-50 border-b border-gov-gray-200">
                  {['Token No.','Reg. ID','Farmer Name','Scheduled Date','Issue Time','Queue Pos.','Status','Actions'].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gov-gray-600 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gov-gray-100">
                {tokens.map((t) => (
                  <tr key={t.tokenNumber} className="hover:bg-gov-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-gov-green-700 bg-gov-green-50 px-1.5 py-0.5 rounded">{t.tokenNumber}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-gov-blue-600 bg-gov-blue-50 px-1.5 py-0.5 rounded">{t.registrationId}</span>
                    </td>
                    <td className="px-4 py-3 text-xs font-medium text-gov-gray-800 whitespace-nowrap">{t.farmerName}</td>
                    <td className="px-4 py-3 text-xs text-gov-gray-700 whitespace-nowrap">{t.scheduledDate}</td>
                    <td className="px-4 py-3 text-xs text-gov-gray-600 whitespace-nowrap">{t.issueTime}</td>
                    <td className="px-4 py-3 text-xs text-gov-gray-700 text-center">{t.queuePosition}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <StatusBadge status={t.tokenStatus} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {(t.tokenStatus === 'generated' || t.tokenStatus === 'waiting') && (
                          <Button size="sm" variant="secondary"
                            onClick={() => transition(t.tokenNumber, ['generated','waiting'], 'called', `Token ${t.tokenNumber} called — ${t.farmerName}`)}>
                            Call Token
                          </Button>
                        )}
                        {t.tokenStatus === 'called' && (
                          <Button size="sm" variant="outline"
                            onClick={() => transition(t.tokenNumber, ['called'], 'in-progress', `Procurement started for ${t.farmerName}`)}>
                            Start Proc.
                          </Button>
                        )}
                        {t.tokenStatus === 'in-progress' && (
                          <Button size="sm" variant="primary"
                            onClick={() => transition(t.tokenNumber, ['in-progress'], 'completed', `Procurement completed for ${t.farmerName} (${t.tokenNumber})`)}>
                            Complete
                          </Button>
                        )}
                        {t.tokenStatus === 'completed' && (
                          <span className="text-xs text-gov-green-700 font-medium">Done ✓</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
      <div className="h-4" aria-hidden="true" />
    </motion.div>
  );
};
