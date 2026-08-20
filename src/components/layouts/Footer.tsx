// ============================================================
// e-Uparjan Sprint 1 — Footer Component
// Government Portal Style
// ============================================================

import React from 'react';
import { Link } from 'react-router-dom';
import { Wheat, Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { PORTAL_NAME, GOVERNMENT_NAME, DEPARTMENT_NAME, COPYRIGHT_YEAR } from '@/constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gov-blue-900 text-white" role="contentinfo">
      {/* Main footer content */}
      <div className="gov-container py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1 — Portal Identity */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-gov-orange-400 rounded-full flex items-center justify-center" aria-hidden="true">
                <Wheat size={16} className="text-white" />
              </div>
              <span className="font-bold text-white text-sm">{PORTAL_NAME}</span>
            </div>
            <p className="text-gov-blue-200 text-xs leading-relaxed">
              {DEPARTMENT_NAME},<br />
              {GOVERNMENT_NAME}.<br />
              An initiative for farmer empowerment through digital transformation.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider border-b border-gov-blue-700 pb-1.5">
              Quick Links
            </h3>
            <ul className="space-y-1.5 text-sm">
              {[
                { label: 'Farmer Registration', path: '/register' },
                { label: 'Farmer Login',         path: '/login' },
                { label: 'Government Login',     path: '/gov-login' },
                { label: 'Help & Support',       path: '/help' },
                { label: 'Contact Us',           path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gov-blue-200 hover:text-white transition-colors hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Legal */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider border-b border-gov-blue-700 pb-1.5">
              Legal &amp; Policies
            </h3>
            <ul className="space-y-1.5 text-sm">
              {[
                { label: 'Privacy Policy',        path: '/privacy' },
                { label: 'Terms of Service',      path: '/terms' },
                { label: 'Disclaimer',            path: '/disclaimer' },
                { label: 'Accessibility Statement', path: '/accessibility' },
                { label: 'RTI',                   path: '/rti', external: true },
              ].map((link) => (
                <li key={link.path}>
                  {link.external ? (
                    <a
                      href={link.path}
                      className="text-gov-blue-200 hover:text-white transition-colors hover:underline inline-flex items-center gap-1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                      <ExternalLink size={10} aria-label="(opens in new tab)" />
                    </a>
                  ) : (
                    <Link
                      to={link.path}
                      className="text-gov-blue-200 hover:text-white transition-colors hover:underline"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider border-b border-gov-blue-700 pb-1.5">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-gov-blue-200">
                <MapPin size={14} className="mt-0.5 flex-shrink-0 text-gov-orange-400" aria-hidden="true" />
                <span className="text-xs leading-relaxed">
                  Kisan Bhavan, Arera Hills,<br />
                  Bhopal – 462 011,<br />
                  Madhya Pradesh
                </span>
              </li>
              <li className="flex items-center gap-2 text-gov-blue-200">
                <Phone size={14} className="flex-shrink-0 text-gov-orange-400" aria-hidden="true" />
                <a
                  href="tel:18001801551"
                  className="text-xs hover:text-white hover:underline"
                >
                  1800-180-1551 (Toll Free)
                </a>
              </li>
              <li className="flex items-center gap-2 text-gov-blue-200">
                <Mail size={14} className="flex-shrink-0 text-gov-orange-400" aria-hidden="true" />
                <a
                  href="mailto:euparjan@mp.gov.in"
                  className="text-xs hover:text-white hover:underline"
                >
                  euparjan@mp.gov.in
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="bg-gov-blue-900 border-t-2 border-gov-blue-700">
        <div className="gov-container py-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gov-blue-300">
            <p>
              © {COPYRIGHT_YEAR} {GOVERNMENT_NAME}. All Rights Reserved.
            </p>
            <p className="text-center">
              Best viewed in Chrome, Firefox, or Edge at 1024×768 resolution or higher.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
