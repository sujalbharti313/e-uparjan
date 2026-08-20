// ============================================================
// e-Uparjan Sprint 3A — CentreHeader
// Procurement Centre top bar
// ============================================================

import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Wheat, Bell, ChevronDown, User, LogOut, Menu } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';
import type { CentreInfo } from '@/data/centreDashboardMockData';

interface CentreHeaderProps {
  centreInfo:   CentreInfo;
  onMenuToggle: () => void;
  sidebarOpen:  boolean;
}

export const CentreHeader: React.FC<CentreHeaderProps> = ({
  centreInfo, onMenuToggle, sidebarOpen,
}) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header
      className="bg-gov-blue-900 text-white border-b border-gov-blue-700 h-16 flex items-center px-4 gap-4 flex-shrink-0 z-30 shadow-md"
      role="banner"
    >
      {/* Skip link */}
      <a href="#centre-main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-1.5 focus:bg-white focus:text-gov-blue-800 focus:text-sm focus:font-semibold focus:rounded">
        Skip to main content
      </a>

      {/* Hamburger */}
      <button type="button" onClick={onMenuToggle}
        aria-expanded={sidebarOpen} aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
        aria-controls="centre-sidebar"
        className="lg:hidden p-1.5 rounded text-gov-blue-200 hover:text-white hover:bg-gov-blue-700 transition-colors flex-shrink-0">
        <Menu size={20} />
      </button>

      {/* Portal identity */}
      <Link to="/centre/dashboard" className="flex items-center gap-2.5 group flex-shrink-0"
        aria-label="Procurement Centre Dashboard">
        <div className="w-8 h-8 bg-gov-green-600 rounded-full flex items-center justify-center group-hover:bg-gov-green-700 transition-colors" aria-hidden="true">
          <Wheat size={16} className="text-white" />
        </div>
        <div className="hidden sm:block">
          <p className="text-[10px] text-gov-blue-300 leading-tight uppercase tracking-wider">{GOVERNMENT_NAME}</p>
          <p className="text-sm font-bold text-white leading-tight">{PORTAL_NAME}</p>
        </div>
      </Link>

      {/* Module badge */}
      <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-gov-green-600 rounded text-xs font-semibold text-white flex-shrink-0">
        Procurement Centre Operations
      </div>

      {/* Centre identity (desktop) */}
      <div className="hidden lg:flex flex-col flex-1 min-w-0 mx-2">
        <p className="text-xs font-bold text-white truncate">{centreInfo.centreName}</p>
        <p className="text-[10px] text-gov-blue-300 truncate">
          ID: {centreInfo.centreId} &nbsp;|&nbsp; {centreInfo.district}, {centreInfo.tehsil}
        </p>
      </div>

      <div className="flex-1 lg:hidden" />

      {/* Right controls */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <button type="button" aria-label="Notifications"
          className="relative p-2 rounded text-gov-blue-200 hover:text-white hover:bg-gov-blue-700 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gov-orange-400 rounded-full" aria-hidden="true" />
        </button>

        <div className="relative" ref={profileRef}>
          <button type="button" onClick={() => setProfileOpen(!profileOpen)}
            aria-expanded={profileOpen} aria-haspopup="menu"
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded border transition-colors text-sm',
              profileOpen
                ? 'bg-gov-blue-700 border-gov-blue-500 text-white'
                : 'border-gov-blue-700 text-gov-blue-100 hover:bg-gov-blue-700 hover:text-white'
            )}>
            <div className="w-6 h-6 bg-gov-green-600 rounded-full flex items-center justify-center" aria-hidden="true">
              <User size={13} className="text-white" />
            </div>
            <span className="hidden sm:block font-medium">{centreInfo.operatorName.split(' ')[0]}</span>
            <ChevronDown size={13} className={cn('transition-transform duration-200', profileOpen && 'rotate-180')} aria-hidden="true" />
          </button>

          {profileOpen && (
            <div role="menu" aria-label="Operator menu"
              className="absolute right-0 top-full mt-1 bg-white border border-gov-gray-200 shadow-lg rounded min-w-[210px] py-1 z-50">
              <div className="px-4 py-3 border-b border-gov-gray-100">
                <p className="text-sm font-semibold text-gov-gray-800">{centreInfo.operatorName}</p>
                <p className="text-xs text-gov-gray-500 mt-0.5">Centre Operator</p>
                <p className="text-xs text-gov-blue-600 mt-0.5">ID: {centreInfo.operatorId}</p>
              </div>
              <div className="border-t border-gov-gray-100 mt-1">
                <Link to="/center-login" role="menuitem" onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                  <LogOut size={15} aria-hidden="true" />
                  Logout
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
