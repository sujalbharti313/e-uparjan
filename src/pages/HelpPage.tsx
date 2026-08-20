// ============================================================
// e-Uparjan Sprint 1 — Help & Support Page
// ============================================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Phone,
  Mail,
  FileText,
  UserPlus,
  Wheat,
  MapPin,
  AlertCircle,
  Book,
} from 'lucide-react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Card } from '@/components/ui/Card';
import { Alert } from '@/components/ui/Alert';

// ─── FAQ Data ─────────────────────────────────────────────────

const FAQS = [
  {
    category: 'Registration',
    icon: UserPlus,
    items: [
      {
        q: 'Who is eligible to register on the e-Uparjan portal?',
        a: 'Any farmer residing in Madhya Pradesh who grows crops covered under the Minimum Support Price (MSP) scheme is eligible. The farmer must have an Aadhaar card linked to their mobile number.',
      },
      {
        q: 'What documents are required for Kisan Panjiyan?',
        a: 'You need: (1) Aadhaar Card (12-digit number), (2) Aadhaar-linked mobile number for OTP, (3) Land/Khasra records including Survey Number and land area, (4) Bank account number linked to Aadhaar for payment.',
      },
      {
        q: 'Can I register more than one crop?',
        a: 'Currently, each registration covers one primary crop. If you cultivate multiple crops, you may register separately for each eligible crop.',
      },
      {
        q: 'What is the minimum age requirement for registration?',
        a: 'The applicant must be at least 18 years of age as on the date of registration.',
      },
      {
        q: 'Can I edit my registration after submission?',
        a: 'Modifications to submitted registrations are only allowed during the correction window announced by the Government. Please check the latest notifications on the portal.',
      },
    ],
  },
  {
    category: 'Preferred Procurement Centers (New Feature)',
    icon: MapPin,
    items: [
      {
        q: 'What is the "Preferred Procurement Centers" feature?',
        a: 'This is a new feature introduced in the AI-enabled e-Uparjan platform. It allows you to select up to 5 procurement centers in order of priority. The AI scheduling system will use your preferences to allocate the best available center when the procurement season opens.',
      },
      {
        q: 'Is Preference 1 mandatory?',
        a: 'Yes. Preference 1 (Primary Choice) is mandatory. Preferences 2 through 5 are optional but recommended to improve your chances of getting an allocation close to your farm.',
      },
      {
        q: 'Can I select the same center for multiple preferences?',
        a: 'No. Each preference must be a unique procurement center. Duplicate selections are not allowed and the form will display an error if you try to select the same center twice.',
      },
      {
        q: 'How does the AI system use my preferences?',
        a: 'The AI Decision Support System attempts to allocate your Preference 1 center first. If Preference 1 is at full capacity, it tries Preference 2, and so on. Allocation also considers the operational schedule of each center and the total declared yield.',
      },
      {
        q: 'When will I know which center I am allocated to?',
        a: 'Allocation happens only after the Government of Madhya Pradesh officially announces the procurement season. You will receive an SMS notification on your registered mobile number with your allocated center name, address, and time slot.',
      },
    ],
  },
  {
    category: 'Login & Account',
    icon: HelpCircle,
    items: [
      {
        q: 'I forgot my password. How do I reset it?',
        a: 'Click the "Forgot Password / OTP" link on the login page. Enter your registered mobile number to receive an OTP. Use the OTP to set a new password.',
      },
      {
        q: 'My OTP is not arriving. What should I do?',
        a: 'Ensure your Aadhaar-linked mobile number is active and has network coverage. Wait 2 minutes and try resending. If the issue persists, contact the Kisan Helpline: 1800-180-1551.',
      },
      {
        q: 'Where can I find my Registration Number?',
        a: 'Your Registration Number (in the format EU-YYYY-XXXXXXXX) is displayed on the Registration Acknowledgement page after successful submission. Download or print the acknowledgement for reference.',
      },
    ],
  },
  {
    category: 'MSP & Procurement',
    icon: Wheat,
    items: [
      {
        q: 'What is Minimum Support Price (MSP)?',
        a: 'MSP is the price set by the Government of India at which it purchases crops directly from farmers. It ensures farmers receive a fair price for their produce regardless of market conditions.',
      },
      {
        q: 'Which crops are covered under MSP procurement through e-Uparjan?',
        a: 'Currently supported crops include: Wheat (Rabi), Paddy (Kharif), Soybean (Kharif), Gram/Chana (Rabi), Mustard (Rabi), Maize, Urad, Moong, Groundnut, and Sunflower. The list may be updated each season.',
      },
      {
        q: 'When does the procurement season open?',
        a: 'The Government of Madhya Pradesh announces the procurement season dates before each Rabi and Kharif season. Registrations submitted before the announcement will be considered for that season.',
      },
    ],
  },
];

// ─── FAQ Accordion Item ───────────────────────────────────────

