// ============================================================
// e-Uparjan Sprint 1 — Privacy Policy Page
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Card }       from '@/components/ui/Card';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const SECTIONS = [
  {
    title: '1. Information We Collect',
    body: `The e-Uparjan portal collects the following information from farmers during Kisan Panjiyan (registration):
    Personal identification information (name, date of birth, gender, Aadhaar number, mobile number, address);
    Agricultural information (land survey/khasra number, land area, ownership type, irrigation type);
    Crop information (crop type, season, area under cultivation, expected yield);
    Preferred procurement center selections.
    This information is collected solely for the purpose of farmer registration and procurement scheduling under the MSP scheme.`,
  },
  {
    title: '2. Use of Information',
    body: `Information collected through this portal is used exclusively for:
    Processing farmer registrations under the Kisan Panjiyan scheme;
    AI-based procurement center allocation and scheduling;
    Sending SMS notifications regarding procurement slot allocation;
    Government audits, policy planning, and agriculture statistics (anonymised);
    Verification of farmer eligibility for MSP procurement.
    Information is NOT used for commercial purposes, profiling, or shared with private entities.`,
  },
  {
    title: '3. Aadhaar Data Handling',
    body: `The portal collects the 12-digit Aadhaar number for identity verification purposes only, as permitted under the Aadhaar (Targeted Delivery of Financial and Other Subsidies, Benefits and Services) Act, 2016. The Aadhaar number is used for:
    Preventing duplicate registrations;
    Linking MSP payment to the correct bank account;
    Verification with UIDAI systems (backend — Sprint 2).
    Aadhaar numbers are stored in encrypted form and are not displayed in full on any public-facing screen.`,
  },
  {
    title: '4. Data Storage and Security',
    body: `All data collected through the e-Uparjan portal is stored on secure Government of Madhya Pradesh servers. The portal employs industry-standard security measures including data encryption at rest and in transit, access control and role-based permissions, and regular security audits. The Government of Madhya Pradesh is committed to protecting your personal information.`,
  },
  {
    title: '5. Data Sharing',
    body: `Farmer data collected through this portal may be shared with:
    Authorised Government of Madhya Pradesh officials for procurement operations;
    The Ministry of Agriculture & Farmers Welfare, Government of India for policy purposes;
    Food Corporation of India (FCI) or NAFED for procurement facilitation.
    Data is NOT shared with any private companies, NGOs, or foreign entities without explicit written permission from the data subject.`,
  },
  {
    title: '6. Data Retention',
    body: `Registration data is retained for a minimum of 7 years as required under Government record-keeping guidelines. Farmers may request correction of their data during the designated correction window announced each season. Requests for deletion or access to personal data can be made under the Right to Information Act, 2005.`,
  },
  {
    title: '7. Cookies and Technical Data',
    body: `The e-Uparjan portal uses only essential session cookies required for the functioning of the registration form. No tracking cookies, advertising cookies, or third-party analytics cookies are used. The portal logs IP addresses and access timestamps for security purposes only.`,
  },
  {
    title: '8. Your Rights',
    body: `As a registered user, you have the right to: request a copy of your personal data, request correction of inaccurate data during the correction window, lodge a complaint with the relevant authority if you believe your data has been misused. Contact euparjan@mp.gov.in for data-related requests.`,
  },
  {
    title: '9. Changes to This Policy',
    body: `The Government of Madhya Pradesh reserves the right to update this Privacy Policy at any time. Changes will be notified on this portal. Continued use of the portal after changes constitutes acceptance of the updated policy.`,
  },
];

export const PrivacyPage: React.FC = () => (
  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
    <div className="bg-gov-blue-800 text-white py-6">
      <div className="gov-container">
        <Breadcrumb items={[{ label: 'Privacy Policy' }]} className="text-gov-blue-200 mb-2" />
        <div className="flex items-center gap-3">
          <Shield size={22} className="text-gov-blue-200" aria-hidden="true" />
          <div>
            <h1 className="text-2xl font-bold">Privacy Policy</h1>
            <p className="text-gov-blue-200 text-sm mt-0.5">{PORTAL_NAME} — {GOVERNMENT_NAME}</p>
          </div>
        </div>
      </div>
    </div>
    <div className="gov-container py-10">
      <div className="max-w-3xl mx-auto">
        <Card padding="lg">
          <p className="text-xs text-gov-gray-500 mb-6 pb-4 border-b border-gov-gray-100">
            Last updated: October 2024 &nbsp;|&nbsp; Effective from: 1 November 2024
          </p>
          <p className="text-sm text-gov-gray-700 mb-6 leading-relaxed">
            The Government of Madhya Pradesh, Department of Agriculture &amp; Farmers Welfare, is
            committed to protecting the privacy of farmers who use the e-Uparjan portal. This
            policy explains how we collect, use, and protect your personal information.
          </p>
          <div className="space-y-6">
            {SECTIONS.map((s) => (
              <section key={s.title}>
                <h2 className="text-sm font-bold text-gov-blue-800 mb-2">{s.title}</h2>
                <p className="text-sm text-gov-gray-600 leading-relaxed whitespace-pre-line">{s.body}</p>
              </section>
            ))}
          </div>
          <div className="mt-8 pt-4 border-t border-gov-gray-100 text-xs text-gov-gray-400">
            For privacy-related queries: <a href="mailto:euparjan@mp.gov.in" className="text-gov-blue-500 hover:underline">euparjan@mp.gov.in</a>
          </div>
        </Card>
      </div>
    </div>
  </motion.div>
);
