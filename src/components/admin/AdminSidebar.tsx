// ============================================================
// e-Uparjan Sprint 2A/2B — Admin Sidebar
// ============================================================

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard, Calendar, Users, Building2,
  Clock, CalendarCheck, Ticket, BarChart2, Bell, Settings, LogOut, ChevronRight, X,
} from 'lucide-react';
import { cn } from '@/utils/helpers';

interface SidebarItem {
  id:      string;
  label:   string;
  icon:    LucideIcon;
  path:    string;
  active:  boolean;
  badge?:  string;
}

const NAV_ITEMS: SidebarItem[] = [
  { id: 'dashboard',    label: 'Dashboard',           icon: LayoutDashboard, path: '/admin/dashboard',    active: true  },
  { id: 'season',       label: 'Procurement Season',  icon: Calendar,        path: '/admin/season',       active: false },
  { id: 'farmers',      label: 'Farmers',             icon: Users,           path: '/admin/farmers',      active: false, badge: '12,450' },
  { id: 'centres',      label: 'Procurement Centres', icon: Building2,       path: '/admin/centres',      active: false },
  { id: 'scheduling',   label: 'Scheduling',          icon: Clock,           path: '/admin/scheduling',   active: true  },
  { id: 'schedule',     label: 'Schedule',            icon: CalendarCheck,   path: '/admin/schedule',     active: true  },
  { id: 'tokens',       label: 'Token Monitoring',    icon: Ticket,          path: '/admin/tokens',       active: true  },
  { id: 'reports',      label: 'Reports',             icon: BarChart2,       path: '/admin/reports',      active: false },
  { id: 'notifications',label: 'Notifications',       icon: Bell,            path: '/admin/notifications', active: false },
  { id: 'settings',     label: 'Settings',            icon: Settings,        path: '/admin/settings',     active: false },
];

interface AdminSidebarProps { isOpen: boolean; onClose: () => void; }

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {isOpen && <div className="lg:hidden fixed inset-0 bg-black/40 z-30" onClick={onClose} aria-hidden="true" />}

      <aside id="admin-sidebar" aria-label="Administrator navigation"
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-40 lg:z-auto flex flex-col w-64 bg-gov-blue-800 text-white',
          'border-r border-gov-blue-700 flex-shrink-0 transition-transform duration-200 lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}>

        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-gov-blue-900 border-b border-gov-blue-700 flex-shrink-0">
          <div>
            <p className="text-[10px] text-gov-blue-300 uppercase tracking-wider leading-none">Admin Panel</p>
            <p className="text-xs font-bold text-white mt-0.5">e-Uparjan — Sprint 2B</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close sidebar"
            className="lg:hidden p-1 rounded text-gov-blue-300 hover:text-white hover:bg-gov-blue-700 transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-3" aria-label="Admin navigation">
          <ul role="list">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              const Icon   = item.icon;
              return (
                <li key={item.id}>
                  {item.active ? (
                    <Link to={item.path} onClick={onClose} aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex items-center gap-3 px-4 py-2.5 text-sm font-medium border-l-4 group transition-colors',
                        active
                          ? 'bg-gov-blue-700 border-gov-orange-400 text-white'
                          : 'border-transparent text-gov-blue-200 hover:bg-gov-blue-700 hover:text-white hover:border-gov-blue-400'
                      )}>
                      <Icon size={17} className={cn('flex-shrink-0', active ? 'text-gov-orange-400' : 'text-gov-blue-300 group-hover:text-white')} aria-hidden="true" />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge && <span className="text-[10px] bg-gov-blue-600 text-gov-blue-100 px-1.5 py-0.5 rounded font-medium flex-shrink-0">{item.badge}</span>}
                      {active && <ChevronRight size={13} className="text-gov-orange-400 flex-shrink-0" aria-hidden="true" />}
                    </Link>
                  ) : (
                    <div className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium border-l-4 border-transparent text-gov-blue-500 opacity-60 cursor-not-allowed"
                      title="Coming in next sprint" aria-disabled="true">
                      <Icon size={17} className="flex-shrink-0 text-gov-blue-500" aria-hidden="true" />
                      <span className="flex-1 truncate">{item.label}</span>
                      <span className="text-[9px] text-gov-blue-500 bg-gov-blue-900 px-1 py-0.5 rounded flex-shrink-0">Soon</span>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="border-t border-gov-blue-700 mx-4 my-3" role="separator" />
          <ul role="list">
            <li>
              <Link to="/gov-login"
                className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium border-l-4 border-transparent text-gov-blue-300 hover:bg-red-900/30 hover:text-red-300 hover:border-red-500 transition-colors">
                <LogOut size={17} className="flex-shrink-0" aria-hidden="true" />
                Logout
              </Link>
            </li>
          </ul>
        </nav>

        {/* Sprint label */}
        <div className="px-4 py-3 border-t border-gov-blue-700 bg-gov-blue-900 flex-shrink-0">
          <p className="text-[10px] text-gov-blue-400 leading-relaxed">
            Sprint 2B — Scheduling &amp; Decision Support<br />
            <span className="text-gov-blue-500">Sprint 2C: Backend &amp; AI Engine</span>
          </p>
        </div>
      </aside>
    </>
  );
};
