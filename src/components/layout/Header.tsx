import React from 'react';
import { Menu, ChevronDown, Shield, Building2, Bell, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Role } from '../../types';
import { Avatar } from '../ui/Avatar';
import { SimulatedBadge } from '../ui/SimulatedBadge';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const { user, organization, setRole, switchOrganization, organizationsList } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6 shadow-2xs">
      {/* Left: Mobile Toggle & Org Switcher */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Organization Switcher Dropdown */}
        <div className="relative group">
          <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-xs font-semibold text-[#14243A] hover:bg-slate-100 transition-colors">
            <Building2 className="h-3.5 w-3.5 text-slate-500" />
            <span className="max-w-[130px] md:max-w-[180px] truncate">{organization.name}</span>
            <ChevronDown className="h-3 w-3 text-slate-400 group-hover:text-slate-600 transition-transform" />
          </button>

          {/* Org Dropdown Menu */}
          <div className="invisible group-hover:visible absolute left-0 top-full mt-1 w-56 rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg z-50">
            <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Active Organization
            </div>
            {organizationsList.map((org) => (
              <button
                key={org.id}
                onClick={() => switchOrganization(org)}
                className={`w-full text-left px-2 py-1.5 rounded-md text-xs font-medium flex items-center justify-between transition-colors ${
                  org.id === organization.id
                    ? 'bg-slate-100 text-[#14243A] font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="truncate">{org.name}</span>
                <span className="text-[10px] text-slate-400 font-normal">{org.plan}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dev Mode Badge */}
        <div className="hidden lg:block">
          <SimulatedBadge type="whatsapp" subtle />
        </div>
      </div>

      {/* Right: RBAC Role Tester, User Info, Notifications */}
      <div className="flex items-center gap-3">
        {/* Role Simulator Switcher: Allows instant preview of Owner/Admin/Agent/Viewer permissions */}
        <div className="flex items-center gap-1.5 bg-slate-100/90 rounded-lg p-1 border border-slate-200">
          <Shield className="h-3.5 w-3.5 text-slate-500 ml-1.5 hidden sm:block" />
          <span className="text-[11px] font-medium text-slate-500 hidden sm:block">Role:</span>
          <select
            value={user.role}
            onChange={(e) => setRole(e.target.value as Role)}
            className="bg-white text-[11px] font-semibold text-[#14243A] rounded border border-slate-200 px-2 py-0.5 focus:outline-none cursor-pointer"
            title="Switch user role to test tenant permissions"
          >
            <option value="owner">Owner</option>
            <option value="admin">Admin</option>
            <option value="agent">Agent</option>
            <option value="viewer">Viewer</option>
          </select>
        </div>

        {/* Bell Notifications */}
        <button
          className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
          title="System notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#25D366] ring-2 ring-white" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <Avatar src={user.avatarUrl} name={user.name} size="sm" status="online" />
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-[#14243A] leading-none">{user.name}</p>
            <p className="text-[10px] text-slate-500 capitalize mt-0.5">{user.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
};
