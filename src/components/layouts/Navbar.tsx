// ============================================================
// e-Uparjan Sprint 1 — Navbar / Header Component
// Government Portal Style — Accessibility First
// ============================================================

import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Wheat, Globe, ChevronDown } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { PORTAL_NAME, GOVERNMENT_NAME } from '@/constants';

// ─── Nav structure ─────────────────────────────────────────────

const PRIMARY_LINKS = [
  { label: 'Home',                path: '/' },
  { label: 'Farmer Registration', path: '/register' },
  { label: 'Farmer Login',        path: '/login' },
];

const PORTAL_LINKS = [
  { label: 'Government Login',         path: '/gov-login' },
  { label: 'Procurement Centre Login', path: '/center-login' },
];

const UTIL_LINKS = [
  { label: 'Help',    path: '/help' },
  { label: 'Contact', path: '/contact' },
];

const ALL_NAV = [...PRIMARY_LINKS, ...UTIL_LINKS];

// ─── Component ─────────────────────────────────────────────────

export const Navbar: React.FC = () => {
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const location    = useLocation();

  const isActive = (path: string) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  return (
    <header className="bg-gov-blue-800 text-white shadow-md" role="banner">

      {/* ── Skip to content (accessibility) ── */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-gov-blue-800 focus:font-semibold focus:rounded focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* ── Top identity bar ── */}
      <div className="bg-gov-blue-900 border-b border-gov-blue-700">
        <div className="gov-container">
          <div className="flex items-center justify-between py-2.5">

            {/* Branding */}
            <Link to="/" className="flex items-center gap-3 group" aria-label="e-Uparjan Portal Home">
              <div
                className="w-10 h-10 bg-gov-orange-400 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-gov-orange-500 transition-colors"
                aria-hidden="true"
              >
                <Wheat size={20} className="text-white" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-gov-blue-200 leading-tight tracking-wide uppercase">
                  {GOVERNMENT_NAME}
                </p>
                <p className="text-base font-bold text-white leading-tight tracking-wide">
                  {PORTAL_NAME}
                </p>
              </div>
            </Link>

            {/* Right side — tagline + language hint */}
            <div className="hidden md:flex items-center gap-2 text-gov-blue-300 text-xs">
              <Globe size={12} aria-hidden="true" />
              <span>AI-Enabled Procurement Decision Support System</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Primary navigation bar ── */}
      <nav aria-label="Main navigation" className="bg-gov-blue-700 border-b border-gov-blue-600">
        <div className="gov-container">
          <div className="flex items-center justify-between">

            {/* Desktop links */}
            <ul className="hidden lg:flex items-center h-full" role="list">

              {/* Primary links */}
              {ALL_NAV.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={cn(
                      'block px-4 py-3 text-sm font-medium transition-colors border-b-2',
                      isActive(item.path)
                        ? 'text-white bg-gov-blue-600 border-gov-orange-400'
                        : 'text-gov-blue-100 hover:text-white hover:bg-gov-blue-600 border-transparent'
                    )}
                    aria-current={isActive(item.path) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

              {/* Official Portals dropdown */}
              <li ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="menu"
                  className={cn(
                    'flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition-colors border-b-2 h-full',
                    PORTAL_LINKS.some((p) => isActive(p.path))
                      ? 'text-white bg-gov-blue-600 border-gov-orange-400'
                      : 'text-gov-blue-100 hover:text-white hover:bg-gov-blue-600 border-transparent'
                  )}
                >
                  Official Portals
                  <ChevronDown
                    size={13}
                    className={cn('transition-transform duration-200', dropdownOpen && 'rotate-180')}
                    aria-hidden="true"
                  />
                </button>

                {/* Dropdown menu */}
                {dropdownOpen && (
                  <ul
                    role="menu"
                    aria-label="Official portals menu"
                    className="absolute top-full left-0 bg-white border border-gov-gray-200 shadow-lg z-50 min-w-[220px] py-1"
                  >
                    {PORTAL_LINKS.map((link) => (
                      <li key={link.path} role="none">
                        <Link
                          to={link.path}
                          role="menuitem"
                          className="block px-4 py-2.5 text-sm text-gov-gray-700 hover:bg-gov-blue-50 hover:text-gov-blue-800 transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </ul>

            {/* Portal tagline (desktop right side) */}
            <p className="hidden xl:block text-xs text-gov-blue-300 py-3 italic pr-1">
              Kisan Panjiyan &amp; MSP Procurement
            </p>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="lg:hidden p-3 text-gov-blue-100 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileOpen && (
            <div
              id="mobile-nav-menu"
              className="lg:hidden border-t border-gov-blue-600 pb-2"
            >
              <ul role="list">
                {ALL_NAV.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={cn(
                        'block px-4 py-3 text-sm font-medium transition-colors border-l-4',
                        isActive(item.path)
                          ? 'text-white bg-gov-blue-600 border-gov-orange-400 font-semibold'
                          : 'text-gov-blue-100 hover:text-white hover:bg-gov-blue-600 border-transparent'
                      )}
                      aria-current={isActive(item.path) ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}

                {/* Divider */}
                <li role="separator" className="border-t border-gov-blue-600 my-1" />

                <li>
                  <p className="px-4 py-1.5 text-xs font-semibold text-gov-blue-300 uppercase tracking-wider">
                    Official Portals
                  </p>
                </li>
                {PORTAL_LINKS.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="block px-6 py-2.5 text-sm text-gov-blue-200 hover:text-white hover:bg-gov-blue-600 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </nav>
    </header>
  );
};
