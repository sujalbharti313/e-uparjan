// ============================================================
// e-Uparjan Sprint 3B/3C — CentreSidebar (updated)
// ============================================================

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard, Users, List, Ticket,
  ShoppingCart, BarChart2, Bell, User, LogOut, ChevronRight, X,
} from 'lucide-react';
import { cn } from '@/utils/helpers';

interface SidebarItem { id: string; label: string; icon: LucideIcon; path: string; active: boolean; }

const NAV_ITEMS: SidebarItem[] = [
  { id: 'dashboard',    label: 'Dashboard',       icon: LayoutDashboard, path: '/centre/dashboard',    active: true  },
  { id: 'farmers',      label: "Today's Farmers",  icon: Users,           path: '/centre/farmers',      active: true  },
  { id: 'queue',        label: 'Queue',            icon: List,            path: '/centre/queue',        active: true  },
  { id: 'tokens',       label: 'Tokens',           icon: Ticket,          path: '/centre/tokens',       active: true  },
  { id: 'procurement',  label: 'Procurement',      icon: ShoppingCart,    path: '/centre/procurement',  active: true  },
  { id: 'reports',      label: 'Reports',          icon: BarChart2,       path: '/centre/reports',      active: true  },
  { id: 'notifications',label: 'Notifications',    icon: Bell,            path: '/centre/notifications', active: false },
  { id: 'profile',      label: 'Profile',          icon: User,            path: '/centre/profile',      active: false },
];

interface CentreSidebarProps { isOpen: boolean; onClose: () => void; }

export const CentreSidebar: React.FC<CentreSidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {isOpen && <div className="lg:hidden fixed inset-0 bg-black/40 z-30" onClick={onClose} aria-hidden="true" />}

      <aside id="centre-sidebar" aria-label="Centre navigation"
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-40 lg:z-auto flex flex-col w-60 bg-gov-blue-800 text-white',
          'border-r border-gov-blue-700 flex-shrink-0 transition-transform duration-200 lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}>

        {/* Title */}
        <div className="flex items-center justify-between px-4 py-3 bg-gov-blue-900 border-b border-gov-blue-700 flex-shrink-0">
          <div>
            <p className="text-[10px] text-gov-blue-300 uppercase tracking-wider leading-none">Centre Panel</p>
            <p className="text-xs font-bold text-white mt-0.5">e-Uparjan — Sprint 3B</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close sidebar"
            className="lg:hidden p-1 rounded text-gov-blue-300 hover:text-white hover:bg-gov-blue-700 transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3" aria-label="Centre navigation">
          <ul role="list">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              const Icon   = item.icon;
              return (
                <li key={item.id}>
                  {item.active ? (
                    <Link to={item.path} onClick={onClose}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex items-center gap-3 px-4 py-2.5 text-sm font-medium border-l-4 group transition-colors',
                        active
                          ? 'bg-gov-blue-700 border-gov-green-400 text-white'
                          : 'border-transparent text-gov-blue-200 hover:bg-gov-blue-700 hover:text-white hover:border-gov-blue-400'
                      )}>
                      <Icon size={17} className={cn('flex-shrink-0',
                        active ? 'text-gov-green-400' : 'text-gov-blue-300 group-hover:text-white')}
                        aria-hidden="true" />
                      <span className="flex-1 truncate">{item.label}</span>
                      {active && <ChevronRight size={13} className="text-gov-green-400 flex-shrink-0" aria-hidden="true" />}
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
              <Link to="/center-login"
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
            Sprint 3B+3C — Queue, Tokens &amp; Procurement<br />
            <span className="text-gov-blue-500">Sprint 3D: Reports &amp; Analytics</span>
          </p>
        </div>
      </aside>
    </>
  );
};
