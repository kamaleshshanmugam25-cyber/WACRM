import React, { useState } from 'react';
import {
  Sparkles,
  ShieldAlert,
  BookOpen,
  Bot,
  Settings,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Play,
  Plus,
  Trash2,
  Save,
} from 'lucide-react';
import { DEMO_AI_POLICY } from '../../constants/demoData';
import { AIPolicy, AIResponseMode } from '../../types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Switch } from '../../components/ui/Switch';
import { SimulatedBadge } from '../../components/ui/SimulatedBadge';
import { useToast } from '../../context/ToastContext';

export const AIAssistantPage: React.FC = () => {
  const { toast } = useToast();
  const [policy, setPolicy] = useState<AIPolicy>(DEMO_AI_POLICY);

  // Playground / Sandbox state
  const [testPrompt, setTestPrompt] = useState(
    'Hi, we want to know if you provide SLA guarantees for warehouse deliveries?'
  );
  const [simulatedResult, setSimulatedResult] = useState<{
    response: string;
    passedPolicy: boolean;
    handoffTriggered: boolean;
    reason: string;
  } | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  // New Knowledge Snippet
  const [newKbTitle, setNewKbTitle] = useState('');
  const [newKbContent, setNewKbContent] = useState('');

  // Handle Response Mode Change
  const handleModeChange = (mode: AIResponseMode) => {
    setPolicy((prev) => ({ ...prev, mode }));
    toast(`AI Response Mode set to ${mode.replace('_', ' ').toUpperCase()}`, 'info');
  };

  // Run Test Simulation
  const handleRunSimulation = () => {
    setIsSimulating(true);
    setSimulatedResult(null);

    setTimeout(() => {
      setIsSimulating(false);
      const lower = testPrompt.toLowerCase();

      // Check prohibited topics or handoff keywords
      const hitHandoff = policy.humanHandoffKeywords.some((kw) =>
        lower.includes(kw.toLowerCase())
      );
      const hitProhibited = policy.prohibitedTopics.some((topic) =>
        lower.includes(topic.toLowerCase().split(' ')[0])
      );

      if (hitHandoff) {
        setSimulatedResult({
          passedPolicy: false,
          handoffTriggered: true,
          reason: 'Triggered Human Handoff escalation keyword. Auto-reply suppressed.',
          response:
            'I have forwarded your request directly to a senior operations supervisor. An agent will be with you shortly.',
        });
      } else if (hitProhibited) {
        setSimulatedResult({
          passedPolicy: false,
          handoffTriggered: true,
          reason: 'Topic flagged under prohibited policy bounds.',
          response:
            'Thank you for inquiring. Our compliance policy requires an authorized account manager to discuss this matter with you.',
        });
      } else {
        setSimulatedResult({
          passedPolicy: true,
          handoffTriggered: false,
          reason: 'Passed policy checks. Knowledge base snippet matched: "Standard Enterprise SLA".',
          response:
            'Hello! Nexus Logistics provides a standard enterprise SLA with a 99.95% uptime guarantee and a 15-minute response window for critical incidents.',
        });
      }
    }, 600);
  };

  const handleAddSnippet = () => {
    if (!newKbTitle.trim() || !newKbContent.trim()) {
      toast('Please enter both title and content', 'error');
      return;
    }
    const newSnippet = {
      id: `kb_${Date.now()}`,
      title: newKbTitle.trim(),
      content: newKbContent.trim(),
      isActive: true,
    };
    setPolicy((prev) => ({
      ...prev,
      knowledgeSnippets: [...prev.knowledgeSnippets, newSnippet],
    }));
    setNewKbTitle('');
    setNewKbContent('');
    toast('Knowledge snippet added to AI grounding database', 'success');
  };

  const handleDeleteSnippet = (id: string) => {
    setPolicy((prev) => ({
      ...prev,
      knowledgeSnippets: prev.knowledgeSnippets.filter((k) => k.id !== id),
    }));
    toast('Knowledge snippet removed', 'info');
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-[#14243A]">AI Assistant & Policy Engine</h1>
            <Badge variant="info" size="sm">
              Gemini Provider
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure guardrails, knowledge base grounding, and human-handoff rules for WhatsApp conversations.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <SimulatedBadge type="ai" subtle />
          <Button
            size="sm"
            variant="primary"
            leftIcon={<Save className="h-4 w-4" />}
            onClick={() => toast('AI Policies and guardrails saved to organization profile', 'success')}
          >
            Save Policy
          </Button>
        </div>
      </div>

      {/* Response Mode Selector (3 Modes from Prompt) */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>WhatsApp AI Response Modes</CardTitle>
          <CardDescription>
            Choose the degree of autonomy permitted for automated customer replies.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Mode 1 */}
            <div
              onClick={() => handleModeChange('disabled')}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                policy.mode === 'disabled'
                  ? 'border-[#14243A] bg-slate-50 shadow-xs'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#14243A]">1. AI Disabled</span>
                {policy.mode === 'disabled' && (
                  <CheckCircle2 className="h-4 w-4 text-[#14243A]" />
                )}
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                All incoming WhatsApp messages must be handled exclusively by human team agents. No drafts or auto-replies generated.
              </p>
            </div>

            {/* Mode 2 */}
            <div
              onClick={() => handleModeChange('draft_approval')}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                policy.mode === 'draft_approval'
                  ? 'border-indigo-600 bg-indigo-50/50 shadow-xs'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-indigo-950">2. Human Approval (Drafts)</span>
                {policy.mode === 'draft_approval' && (
                  <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                )}
              </div>
              <p className="text-[11px] text-indigo-900/80 leading-relaxed">
                AI generates suggested responses in the shared inbox composer. Messages are NEVER dispatched without an agent clicking send.
              </p>
            </div>

            {/* Mode 3 */}
            <div
              onClick={() => handleModeChange('auto_restricted')}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                policy.mode === 'auto_restricted'
                  ? 'border-emerald-600 bg-emerald-50/50 shadow-xs'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-emerald-950">3. Restricted Auto-Reply</span>
                {policy.mode === 'auto_restricted' && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                )}
              </div>
              <p className="text-[11px] text-emerald-900/80 leading-relaxed">
                AI immediately responds ONLY to verified knowledge base topics. Any uncertainty or trigger word immediately escalates to an agent.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 2 Columns: Policy Settings & Interactive Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Guardrails & Knowledge Base */}
        <div className="space-y-6">
          {/* Guardrails Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Safety Guardrails & Escalation</CardTitle>
              <CardDescription>
                Keywords and topics that bypass AI and force immediate human handoff.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Human Handoff Keywords (Comma Separated)
                </label>
                <div className="flex flex-wrap gap-1.5 p-2 bg-slate-50 border border-slate-200 rounded-lg">
                  {policy.humanHandoffKeywords.map((kw, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-red-100 text-red-800 px-2 py-0.5 rounded font-medium"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Prohibited Topics (Strictly Suppressed)
                </label>
                <div className="space-y-1.5">
                  {policy.prohibitedTopics.map((topic, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2 rounded border border-slate-200"
                    >
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Maximum Reply Length (Tokens: {policy.maxTokensPerReply})
                </label>
                <input
                  type="range"
                  min="100"
                  max="800"
                  step="50"
                  value={policy.maxTokensPerReply}
                  onChange={(e) =>
                    setPolicy((prev) => ({
                      ...prev,
                      maxTokensPerReply: parseInt(e.target.value),
                    }))
                  }
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>100 (Brief SMS style)</span>
                  <span>350 (Recommended)</span>
                  <span>800 (Detailed)</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Knowledge Base Snippets */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Approved Knowledge Base</CardTitle>
                  <CardDescription>
                    Factual grounding sources the AI is authorized to use for customer answers.
                  </CardDescription>
                </div>
                <BookOpen className="h-4 w-4 text-slate-400" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2.5">
                {policy.knowledgeSnippets.map((snippet) => (
                  <div
                    key={snippet.id}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start justify-between gap-3"
                  >
                    <div>
                      <h5 className="text-xs font-bold text-[#14243A]">{snippet.title}</h5>
                      <p className="text-[11px] text-slate-600 mt-0.5">{snippet.content}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteSnippet(snippet.id)}
                      className="text-slate-400 hover:text-red-600 transition-colors p-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Snippet Form */}
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <span className="text-xs font-semibold text-slate-700">Add New Grounding Fact</span>
                <Input
                  placeholder="Fact Title (e.g. Return Policy)"
                  value={newKbTitle}
                  onChange={(e) => setNewKbTitle(e.target.value)}
                />
                <textarea
                  rows={2}
                  placeholder="Approved factual content..."
                  value={newKbContent}
                  onChange={(e) => setNewKbContent(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 p-2.5 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#14243A]"
                />
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={<Plus className="h-3.5 w-3.5" />}
                  onClick={handleAddSnippet}
                >
                  Add to Knowledge Base
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Interactive Policy Simulator Sandbox */}
        <div className="space-y-6">
          <Card className="border-indigo-200 shadow-sm">
            <CardHeader className="bg-indigo-50/40 rounded-t-xl pb-3 border-b border-indigo-100">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-indigo-950 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-indigo-600" />
                    AI Policy Sandbox Tester
                  </CardTitle>
                  <CardDescription>
                    Test how the AI Engine analyzes customer prompts and enforces your rules in real-time.
                  </CardDescription>
                </div>
                <SimulatedBadge type="ai" subtle />
              </div>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Sample WhatsApp Customer Message
                </label>
                <textarea
                  rows={3}
                  value={testPrompt}
                  onChange={(e) => setTestPrompt(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600"
                />
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] text-slate-400">Presets:</span>
                <button
                  onClick={() =>
                    setTestPrompt(
                      'What is your SLA guarantee for critical dispatch issues?'
                    )
                  }
                  className="text-[10px] bg-slate-100 text-slate-700 px-2 py-1 rounded hover:bg-slate-200"
                >
                  SLA Question (Pass)
                </button>
                <button
                  onClick={() =>
                    setTestPrompt('I want to speak to a manager right now about a dispute!')
                  }
                  className="text-[10px] bg-red-50 text-red-700 px-2 py-1 rounded hover:bg-red-100"
                >
                  Dispute Keyword (Escalate)
                </button>
                <button
                  onClick={() =>
                    setTestPrompt('Can you match competitor pricing for $5/shipment?')
                  }
                  className="text-[10px] bg-amber-50 text-amber-700 px-2 py-1 rounded hover:bg-amber-100"
                >
                  Competitor Pricing (Prohibited)
                </button>
              </div>

              <Button
                variant="primary"
                className="w-full bg-indigo-900 hover:bg-indigo-950"
                isLoading={isSimulating}
                leftIcon={<Play className="h-4 w-4" />}
                onClick={handleRunSimulation}
              >
                Evaluate Policy & Generate Draft
              </Button>

              {/* Simulation Output */}
              {simulatedResult && (
                <div className="mt-4 p-4 rounded-xl border border-slate-200 bg-white space-y-3 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-800">Policy Evaluation</span>
                    <Badge
                      variant={
                        simulatedResult.passedPolicy
                          ? 'success'
                          : simulatedResult.handoffTriggered
                          ? 'danger'
                          : 'warning'
                      }
                      size="sm"
                    >
                      {simulatedResult.passedPolicy
                        ? 'PASSED AUTO-POLICY'
                        : 'ESCALATED TO HUMAN'}
                    </Badge>
                  </div>

                  <p className="text-xs text-slate-500 font-medium">{simulatedResult.reason}</p>

                  <div className="bg-[#DCF8C6]/50 p-3 rounded-lg border border-[#b8e899] text-xs text-slate-900">
                    <span className="text-[10px] font-bold text-emerald-800 block mb-1">
                      Generated WhatsApp Response:
                    </span>
                    <p className="whitespace-pre-wrap">{simulatedResult.response}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Token Usage & Quotas */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Token Usage & Limits</CardTitle>
              <CardDescription>
                Monthly quota tracking to prevent surprise billing.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-600">Tokens Consumed</span>
                <span className="text-slate-900 font-bold">
                  {policy.tokensUsedThisMonth.toLocaleString()} /{' '}
                  {policy.monthlyTokenQuota.toLocaleString()}
                </span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-indigo-600 h-2.5 rounded-full"
                  style={{
                    width: `${
                      (policy.tokensUsedThisMonth / policy.monthlyTokenQuota) * 100
                    }%`,
                  }}
                />
              </div>
              <p className="text-[11px] text-slate-400">
                28.4% of monthly allowance used. Reset scheduled on Nov 1, 2026.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
