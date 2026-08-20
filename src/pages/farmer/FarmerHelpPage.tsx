// ============================================================
// e-Uparjan Sprint 4 — Farmer Help Page /farmer/help
// ============================================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, ChevronDown, ChevronUp, Phone, Mail } from 'lucide-react';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

const FAQS = [
  { q: 'How do I know my procurement date?',
    a: 'Your assigned procurement date is shown on the Dashboard under "My Procurement Schedule". You will also receive an SMS and a portal notification when the date is assigned.' },
  { q: 'Can I change my preferred procurement centres?',
    a: 'Preferred centres are selected during Kisan Panjiyan registration. Changes may be permitted during a correction window announced by the Government.' },
  { q: 'What happens if I miss my primary procurement date?',
    a: 'You may report on Buffer Day 1 or Buffer Day 2 as permitted by the system schedule. If both buffer days are also missed, please contact the helpline for rescheduling.' },
  { q: 'What is a Token?',
    a: 'A token is your queue number at the procurement centre. It is generated automatically before your procurement date. Present it to the centre operator when you arrive.' },
  { q: 'What documents should I bring?',
    a: 'Bring your Aadhaar card, Kisan Panjiyan registration acknowledgement, land records (Khasra), and your token number.' },
  { q: 'How does the AI scheduling system work?',
    a: 'The scheduling system assigns your procurement centre and date automatically based on your preferences and centre capacity. You do not need to manually book a slot.' },
  { q: 'What is the Minimum Support Price (MSP)?',
    a: 'MSP is the price the Government pays for your crop at procurement centres. The rate for Wheat (Rabi 2025–26) is ₹2,275/quintal as declared by the Government of India.' },
];

const FAQItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gov-gray-100 last:border-0">
      <button type="button" onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-3 py-3.5 text-left text-sm font-medium text-gov-gray-800 hover:text-gov-blue-700 transition-colors">
        <span>{q}</span>
        {open ? <ChevronUp size={15} className="flex-shrink-0 text-gov-gray-400" /> : <ChevronDown size={15} className="flex-shrink-0 text-gov-gray-400" />}
      </button>
      {open && <p className="text-sm text-gov-gray-600 leading-relaxed pb-4">{a}</p>}
    </div>
  );
};

export const FarmerHelpPage: React.FC = () => (
  <motion.div initial="hidden" animate="visible" variants={stagger}
    className="p-5 lg:p-6 space-y-6 max-w-screen-xl mx-auto">

    <motion.div variants={fadeIn}>
      <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
        {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Farmer Portal &rsaquo; Help &amp; Support
      </p>
      <div className="flex items-center gap-3">
        <HelpCircle size={22} className="text-gov-blue-700" aria-hidden="true" />
        <div>
          <h1 className="text-xl font-bold text-gov-blue-900">Help &amp; Support</h1>
          <p className="text-sm text-gov-gray-500 mt-0.5">Frequently asked questions and contact information.</p>
        </div>
      </div>
    </motion.div>

    {/* Helpline */}
    <motion.div variants={fadeIn}>
      <div className="bg-gov-green-50 border border-gov-green-200 shadow-sm p-5 flex flex-wrap items-center gap-4">
        <div>
          <p className="text-sm font-bold text-gov-green-800">Kisan Helpline (Toll Free)</p>
          <a href="tel:18001801551" className="text-xl font-bold text-gov-blue-800 hover:underline flex items-center gap-2 mt-1">
            <Phone size={18} aria-hidden="true" />1800-180-1551
          </a>
          <p className="text-xs text-gov-green-600 mt-1">Mon–Sat, 9:00 AM – 6:00 PM</p>
        </div>
        <div className="border-l border-gov-green-200 pl-4">
          <p className="text-sm font-bold text-gov-green-800">Email Support</p>
          <a href="mailto:euparjan@mp.gov.in" className="text-sm text-gov-blue-700 hover:underline flex items-center gap-1.5 mt-1">
            <Mail size={14} aria-hidden="true" />euparjan@mp.gov.in
          </a>
        </div>
      </div>
    </motion.div>

    {/* FAQ */}
    <motion.div variants={fadeIn}>
      <div className="bg-white border border-gov-gray-200 shadow-sm">
        <div className="px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
          <h2 className="text-sm font-bold text-gov-blue-800">Frequently Asked Questions</h2>
        </div>
        <div className="px-5 py-2">
          {FAQS.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
        </div>
      </div>
    </motion.div>

    {/* Process guide */}
    <motion.div variants={fadeIn}>
      <div className="bg-white border border-gov-gray-200 shadow-sm p-5">
        <h2 className="text-sm font-bold text-gov-blue-800 mb-3">Procurement Process</h2>
        <ol className="space-y-2 text-sm text-gov-gray-600">
          {[
            'Complete Kisan Panjiyan (Farmer Registration) on the e-Uparjan portal.',
            'Select up to 5 preferred procurement centres during registration.',
            'Wait for the Government to announce the procurement season.',
            'The AI scheduling system will assign your centre and date automatically.',
            'Receive your token before your scheduled date.',
            'Report at your assigned centre within the reporting window.',
            'Present your token when called. Your crop will be procured at the official MSP.',
          ].map((s, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-gov-blue-100 text-gov-blue-700 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </div>
    </motion.div>

    <div className="h-4" aria-hidden="true" />
  </motion.div>
);
