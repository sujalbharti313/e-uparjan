// ============================================================
// e-Uparjan Sprint 2B — Generated Schedule Page
// /admin/schedule
// ============================================================

import React, { useState } from 'react';
import { motion }          from 'framer-motion';
import { Send, CalendarDays, CheckCircle, Users, Building2, RefreshCw } from 'lucide-react';

import { Button }      from '@/components/ui/Button';
import { Alert }       from '@/components/ui/Alert';
import { StatCard }    from '@/components/admin/StatCard';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { ScheduleTable }        from '@/components/admin/scheduling/ScheduleTable';
import { ScheduleDetailPanel }  from '@/components/admin/scheduling/ScheduleDetailPanel';
import { PublishScheduleModal } from '@/components/admin/scheduling/PublishScheduleModal';

import {
  SCHEDULE_ENTRIES,
  PUBLISHED_SCHEDULE_INFO,
} from '@/data/scheduleMockData';
import type { ScheduleEntry, PublishedScheduleInfo } from '@/data/scheduleMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

export const SchedulePage: React.FC = () => {
  const [selectedEntry, setSelectedEntry] = useState<ScheduleEntry | null>(null);
  const [publishOpen,   setPublishOpen]   = useState(false);
  const [pubInfo,       setPubInfo]       = useState<PublishedScheduleInfo>({ ...PUBLISHED_SCHEDULE_INFO });

  const isPublished = pubInfo.publishStatus === 'published';

  const handlePublish = () => {
    const now = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
    setPubInfo((prev) => ({ ...prev, publishStatus: 'published', publicationDate: now }));
  };

  const scheduled       = SCHEDULE_ENTRIES.filter((e) => e.status === 'scheduled').length;
  const pendingReview   = SCHEDULE_ENTRIES.filter((e) => e.status === 'pending-review').length;
  const capacityLimited = SCHEDULE_ENTRIES.filter((e) => e.status === 'capacity-limited').length;

  return (
    <>
      <motion.div initial="hidden" animate="visible" variants={stagger}
        className="p-5 lg:p-6 space-y-6 max-w-screen-2xl mx-auto">

        {/* ── Page Header ── */}
        <motion.div variants={fadeIn}>
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
                {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Administration &rsaquo; Schedule
              </p>
              <h1 className="text-xl font-bold text-gov-blue-900">Generated Schedule</h1>
              <p className="text-sm text-gov-gray-500 mt-1">Review, filter, and publish the AI-generated procurement schedule.</p>
            </div>
            <div className="flex flex-col items-start sm:items-end gap-2 flex-shrink-0">
              {isPublished ? (
                <div className="flex items-center gap-2 px-3 py-2 bg-gov-green-50 border border-gov-green-200 rounded">
                  <CheckCircle size={15} className="text-gov-green-600" aria-hidden="true" />
                  <span className="text-sm font-bold text-gov-green-700">Schedule Published</span>
                </div>
              ) : (
                <Button variant="primary" size="md" icon={<Send size={15} />} onClick={() => setPublishOpen(true)}>
                  Publish Schedule
                </Button>
              )}
              <p className="text-[11px] text-gov-gray-400 flex items-center gap-1">
                <RefreshCw size={10} aria-hidden="true" /> Rabi Season 2025–26
              </p>
            </div>
          </div>

          {/* Status banner */}
          <div className="mt-4 flex flex-wrap items-center gap-3 p-3 bg-gov-blue-50 border border-gov-blue-200 rounded">
            <CalendarDays size={14} className="text-gov-blue-600 flex-shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gov-blue-800">Schedule Status:</span>
              <StatusBadge status={pubInfo.publishStatus} />
            </div>
            {isPublished && (
              <>
                <span className="text-gov-blue-300 hidden sm:inline">|</span>
                <span className="text-sm text-gov-blue-600">Published: {pubInfo.publicationDate}</span>
              </>
            )}
          </div>
        </motion.div>

        {/* ── Summary Cards ── */}
        <motion.div variants={fadeIn}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Farmers Scheduled"  value={pubInfo.farmersScheduled}              icon={Users}       variant="green"  />
            <StatCard title="Centres Included"   value={pubInfo.centresIncluded}               icon={Building2}   variant="blue"   />
            <StatCard title="Scheduled Entries"  value={scheduled}                             icon={CheckCircle} variant="green"  />
            <StatCard title="Pending / Capped"   value={pendingReview + capacityLimited}       icon={RefreshCw}   variant="orange" />
          </div>
        </motion.div>

        {/* ── Published detail ── */}
        {isPublished && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <div className="bg-gov-green-50 border border-gov-green-200 p-5 rounded">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle size={18} className="text-gov-green-600" aria-hidden="true" />
                <h2 className="text-sm font-bold text-gov-green-800">Schedule Published Successfully</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                {[
                  ['Schedule Status',          'PUBLISHED'],
                  ['Publication Date',         pubInfo.publicationDate],
                  ['Farmers Scheduled',        pubInfo.farmersScheduled.toLocaleString('en-IN')],
                  ['Centres Included',         pubInfo.centresIncluded.toLocaleString('en-IN')],
                  ['Dates Range',              pubInfo.datesRange],
                  ['Avg Utilization',          `${pubInfo.avgUtilization}%`],
                ].map(([label, val]) => (
                  <div key={label} className="bg-white border border-gov-green-200 rounded p-2">
                    <p className="text-gov-green-600 font-medium">{label}</p>
                    <p className="font-bold text-gov-green-800 mt-0.5">{val}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── Draft notice ── */}
        {pubInfo.publishStatus === 'draft' && (
          <Alert variant="warning">
            <span className="font-semibold">Schedule Not Yet Generated.</span>{' '}
            Go to the <a href="/admin/scheduling" className="underline font-medium text-amber-800">Scheduling page</a> and run the AI scheduling simulation first.
          </Alert>
        )}

        {/* ── Table + Detail Panel ── */}
        <motion.div variants={fadeIn}>
          <div className={`flex gap-0 ${selectedEntry ? 'flex-col lg:flex-row' : ''}`}>
            <div className="flex-1 min-w-0">
              <ScheduleTable
                entries={SCHEDULE_ENTRIES}
                selectedId={selectedEntry?.id}
                onSelectEntry={setSelectedEntry}
              />
            </div>
            {selectedEntry && (
              <ScheduleDetailPanel entry={selectedEntry} onClose={() => setSelectedEntry(null)} />
            )}
          </div>
        </motion.div>

        <div className="h-4" aria-hidden="true" />
      </motion.div>

      <PublishScheduleModal
        isOpen={publishOpen}
        onClose={() => setPublishOpen(false)}
        onPublish={handlePublish}
        info={pubInfo}
      />
    </>
  );
};
