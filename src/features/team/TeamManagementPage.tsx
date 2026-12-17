import React, { useState } from 'react';
import {
  ShieldCheck,
  UserPlus,
  Mail,
  Shield,
  MoreVertical,
  CheckCircle2,
  Trash2,
} from 'lucide-react';
import { TEAM_MEMBERS } from '../../constants/demoData';
import { TeamMember, Role } from '../../types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../context/ToastContext';

export const TeamManagementPage: React.FC = () => {
  const { toast } = useToast();
  const [members, setMembers] = useState<TeamMember[]>(TEAM_MEMBERS);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  // Invite state
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<Role>('agent');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) {
      toast('Please enter both name and email', 'error');
      return;
    }

    const newMember: TeamMember = {
      id: `usr_${Date.now()}`,
      name: inviteName.trim(),
      email: inviteEmail.trim(),
      role: inviteRole,
      status: 'invited',
      lastSeen: 'Invitation pending',
      assignedConversationsCount: 0,
    };

    setMembers([...members, newMember]);
    setIsInviteModalOpen(false);
    setInviteName('');
    setInviteEmail('');
    toast(`Invitation sent to ${newMember.email}`, 'success');
  };

  const roleColors: Record<Role, 'default' | 'success' | 'warning' | 'info'> = {
    owner: 'warning',
    admin: 'info',
    agent: 'success',
    viewer: 'default',
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#14243A]">Team & Role-Based Access (RBAC)</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage organization members, workspace roles, and multi-tenant security privileges.
          </p>
        </div>

        <Button
          size="sm"
          variant="primary"
          leftIcon={<UserPlus className="h-4 w-4" />}
          onClick={() => setIsInviteModalOpen(true)}
        >
          Invite Team Member
        </Button>
      </div>

      {/* Members Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Workspace Members ({members.length})</CardTitle>
          <CardDescription>
            Users with authenticated access to this organization's WhatsApp inbox and customer records.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-slate-500 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="px-4 py-3">Member</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Assigned Chats</th>
                  <th className="px-4 py-3">Last Active</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {members.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar name={member.name} size="md" status="online" />
                        <div>
                          <p className="font-semibold text-[#14243A]">{member.name}</p>
                          <p className="text-[11px] text-slate-400">{member.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant={roleColors[member.role]} size="sm">
                        {member.role.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${
                          member.status === 'active' ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            member.status === 'active' ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                        />
                        {member.status === 'active' ? 'Active' : 'Pending Invite'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-slate-800">
                      {member.assignedConversationsCount} active
                    </td>
                    <td className="px-4 py-3.5 text-slate-400">{member.lastSeen}</td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        onClick={() => toast(`Options for ${member.name}`, 'info')}
                        className="text-slate-400 hover:text-slate-700 p-1 rounded"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Permission Matrix Preview */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Multi-Tenant Security & Role Matrix</CardTitle>
          <CardDescription>
            System privileges enforced across backend querysets and endpoints.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-200 rounded-lg">
              <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="px-3 py-2.5">Feature Privilege</th>
                  <th className="px-3 py-2.5 text-center">Owner</th>
                  <th className="px-3 py-2.5 text-center">Admin</th>
                  <th className="px-3 py-2.5 text-center">Agent</th>
                  <th className="px-3 py-2.5 text-center">Viewer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr>
                  <td className="px-3 py-2 font-medium">Read Shared WhatsApp Inbox</td>
                  <td className="px-3 py-2 text-center text-emerald-600">✓</td>
                  <td className="px-3 py-2 text-center text-emerald-600">✓</td>
                  <td className="px-3 py-2 text-center text-emerald-600">✓</td>
                  <td className="px-3 py-2 text-center text-emerald-600">✓</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium">Send Outbound Messages & Drafts</td>
                  <td className="px-3 py-2 text-center text-emerald-600">✓</td>
                  <td className="px-3 py-2 text-center text-emerald-600">✓</td>
                  <td className="px-3 py-2 text-center text-emerald-600">✓</td>
                  <td className="px-3 py-2 text-center text-slate-300">—</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium">Configure AI Policies & Guardrails</td>
                  <td className="px-3 py-2 text-center text-emerald-600">✓</td>
                  <td className="px-3 py-2 text-center text-emerald-600">✓</td>
                  <td className="px-3 py-2 text-center text-slate-300">—</td>
                  <td className="px-3 py-2 text-center text-slate-300">—</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium">Manage WhatsApp Cloud API Credentials</td>
                  <td className="px-3 py-2 text-center text-emerald-600">✓</td>
                  <td className="px-3 py-2 text-center text-emerald-600">✓</td>
                  <td className="px-3 py-2 text-center text-slate-300">—</td>
                  <td className="px-3 py-2 text-center text-slate-300">—</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium">Manage Organization Billing & Delete Org</td>
                  <td className="px-3 py-2 text-center text-emerald-600">✓</td>
                  <td className="px-3 py-2 text-center text-slate-300">—</td>
                  <td className="px-3 py-2 text-center text-slate-300">—</td>
                  <td className="px-3 py-2 text-center text-slate-300">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Invite Member Modal */}
      <Modal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        title="Invite New Teammate"
        description="Invited members will receive an email link to join your organization workspace."
      >
        <form onSubmit={handleInvite} className="space-y-4">
          <Input
            label="Full Name"
            placeholder="e.g. Maya Lin"
            value={inviteName}
            onChange={(e) => setInviteName(e.target.value)}
            required
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="maya@company.com"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            required
          />

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Select Role</label>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as Role)}
              className="w-full text-xs rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-medium text-slate-800 focus:outline-none"
            >
              <option value="agent">Agent (Can chat, manage contacts, update leads)</option>
              <option value="admin">Admin (Can configure AI, automations, WhatsApp credentials)</option>
              <option value="viewer">Viewer (Read-only observation access)</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsInviteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Send Invite
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