const FAQItem: React.FC<{ q: string; a: string; itemKey: string }> = ({ q, a, itemKey }) => {
  const [open, setOpen] = useState(false);
  const id = `faq-${itemKey}`;

  return (
    <div className="border-b border-gov-gray-100 last:border-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-answer`}
        id={`${id}-question`}
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-3 py-3.5 text-left text-sm font-medium text-gov-gray-800 hover:text-gov-blue-700 transition-colors group"
      >
        <span className="flex-1 leading-snug">{q}</span>
        <span className="flex-shrink-0 mt-0.5 text-gov-gray-400 group-hover:text-gov-blue-600">
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </span>
      </button>
      {open && (
        <div
          id={`${id}-answer`}
          role="region"
          aria-labelledby={`${id}-question`}
          className="pb-4 text-sm text-gov-gray-600 leading-relaxed"
        >
          {a}
        </div>
      )}
    </div>
  );
};

// ─── Component ────────────────────────────────────────────────

export const HelpPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Banner */}
      <div className="bg-gov-blue-800 text-white py-6">
        <div className="gov-container">
          <Breadcrumb items={[{ label: 'Help & Support' }]} className="text-gov-blue-200 mb-2" />
          <div className="flex items-center gap-3">
            <Book size={24} className="text-gov-blue-200" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-bold">Help &amp; Support</h1>
              <p className="text-gov-blue-200 text-sm mt-0.5">
                e-Uparjan Portal — Frequently Asked Questions &amp; User Guide
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="gov-container py-10">
        <div className="max-w-4xl mx-auto space-y-8">

          {/* Helpline Banner */}
          <Alert variant="info">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <span className="font-semibold">Kisan Helpline (Toll Free):</span>
              <a href="tel:18001801551" className="font-bold text-blue-700 hover:underline flex items-center gap-1">
                <Phone size={14} aria-hidden="true" />
                1800-180-1551
              </a>
              <span className="text-blue-600">Mon – Sat, 9:00 AM – 6:00 PM</span>
              <a href="mailto:euparjan@mp.gov.in" className="text-blue-700 hover:underline flex items-center gap-1">
                <Mail size={14} aria-hidden="true" />
                euparjan@mp.gov.in
              </a>
            </div>
          </Alert>

          {/* Quick Guide */}
          <Card padding="md">
            <h2 className="gov-section-title flex items-center gap-2">
              <FileText size={17} aria-hidden="true" />
              Registration Quick Guide
            </h2>
            <ol className="space-y-3 mt-2">
              {[
                { step: '1', title: 'Gather Documents',         desc: 'Aadhaar card, land records (Khasra), and bank passbook.' },
                { step: '2', title: 'Start Registration',       desc: 'Click "New Farmer Registration" on the home page.' },
                { step: '3', title: 'Fill Personal Details',    desc: 'Enter your name, Aadhaar, mobile, and address details.' },
                { step: '4', title: 'Fill Land Details',        desc: 'Enter your Survey/Khasra number, land area, and ownership type.' },
                { step: '5', title: 'Fill Crop Details',        desc: 'Select your crop, season, area under cultivation, and expected yield.' },
                { step: '6', title: 'Select Procurement Centers', desc: 'Choose up to 5 preferred procurement centers in priority order. This is the new AI-enabled feature.' },
                { step: '7', title: 'Accept Declaration',       desc: 'Read and accept the declaration to confirm all information is correct.' },
                { step: '8', title: 'Download Acknowledgement', desc: 'Save or print the Registration Acknowledgement with your unique Registration ID.' },
              ].map((item) => (
                <li key={item.step} className="flex items-start gap-3 text-sm">
                  <span className="w-6 h-6 rounded-full bg-gov-blue-700 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <span className="font-semibold text-gov-gray-800">{item.title}: </span>
                    <span className="text-gov-gray-600">{item.desc}</span>
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          {/* FAQ Sections */}
          {FAQS.map((section) => (
            <Card key={section.category} padding="md">
              <h2 className="gov-section-title flex items-center gap-2">
                <section.icon size={17} aria-hidden="true" />
                {section.category}
              </h2>
              <div className="mt-1">
                {section.items.map((item, i) => (
                  <FAQItem
                    key={i}
                    itemKey={`${section.category}-${i}`}
                    q={item.q}
                    a={item.a}
                  />
                ))}
              </div>
            </Card>
          ))}

          {/* Didn't find answer */}
          <div className="bg-gov-gray-50 border border-gov-gray-200 rounded p-5 flex items-start gap-3">
            <AlertCircle size={18} className="text-gov-orange-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-gov-gray-800 mb-1">
                Didn't find your answer?
              </p>
              <p className="text-sm text-gov-gray-600">
                Call our Kisan Helpline at{' '}
                <a href="tel:18001801551" className="text-gov-blue-600 font-semibold hover:underline">
                  1800-180-1551
                </a>{' '}
                (Toll Free) or email{' '}
                <a href="mailto:euparjan@mp.gov.in" className="text-gov-blue-600 hover:underline">
                  euparjan@mp.gov.in
                </a>
                . Our support team is available Monday to Saturday, 9 AM to 6 PM.
              </p>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};
