// ============================================================
// e-Uparjan Sprint 1 — Landing Page
// Government Portal Style Homepage
// ============================================================

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  UserPlus,
  LogIn,
  Wheat,
  ShieldCheck,
  BarChart2,
  MapPin,
  Clock,
  FileText,
  ChevronRight,
  Phone,
  AlertCircle,
  Play,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

// ─── Animation variants ───────────────────────────────────────

const fadeIn = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

// ─── Feature Cards Data ───────────────────────────────────────

const FEATURES = [
  {
    icon:  Wheat,
    title: 'Kisan Panjiyan (Farmer Registration)',
    desc:  'Register as a farmer with complete land and crop details for MSP procurement under the e-Uparjan scheme.',
    color: 'text-gov-green-600',
  },
  {
    icon:  MapPin,
    title: 'Preferred Procurement Centers',
    desc:  'Select up to 5 preferred procurement centers in order of priority. The AI system will allocate you based on capacity.',
    color: 'text-gov-blue-700',
    badge: 'New',
  },
  {
    icon:  BarChart2,
    title: 'AI-Based Scheduling (Coming Soon)',
    desc:  'Intelligent scheduling system will allocate procurement slots based on farmer preferences and center capacity.',
    color: 'text-gov-orange-500',
    badge: 'Sprint 2',
  },
  {
    icon:  ShieldCheck,
    title: 'Secure & Verified',
    desc:  'Aadhaar-linked registration with government verification ensures transparency and prevents duplicate entries.',
    color: 'text-gov-blue-700',
  },
  {
    icon:  Clock,
    title: 'Real-Time Token Management',
    desc:  'Digital token system reduces waiting time at procurement centers during the harvest season.',
    color: 'text-gov-green-600',
    badge: 'Sprint 2',
  },
  {
    icon:  FileText,
    title: 'Digital Acknowledgement',
    desc:  'Receive a digital acknowledgement of your registration which can be downloaded and printed.',
    color: 'text-gov-orange-500',
  },
];

// ─── Process Steps ────────────────────────────────────────────

const PROCESS_STEPS = [
  { step: '01', title: 'Register Online',         desc: 'Complete Kisan Panjiyan with your personal, land and crop details.' },
  { step: '02', title: 'Select Centers',           desc: 'Choose your preferred procurement centers in order of priority.' },
  { step: '03', title: 'Government Announces Season', desc: 'Wait for the Government to announce the procurement season.' },
  { step: '04', title: 'AI Slot Allocation',       desc: 'The AI system allocates your preferred center and time slot.' },
  { step: '05', title: 'Visit & Sell',             desc: 'Visit the assigned procurement center with your crop and token.' },
];

// ─── Component ────────────────────────────────────────────────

