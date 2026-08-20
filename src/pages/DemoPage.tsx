// ============================================================
// e-Uparjan — Complete System Demo Page
// ONE PAGE — full lifecycle walkthrough
// Route: /demo
// ============================================================

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UserPlus, FileText, MapPin, CalendarDays, Ticket,
  ShoppingCart, CheckCircle, ChevronRight, ChevronDown,
  Building2, Users, BarChart2, Star, Wheat, Play,
  Clock, AlertCircle, ArrowRight, Loader2, Eye,
} from 'lucide-react';
import { Button }     from '@/components/ui/Button';
import { Badge }      from '@/components/ui/Badge';
import { Alert }      from '@/components/ui/Alert';
import { StatusBadge }from '@/components/admin/StatusBadge';
import { cn }         from '@/utils/helpers';
import { GOVERNMENT_NAME } from '@/constants';

// ─── Types ────────────────────────────────────────────────────

type DemoStage =
  | 'home'
  | 'registration'
  | 'preferred_centres'
  | 'ai_scheduling'
  | 'schedule_assigned'
  | 'token_generated'
  | 'farmer_arrived'
  | 'procurement_started'
  | 'procurement_completed';

// ─── Fake data for the demo ───────────────────────────────────

const DEMO_FARMER = {
  name:           'Ramesh Kumar Yadav',
  registrationId: 'EU-2026-DEMO01',
  district:       'Bhopal',
  village:        'Bairagarh',
  crop:           'Wheat (Gehun)',
  quantity:       '3.5 MT',
  season:         'Rabi 2025–26',
};

const DEMO_CENTRES = [
  { priority: 1, name: 'Government Wheat Procurement Centre, Bhopal', status: 'recommended' },
  { priority: 2, name: 'Berasia Agricultural Procurement Centre',     status: 'feasible'    },
  { priority: 3, name: 'Hoshangabad Narmada Valley Centre',           status: 'feasible'    },
  { priority: 4, name: 'Indore Krishak Mandi Centre',                 status: 'infeasible'  },
  { priority: 5, name: 'Gwalior Regional Grain Centre',               status: 'inactive'    },
];

const AI_SCORES = [
  { label: 'Preference Score',   value: 100, note: 'Priority 1 centre selected' },
  { label: 'Capacity Score',     value:  82, note: '85 trolleys remaining'       },
  { label: 'Load Balance Score', value:  74, note: '43% current utilization'     },
  { label: 'Date Score',         value: 100, note: 'Earliest available date'      },
  { label: 'Final Score',        value:  89, bold: true                           },
];

const STAGE_CONFIG: Array<{
  id: DemoStage; step: number; label: string; icon: React.ElementType;
  color: string; border: string;
}> = [
  { id: 'home',                  step: 0, label: 'Welcome',              icon: Building2,    color: 'text-gov-blue-700',  border: 'border-gov-blue-700'  },
  { id: 'registration',          step: 1, label: 'Registration',         icon: UserPlus,     color: 'text-gov-blue-600',  border: 'border-gov-blue-600'  },
  { id: 'preferred_centres',     step: 2, label: 'Preferred Centres',    icon: MapPin,       color: 'text-gov-green-600', border: 'border-gov-green-600' },
  { id: 'ai_scheduling',         step: 3, label: 'AI Scheduling',        icon: BarChart2,    color: 'text-gov-orange-500',border: 'border-gov-orange-500'},
  { id: 'schedule_assigned',     step: 4, label: 'Schedule Assigned',    icon: CalendarDays, color: 'text-gov-blue-700',  border: 'border-gov-blue-700'  },
  { id: 'token_generated',       step: 5, label: 'Token Generated',      icon: Ticket,       color: 'text-gov-green-600', border: 'border-gov-green-600' },
  { id: 'farmer_arrived',        step: 6, label: 'Farmer Arrives',       icon: Users,        color: 'text-amber-600',     border: 'border-amber-500'     },
  { id: 'procurement_started',   step: 7, label: 'Procurement',          icon: ShoppingCart, color: 'text-gov-blue-700',  border: 'border-gov-blue-700'  },
  { id: 'procurement_completed', step: 8, label: 'Completed',            icon: CheckCircle,  color: 'text-gov-green-600', border: 'border-gov-green-600' },
];

