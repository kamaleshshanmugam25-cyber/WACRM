import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { AppShell } from './components/layout/AppShell';

// Feature Pages
import { DashboardPage } from './features/dashboard/DashboardPage';
import { SharedInboxPage } from './features/inbox/SharedInboxPage';
import { ContactsPage } from './features/contacts/ContactsPage';
import { LeadsPipelinePage } from './features/leads/LeadsPipelinePage';
import { AIAssistantPage } from './features/ai/AIAssistantPage';
import { AutomationsPage } from './features/automations/AutomationsPage';
import { AnalyticsPage } from './features/analytics/AnalyticsPage';
import { TeamManagementPage } from './features/team/TeamManagementPage';
import { WhatsAppSettingsPage } from './features/integrations/WhatsAppSettingsPage';
import { OrganizationSettingsPage } from './features/settings/OrganizationSettingsPage';
import { SubscriptionPage } from './features/settings/SubscriptionPage';
import { LoginPage } from './features/auth/LoginPage';
import { OnboardingPage } from './features/auth/OnboardingPage';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            {/* Standalone Authentication & Onboarding Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />

            {/* Authenticated Workspace Shell */}
            <Route element={<AppShell />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/inbox" element={<SharedInboxPage />} />
              <Route path="/contacts" element={<ContactsPage />} />
              <Route path="/leads" element={<LeadsPipelinePage />} />
              <Route path="/ai" element={<AIAssistantPage />} />
              <Route path="/automations" element={<AutomationsPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/team" element={<TeamManagementPage />} />
              <Route path="/whatsapp-settings" element={<WhatsAppSettingsPage />} />
              <Route path="/settings" element={<OrganizationSettingsPage />} />
              <Route path="/subscription" element={<SubscriptionPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