export const LandingPage: React.FC = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger}
    >
      {/* ── Announcement Banner ── */}
      <div className="bg-gov-orange-500 text-white py-2">
        <div className="gov-container">
          <div className="flex items-center justify-center gap-2 text-sm font-medium">
            <AlertCircle size={14} aria-hidden="true" />
            <span>
              Kisan Panjiyan Registration for Rabi Season 2024-25 is now open. Register before 31 December 2024.
            </span>
          </div>
        </div>
      </div>

      {/* ── Hero Section ── */}
      <section
        className="bg-gov-blue-800 text-white py-14"
        aria-labelledby="hero-heading"
      >
        <div className="gov-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left — Text Content */}
            <motion.div variants={fadeIn}>
              <Badge variant="orange" className="mb-4">
                AI-Enabled Digital Platform
              </Badge>
              <h1
                id="hero-heading"
                className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-4"
              >
                e-Uparjan Portal
                <span className="block text-gov-blue-200 text-xl lg:text-2xl font-medium mt-2">
                  Madhya Pradesh Kisan Panjiyan &amp; Procurement System
                </span>
              </h1>
              <p className="text-gov-blue-100 text-base leading-relaxed mb-8 max-w-lg">
                An AI-enabled digital platform for farmer registration and intelligent procurement
                scheduling under the Minimum Support Price (MSP) scheme. Register today to ensure
                timely procurement of your agricultural produce.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/register">
                  <Button
                    variant="primary"
                    size="lg"
                    icon={<UserPlus size={18} />}
                  >
                    New Farmer Registration
                  </Button>
                </Link>
                <Link to="/login">
                  <Button
                    variant="outline"
                    size="lg"
                    icon={<LogIn size={18} />}
                    className="border-white text-white hover:bg-gov-blue-700"
                  >
                    Existing Farmer Login
                  </Button>
                </Link>
                <Link to="/demo">
                  <Button
                    variant="outline"
                    size="lg"
                    icon={<Play size={18} />}
                    className="border-gov-orange-400 text-gov-orange-300 hover:bg-gov-orange-500 hover:text-white hover:border-gov-orange-500"
                  >
                    View Full Demo
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Right — Stats */}
            <motion.div
              variants={fadeIn}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: 'Registered Farmers', value: '82.4 Lakh+',   note: 'As of 2023-24' },
                { label: 'Procurement Centers', value: '4,200+',       note: 'Across MP' },
                { label: 'Crops Covered',       value: '10+',          note: 'Under MSP' },
                { label: 'Districts Covered',   value: '52',           note: 'All of MP' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-gov-blue-700 border border-gov-blue-600 p-4 rounded text-center"
                >
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm font-medium text-gov-blue-100 mt-1">{stat.label}</p>
                  <p className="text-xs text-gov-blue-300 mt-0.5">{stat.note}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Quick Action Cards ── */}
      <section
        className="bg-white border-b border-gov-gray-200 py-6"
        aria-label="Quick actions"
      >
        <div className="gov-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon:  UserPlus,
                title: 'New Registration',
                desc:  'Register for the first time',
                path:  '/register',
                color: 'bg-gov-green-50 border-gov-green-200 hover:bg-gov-green-100',
                iconColor: 'text-gov-green-600',
              },
              {
                icon:  LogIn,
                title: 'Farmer Login',
                desc:  'Access your registration',
                path:  '/login',
                color: 'bg-gov-blue-50 border-gov-blue-200 hover:bg-gov-blue-100',
                iconColor: 'text-gov-blue-700',
              },
              {
                icon:  FileText,
                title: 'Download Acknowledgement',
                desc:  'Get your registration slip',
                path:  '/login',
                color: 'bg-orange-50 border-orange-200 hover:bg-orange-100',
                iconColor: 'text-gov-orange-500',
              },
              {
                icon:  Phone,
                title: 'Helpline',
                desc:  '1800-180-1551 (Toll Free)',
                path:  '/help',
                color: 'bg-gov-gray-50 border-gov-gray-200 hover:bg-gov-gray-100',
                iconColor: 'text-gov-gray-600',
              },
            ].map((action) => (
              <Link
                key={action.title}
                to={action.path}
                className={`flex items-center gap-3 p-4 border rounded transition-colors ${action.color}`}
              >
                <action.icon size={24} className={action.iconColor} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-gov-gray-800 text-sm">{action.title}</p>
                  <p className="text-xs text-gov-gray-500">{action.desc}</p>
                </div>
                <ChevronRight size={16} className="ml-auto text-gov-gray-400" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature Highlights ── */}
      <section
        className="py-12 bg-gov-gray-50"
        aria-labelledby="features-heading"
      >
        <div className="gov-container">
          <motion.div variants={fadeIn} className="text-center mb-8">
            <h2
              id="features-heading"
              className="text-2xl font-bold text-gov-blue-900 mb-2"
            >
              Platform Features
            </h2>
            <p className="text-gov-gray-500 text-sm max-w-xl mx-auto">
              The e-Uparjan platform integrates AI-based scheduling with the existing Kisan Panjiyan
              registration system to optimize procurement operations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feature, i) => (
              <motion.div key={i} variants={fadeIn}>
                <Card className="h-full hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 flex-shrink-0 ${feature.color}`} aria-hidden="true">
                      <feature.icon size={22} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className="text-sm font-semibold text-gov-gray-800">
                          {feature.title}
                        </h3>
                        {feature.badge && (
                          <Badge
                            variant={feature.badge === 'New' ? 'green' : 'gray'}
                          >
                            {feature.badge}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gov-gray-500 leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section
        className="py-12 bg-white border-t border-gov-gray-200"
        aria-labelledby="process-heading"
      >
        <div className="gov-container">
          <motion.div variants={fadeIn} className="text-center mb-8">
            <h2
              id="process-heading"
              className="text-2xl font-bold text-gov-blue-900 mb-2"
            >
              How It Works
            </h2>
            <p className="text-gov-gray-500 text-sm">
              Complete your registration in 5 simple steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROCESS_STEPS.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="relative flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full bg-gov-blue-700 text-white flex items-center justify-center text-sm font-bold mb-3">
                  {item.step}
                </div>
                {i < PROCESS_STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-6 left-[calc(50%+24px)] right-[-50%] h-0.5 bg-gov-gray-200"
                    aria-hidden="true"
                  />
                )}
                <h3 className="text-sm font-semibold text-gov-gray-800 mb-1">{item.title}</h3>
                <p className="text-xs text-gov-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/register">
              <Button
                variant="primary"
                size="lg"
                icon={<UserPlus size={18} />}
              >
                Start Registration
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Important Notice ── */}
      <section
        className="py-8 bg-amber-50 border-t border-amber-200"
        aria-labelledby="notice-heading"
      >
        <div className="gov-container">
          <div className="flex items-start gap-3">
            <AlertCircle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2
                id="notice-heading"
                className="text-sm font-bold text-amber-800 mb-1"
              >
                Important Notice
              </h2>
              <ul className="text-sm text-amber-700 space-y-1 list-disc list-inside">
                <li>Registration is mandatory for selling crops under the MSP scheme.</li>
                <li>Ensure your Aadhaar number and bank account are linked before registration.</li>
                <li>The AI scheduling system will only allocate slots after Government announces the procurement season.</li>
                <li>All information provided must be accurate. False information may result in cancellation.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
