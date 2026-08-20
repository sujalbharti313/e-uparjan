// ============================================================
// e-Uparjan Sprint 1 — Terms of Service Page
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Card }       from '@/components/ui/Card';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const TERMS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing and using the e-Uparjan portal, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the portal.',
  },
  {
    title: '2. Eligibility',
    body: 'Use of the portal is restricted to farmers residing in Madhya Pradesh who are eligible for MSP procurement. The registrant must be at least 18 years of age and must be the rightful owner or authorised cultivator of the declared land.',
  },
  {
    title: '3. Accuracy of Information',
    body: 'You agree to provide accurate, complete, and current information during registration. You are solely responsible for the accuracy of all information submitted. Submission of false or misleading information is a violation of these terms and may result in legal action under applicable law.',
  },
  {
    title: '4. Registration and Accounts',
    body: 'Each farmer is permitted one registration per crop per season. Duplicate registrations will be identified and rejected by the system. Your Registration ID is unique to your record and must be kept confidential.',
  },
  {
    title: '5. Procurement Centre Allocation',
    body: 'Selection of preferred procurement centres during registration does not guarantee allocation to those centres. Allocation is subject to the AI scheduling system\'s determination based on operational capacity, declared crop volumes, and Government policy. The Government\'s allocation decision is final.',
  },
  {
    title: '6. MSP Procurement',
    body: 'Registration on this portal is a prerequisite for MSP procurement but does not guarantee procurement. Actual procurement is subject to Government announcement of the procurement season, declared yield availability, and quality standards prescribed by the Government.',
  },
  {
    title: '7. Prohibited Conduct',
    body: 'You must not attempt to gain unauthorised access to any part of the portal; use automated tools to submit registrations; impersonate another person or entity; tamper with portal data or attempt any cyber attack.',
  },
  {
    title: '8. Intellectual Property',
    body: 'All content, design, and functionality of the e-Uparjan portal is the property of the Government of Madhya Pradesh. No part may be reproduced, distributed, or used commercially without prior written permission.',
  },
  {
    title: '9. Limitation of Liability',
    body: 'The Government of Madhya Pradesh shall not be liable for any loss arising from: system downtime; inaccurate information provided by the farmer; failure to receive procurement allocation due to capacity constraints.',
  },
  {
    title: '10. Governing Law',
    body: 'These terms are governed by the laws of India and the State of Madhya Pradesh. Any disputes shall be subject to the jurisdiction of courts in Bhopal, Madhya Pradesh.',
  },
];

export const TermsPage: React.FC = () => (
  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
    <div className="bg-gov-blue-800 text-white py-6">
      <div className="gov-container">
        <Breadcrumb items={[{ label: 'Terms of Service' }]} className="text-gov-blue-200 mb-2" />
        <div className="flex items-center gap-3">
          <FileText size={22} className="text-gov-blue-200" aria-hidden="true" />
          <div>
            <h1 className="text-2xl font-bold">Terms of Service</h1>
            <p className="text-gov-blue-200 text-sm mt-0.5">{PORTAL_NAME} — {GOVERNMENT_NAME}</p>
          </div>
        </div>
      </div>
    </div>
    <div className="gov-container py-10">
      <div className="max-w-3xl mx-auto">
        <Card padding="lg">
          <p className="text-xs text-gov-gray-500 mb-6 pb-4 border-b border-gov-gray-100">
            Last updated: October 2024
          </p>
          <div className="space-y-6">
            {TERMS.map((s) => (
              <section key={s.title}>
                <h2 className="text-sm font-bold text-gov-blue-800 mb-2">{s.title}</h2>
                <p className="text-sm text-gov-gray-600 leading-relaxed">{s.body}</p>
              </section>
            ))}
          </div>
          <div className="mt-8 pt-4 border-t border-gov-gray-100 text-xs text-gov-gray-400">
            For queries regarding these terms: <a href="mailto:euparjan@mp.gov.in" className="text-gov-blue-500 hover:underline">euparjan@mp.gov.in</a>
          </div>
        </Card>
      </div>
    </div>
  </motion.div>
);
