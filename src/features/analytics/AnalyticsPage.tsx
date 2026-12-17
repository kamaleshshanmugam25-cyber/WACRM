import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle2,
  Users,
  MessageSquare,
  ArrowUpRight,
  Calendar,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { TEAM_MEMBERS } from '../../constants/demoData';

export const AnalyticsPage: React.FC = () => {
  const agentLeaderboard = [
    {
      member: TEAM_MEMBERS[0],
      resolved: 142,
      avgSpeed: '1m 45s',
      csat: '98.2%',
    },
    {
      member: TEAM_MEMBERS[2],
      resolved: 118,
      avgSpeed: '2m 10s',
      csat: '96.5%',
    },
    {
      member: TEAM_MEMBERS[1],
      resolved: 94,
      avgSpeed: '2m 35s',
      csat: '94.8%',
    },
    {
      member: TEAM_MEMBERS[3],
      resolved: 63,
      avgSpeed: '3m 12s',
      csat: '92.0%',
    },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#14243A]">Analytics & Performance</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Operational metrics, WhatsApp message volumes, SLA response times, and team resolution rates.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Period:</span>
          <select className="text-xs rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700">
            <option>Last 30 Days</option>
            <option>Last 7 Days</option>
            <option>Today</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total Inbound Volume
            </span>
            <p className="text-2xl font-bold text-[#14243A] mt-2">12,480</p>
            <p className="text-[11px] text-emerald-600 mt-1 font-medium">+18.2% vs prior month</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Median Resolution Time
            </span>
            <p className="text-2xl font-bold text-[#14243A] mt-2">14m 20s</p>
            <p className="text-[11px] text-emerald-600 mt-1 font-medium">-3m 10s faster</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Customer Satisfaction (CSAT)
            </span>
            <p className="text-2xl font-bold text-emerald-600 mt-2">96.8%</p>
            <p className="text-[11px] text-slate-500 mt-1">Based on 1,840 ratings</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              AI First-Contact Resolution
            </span>
            <p className="text-2xl font-bold text-indigo-600 mt-2">41.2%</p>
            <p className="text-[11px] text-slate-500 mt-1">Resolved without handoff</p>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Message Volume Chart Simulation */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle>Inbound vs Outbound Messages by Day</CardTitle>
          <CardDescription>
            Hourly distribution of WhatsApp sessions across the active work week
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="h-44 w-full flex items-end justify-between gap-3 pt-6 px-2">
            {[
              { day: 'Mon', inbound: 65, outbound: 80 },
              { day: 'Tue', inbound: 85, outbound: 95 },
              { day: 'Wed', inbound: 95, outbound: 110 },
              { day: 'Thu', inbound: 90, outbound: 105 },
              { day: 'Fri', inbound: 115, outbound: 130 },
              { day: 'Sat', inbound: 40, outbound: 35 },
              { day: 'Sun', inbound: 30, outbound: 25 },
            ].map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full max-w-[42px] flex items-end gap-1 h-32 justify-center">
                  <div
                    className="w-1/2 bg-[#14243A] rounded-t-sm transition-all"
                    style={{ height: `${(d.inbound / 130) * 100}%` }}
                    title={`Inbound: ${d.inbound}`}
                  />
                  <div
                    className="w-1/2 bg-[#25D366] rounded-t-sm transition-all"
                    style={{ height: `${(d.outbound / 130) * 100}%` }}
                    title={`Outbound: ${d.outbound}`}
                  />
                </div>
                <span className="text-[11px] font-semibold text-slate-500">{d.day}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-6 pt-4 border-t border-slate-100 text-xs">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 bg-[#14243A] rounded-xs" />
              <span className="text-slate-600 font-medium">Customer Inbound</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 bg-[#25D366] rounded-xs" />
              <span className="text-slate-600 font-medium">Business Outbound / AI</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Team Leaderboard Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Agent Performance Leaderboard</CardTitle>
          <CardDescription>
            Individual metrics for speed, resolution quantity, and customer happiness
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-slate-500 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-4 py-3">Team Member</th>
                  <th className="px-4 py-3">Conversations Resolved</th>
                  <th className="px-4 py-3">Average First Response</th>
                  <th className="px-4 py-3">CSAT Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {agentLeaderboard.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={item.member.name} size="sm" />
                        <div>
                          <p className="font-semibold text-[#14243A]">{item.member.name}</p>
                          <p className="text-[10px] text-slate-400 capitalize">
                            {item.member.role}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#14243A]">
                      {item.resolved} chats
                    </td>
                    <td className="px-4 py-3 text-slate-600 font-mono">{item.avgSpeed}</td>
                    <td className="px-4 py-3">
                      <span className="font-bold text-emerald-600">{item.csat}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
