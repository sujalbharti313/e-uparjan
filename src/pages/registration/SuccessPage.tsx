// ============================================================
// e-Uparjan Sprint 1 — Registration Success Page
// ============================================================

import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  Download,
  Home,
  Printer,
  Copy,
  Share2,
  Clock,
  Info,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Alert } from '@/components/ui/Alert';
import { Badge } from '@/components/ui/Badge';
import { PORTAL_NAME, GOVERNMENT_NAME, DEPARTMENT_NAME } from '@/constants';
import type { RegistrationResult } from '@/types';

export const SuccessPage: React.FC = () => {
  const location = useLocation();
  const navigate  = useNavigate();

  const result = location.state as RegistrationResult | null;

  // Redirect if no result (direct URL access)
  useEffect(() => {
    if (!result?.registrationId) {
      navigate('/register');
    }
  }, [result, navigate]);

  if (!result?.registrationId) return null;

  const handleCopyId = () => {
    navigator.clipboard.writeText(result.registrationId).catch(() => {
      // Fallback for environments without clipboard API
      const el = document.createElement('input');
      el.value = result.registrationId;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35 }}
      className="gov-container py-10"
    >
      <div className="max-w-2xl mx-auto">
        {/* Success Indicator */}
        <div className="text-center mb-8">
          <div
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gov-green-100 border-4 border-gov-green-300 mb-4"
            aria-hidden="true"
          >
            <CheckCircle size={40} className="text-gov-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gov-green-700 mb-1">
            Registration Successful!
          </h1>
          <p className="text-gov-gray-500 text-sm">
            Your Kisan Panjiyan has been submitted successfully.
          </p>
        </div>

        {/* Registration Card (Printable) */}
        <div
          id="acknowledgement-card"
          className="bg-white border border-gov-gray-200 shadow-sm p-8 border-t-4 border-t-gov-green-600 mb-5"
        >
          {/* Portal Header */}
          <div className="text-center border-b border-gov-gray-200 pb-4 mb-4">
            <p className="text-xs text-gov-gray-400 uppercase tracking-wider">
              {GOVERNMENT_NAME}
            </p>
            <h2 className="text-lg font-bold text-gov-blue-900">{PORTAL_NAME}</h2>
            <p className="text-xs text-gov-gray-500">{DEPARTMENT_NAME}</p>
            <Badge variant="green" className="mt-2">Registration Acknowledgement</Badge>
          </div>

          {/* Registration ID — Prominent */}
          <div className="bg-gov-blue-50 border border-gov-blue-200 rounded p-4 mb-4 text-center">
            <p className="text-xs text-gov-blue-500 uppercase font-semibold tracking-wider mb-1">
              Registration ID
            </p>
            <div className="flex items-center justify-center gap-3">
              <span className="text-2xl font-bold font-mono text-gov-blue-800 tracking-wider">
                {result.registrationId}
              </span>
              <button
                type="button"
                onClick={handleCopyId}
                className="p-1.5 rounded text-gov-blue-500 hover:text-gov-blue-700 hover:bg-gov-blue-100 transition-colors"
                aria-label="Copy registration ID"
                title="Copy Registration ID"
              >
                <Copy size={16} />
              </button>
            </div>
            <p className="text-xs text-gov-blue-400 mt-1">
              Keep this ID for all future references
            </p>
          </div>

          {/* Details Table */}
          <div className="space-y-0">
            {[
              { label: 'Farmer Name',     value: result.farmerName },
              { label: 'District',        value: result.district },
              { label: 'Submitted On',    value: result.submittedAt },
              { label: 'Status',          value: 'Pending Government Season Announcement' },
            ].map((row) => (
              <div
                key={row.label}
                className="flex py-2.5 border-b border-gov-gray-100 last:border-0"
              >
                <span className="text-sm text-gov-gray-500 w-44 flex-shrink-0">
                  {row.label}:
                </span>
                <span className="text-sm font-medium text-gov-gray-800 flex-1">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* What Happens Next */}
        <Card padding="md" className="mb-5">
          <h3 className="text-sm font-semibold text-gov-blue-800 mb-3 flex items-center gap-2">
            <Clock size={16} className="text-gov-blue-600" aria-hidden="true" />
            What Happens Next?
          </h3>
          <ol className="space-y-2.5">
            {[
              {
                step: '01',
                text: 'Your registration has been recorded. No further action is required at this stage.',
              },
              {
                step: '02',
                text: 'The Government of Madhya Pradesh will announce the procurement season opening date.',
              },
              {
                step: '03',
                text: 'The AI Decision Support System will process your registration and allocate your preferred procurement center based on capacity.',
              },
              {
                step: '04',
                text: 'You will receive an SMS on your registered mobile number with your allocated center and time slot.',
              },
              {
                step: '05',
                text: 'Visit the allocated center on the assigned date with your crop and this acknowledgement.',
              },
            ].map((item) => (
              <li key={item.step} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-gov-blue-700 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {item.step}
                </span>
                <p className="text-sm text-gov-gray-600 leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ol>
        </Card>

        {/* AI System Notice */}
        <Alert variant="info" className="mb-6">
          <div className="flex items-start gap-2">
            <Info size={14} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold mb-0.5">AI Decision Support System</p>
              <p className="text-xs">
                Your preferred procurement center selections have been recorded. The AI-based
                scheduling system will attempt to allocate your highest-ranked preferred center
                based on operational availability and declared capacity. Allocation decisions
                are final and subject to Government policy.
              </p>
            </div>
          </div>
        </Alert>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 no-print">
          <Button
            variant="primary"
            size="lg"
            icon={<Download size={18} />}
            onClick={handlePrint}
            className="flex-1"
          >
            Download Acknowledgement
          </Button>
          <Button
            variant="outline"
            size="lg"
            icon={<Printer size={18} />}
            onClick={handlePrint}
            className="flex-1"
          >
            Print
          </Button>
          <Button
            variant="secondary"
            size="lg"
            icon={<Share2 size={18} />}
            onClick={handleCopyId}
            className="flex-1"
          >
            Share ID
          </Button>
        </div>

        <div className="text-center mt-5">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-gov-blue-600 hover:underline font-medium"
          >
            <Home size={16} aria-hidden="true" />
            Return to Home Page
          </Link>
        </div>

        {/* Official Footer Note */}
        <div className="mt-6 pt-4 border-t border-gov-gray-200 text-center">
          <p className="text-xs text-gov-gray-400">
            This is a computer-generated acknowledgement and does not require a physical signature.
            For support, contact:{' '}
            <a href="tel:18001801551" className="text-gov-blue-500 hover:underline">
              1800-180-1551
            </a>{' '}
            or{' '}
            <a href="mailto:euparjan@mp.gov.in" className="text-gov-blue-500 hover:underline">
              euparjan@mp.gov.in
            </a>
          </p>
        </div>
      </div>
    </motion.div>
  );
};
