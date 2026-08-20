// ============================================================
// e-Uparjan Sprint 4 — FarmerSidebar
// ============================================================

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard, FileText, MapPin, CalendarDays,
  Ticket, ShoppingCart, Bell, HelpCircle, LogOut, ChevronRight, X,
} from 'lucide-react';
import { cn } from '@/utils/helpers';

interface NavItem { id: string; label: string; icon: LucideIcon; path: string; active: boolean; }

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard',    label: 'Dashboard',              icon: LayoutDashboard, path: '/farmer/dashboard',      active: true },
  { id: 'registration', label: 'My Registration',        icon: FileText,        path: '/farmer/registration',   active: true },
  { id: 'centres',      label: 'My Preferred Centres',   icon: MapPin,          path: '/farmer/centres',        active: true },
  { id: 'schedule',     label: 'My Procurement Schedule',icon: CalendarDays,    path: '/farmer/schedule',       active: true },
  { id: 'token',        label: 'My Token',               icon: Ticket,          path: '/farmer/token',          active: true },
  { id: 'procurement',  label: 'Procurement Status',     icon: ShoppingCart,    path: '/farmer/procurement',    active: true },
  { id: 'notifications',label: 'Notifications',          icon: Bell,            path: '/farmer/notifications',  active: true },
  { id: 'help',         label: 'Help & Support',         icon: HelpCircle,      path: '/farmer/help',           active: true },
];

interface Props { isOpen: boolean; onClose: () => void; unreadCount?: number; }

export const FarmerSidebar: React.FC<Props> = ({ isOpen, onClose, unreadCount = 0 }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {isOpen && <div className="lg:hidden fixed inset-0 bg-black/40 z-30" onClick={onClose} aria-hidden="true" />}

      <aside id="farmer-sidebar" aria-label="Farmer navigation"
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-40 lg:z-auto flex flex-col w-64 bg-gov-blue-800 text-white',
          'border-r border-gov-blue-700 flex-shrink-0 transition-transform duration-200 lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}>

        <div className="flex items-center justify-between px-4 py-3 bg-gov-blue-900 border-b border-gov-blue-700 flex-shrink-0">
          <div>
            <p className="text-[10px] text-gov-blue-300 uppercase tracking-wider leading-none">Farmer Portal</p>
            <p className="text-xs font-bold text-white mt-0.5">e-Uparjan — Sprint 4</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close menu"
            className="lg:hidden p-1 rounded text-gov-blue-300 hover:text-white hover:bg-gov-blue-700">
            <X size={16} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3" aria-label="Farmer navigation">
          <ul role="list">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              const Icon   = item.icon;
              return (
                <li key={item.id}>
                  <Link to={item.path} onClick={onClose} aria-current={active ? 'page' : undefined}
                    className={cn('flex items-center gap-3 px-4 py-2.5 text-sm font-medium border-l-4 group transition-colors',
                      active ? 'bg-gov-blue-700 border-gov-orange-400 text-white'
                             : 'border-transparent text-gov-blue-200 hover:bg-gov-blue-700 hover:text-white hover:border-gov-blue-400')}>
                    <Icon size={17} className={cn('flex-shrink-0', active ? 'text-gov-orange-400' : 'text-gov-blue-300 group-hover:text-white')} aria-hidden="true" />
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.id === 'notifications' && unreadCount > 0 && (
                      <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded-full font-bold flex-shrink-0">{unreadCount}</span>
                    )}
                    {active && <ChevronRight size={13} className="text-gov-orange-400 flex-shrink-0" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-gov-blue-700 mx-4 my-3" role="separator" />
          <ul role="list">
            <li>
              <Link to="/login" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium border-l-4 border-transparent text-gov-blue-300 hover:bg-red-900/30 hover:text-red-300 hover:border-red-500 transition-colors">
                <LogOut size={17} className="flex-shrink-0" aria-hidden="true" />Logout
              </Link>
            </li>
          </ul>
        </nav>

        <div className="px-4 py-3 border-t border-gov-blue-700 bg-gov-blue-900 flex-shrink-0">
          <p className="text-[10px] text-gov-blue-400 leading-relaxed">
            Sprint 4 — Farmer Dashboard<br />
            <span className="text-gov-blue-500">e-Uparjan, Rabi 2025–26</span>
          </p>
        </div>
      </aside>
    </>
  );
};
