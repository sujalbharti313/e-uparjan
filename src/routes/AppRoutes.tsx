// ============================================================
// e-Uparjan — Application Routes
// Sprint 1:  Public + Registration
// Sprint 2A: Government Admin Dashboard
// Sprint 2B: Scheduling, Schedule, Token Monitoring
// Sprint 3A: Procurement Centre Dashboard
// ============================================================

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// ── Layouts ──────────────────────────────────────────────────
import { MainLayout }    from '@/components/layouts/MainLayout';
import { AdminLayout }   from '@/components/admin/AdminLayout';
import { CentreLayout }  from '@/components/centre/CentreLayout';

// ── Sprint 1 Pages ───────────────────────────────────────────
import { LandingPage }        from '@/pages/LandingPage';
import { LoginPage }          from '@/pages/LoginPage';
import { GovLoginPage }       from '@/pages/GovLoginPage';
import { CenterLoginPage }    from '@/pages/CenterLoginPage';
import { HelpPage }           from '@/pages/HelpPage';
import { ContactPage }        from '@/pages/ContactPage';
import { ForgotPasswordPage } from '@/pages/ForgotPasswordPage';
import { PrivacyPage }        from '@/pages/PrivacyPage';
import { TermsPage }          from '@/pages/TermsPage';
import { DisclaimerPage }     from '@/pages/DisclaimerPage';
import { AccessibilityPage }  from '@/pages/AccessibilityPage';
import { NotFoundPage }       from '@/pages/NotFoundPage';

import { RegistrationLayout } from '@/pages/registration/RegistrationLayout';
import { RegistrationIndex }  from '@/pages/registration/RegistrationIndex';
import { SuccessPage }        from '@/pages/registration/SuccessPage';
import { Step1Personal }      from '@/pages/registration/steps/Step1Personal';
import { Step2Land }          from '@/pages/registration/steps/Step2Land';
import { Step3Crop }          from '@/pages/registration/steps/Step3Crop';
import { Step4Centers }       from '@/pages/registration/steps/Step4Centers';
import { Step5Declaration }   from '@/pages/registration/steps/Step5Declaration';

// ── Sprint 2A Admin Pages ────────────────────────────────────
import { AdminDashboardPage }  from '@/pages/admin/AdminDashboardPage';
import { AdminComingSoonPage } from '@/pages/admin/AdminComingSoonPage';

// ── Sprint 2B Admin Pages ────────────────────────────────────
import { SchedulingPage } from '@/pages/admin/SchedulingPage';
import { SchedulePage }   from '@/pages/admin/SchedulePage';
import { TokensPage }     from '@/pages/admin/TokensPage';

// ── Sprint 3A Centre Pages ────────────────────────────────────
import { CentreDashboardPage }  from '@/pages/centre/CentreDashboardPage';
import { CentreComingSoonPage } from '@/pages/centre/CentreComingSoonPage';

// ── Sprint 3B + 3C Centre Pages ──────────────────────────────
import { CentreFarmersPage }    from '@/pages/centre/CentreFarmersPage';
import { QueuePage }            from '@/pages/centre/QueuePage';
import { CentreTokensPage }     from '@/pages/centre/CentreTokensPage';
import { ProcurementPage }      from '@/pages/centre/ProcurementPage';
import { CentreReportsPage }    from '@/pages/centre/CentreReportsPage';

// ── Sprint 8 Demo Page ───────────────────────────────────────
import { DemoPage } from '@/pages/DemoPage';

// ── Sprint 4 Farmer Pages ─────────────────────────────────────
import { FarmerLayout }              from '@/components/farmer/FarmerLayout';
import { FarmerDashboardPage }       from '@/pages/farmer/FarmerDashboardPage';
import { FarmerRegistrationPage }    from '@/pages/farmer/FarmerRegistrationPage';
import { FarmerCentresPage }         from '@/pages/farmer/FarmerCentresPage';
import { FarmerSchedulePage }        from '@/pages/farmer/FarmerSchedulePage';
import { FarmerTokenPage }           from '@/pages/farmer/FarmerTokenPage';
import { FarmerProcurementPage }     from '@/pages/farmer/FarmerProcurementPage';
import { FarmerNotificationsPage }   from '@/pages/farmer/FarmerNotificationsPage';
import { FarmerHelpPage }            from '@/pages/farmer/FarmerHelpPage';

