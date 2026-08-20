// ============================================================
// e-Uparjan Sprint 2B — AISimulationModal
// ============================================================

import React, { useEffect, useRef, useState } from 'react';
import { X, Play, CheckCircle, Loader2, AlertTriangle } from 'lucide-react';
import { Button }      from '@/components/ui/Button';
import { StatusBadge } from '../StatusBadge';
import { cn }          from '@/utils/helpers';
import type { SimulationResult } from '@/data/schedulingMockData';
import { SIMULATION_STAGES }    from '@/data/schedulingMockData';

type ModalPhase = 'confirm' | 'running' | 'done';

interface Props {
  isOpen:     boolean;
  onClose:    () => void;
  onComplete: (result: SimulationResult) => void;
  mockResult: SimulationResult;
}

export const AISimulationModal: React.FC<Props> = ({ isOpen, onClose, onComplete, mockResult }) => {
  const [phase,        setPhase]        = useState<ModalPhase>('confirm');
  const [currentStage, setCurrentStage] = useState(0);
  const [completedIds, setCompletedIds] = useState<number[]>([]);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (isOpen) { setPhase('confirm'); setCurrentStage(0); setCompletedIds([]); } }, [isOpen]);
  useEffect(() => { if (isOpen) overlayRef.current?.focus(); }, [isOpen]);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape' && phase !== 'running') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [phase, onClose]);

  const runSimulation = async () => {
    setPhase('running');
    for (let i = 0; i < SIMULATION_STAGES.length; i++) {
      setCurrentStage(i + 1);
      await new Promise((r) => setTimeout(r, SIMULATION_STAGES[i].durationMs));
      setCompletedIds((prev) => [...prev, SIMULATION_STAGES[i].id]);
    }
    setPhase('done');
    onComplete(mockResult);
  };

  if (!isOpen) return null;
  const totalPct = completedIds.length > 0 ? Math.round((completedIds.length / SIMULATION_STAGES.length) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog" aria-modal="true" aria-labelledby="sim-modal-title" ref={overlayRef} tabIndex={-1}>
      <div className="bg-white border border-gov-gray-200 shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gov-gray-200 bg-gov-blue-800 text-white">
          <h2 id="sim-modal-title" className="text-base font-bold">
            {phase === 'confirm' ? 'Confirm AI Scheduling Run' : phase === 'running' ? 'AI Scheduling Simulation Running...' : 'Scheduling Simulation Completed'}
          </h2>
          {phase !== 'running' && (
            <button type="button" onClick={onClose} aria-label="Close modal" className="p-1 rounded text-gov-blue-200 hover:text-white hover:bg-gov-blue-700">
              <X size={18} />
            </button>
          )}
        </div>

        <div className="p-5">
          {phase === 'confirm' && (
            <>
              <div className="p-4 bg-amber-50 border border-amber-200 rounded mb-5 flex items-start gap-3">
                <AlertTriangle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-amber-800">
                  <p className="font-semibold mb-1">Prototype Simulation</p>
                  <p>This is a <strong>frontend simulation only</strong>. The actual AI scheduling engine will be integrated in a future sprint. No real data will be modified.</p>
                </div>
              </div>
              <p className="text-sm text-gov-gray-700 mb-4 leading-relaxed">
                Scheduling will process <strong>12,450 registered farmers</strong> using available procurement centre capacity and farmer preference information.
              </p>
              <div className="bg-gov-gray-50 border border-gov-gray-200 rounded p-4 mb-5 space-y-2 text-xs">
                {[['Farmers to Process','12,450'],['Verified Farmers','11,890'],['Centres Available','125'],['Total Capacity','2,27,500 MT'],['Season','Rabi 2025–26']].map(([label, val]) => (
                  <div key={label} className="flex justify-between">
                    <span className="text-gov-gray-500">{label}</span>
                    <span className="font-semibold text-gov-gray-800">{val}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <Button variant="outline" fullWidth onClick={onClose}>Cancel</Button>
                <Button variant="primary" fullWidth icon={<Play size={15} />} onClick={runSimulation}>Run Scheduling</Button>
              </div>
            </>
          )}

          {phase === 'running' && (
            <>
              <div className="mb-4">
                <div className="flex justify-between text-xs text-gov-gray-500 mb-1.5">
                  <span>Processing...</span>
                  <span className="font-semibold text-gov-blue-700">{totalPct}%</span>
                </div>
                <div className="w-full h-2.5 bg-gov-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gov-blue-600 rounded-full transition-all duration-300" style={{ width: `${totalPct}%` }} aria-hidden="true" />
                </div>
              </div>
              <ul className="space-y-2.5" aria-live="polite" aria-label="Simulation progress">
                {SIMULATION_STAGES.map((stage) => {
                  const done    = completedIds.includes(stage.id);
                  const running = currentStage === stage.id && !done;
                  return (
                    <li key={stage.id} className="flex items-center gap-3 text-sm">
                      <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
                        {done    ? <CheckCircle size={16} className="text-gov-green-600" aria-hidden="true" /> :
                         running ? <Loader2 size={16} className="text-gov-blue-600 animate-spin" aria-hidden="true" /> :
                                   <span className="w-4 h-4 rounded-full border-2 border-gov-gray-300" aria-hidden="true" />}
                      </span>
                      <span className={cn(done ? 'text-gov-green-700 font-medium' : running ? 'text-gov-blue-700 font-medium' : 'text-gov-gray-400')}>
                        {stage.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="text-xs text-gov-gray-400 text-center mt-4">Please wait while the simulation completes...</p>
            </>
          )}

          {phase === 'done' && (
            <>
              <div className="text-center mb-5">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gov-green-100 border-4 border-gov-green-300 mb-3" aria-hidden="true">
                  <CheckCircle size={28} className="text-gov-green-600" />
                </div>
                <p className="text-base font-bold text-gov-green-700">Scheduling Simulation Completed</p>
                <StatusBadge status="completed" className="mt-2" />
              </div>
              <div className="grid grid-cols-2 gap-3 mb-5">
                {[['Farmers Processed', mockResult.farmersProcessed.toLocaleString('en-IN')],
                  ['Farmers Scheduled', mockResult.farmersScheduled.toLocaleString('en-IN')],
                  ['Farmers Pending',   mockResult.farmersPending.toLocaleString('en-IN')],
                  ['Centres Utilized',  mockResult.centresUtilized.toLocaleString('en-IN')],
                  ['Avg Capacity Utilization', `${mockResult.avgCapacityUtilization}%`],
                  ['High-Load Centres', mockResult.highLoadCentres.toLocaleString('en-IN')],
                ].map(([label, value]) => (
                  <div key={label} className="bg-gov-gray-50 border border-gov-gray-200 rounded p-3 text-center">
                    <p className="text-base font-bold text-gov-blue-800">{value}</p>
                    <p className="text-xs text-gov-gray-500 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gov-gray-400 text-center mb-4">Completed at {mockResult.completedAt}</p>
              <Button variant="primary" fullWidth onClick={onClose}>View Generated Schedule</Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
