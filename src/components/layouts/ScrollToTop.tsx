// ============================================================
// e-Uparjan Sprint 1 — ScrollToTop
// Scrolls to top on every route change (accessibility + UX)
// ============================================================

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
};