import {
  Calendar, Users, Building2, BarChart2, Bell, Settings,
  List, Ticket, ShoppingCart, User,
} from 'lucide-react';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>

      {/* ══════════════════════════════════════════════════════
          SPRINT 8 — Demo Page (standalone, no layout)
          ══════════════════════════════════════════════════════ */}
      <Route path="demo" element={<DemoPage />} />

      {/* ══════════════════════════════════════════════════════
          SPRINT 1 — Public Portal
          ══════════════════════════════════════════════════════ */}
      <Route element={<MainLayout />}>
        <Route index                  element={<LandingPage />} />
        <Route path="login"           element={<LoginPage />} />
        <Route path="gov-login"       element={<GovLoginPage />} />
        <Route path="center-login"    element={<CenterLoginPage />} />
        <Route path="help"            element={<HelpPage />} />
        <Route path="contact"         element={<ContactPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="privacy"         element={<PrivacyPage />} />
        <Route path="terms"           element={<TermsPage />} />
        <Route path="disclaimer"      element={<DisclaimerPage />} />
        <Route path="accessibility"   element={<AccessibilityPage />} />

        <Route path="register/success" element={<SuccessPage />} />
        <Route path="register" element={<RegistrationLayout />}>
          <Route index              element={<RegistrationIndex />} />
          <Route path="personal"    element={<Step1Personal />} />
          <Route path="land"        element={<Step2Land />} />
          <Route path="crop"        element={<Step3Crop />} />
          <Route path="centers"     element={<Step4Centers />} />
          <Route path="declaration" element={<Step5Declaration />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* ══════════════════════════════════════════════════════
          SPRINT 2A + 2B — Government Admin
          ══════════════════════════════════════════════════════ */}
      <Route path="admin" element={<AdminLayout />}>
        <Route index            element={<AdminDashboardPage />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />

        {/* Sprint 2B */}
        <Route path="scheduling" element={<SchedulingPage />} />
        <Route path="schedule"   element={<SchedulePage />} />
        <Route path="tokens"     element={<TokensPage />} />

        {/* Sprint 2C placeholders */}
        <Route path="season"  element={<AdminComingSoonPage title="Procurement Season Management"
          description="Configure and manage procurement seasons." sprint="Sprint 2C" icon={Calendar} />} />
        <Route path="farmers" element={<AdminComingSoonPage title="Farmer Records"
          description="View and manage all registered farmer records." sprint="Sprint 2C" icon={Users} />} />
        <Route path="centres" element={<AdminComingSoonPage title="Procurement Centres"
          description="Manage procurement centre registrations and capacity." sprint="Sprint 2C" icon={Building2} />} />
        <Route path="reports" element={<AdminComingSoonPage title="Reports & Analytics"
          description="Generate procurement reports and analytics." sprint="Sprint 2C" icon={BarChart2} />} />
        <Route path="notifications" element={<AdminComingSoonPage title="Notifications"
          description="Send SMS and portal notifications." sprint="Sprint 2C" icon={Bell} />} />
        <Route path="settings" element={<AdminComingSoonPage title="Settings"
          description="Configure system preferences and user roles." sprint="Sprint 2C" icon={Settings} />} />
      </Route>

      {/* ══════════════════════════════════════════════════════
          SPRINT 3A — Procurement Centre
          ══════════════════════════════════════════════════════ */}
      <Route path="centre" element={<CentreLayout />}>
        <Route index              element={<CentreDashboardPage />} />
        <Route path="dashboard"   element={<CentreDashboardPage />} />

        {/* Sprint 3B + 3C — fully implemented */}
        <Route path="farmers"     element={<CentreFarmersPage />} />
        <Route path="queue"       element={<QueuePage />} />
        <Route path="tokens"      element={<CentreTokensPage />} />
        <Route path="procurement" element={<ProcurementPage />} />
        <Route path="reports"     element={<CentreReportsPage />} />

        {/* Future sprints */}
        <Route path="notifications" element={<CentreComingSoonPage title="Notifications"
          description="Centre-level alerts and notifications." sprint="Sprint 3D" icon={Bell} />} />
        <Route path="profile"       element={<CentreComingSoonPage title="Operator Profile"
          description="Manage your operator profile and credentials." sprint="Sprint 3D" icon={User} />} />
      </Route>

      {/* ══════════════════════════════════════════════════════
          SPRINT 4 — Farmer Dashboard
          ══════════════════════════════════════════════════════ */}
      <Route path="farmer" element={<FarmerLayout />}>
        <Route index                   element={<FarmerDashboardPage />} />
        <Route path="dashboard"        element={<FarmerDashboardPage />} />
        <Route path="registration"     element={<FarmerRegistrationPage />} />
        <Route path="centres"          element={<FarmerCentresPage />} />
        <Route path="schedule"         element={<FarmerSchedulePage />} />
        <Route path="token"            element={<FarmerTokenPage />} />
        <Route path="procurement"      element={<FarmerProcurementPage />} />
        <Route path="notifications"    element={<FarmerNotificationsPage />} />
        <Route path="help"             element={<FarmerHelpPage />} />
      </Route>

    </Routes>
  );
};
