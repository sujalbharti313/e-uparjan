// ============================================================
// e-Uparjan Sprint 2A — Admin Layout
// Shell layout for the Government Administrator module
// No Navbar/Footer — has its own Header + Sidebar
// ============================================================

import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AdminHeader }  from './AdminHeader';
import { AdminSidebar } from './AdminSidebar';

export const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gov-gray-50 overflow-hidden">
      {/* Top header — full width */}
      <AdminHeader
        onMenuToggle={() => setSidebarOpen((o) => !o)}
        sidebarOpen={sidebarOpen}
      />

      {/* Body: sidebar + main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <AdminSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main scrollable content */}
        <main
          id="admin-main"
          className="flex-1 overflow-y-auto bg-gov-gray-50"
          tabIndex={-1}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};
