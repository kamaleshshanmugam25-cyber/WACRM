import React, { createContext, useContext, useState } from 'react';
import { User, Organization, Role } from '../types';
import { CURRENT_ORG, CURRENT_USER } from '../constants/demoData';

interface AuthContextType {
  user: User;
  organization: Organization;
  setRole: (role: Role) => void;
  switchOrganization: (org: Organization) => void;
  organizationsList: Organization[];
}

const DEMO_ORGANIZATIONS: Organization[] = [
  CURRENT_ORG,
  {
    id: 'org_apex_4401',
    name: 'Apex Global Dispatch',
    slug: 'apex-dispatch',
    plan: 'Enterprise',
    timezone: 'Europe/London (GMT)',
    phone: '+44 20 7946 0192',
    createdAt: '2025-11-01T10:00:00Z',
    membersCount: 24,
  },
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(CURRENT_USER);
  const [organization, setOrganization] = useState<Organization>(CURRENT_ORG);

  const setRole = (newRole: Role) => {
    setUser((prev) => ({ ...prev, role: newRole }));
  };

  const switchOrganization = (org: Organization) => {
    setOrganization(org);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        organization,
        setRole,
        switchOrganization,
        organizationsList: DEMO_ORGANIZATIONS,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
