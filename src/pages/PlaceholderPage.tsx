// ============================================================
// e-Uparjan Sprint 1 — Placeholder Page
// For pages not yet implemented (Government Login, Help, Contact, etc.)
// ============================================================

import React from 'react';
import { Link } from 'react-router-dom';
import { Construction, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

interface PlaceholderPageProps {
  title:    string;
  subtitle?: string;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  title,
  subtitle,
}) => {
  return (
    <div>
      <div className="bg-gov-blue-800 text-white py-6">
        <div className="gov-container">
          <Breadcrumb items={[{ label: title }]} className="text-gov-blue-200 mb-2" />
          <h1 className="text-2xl font-bold">{title}</h1>
          {subtitle && <p className="text-gov-blue-200 text-sm mt-1">{subtitle}</p>}
        </div>
      </div>
      <div className="gov-container py-20 text-center">
        <div className="max-w-md mx-auto">
          <Construction size={48} className="text-gov-gray-300 mx-auto mb-4" aria-hidden="true" />
          <h2 className="text-xl font-semibold text-gov-gray-700 mb-2">{title}</h2>
          <p className="text-gov-gray-500 text-sm mb-6">
            This section is under development and will be available in a future sprint.
          </p>
          <Link to="/">
            <Button variant="outline" icon={<Home size={16} />}>
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
