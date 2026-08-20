// ============================================================
// e-Uparjan Sprint 2A — Admin Coming Soon Page
// Used for sidebar items not yet implemented
// ============================================================

import React from 'react';
import { Link } from 'react-router-dom';
import { Construction, LayoutDashboard, ChevronRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface AdminComingSoonPageProps {
  title:       string;
  description: string;
  sprint?:     string;
  icon?:       LucideIcon;
}

export const AdminComingSoonPage: React.FC<AdminComingSoonPageProps> = ({
  title,
  description,
  sprint = 'Sprint 2B',
  icon: Icon = Construction,
}) => {
  return (
    <div className="p-6 max-w-screen-2xl mx-auto">
      {/* Page title */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gov-blue-900">{title}</h1>
        <p className="text-sm text-gov-gray-500 mt-1">{description}</p>
      </div>

      {/* Coming soon card */}
      <div className="bg-white border border-gov-gray-200 shadow-sm max-w-lg">
        <div className="border-t-4 border-t-gov-blue-700 p-10 text-center">
          <div
            className="w-16 h-16 bg-gov-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"
            aria-hidden="true"
          >
            <Icon size={28} className="text-gov-blue-700" />
          </div>
          <h2 className="text-lg font-bold text-gov-blue-900 mb-2">{title}</h2>
          <p className="text-sm text-gov-gray-600 mb-1">{description}</p>
          <p className="text-xs text-gov-gray-400 mb-6">
            This module will be available in <span className="font-semibold text-gov-blue-600">{sprint}</span>.
          </p>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded text-xs text-amber-700">
            <Construction size={12} aria-hidden="true" />
            Under Development — {sprint}
          </div>

          <div className="mt-6">
            <Link
              to="/admin/dashboard"
              className="inline-flex items-center gap-1.5 text-sm text-gov-blue-600 hover:underline font-medium"
            >
              <LayoutDashboard size={14} aria-hidden="true" />
              Back to Dashboard
              <ChevronRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