// ─── Shared card wrapper ──────────────────────────────────────

const StageCard: React.FC<{ title: string; subtitle?: string; children: React.ReactNode; borderColor?: string }> = ({
  title, subtitle, children, borderColor = 'border-t-gov-blue-700',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className={`bg-white border border-gov-gray-200 shadow-sm border-t-4 ${borderColor}`}
  >
    <div className="px-5 py-4 border-b border-gov-gray-100 bg-gov-gray-50">
      <h2 className="text-base font-bold text-gov-blue-900">{title}</h2>
      {subtitle && <p className="text-xs text-gov-gray-500 mt-0.5">{subtitle}</p>}
    </div>
    <div className="p-5">{children}</div>
  </motion.div>
);

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex py-2 border-b border-gov-gray-100 last:border-0 gap-3">
    <span className="text-xs text-gov-gray-500 w-40 flex-shrink-0">{label}:</span>
    <span className="text-xs font-medium text-gov-gray-800 flex-1">{value}</span>
  </div>
);

// ─── Main Component ───────────────────────────────────────────

export const DemoPage: React.FC = () => {
  const [stage,        setStage]        = useState<DemoStage>('home');
  const [aiRunning,    setAiRunning]    = useState(false);
  const [aiDone,       setAiDone]       = useState(false);
  const [aiStageIdx,   setAiStageIdx]   = useState(-1);

  const currentStep = STAGE_CONFIG.find((s) => s.id === stage)?.step ?? 0;

  const goTo = (s: DemoStage) => {
    setStage(s);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const runAI = async () => {
    setAiRunning(true);
    setAiDone(false);
    setAiStageIdx(-1);
    const stages = [
      'Preparing farmer registration data',
      'Reading procurement centre capacity',
      'Evaluating centre preferences',
      'Checking operational availability',
      'Generating provisional schedule',
    ];
    for (let i = 0; i < stages.length; i++) {
      setAiStageIdx(i);
      await new Promise((r) => setTimeout(r, 650));
    }
    setAiRunning(false);
    setAiDone(true);
  };

  // ── Progress bar ──────────────────────────────────────────

  const ProgressBar = () => (
    <div className="bg-gov-blue-900 text-white px-4 py-3 sticky top-0 z-20 shadow">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          {STAGE_CONFIG.map((s, idx) => {
            const isCurrent = s.id === stage;
            const isDone    = s.step < currentStep;
            return (
              <React.Fragment key={s.id}>
                <button
                  type="button"
                  onClick={() => goTo(s.id)}
                  className={cn(
                    'flex items-center gap-1 px-2 py-1 rounded text-[10px] font-medium whitespace-nowrap transition-colors flex-shrink-0',
                    isCurrent ? 'bg-gov-orange-500 text-white' :
                    isDone    ? 'bg-gov-green-700 text-white' :
                                'text-gov-blue-300 hover:text-white'
                  )}
                >
                  {isDone ? <CheckCircle size={10} aria-hidden="true" /> : <span>{s.step}</span>}
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
                {idx < STAGE_CONFIG.length - 1 && (
                  <ArrowRight size={10} className="text-gov-blue-600 flex-shrink-0" aria-hidden="true" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gov-gray-50">
      <ProgressBar />

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">

        {/* ── STAGE 0: Home ── */}
        {stage === 'home' && (
          <StageCard title="e-Uparjan Complete Demo" subtitle="Full lifecycle — Farmer Registration to Procurement Completion" borderColor="border-t-gov-blue-900">
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 bg-gov-orange-400 rounded-full flex items-center justify-center mx-auto" aria-hidden="true">
                <Wheat size={28} className="text-white" />
              </div>
              <div>
                <p className="text-lg font-bold text-gov-blue-900">{GOVERNMENT_NAME}</p>
                <p className="text-sm text-gov-gray-500 mt-1">AI-Enabled Procurement Decision Support System</p>
              </div>
              <Alert variant="info" className="text-left">
                <p className="text-xs leading-relaxed">
                  This demo walks you through the <strong>complete farmer journey</strong> — from
                  Kisan Panjiyan registration to AI scheduling to procurement completion.
                  Each step shows what the system does and why.
                </p>
              </Alert>
              <div className="grid grid-cols-3 gap-3 text-xs mt-2">
                {[['9 Steps', 'Complete lifecycle'],['AI Engine','Explainable scoring'],['Live Workflow','All modules']].map(([v,l]) => (
                  <div key={v} className="bg-gov-blue-50 border border-gov-blue-200 rounded p-2 text-center">
                    <p className="font-bold text-gov-blue-800">{v}</p>
                    <p className="text-gov-gray-500 mt-0.5">{l}</p>
                  </div>
                ))}
              </div>
              <Button variant="primary" size="lg" icon={<Play size={16} />} onClick={() => goTo('registration')} className="mt-2">
                Start Demo
              </Button>
            </div>
          </StageCard>
        )}

        {/* ── STAGE 1: Registration ── */}
        {stage === 'registration' && (
          <StageCard title="Step 1 — Farmer Registration (Kisan Panjiyan)" subtitle="Farmer submits personal, land, and crop details" borderColor="border-t-gov-blue-700">
            <div className="space-y-4">
              <Alert variant="success" title="Registration Submitted">
                The farmer has completed the 5-step registration wizard.
              </Alert>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-gov-gray-600 uppercase tracking-wider mb-2">Personal Information</p>
                  <Row label="Farmer Name"    value={DEMO_FARMER.name} />
                  <Row label="Registration ID"value={<span className="font-mono text-gov-blue-700">{DEMO_FARMER.registrationId}</span>} />
                  <Row label="District"       value={DEMO_FARMER.district} />
                  <Row label="Village"        value={DEMO_FARMER.village} />
                  <Row label="Status"         value={<StatusBadge status="approved" />} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gov-gray-600 uppercase tracking-wider mb-2">Crop Information</p>
                  <Row label="Crop"           value={DEMO_FARMER.crop} />
                  <Row label="Season"         value={DEMO_FARMER.season} />
                  <Row label="Estimated Qty"  value={<span className="font-semibold text-gov-green-700">{DEMO_FARMER.quantity}</span>} />
                  <Row label="Land Area"      value="3.5 Hectares" />
                  <Row label="Irrigation"     value="Canal Irrigation" />
                </div>
              </div>
              <div className="flex justify-end mt-2">
                <Button variant="primary" icon={<ChevronRight size={16} />} onClick={() => goTo('preferred_centres')}>
                  Next: Preferred Centres
                </Button>
              </div>
            </div>
          </StageCard>
        )}

        {/* ── STAGE 2: Preferred Centres ── */}
        {stage === 'preferred_centres' && (
          <StageCard title="Step 2 — Farmer's 5 Preferred Procurement Centres" subtitle="Selected during Kisan Panjiyan — critical AI input" borderColor="border-t-gov-green-600">
            <div className="space-y-4">
              <Alert variant="info">
                The farmer ranked up to 5 preferred procurement centres during registration.
                The AI engine uses this priority order during scheduling.
              </Alert>
              <div className="space-y-2">
                {DEMO_CENTRES.map((c) => (
                  <div key={c.priority}
                    className={cn('flex items-center gap-3 p-3 rounded border text-sm',
                      c.status === 'recommended' ? 'bg-gov-green-50 border-gov-green-300' :
                      c.status === 'infeasible'  ? 'bg-red-50 border-red-200 opacity-70' :
                      c.status === 'inactive'    ? 'bg-gov-gray-50 border-gov-gray-200 opacity-50' :
                                                   'bg-white border-gov-gray-200')}>
                    <div className={cn('w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0',
                      c.priority === 1 ? 'bg-gov-green-600 text-white' : 'bg-gov-blue-100 text-gov-blue-700')}>
                      {c.priority === 1 ? <Star size={13} aria-hidden="true" /> : c.priority}
                    </div>
                    <span className="flex-1">{c.name}</span>
                    {c.status === 'recommended' && <Badge variant="green">Recommended</Badge>}
                    {c.status === 'infeasible'  && <Badge variant="red">Capacity Full</Badge>}
                    {c.status === 'inactive'    && <Badge variant="gray">Inactive</Badge>}
                    {c.status === 'feasible'    && <Badge variant="blue">Feasible</Badge>}
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2">
                <Button variant="outline" onClick={() => goTo('registration')}>← Back</Button>
                <Button variant="primary" icon={<ChevronRight size={16} />} onClick={() => goTo('ai_scheduling')}>
                  Next: AI Scheduling
                </Button>
              </div>
            </div>
          </StageCard>
        )}

        {/* ── STAGE 3: AI Scheduling ── */}
        {stage === 'ai_scheduling' && (
          <StageCard title="Step 3 — AI Decision-Support Scheduling Engine" subtitle="Evaluates candidates, scores, ranks, and explains the recommendation" borderColor="border-t-gov-orange-500">
            <div className="space-y-5">
              <Alert variant="warning">
                <p className="text-xs font-semibold mb-0.5">Prototype Simulation</p>
                <p className="text-xs">Deterministic, explainable multi-criteria scoring. Not a trained ML model. No external AI API.</p>
              </Alert>

              {!aiRunning && !aiDone && (
                <div className="text-center py-4">
                  <p className="text-sm text-gov-gray-600 mb-4">
                    The system will evaluate all 5 preferred centres against current capacity
                    and generate an explainable recommendation.
                  </p>
                  <Button variant="primary" size="lg" icon={<Play size={16} />} onClick={runAI}>
                    Run AI Scheduling
                  </Button>
                </div>
              )}

              {(aiRunning || aiDone) && (
                <div className="space-y-2">
                  {['Preparing farmer registration data','Reading procurement centre capacity','Evaluating centre preferences','Checking operational availability','Generating provisional schedule'].map((s, i) => {
                    const isDone    = aiDone || i < aiStageIdx;
                    const isCurrent = !aiDone && i === aiStageIdx;
                    return (
                      <div key={s} className="flex items-center gap-3 text-sm">
                        <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
                          {isDone    ? <CheckCircle size={16} className="text-gov-green-600" aria-hidden="true" />
                           : isCurrent ? <Loader2 size={16} className="text-gov-blue-600 animate-spin" aria-hidden="true" />
                                       : <span className="w-4 h-4 rounded-full border-2 border-gov-gray-300" aria-hidden="true" />}
                        </span>
                        <span className={cn(isDone ? 'text-gov-green-700 font-medium' : isCurrent ? 'text-gov-blue-700 font-medium' : 'text-gov-gray-400')}>{s}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {aiDone && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="space-y-4">
                  {/* Recommendation */}
                  <div className="bg-gov-green-50 border border-gov-green-300 rounded p-4">
                    <p className="text-xs font-bold text-gov-green-700 uppercase tracking-wider mb-2">✓ Recommendation</p>
                    <p className="text-base font-bold text-gov-blue-900">Government Wheat Procurement Centre, Bhopal</p>
                    <p className="text-xs text-gov-gray-500 mt-0.5">Priority 1 — Farmer's top choice · Score: 88.5/100 · Confidence: HIGH</p>
                  </div>
                  {/* Scores */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-gov-gray-600 uppercase tracking-wider">Scoring Breakdown</p>
                    {AI_SCORES.map((s) => (
                      <div key={s.label} className="flex items-center gap-3">
                        <span className={cn('text-xs w-40 flex-shrink-0', s.bold ? 'font-bold text-gov-blue-800' : 'text-gov-gray-600')}>{s.label}</span>
                        <div className="flex-1 h-2 bg-gov-gray-200 rounded-full overflow-hidden">
                          <div className={cn('h-full rounded-full', s.bold ? 'bg-gov-blue-600' : 'bg-gov-green-500')} style={{ width: `${s.value}%` }} aria-hidden="true" />
                        </div>
                        <span className={cn('text-xs font-bold w-8 text-right', s.bold ? 'text-gov-blue-700' : 'text-gov-gray-700')}>{s.value}</span>
                      </div>
                    ))}
                  </div>
                  {/* Rejected */}
                  <div className="bg-red-50 border border-red-200 rounded p-3 text-xs space-y-1">
                    <p className="font-semibold text-red-700 mb-1">Rejected Candidates:</p>
                    <p className="text-red-600">Priority 4 — Indore Krishak Mandi: <em>Insufficient remaining capacity</em></p>
                    <p className="text-red-600">Priority 5 — Gwalior Regional Grain Centre: <em>Centre is not operationally active</em></p>
                  </div>
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => goTo('preferred_centres')}>← Back</Button>
                    <Button variant="primary" icon={<ChevronRight size={16} />} onClick={() => goTo('schedule_assigned')}>
                      Accept Recommendation
                    </Button>
                  </div>
                </motion.div>
              )}

              {!aiRunning && !aiDone && (
                <div className="flex justify-start">
                  <Button variant="outline" onClick={() => goTo('preferred_centres')}>← Back</Button>
                </div>
              )}
            </div>
          </StageCard>
        )}

        {/* ── STAGE 4: Schedule Assigned ── */}
        {stage === 'schedule_assigned' && (
          <StageCard title="Step 4 — Procurement Schedule Assigned" subtitle="Government accepted the AI recommendation — schedule created" borderColor="border-t-gov-blue-700">
            <div className="space-y-4">
              <Alert variant="success" title="Schedule Created Successfully">
                Assignment source: AI · Status: ASSIGNED · Capacity updated.
              </Alert>
              <Row label="Assigned Centre"  value="Government Wheat Procurement Centre, Bhopal" />
              <Row label="Centre ID"        value={<span className="font-mono">MP-WHT-001</span>} />
              <Row label="Primary Date"     value={<span className="font-bold text-gov-blue-800">15 February 2026</span>} />
              <Row label="Reporting Window" value="09:00 AM – 12:00 PM" />
              <Row label="Grace Window"     value="12:00 PM – 02:00 PM" />
              <Row label="Buffer Day 1"     value="16 February 2026" />
              <Row label="Buffer Day 2"     value="17 February 2026" />
              <Row label="Schedule Status"  value={<StatusBadge status="scheduled" />} />
              <Row label="Assignment Source"value={<Badge variant="green">AI</Badge>} />
              <div className="p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-700">
                <strong>Buffer Window:</strong> If the farmer cannot complete procurement on 15 Feb,
                Buffer Day 1 (16 Feb) and Buffer Day 2 (17 Feb) are available.
              </div>
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => goTo('ai_scheduling')}>← Back</Button>
                <Button variant="primary" icon={<ChevronRight size={16} />} onClick={() => goTo('token_generated')}>
                  Next: Generate Token
                </Button>
              </div>
            </div>
          </StageCard>
        )}

        {/* ── STAGE 5: Token Generated ── */}
        {stage === 'token_generated' && (
          <StageCard title="Step 5 — Token Generated" subtitle="Farmer receives their procurement token" borderColor="border-t-gov-green-600">
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gov-green-50 border border-gov-green-300 rounded">
                <div className="w-16 h-16 rounded-full bg-gov-green-100 border-4 border-gov-green-400 flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-[10px] text-gov-green-600 font-semibold">Token</span>
                  <span className="text-xl font-bold text-gov-green-800 leading-tight">0042</span>
                </div>
                <div>
                  <p className="text-lg font-bold text-gov-blue-900">TKN-0042</p>
                  <p className="text-xs text-gov-gray-500 mt-0.5">{DEMO_FARMER.name}</p>
                  <StatusBadge status="generated" className="mt-1" />
                </div>
              </div>
              <Row label="Token Number"    value={<span className="font-mono text-gov-green-700 font-bold">TKN-0042</span>} />
              <Row label="Queue Position"  value="#2" />
              <Row label="Reporting To"    value="Government Wheat Procurement Centre" />
              <Row label="Date"            value="15 February 2026" />
              <Row label="Window"          value="09:00 AM – 12:00 PM" />
              <div className="p-3 bg-gov-blue-50 border border-gov-blue-200 rounded text-xs text-gov-blue-700">
                The farmer will receive an SMS with this token. They must arrive at the centre
                within the reporting window and present this token to the operator.
              </div>
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => goTo('schedule_assigned')}>← Back</Button>
                <Button variant="primary" icon={<ChevronRight size={16} />} onClick={() => goTo('farmer_arrived')}>
                  Next: Farmer Arrives
                </Button>
              </div>
            </div>
          </StageCard>
        )}

        {/* ── STAGE 6: Farmer Arrives ── */}
        {stage === 'farmer_arrived' && (
          <StageCard title="Step 6 — Farmer Arrives at Centre" subtitle="Centre operator marks farmer as arrived" borderColor="border-t-amber-500">
            <div className="space-y-4">
              <Alert variant="success" title="Farmer Arrived">
                {DEMO_FARMER.name} has arrived at the centre at 09:15 AM. Token TKN-0042 is now in the queue.
              </Alert>
              <Row label="Arrival Time"   value="09:15 AM" />
              <Row label="Arrival Status" value={<StatusBadge status="arrived" />} />
              <Row label="Queue Status"   value={<StatusBadge status="waiting" />} />
              <Row label="Queue Position" value="#2 in today's queue" />
              <div className="bg-white border border-gov-gray-200 rounded p-4">
                <p className="text-xs font-bold text-gov-gray-600 uppercase tracking-wider mb-3">Today's Queue</p>
                {[
                  { pos: 1, name: 'Pradeep Singh Chauhan', token: 'TKN-0041', status: 'in-progress' },
                  { pos: 2, name: DEMO_FARMER.name,        token: 'TKN-0042', status: 'waiting'     },
                  { pos: 3, name: 'Geeta Kumari Sharma',   token: 'TKN-0043', status: 'arrived'     },
                ].map((f) => (
                  <div key={f.pos} className={cn('flex items-center gap-3 py-2 border-b last:border-0',
                    f.token === 'TKN-0042' ? 'bg-gov-blue-50 -mx-2 px-2 rounded' : '')}>
                    <span className="w-6 h-6 rounded-full bg-gov-blue-700 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{f.pos}</span>
                    <span className="text-xs font-mono text-gov-green-700 flex-shrink-0">{f.token}</span>
                    <span className="text-xs text-gov-gray-700 flex-1">{f.name}</span>
                    <StatusBadge status={f.status as string} />
                  </div>
                ))}
              </div>
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => goTo('token_generated')}>← Back</Button>
                <Button variant="primary" icon={<ChevronRight size={16} />} onClick={() => goTo('procurement_started')}>
                  Next: Start Procurement
                </Button>
              </div>
            </div>
          </StageCard>
        )}

        {/* ── STAGE 7: Procurement ── */}
        {stage === 'procurement_started' && (
          <StageCard title="Step 7 — Procurement In Progress" subtitle="Operator calls token → procurement starts" borderColor="border-t-gov-blue-700">
            <div className="space-y-4">
              {/* Workflow steps */}
              <div className="flex items-center flex-wrap gap-2">
                {['Scheduled','Farmer Arrived','Token Called','In Progress','Completed'].map((s, i) => (
                  <React.Fragment key={s}>
                    <div className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border',
                      i < 4 ? 'bg-gov-blue-700 border-gov-blue-700 text-white'
                             : 'bg-gov-gray-50 border-gov-gray-200 text-gov-gray-400')}>
                      <span className={cn('w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold',
                        i < 4 ? 'bg-white text-gov-blue-700' : 'bg-gov-gray-200 text-gov-gray-500')}>
                        {i < 4 ? '✓' : i + 1}
                      </span>
                      {s}
                    </div>
                    {i < 4 && <ChevronRight size={13} className="text-gov-gray-300" aria-hidden="true" />}
                  </React.Fragment>
                ))}
              </div>
              <Alert variant="info" title="Token TKN-0042 — Procurement In Progress">
                Farmer {DEMO_FARMER.name} is currently being served.
              </Alert>
              <Row label="Farmer"           value={DEMO_FARMER.name} />
              <Row label="Token"            value={<span className="font-mono text-gov-green-700 font-bold">TKN-0042</span>} />
              <Row label="Crop"             value={DEMO_FARMER.crop} />
              <Row label="Quantity"         value={DEMO_FARMER.quantity} />
              <Row label="Token Status"     value={<StatusBadge status="in-progress" />} />
              <Row label="Transaction"      value={<StatusBadge status="in-progress" />} />
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => goTo('farmer_arrived')}>← Back</Button>
                <Button variant="primary" size="lg" icon={<CheckCircle size={16} />} onClick={() => goTo('procurement_completed')}>
                  Complete Procurement
                </Button>
              </div>
            </div>
          </StageCard>
        )}

        {/* ── STAGE 8: Completed ── */}
        {stage === 'procurement_completed' && (
          <StageCard title="Step 8 — Procurement Completed" subtitle="Full lifecycle complete — all records updated" borderColor="border-t-gov-green-600">
            <div className="space-y-5">
              <div className="text-center py-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gov-green-100 border-4 border-gov-green-300 mb-3" aria-hidden="true">
                  <CheckCircle size={32} className="text-gov-green-600" />
                </div>
                <p className="text-xl font-bold text-gov-green-700">Procurement Completed Successfully</p>
                <p className="text-sm text-gov-gray-500 mt-1">All records updated across all dashboards.</p>
              </div>
              {/* Final status */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                {[
                  ['Farmer',        DEMO_FARMER.name],
                  ['Registration ID', DEMO_FARMER.registrationId],
                  ['Crop',          DEMO_FARMER.crop],
                  ['Quantity',      DEMO_FARMER.quantity],
                  ['Centre',        'Govt Wheat Procurement Centre'],
                  ['Date',          '15 February 2026'],
                  ['Token',         'TKN-0042'],
                  ['Completed At',  '10:42 AM'],
                ].map(([label, val]) => (
                  <div key={label} className="bg-gov-green-50 border border-gov-green-200 rounded p-2">
                    <p className="text-gov-green-600 font-medium">{label}</p>
                    <p className="font-bold text-gov-green-800 mt-0.5 truncate">{val}</p>
                  </div>
                ))}
              </div>
              {/* Updated records */}
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-gov-gray-600 uppercase tracking-wider">All Records Updated:</p>
                {[
                  ['Token TKN-0042',           'COMPLETED'],
                  ['Procurement Transaction',   'COMPLETED'],
                  ['Procurement Schedule',      'COMPLETED'],
                  ['Queue Record',              'COMPLETED'],
                  ['Centre Capacity',           'Utilization updated'],
                  ['Farmer Notification',       'Procurement Completed'],
                  ['Audit Log',                 'PROCUREMENT_COMPLETED'],
                ].map(([item, status]) => (
                  <div key={item} className="flex items-center justify-between text-xs py-1 border-b border-gov-gray-100 last:border-0">
                    <span className="text-gov-gray-700">{item}</span>
                    <span className="text-gov-green-700 font-semibold">{status}</span>
                  </div>
                ))}
              </div>
              {/* Farmer view */}
              <div className="bg-gov-blue-50 border border-gov-blue-200 rounded p-4 text-sm text-gov-blue-800">
                <p className="font-semibold mb-1">What the Farmer Sees on their Dashboard:</p>
                <p className="text-xs">
                  "Your procurement of 3.5 MT has been completed successfully at
                  Government Wheat Procurement Centre, Bhopal on 15 February 2026."
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button variant="outline" onClick={() => goTo('procurement_started')} className="flex-1">← Back</Button>
                <Button variant="secondary" onClick={() => goTo('home')} className="flex-1">
                  Restart Demo
                </Button>
                <Button variant="primary" icon={<Eye size={15} />} onClick={() => window.open('/', '_blank')} className="flex-1">
                  View Live Portal
                </Button>
              </div>
            </div>
          </StageCard>
        )}

        {/* Bottom branding */}
        <p className="text-center text-xs text-gov-gray-400 pb-4">
          e-Uparjan Portal · {GOVERNMENT_NAME} · AI-Enabled Procurement Decision Support System · Sprint 8 Demo
        </p>

      </div>
    </div>
  );
};
