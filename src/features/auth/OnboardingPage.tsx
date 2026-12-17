import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, MessageSquare, Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { switchOrganization } = useAuth();
  const { toast } = useToast();

  const [orgName, setOrgName] = useState('');
  const [orgSlug, setOrgSlug] = useState('');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState<1 | 2>(1);

  const handleCreateOrg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim() || !orgSlug.trim()) {
      toast('Please enter organization name and URL slug', 'error');
      return;
    }

    const newOrg = {
      id: `org_${Date.now()}`,
      name: orgName.trim(),
      slug: orgSlug.trim().toLowerCase(),
      plan: 'Professional Growth' as const,
      timezone: 'America/New_York (EST)',
      phone: phone || '+1 (555) 019-9000',
      createdAt: new Date().toISOString(),
      membersCount: 1,
    };

    switchOrganization(newOrg);
    toast(`Workspace "${newOrg.name}" initialized!`, 'success');
    navigate('/');
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366] text-[#14243A] shadow-xs">
            <Building2 className="h-6 w-6 text-[#14243A]" />
          </div>
          <h1 className="text-xl font-bold text-[#14243A]">Create Your Business Organization</h1>
          <p className="text-xs text-slate-500">
            Set up an isolated multi-tenant environment with private WhatsApp credentials and data isolation.
          </p>
        </div>

        <Card className="shadow-lg border-slate-200">
          <CardContent className="p-6">
            <form onSubmit={handleCreateOrg} className="space-y-4">
              <Input
                label="Organization Legal or Brand Name"
                placeholder="e.g. Apex Freight Global"
                value={orgName}
                onChange={(e) => {
                  setOrgName(e.target.value);
                  setOrgSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '-'));
                }}
                required
              />

              <Input
                label="Workspace URL Slug"
                placeholder="apex-freight"
                value={orgSlug}
                onChange={(e) => setOrgSlug(e.target.value)}
                helperText={`Unique subdomain: https://app.wacrm.io/${orgSlug || 'your-slug'}`}
                required
              />

              <Input
                label="Primary Business Contact Number"
                placeholder="+1 (555) 019-8921"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
                <span className="font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Tenant Isolation Standard
                </span>
                <p className="text-[11px] text-emerald-800 leading-normal">
                  Each organization receives separate PostgreSQL query boundaries, dedicated Celery task groups, and segregated WhatsApp webhook routing.
                </p>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Complete Setup & Launch Dashboard
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
