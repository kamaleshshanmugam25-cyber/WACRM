import React, { useState } from 'react';
import {
  Smartphone,
  Key,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Terminal,
  Send,
  RefreshCw,
  ExternalLink,
  Save,
} from 'lucide-react';
import { DEMO_WHATSAPP_CONFIG } from '../../constants/demoData';
import { WhatsAppConfig } from '../../types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { SimulatedBadge } from '../../components/ui/SimulatedBadge';
import { useToast } from '../../context/ToastContext';

export const WhatsAppSettingsPage: React.FC = () => {
  const { toast } = useToast();
  const [config, setConfig] = useState<WhatsAppConfig>(DEMO_WHATSAPP_CONFIG);
  const [metaSystemAccessToken, setMetaSystemAccessToken] = useState('');
  const [isSimulatingWebhook, setIsSimulatingWebhook] = useState(false);
  const [webhookLog, setWebhookLog] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast(`${label} copied to clipboard!`, 'success');
  };

  const handleSimulateIncomingWebhook = () => {
    setIsSimulatingWebhook(true);
    setWebhookLog(null);

    setTimeout(() => {
      setIsSimulatingWebhook(false);
      const simulatedPayload = JSON.stringify(
        {
          object: 'whatsapp_business_account',
          entry: [
            {
              id: config.wabaId,
              changes: [
                {
                  value: {
                    messaging_product: 'whatsapp',
                    metadata: {
                      display_phone_number: config.displayPhoneNumber,
                      phone_number_id: config.phoneNumberId,
                    },
                    contacts: [
                      {
                        profile: { name: 'Elena Sandbox Tester' },
                        wa_id: '15550198822',
                      },
                    ],
                    messages: [
                      {
                        from: '15550198822',
                        id: `wamid.HBgL${Date.now()}`,
                        timestamp: Math.floor(Date.now() / 1000).toString(),
                        text: {
                          body: 'Simulated webhook test: Can I schedule a demo of your CRM?',
                        },
                        type: 'text',
                      },
                    ],
                  },
                  field: 'messages',
                },
              ],
            },
          ],
        },
        null,
        2
      );

      setWebhookLog(simulatedPayload);
      toast('Simulated WhatsApp webhook event processed successfully!', 'success');
    }, 700);
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-[#14243A]">Meta WhatsApp Cloud API Settings</h1>
            <Badge variant="whatsapp" size="sm">
              Sandbox Active
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure official Meta Business Manager credentials, Phone Number IDs, and Webhook listeners.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <SimulatedBadge type="whatsapp" subtle />
          <Button
            size="sm"
            variant="primary"
            leftIcon={<Save className="h-4 w-4" />}
            onClick={() => toast('WhatsApp Cloud API configuration saved', 'success')}
          >
            Save Configuration
          </Button>
        </div>
      </div>

      {/* Local Simulation Mode Callout */}
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-950">
            <Terminal className="h-4 w-4 text-emerald-700" />
            <span>Phase 1 Simulated Development Gateway</span>
          </div>
          <Badge variant="whatsapp" size="sm">
            Local Dev Mode
          </Badge>
        </div>
        <p className="text-xs text-emerald-900/80 leading-relaxed">
          You are running in developer simulation mode. In Phase 1, you can safely test the inbox, contact synchronization, and webhook payload parsing without committing live Meta access tokens or incurring WhatsApp conversation fees. Real Meta Cloud API credentials will connect seamlessly to the Django backend service layer in Phase 4.
        </p>
      </div>

      {/* Credentials & Webhook Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Meta Account IDs */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Meta Cloud API Identification</CardTitle>
            <CardDescription>
              Found in your Meta App Dashboard under WhatsApp &gt; API Setup
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                WhatsApp Business Account ID (WABA ID)
              </label>
              <Input
                value={config.wabaId}
                onChange={(e) => setConfig({ ...config, wabaId: e.target.value })}
                placeholder="e.g. 1029384756"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Phone Number ID</label>
              <Input
                value={config.phoneNumberId}
                onChange={(e) => setConfig({ ...config, phoneNumberId: e.target.value })}
                placeholder="e.g. phone_meta_09182"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Display Phone Number
              </label>
              <Input
                value={config.displayPhoneNumber}
                onChange={(e) => setConfig({ ...config, displayPhoneNumber: e.target.value })}
                placeholder="+1 (555) 019-2834"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Permanent System User Access Token
              </label>
              <Input
                type="password"
                value={metaSystemAccessToken}
                onChange={(e) => setMetaSystemAccessToken(e.target.value)}
                placeholder="EAABw... (Kept securely in server environment)"
                helperText="Stored securely using environment secrets in backend. Never sent to client browser."
              />
            </div>
          </CardContent>
        </Card>

        {/* Right: Webhook Endpoint & Event Simulator */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Inbound Webhook Configuration</CardTitle>
              <CardDescription>
                Provide these parameters to Meta's Webhook subscriptions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Callback URL (POST)
                </label>
                <div className="flex items-center gap-2">
                  <Input readOnly value={config.callbackUrl} className="font-mono text-xs" />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyToClipboard(config.callbackUrl, 'Callback URL')}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Verify Token (hub.verify_token)
                </label>
                <div className="flex items-center gap-2">
                  <Input readOnly value={config.verifyToken} className="font-mono text-xs" />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyToClipboard(config.verifyToken, 'Verify Token')}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Webhook Health:</span>
                <span className="font-semibold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> 200 OK Handshake Verified
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Interactive Webhook Test Harness */}
          <Card className="border-slate-300">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-1.5 text-xs">
                <Terminal className="h-4 w-4 text-slate-600" />
                Local Webhook Event Simulator
              </CardTitle>
              <CardDescription>
                Trigger a mock inbound Meta webhook to test message ingestion and deduplication logic.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                size="sm"
                variant="whatsapp"
                className="w-full"
                isLoading={isSimulatingWebhook}
                leftIcon={<Send className="h-4 w-4" />}
                onClick={handleSimulateIncomingWebhook}
              >
                Send Test Inbound Webhook Payload
              </Button>

              {webhookLog && (
                <div className="mt-3 p-3 bg-slate-900 rounded-lg text-emerald-400 font-mono text-[11px] overflow-x-auto max-h-48 border border-slate-800">
                  <span className="text-slate-400 block mb-1">// Ingested & Verified Webhook Payload:</span>
                  <pre>{webhookLog}</pre>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
