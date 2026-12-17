import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  MessageSquare,
  Users,
  Target,
  Clock,
  Sparkles,
  ArrowUpRight,
  Send,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { SimulatedBadge } from '../../components/ui/SimulatedBadge';
import { DEMO_CONVERSATIONS, DEMO_LEADS } from '../../constants/demoData';
import { formatCurrency } from '../../lib/utils';

export const DashboardPage: React.FC = () => {
  const { organization, user } = useAuth();

  const stats = [
    {
      title: 'Active Conversations',
      value: '24',
      change: '+14% vs last week',
      trend: 'up',
      icon: MessageSquare,
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      title: 'Avg First Response Time',
      value: '2m 18s',
      change: '-45s improvement (SLA: 5m)',
      trend: 'up',
      icon: Clock,
      color: 'text-sky-600 bg-sky-50',
    },
    {
      title: 'Active Leads Pipeline',
      value: '$111,700',
      change: '5 enterprise deals open',
      trend: 'neutral',
      icon: Target,
      color: 'text-amber-600 bg-amber-50',
    },
    {
      title: 'AI Assisted Resolutions',
      value: '68.4%',
      change: 'Draft mode active',
      trend: 'up',
      icon: Sparkles,
      color: 'text-indigo-600 bg-indigo-50',
    },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Top Banner with Simulation Notice */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl font-bold text-[#14243A]">
              Good morning, {user.name.split(' ')[0]} 👋
            </h1>
            <Badge variant="whatsapp" size="sm">
              WhatsApp Cloud API Connected
            </Badge>
          </div>
          <p className="text-xs text-slate-500">
            Workspace: <strong className="text-slate-700">{organization.name}</strong> • Plan: {organization.plan}
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <SimulatedBadge type="whatsapp" subtle />
          <NavLink to="/inbox">
            <Button size="sm" variant="whatsapp" leftIcon={<MessageSquare className="h-4 w-4" />}>
              Open Inbox (3)
            </Button>
          </NavLink>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx} className="relative overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {stat.title}
                  </span>
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#14243A]">{stat.value}</span>
                </div>
                <div className="mt-1 text-[11px] text-slate-500 flex items-center gap-1">
                  <span className="text-emerald-600 font-medium">{stat.change}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Center 2-Column: Live Conversations & Pipeline Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Priority Conversations */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle>Priority Inbound Conversations</CardTitle>
                <CardDescription>Live incoming WhatsApp messages needing agent attention</CardDescription>
              </div>
              <NavLink to="/inbox">
                <Button variant="ghost" size="sm" className="text-xs text-slate-600">
                  View all in Inbox
                </Button>
              </NavLink>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-slate-100">
                {DEMO_CONVERSATIONS.slice(0, 3).map((conv) => (
                  <NavLink
                    key={conv.id}
                    to="/inbox"
                    className="flex items-start justify-between py-3.5 px-2 hover:bg-slate-50 rounded-lg transition-colors group"
                  >
                    <div className="flex items-start gap-3">
                      <Avatar
                        src={conv.contact.avatarUrl}
                        name={conv.contact.name}
                        size="md"
                        status="online"
                      />
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-[#14243A] group-hover:text-emerald-700 transition-colors">
                            {conv.contact.name}
                          </span>
                          <span className="text-[11px] text-slate-400 font-mono">
                            {conv.contact.phoneNumber}
                          </span>
                          {conv.unreadCount > 0 && (
                            <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                          )}
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-1 max-w-md">
                          {conv.lastMessage.content}
                        </p>
                        <div className="flex items-center gap-1.5 pt-1">
                          {conv.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                          {conv.slaBreachMinutes && (
                            <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded font-medium flex items-center gap-1">
                              <AlertTriangle className="h-3 w-3" /> SLA warning: {conv.slaBreachMinutes}m
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[11px] text-slate-400">{conv.updatedAt}</span>
                      <div className="mt-1 text-[11px] text-slate-500">
                        {conv.assignedTo ? conv.assignedTo.name : 'Unassigned'}
                      </div>
                    </div>
                  </NavLink>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Action Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <NavLink to="/contacts" className="block">
              <div className="p-4 bg-white rounded-xl border border-slate-200/80 hover:border-slate-300 hover:shadow-xs transition-all">
                <Users className="h-5 w-5 text-slate-700 mb-2" />
                <p className="text-xs font-semibold text-[#14243A]">Contacts Directory</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Manage customer profiles & tags</p>
              </div>
            </NavLink>

            <NavLink to="/ai" className="block">
              <div className="p-4 bg-white rounded-xl border border-slate-200/80 hover:border-slate-300 hover:shadow-xs transition-all">
                <Sparkles className="h-5 w-5 text-indigo-600 mb-2" />
                <p className="text-xs font-semibold text-[#14243A]">AI Response Policy</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Configure approved answers & rules</p>
              </div>
            </NavLink>

            <NavLink to="/whatsapp-settings" className="block">
              <div className="p-4 bg-white rounded-xl border border-slate-200/80 hover:border-slate-300 hover:shadow-xs transition-all">
                <Smartphone className="h-5 w-5 text-emerald-600 mb-2" />
                <p className="text-xs font-semibold text-[#14243A]">Meta Cloud API</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Webhook endpoints & test harness</p>
              </div>
            </NavLink>
          </div>
        </div>

        {/* Right 1 Col: Top Leads & Meta Status */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle>Sales Pipeline Value</CardTitle>
                <NavLink to="/leads">
                  <ArrowUpRight className="h-4 w-4 text-slate-400 hover:text-slate-600" />
                </NavLink>
              </div>
              <CardDescription>Top WhatsApp originated leads</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {DEMO_LEADS.slice(0, 4).map((lead) => (
                <div
                  key={lead.id}
                  className="p-3 rounded-lg border border-slate-100 bg-slate-50/60 space-y-1.5"
                >
                  <div className="flex items-start justify-between">
                    <p className="text-xs font-semibold text-[#14243A] leading-tight">
                      {lead.title}
                    </p>
                    <span className="text-xs font-bold text-emerald-700">
                      {formatCurrency(lead.value, lead.currency)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{lead.contact.name}</span>
                    <Badge variant={lead.stage === 'won' ? 'success' : 'default'} size="sm">
                      {lead.stage.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* WhatsApp Health Status Card */}
          <Card className="bg-[#14243A] text-white border-0">
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider uppercase text-emerald-400">
                  WhatsApp Sandbox Health
                </span>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">Ready for Outbound & Webhooks</p>
                <p className="text-xs text-slate-300 mt-1">
                  Local simulated gateway is handling 24-hour customer messaging windows safely.
                </p>
              </div>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>WABA Status</span>
                <span className="text-emerald-400 font-mono font-medium">Verified Tier 3</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
