import React, { useState } from 'react';
import {
  Building2,
  Globe,
  Clock,
  Phone,
  Save,
  Shield,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Switch } from '../../components/ui/Switch';
import { useToast } from '../../context/ToastContext';

export const OrganizationSettingsPage: React.FC = () => {
  const { organization } = useAuth();
  const { toast } = useToast();

  const [orgName, setOrgName] = useState(organization.name);
  const [orgSlug, setOrgSlug] = useState(organization.slug);
  const [timezone, setTimezone] = useState(organization.timezone);
  const [phone, setPhone] = useState(organization.phone);
  const [enforce2FA, setEnforce2FA] = useState(true);
  const [outOfHoursAutoReply, setOutOfHoursAutoReply] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast('Organization settings successfully updated!', 'success');
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#14243A]">Organization Settings</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your company profile, timezone, operational hours, and multi-tenant security policies.
          </p>
        </div>

        <Button
          size="sm"
          variant="primary"
          leftIcon={<Save className="h-4 w-4" />}
          onClick={handleSave}
        >
          Save Changes
        </Button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* General Details */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Company Profile</CardTitle>
            <CardDescription>
              Basic workspace branding and regional contact information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Organization Legal Name"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                required
              />

              <Input
                label="Workspace URL Slug"
                value={orgSlug}
                onChange={(e) => setOrgSlug(e.target.value)}
                helperText={`https://app.wacrm.io/${orgSlug}`}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Operational Timezone</label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-slate-800 focus:outline-none"
                >
                  <option value="America/New_York (EST)">America/New_York (EST / UTC-5)</option>
                  <option value="Europe/London (GMT)">Europe/London (GMT / UTC+0)</option>
                  <option value="Asia/Kolkata (IST)">Asia/Kolkata (IST / UTC+5:30)</option>
                  <option value="America/Los_Angeles (PST)">America/Los_Angeles (PST / UTC-8)</option>
                </select>
              </div>

              <Input
                label="Support Phone Line"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Security & Access Controls */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Tenant Isolation & Access Rules</CardTitle>
            <CardDescription>
              Tenant-level safeguards preventing unauthorized data crossover.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Switch
              checked={enforce2FA}
              onChange={setEnforce2FA}
              label="Mandate Two-Factor Authentication (2FA) for All Team Members"
              description="Requires OTP or hardware key verification before accessing customer WhatsApp logs."
            />

            <div className="pt-2 border-t border-slate-100">
              <Switch
                checked={outOfHoursAutoReply}
                onChange={setOutOfHoursAutoReply}
                label="Enable Automatic Out-of-Office WhatsApp Responder"
                description="Automatically sends an approved informational template when customers message outside 08:00 - 19:00."
              />
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-200 bg-red-50/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-red-700">Danger Zone</CardTitle>
            <CardDescription>
              Irreversible organization deletion and tenant revocation.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-red-900">Delete Entire Workspace</p>
              <p className="text-[11px] text-red-700/80">
                Permanently purges all WhatsApp message history, contacts, and AI policies for this organization.
              </p>
            </div>
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={() => toast('Organization deletion requires Owner credentials', 'error')}
            >
              Delete Organization
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};
