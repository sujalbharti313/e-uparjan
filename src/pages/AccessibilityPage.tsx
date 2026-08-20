// ============================================================
// e-Uparjan Sprint 1 — Accessibility Statement Page
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { Eye, CheckCircle } from 'lucide-react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Card }       from '@/components/ui/Card';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const MEASURES = [
  'Semantic HTML5 elements with proper heading hierarchy',
  'ARIA labels, roles, and describedby attributes on all interactive elements',
  'Visible focus indicators on all keyboard-navigable elements',
  'Colour contrast ratios meeting WCAG 2.1 AA standards (minimum 4.5:1 for text)',
  'Skip to main content link for keyboard and screen reader users',
  'Form error messages announced via aria-live regions (role="alert")',
  'All images use descriptive alt text or aria-hidden where decorative',
  'All form fields have associated visible labels',
  'Required fields indicated both visually and programmatically (aria-required)',
  'Responsive layout supporting 200% browser zoom without horizontal scroll',
  'No content relies on colour alone to convey meaning',
  'All page titles are descriptive and unique',
];

const KNOWN_ISSUES = [
  'The captcha image challenge is not accessible to screen reader users. An audio alternative will be provided in Sprint 2.',
  'Complex data tables on the MSP reference section do not yet have full summary descriptions for screen readers.',
  'PDF downloads are not yet tagged for accessibility.',
];

export const AccessibilityPage: React.FC = () => (
  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
    <div className="bg-gov-blue-800 text-white py-6">
      <div className="gov-container">
        <Breadcrumb items={[{ label: 'Accessibility Statement' }]} className="text-gov-blue-200 mb-2" />
        <div className="flex items-center gap-3">
          <Eye size={22} className="text-gov-blue-200" aria-hidden="true" />
          <div>
            <h1 className="text-2xl font-bold">Accessibility Statement</h1>
            <p className="text-gov-blue-200 text-sm mt-0.5">{PORTAL_NAME} — {GOVERNMENT_NAME}</p>
          </div>
        </div>
      </div>
    </div>
    <div className="gov-container py-10">
      <div className="max-w-3xl mx-auto space-y-6">
        <Card padding="lg">
          <h2 className="text-base font-bold text-gov-blue-800 mb-3">Our Commitment</h2>
          <p className="text-sm text-gov-gray-600 leading-relaxed mb-4">
            The {GOVERNMENT_NAME} is committed to ensuring the e-Uparjan portal is accessible to
            all users, including those with disabilities. We aim to conform to the Web Content
            Accessibility Guidelines (WCAG) 2.1 Level AA as published by the World Wide Web
            Consortium (W3C).
          </p>
          <p className="text-sm text-gov-gray-600 leading-relaxed">
            This statement was prepared in October 2024 and reflects the accessibility status of
            Sprint 1 of the e-Uparjan platform.
          </p>
        </Card>

        <Card padding="lg">
          <h2 className="text-base font-bold text-gov-blue-800 mb-4">
            Accessibility Measures Implemented
          </h2>
          <ul className="space-y-2.5">
            {MEASURES.map((m, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-gov-gray-700">
                <CheckCircle size={15} className="text-gov-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                {m}
              </li>
            ))}
          </ul>
        </Card>

        <Card padding="lg">
          <h2 className="text-base font-bold text-gov-blue-800 mb-3">Known Limitations</h2>
          <p className="text-sm text-gov-gray-600 mb-3">
            Despite our best efforts, some areas of the portal may not yet fully meet accessibility
            standards. Known limitations include:
          </p>
          <ul className="space-y-2 list-disc list-inside">
            {KNOWN_ISSUES.map((issue, i) => (
              <li key={i} className="text-sm text-gov-gray-600 leading-relaxed">{issue}</li>
            ))}
          </ul>
          <p className="text-sm text-gov-gray-600 mt-3">
            We are working to address these limitations in future sprints.
          </p>
        </Card>

        <Card padding="lg">
          <h2 className="text-base font-bold text-gov-blue-800 mb-3">Feedback</h2>
          <p className="text-sm text-gov-gray-600 leading-relaxed">
            If you experience any accessibility barriers while using this portal, please contact
            us so we can improve. We aim to respond to all accessibility feedback within 5
            working days.
          </p>
          <div className="mt-3 space-y-1 text-sm">
            <p>
              <span className="font-medium text-gov-gray-700">Email:</span>{' '}
              <a href="mailto:euparjan@mp.gov.in" className="text-gov-blue-600 hover:underline">
                euparjan@mp.gov.in
              </a>
            </p>
            <p>
              <span className="font-medium text-gov-gray-700">Helpline:</span>{' '}
              <a href="tel:18001801551" className="text-gov-blue-600 hover:underline">
                1800-180-1551
              </a>{' '}
              (Toll Free, Mon–Sat 9 AM – 6 PM)
            </p>
          </div>
        </Card>

      </div>
    </div>
  </motion.div>
);
