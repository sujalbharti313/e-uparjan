// ============================================================
// e-Uparjan Sprint 1 — useScrollToTop Hook
// Scrolls the page to top on route change
// ============================================================

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useScrollToTop = (): void => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
};
