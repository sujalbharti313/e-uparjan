// ============================================================
// e-Uparjan Sprint 2B — PublishScheduleModal
// ============================================================

import React, { useEffect, useRef, useState } from 'react';
import { X, Send, CheckCircle, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { PublishedScheduleInfo } from '@/data/scheduleMockData';

interface Props {
  isOpen:    boolean;
  onClose:   () => void;
  onPublish: () => void;
  info:      PublishedScheduleInfo;
}

export const PublishScheduleModal: React.FC<Props> = ({ isOpen, onClose, onPublish, info }) => {
  const [phase,   setPhase]   = useState<'confirm' | 'done'>('confirm');
  const [loading, setLoading] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (isOpen) { setPhase('confirm'); setLoading(false); } }, [isOpen]);
  useEffect(() => { if (isOpen) dialogRef.current?.focus(); }, [isOpen]);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape' && !loading) onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [loading, onClose]);

  const handlePublish = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setPhase('done');
    onPublish();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog" aria-modal="true" aria-labelledby="publish-modal-title" ref={dialogRef} tabIndex={-1}>
      <div className="bg-white border border-gov-gray-200 shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gov-gray-200 bg-gov-blue-800 text-white">
          <h2 id="publish-modal-title" className="text-base font-bold">
            {phase === 'confirm' ? 'Publish Schedule' : 'Schedule Published Successfully'}
          </h2>
          {!loading && (
            <button type="button" onClick={onClose} aria-label="Close" className="p-1 rounded text-gov-blue-200 hover:text-white hover:bg-gov-blue-700">
              <X size={18} />
            </button>
          )}
        </div>

        <div className="p-5">
          {phase === 'confirm' && (
            <>
              <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded mb-5 text-xs text-amber-800">
                <AlertTriangle size={13} className="flex-shrink-0 mt-0.5 text-amber-600" aria-hidden="true" />
                <span><strong>Frontend Prototype Only.</strong> Publishing updates the frontend state only. No data is sent to any backend or database.</span>
              </div>
              <p className="text-sm text-gov-gray-700 mb-4">
                You are about to publish the generated schedule. Farmers will be notified of their assigned procurement centres and dates.
              </p>
              <div className="bg-gov-gray-50 border border-gov-gray-200 rounded p-4 mb-5 space-y-2 text-xs">
                {[
                  ['Total Farmers',            info.farmersScheduled.toLocaleString('en-IN')],
                  ['Centres Included',         info.centresIncluded.toLocaleString('en-IN')],
                  ['Dates Covered',            info.datesRange],
                  ['Avg Capacity Utilization', `${info.avgUtilization}%`],
                  ['Current Status',           info.publishStatus.toUpperCase()],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between">
                    <span className="text-gov-gray-500">{label}</span>
                    <span className="font-semibold text-gov-gray-800">{val}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <Button variant="outline" fullWidth onClick={onClose} disabled={loading}>Cancel</Button>
                <Button variant="primary" fullWidth icon={<Send size={15} />} loading={loading} onClick={handlePublish}>
                  Publish Schedule
                </Button>
              </div>
            </>
          )}

          {phase === 'done' && (
            <div className="text-center py-4">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gov-green-100 border-4 border-gov-green-300 mb-4" aria-hidden="true">
                <CheckCircle size={28} className="text-gov-green-600" />
              </div>
              <p className="text-base font-bold text-gov-green-700 mb-1">Schedule Published Successfully</p>
              <p className="text-xs text-gov-gray-500 mb-5">
                The procurement schedule has been published. Farmers will receive SMS notifications with their assigned centres and reporting windows.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
                {[['Farmers Scheduled', info.farmersScheduled.toLocaleString('en-IN')],
                  ['Centres Included',  info.centresIncluded.toLocaleString('en-IN')]].map(([label, val]) => (
                  <div key={label} className="bg-gov-green-50 border border-gov-green-200 rounded p-3 text-center">
                    <p className="text-base font-bold text-gov-green-700">{val}</p>
                    <p className="text-gov-green-600 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
              <Button variant="primary" fullWidth onClick={onClose}>Close</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
