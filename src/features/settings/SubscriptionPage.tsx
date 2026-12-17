import React from 'react';
import {
  CreditCard,
  Check,
  Zap,
  Sparkles,
  Users,
  MessageSquare,
  Shield,
  ArrowUpRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useToast } from '../../context/ToastContext';

export const SubscriptionPage: React.FC = () => {
  const { organization } = useAuth();
  const { toast } = useToast();

  const tiers = [
    {
      name: 'Starter Tier',
      price: '$49',
      period: '/month',
      desc: 'For small stores initiating WhatsApp customer support',
      features: [
        '1 WhatsApp Business Number',
        '2 Agent Seats',
        '2,500 conversations / month',
        'Community AI Draft Mode',
        'Standard Webhook Queue',
      ],
      current: false,
    },
    {
      name: 'Professional Growth',
      price: '$189',
      period: '/month',
      desc: 'For scaling dispatch teams and automated sales pipelines',
      features: [
        '3 WhatsApp Business Numbers',
        '10 Agent Seats',
        '50,000 conversations / month',
        'Gemini Grounded AI Auto-Replies',
        'Dedicated Celery Task Queues',
        'CRM Leads Pipeline & Analytics',
        'Priority SLA Support',
      ],
      current: true,
      popular: true,
    },
    {
      name: 'Enterprise Scale',
      price: '$499',
      period: '/month',
      desc: 'For multi-hub logistics requiring custom LLM policies',
      features: [
        'Unlimited WhatsApp Business Numbers',
        'Unlimited Agent Seats',
        'Unlimited Conversations (Tier 3 Meta)',
        'Custom Fine-Tuned AI Models',
        'Dedicated Postgres Tenant Sharding',
        'Custom Webhook Integrations',
        '24/7 Dedicated Account Director',
      ],
      current: false,
    },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold text-[#14243A]">Subscription & Usage Quotas</h1>
          <Badge variant="whatsapp" size="sm">
            Active Subscription
          </Badge>
        </div>
        <p className="text-xs text-slate-500 mt-0.5">
          View current plan limits, message volume usage, and agent seat allocations.
        </p>
      </div>

      {/* Usage Counters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600 flex items-center gap-1.5">
                <MessageSquare className="h-4 w-4 text-emerald-600" />
                WhatsApp 24-hr Conversations
              </span>
              <span className="font-bold text-slate-900">14,280 / 50,000</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '28.5%' }} />
            </div>
            <p className="text-[10px] text-slate-400">28.5% used • 35,720 remaining this cycle</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-indigo-600" />
                Gemini AI Response Tokens
              </span>
              <span className="font-bold text-slate-900">142,180 / 500,000</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '28.4%' }} />
            </div>
            <p className="text-[10px] text-slate-400">357,820 tokens available</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600 flex items-center gap-1.5">
                <Users className="h-4 w-4 text-sky-600" />
                Licensed Agent Seats
              </span>
              <span className="font-bold text-slate-900">5 / 10 seats</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div className="bg-sky-600 h-2 rounded-full" style={{ width: '50%' }} />
            </div>
            <p className="text-[10px] text-slate-400">5 seats available to assign</p>
          </CardContent>
        </Card>
      </div>

      {/* Plan Tier Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4">
        {tiers.map((t, idx) => (
          <Card
            key={idx}
            className={`relative flex flex-col justify-between ${
              t.current ? 'border-2 border-[#14243A] shadow-md' : 'border-slate-200'
            }`}
          >
            {t.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#14243A] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full">
                Active Organization Plan
              </span>
            )}

            <CardContent className="p-6 space-y-5 flex-1">
              <div>
                <h3 className="text-base font-bold text-[#14243A]">{t.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{t.desc}</p>
                <div className="mt-4 flex items-baseline">
                  <span className="text-3xl font-extrabold text-[#14243A]">{t.price}</span>
                  <span className="text-xs text-slate-500 ml-1">{t.period}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs">
                {t.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span className="text-slate-700">{f}</span>
                  </div>
                ))}
              </div>
            </CardContent>

            <div className="p-6 pt-0">
              <Button
                variant={t.current ? 'outline' : 'primary'}
                className="w-full"
                onClick={() =>
                  toast(
                    t.current
                      ? 'Already on this plan'
                      : 'Billing portal simulated: Plan change requested',
                    'info'
                  )
                }
              >
                {t.current ? 'Current Plan' : 'Upgrade Plan'}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
