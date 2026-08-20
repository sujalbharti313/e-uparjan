// ============================================================
// e-Uparjan Sprint 1 — 404 Not Found Page
// ============================================================

import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="gov-container py-20 text-center">
      <div className="max-w-md mx-auto">
        <AlertCircle size={48} className="text-gov-gray-300 mx-auto mb-4" aria-hidden="true" />
        <h1 className="text-4xl font-bold text-gov-gray-600 mb-2">404</h1>
        <h2 className="text-xl font-semibold text-gov-gray-700 mb-3">Page Not Found</h2>
        <p className="text-gov-gray-500 text-sm mb-8">
          The page you are looking for does not exist or has been moved.
          Please return to the home page.
        </p>
        <Link to="/">
          <Button variant="primary" size="lg" icon={<Home size={18} />}>
            Return to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};
