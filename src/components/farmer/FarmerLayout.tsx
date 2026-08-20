// ============================================================
// e-Uparjan Sprint 4 — FarmerLayout
// ============================================================

import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { FarmerHeader }  from './FarmerHeader';
import { FarmerSidebar } from './FarmerSidebar';
import { FARMER_PROFILE } from '@/data/farmerDashboardMockData';
import { FARMER_NOTIFICATIONS } from '@/data/farmerNotificationMockData';

export const FarmerLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const unread = FARMER_NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <div className="h-screen flex flex-col bg-gov-gray-50 overflow-hidden">
      <FarmerHeader
        profile={FARMER_PROFILE}
        unreadCount={unread}
        onMenuToggle={() => setSidebarOpen((o) => !o)}
        sidebarOpen={sidebarOpen}
      />
      <div className="flex flex-1 overflow-hidden">
        <FarmerSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          unreadCount={unread}
        />
        <main id="farmer-main" className="flex-1 overflow-y-auto bg-gov-gray-50" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
