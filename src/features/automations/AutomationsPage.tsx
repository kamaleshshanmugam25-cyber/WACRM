import React, { useState } from 'react';
import {
  GitBranch,
  Plus,
  Play,
  CheckCircle2,
  AlertCircle,
  Zap,
  Clock,
  MessageSquare,
  Tag,
  ArrowRight,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import { DEMO_AUTOMATIONS } from '../../constants/demoData';
import { AutomationRule } from '../../types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Switch } from '../../components/ui/Switch';
import { useToast } from '../../context/ToastContext';

export const AutomationsPage: React.FC = () => {
  const { toast } = useToast();
  const [automations, setAutomations] = useState<AutomationRule[]>(DEMO_AUTOMATIONS);

  const toggleAutomation = (id: string) => {
    setAutomations((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const nextState = !a.isActive;
          toast(`Automation "${a.name}" ${nextState ? 'enabled' : 'paused'}`, 'info');
          return { ...a, isActive: nextState };
        }
        return a;
      })
    );
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-[#14243A]">Automation Workflows</h1>
            <Badge variant="whatsapp" size="sm">
              Celery Worker Engine
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Event-driven triggers, message condition filters, and automated routing actions.
          </p>
        </div>

        <Button
          size="sm"
          variant="primary"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={() => toast('Workflow builder modal opened', 'info')}
        >
          Create Workflow
        </Button>
      </div>

      {/* Automations List */}
      <div className="grid grid-cols-1 gap-4">
        {automations.map((rule) => (
          <Card key={rule.id} className="transition-all hover:border-slate-300">
            <CardContent className="p-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-sm font-bold text-[#14243A]">{rule.name}</h3>
                    <Badge variant={rule.isActive ? 'success' : 'neutral'} size="sm">
                      {rule.isActive ? 'ACTIVE' : 'PAUSED'}
                    </Badge>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {rule.executionsCount} runs
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">{rule.description}</p>

                  {/* Flow Diagram Chips */}
                  <div className="flex items-center gap-2 pt-2 flex-wrap text-[11px]">
                    <div className="flex items-center gap-1 bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium">
                      <Zap className="h-3 w-3 text-amber-500" />
                      <span>Trigger: {rule.trigger.replace('_', ' ')}</span>
                    </div>

                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />

                    <div className="flex items-center gap-1 bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium">
                      <span>Condition: {rule.conditions}</span>
                    </div>

                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />

                    <div className="flex items-center gap-1 bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-md font-medium border border-emerald-200">
                      <span>Action: {rule.action.replace('_', ' ')}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Switch
                    checked={rule.isActive}
                    onChange={() => toggleAutomation(rule.id)}
                    label={rule.isActive ? 'Enabled' : 'Paused'}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
