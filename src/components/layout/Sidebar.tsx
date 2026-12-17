import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquare,
  Users,
  Target,
  Sparkles,
  GitBranch,
  BarChart3,
  ShieldCheck,
  Smartphone,
  Settings,
  CreditCard,
  Building2,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../ui/Badge';

interface SidebarProps {
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onCloseMobile }) => {
  const location = useLocation();
  const { organization, user } = useAuth();

  const navigation = [
    {
      name: 'Dashboard',
      href: '/',
      icon: LayoutDashboard,
    },
    {
      name: 'Shared Inbox',
      href: '/inbox',
      icon: MessageSquare,
      badge: '3',
      badgeVariant: 'whatsapp' as const,
    },
    {
      name: 'Contacts',
      href: '/contacts',
      icon: Users,
    },
    {
      name: 'Leads & Pipeline',
      href: '/leads',
      icon: Target,
      badge: '10 Deals',
      badgeVariant: 'default' as const,
    },
    {
      name: 'AI Policies & Assistant',
      href: '/ai',
      icon: Sparkles,
      highlight: true,
    },
    {
      name: 'Automations',
      href: '/automations',
      icon: GitBranch,
    },
    {
      name: 'Analytics',
      href: '/analytics',
      icon: BarChart3,
    },
    {
      name: 'Team & Roles',
      href: '/team',
      icon: ShieldCheck,
    },
    {
      name: 'WhatsApp Setup',
      href: '/whatsapp-settings',
      icon: Smartphone,
    },
    {
      name: 'Organization Settings',
      href: '/settings',
      icon: Settings,
    },
    {
      name: 'Subscription & Quota',
      href: '/subscription',
      icon: CreditCard,
    },
  ];

  return (
    <aside className="flex flex-col h-full w-64 bg-[#14243A] text-slate-300 border-r border-[#1E3352] select-none">
      {/* Brand & Organization Header */}
      <div className="p-4 border-b border-[#1E3352]">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#25D366] text-[#075E54] font-bold shadow-xs">
            <MessageSquare className="h-5 w-5 text-[#14243A] fill-current" />
          </div>
          <div className="overflow-hidden">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white text-sm tracking-tight">Antigravity</span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-emerald-400 bg-emerald-950/80 px-1.5 py-0.2 rounded border border-emerald-800">
                CRM
              </span>
            </div>
            <p className="text-[11px] text-slate-400 truncate mt-0.5">{organization.name}</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Core Workspace
        </div>

        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={onCloseMobile}
              className={cn(
                'group flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-all duration-150',
                isActive
                  ? 'bg-white/10 text-white font-semibold shadow-2xs'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              )}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0 transition-colors',
                    isActive ? 'text-[#25D366]' : 'text-slate-400 group-hover:text-slate-200'
                  )}
                />
                <span className="truncate">{item.name}</span>
              </div>
              {item.badge && (
                <span
                  className={cn(
                    'text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0',
                    item.badgeVariant === 'whatsapp'
                      ? 'bg-[#25D366] text-[#075E54]'
                      : 'bg-white/15 text-slate-200'
                  )}
                >
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Tenant Status Footer */}
      <div className="p-3 border-t border-[#1E3352] bg-[#0E1B2D]">
        <div className="flex items-center justify-between rounded-lg bg-white/5 p-2.5">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <div className="truncate">
              <p className="text-[11px] font-medium text-slate-200 truncate">WhatsApp Sandbox</p>
              <p className="text-[10px] text-emerald-400/90 font-mono">Dev Sim Active</p>
            </div>
          </div>
          <NavLink
            to="/whatsapp-settings"
            title="Configure WhatsApp Cloud API"
            className="text-slate-400 hover:text-white transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </NavLink>
        </div>
      </div>
    </aside>
  );
};
