// ============================================================
// e-Uparjan Sprint 3A — CentreLayout
// ============================================================

import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { CentreHeader }  from './CentreHeader';
import { CentreSidebar } from './CentreSidebar';
import { CENTRE_INFO }   from '@/data/centreDashboardMockData';

export const CentreLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="h-screen flex flex-col bg-gov-gray-50 overflow-hidden">
      <CentreHeader
        centreInfo={CENTRE_INFO}
        onMenuToggle={() => setSidebarOpen((o) => !o)}
        sidebarOpen={sidebarOpen}
      />
      <div className="flex flex-1 overflow-hidden">
        <CentreSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main id="centre-main" className="flex-1 overflow-y-auto bg-gov-gray-50" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
