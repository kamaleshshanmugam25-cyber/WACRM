import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Target,
  Plus,
  TrendingUp,
  MessageSquare,
  Clock,
  MoreVertical,
  ChevronRight,
  ArrowRight,
  Layers,
  Sparkles,
  CheckCircle2,
  DollarSign,
  Coins,
} from 'lucide-react';
import { DEMO_LEADS, DEMO_PIPELINES, CURRENT_USER } from '../../constants/demoData';
import { Lead, LeadStage, Pipeline } from '../../types';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../context/ToastContext';
import { formatCurrency, cn } from '../../lib/utils';

export const LeadsPipelinePage: React.FC = () => {
  const { toast } = useToast();

  // Pipelines state
  const [pipelines, setPipelines] = useState<Pipeline[]>(DEMO_PIPELINES);
  const [activePipelineId, setActivePipelineId] = useState<string>('pipe_wedding');

  // Leads state
  const [leads, setLeads] = useState<Lead[]>(DEMO_LEADS);

  // Currency override state (allows switching between INR, USD, EUR, GBP)
  const activePipeline = pipelines.find((p) => p.id === activePipelineId) || pipelines[0];
  const [selectedCurrency, setSelectedCurrency] = useState<string>(activePipeline.currency || 'INR');

  // Modals state
  const [isAddLeadModalOpen, setIsAddLeadModalOpen] = useState(false);
  const [isAddPipelineModalOpen, setIsAddPipelineModalOpen] = useState(false);

  // New Lead Form State
  const [newTitle, setNewTitle] = useState('');
  const [newValue, setNewValue] = useState('');
  const [newCurrency, setNewCurrency] = useState<string>(selectedCurrency);
  const [newStage, setNewStage] = useState<string>(activePipeline.stages[0]?.key || 'new');
  const [newLeadPhone, setNewLeadPhone] = useState('+91 ');
  const [newLeadName, setNewLeadName] = useState('');

  // New Pipeline Form State
  const [newPipelineName, setNewPipelineName] = useState('');
  const [newPipelineDesc, setNewPipelineDesc] = useState('');
  const [newPipelineCurrency, setNewPipelineCurrency] = useState('INR');
  const [newPipelineStages, setNewPipelineStages] = useState(
    'Inquiry, Consultation Scheduled, Quotation Sent, Advance Paid, Completed, Lost'
  );

  // Active pipeline stages
  const stages = activePipeline.stages;

  // Filter leads for the active pipeline
  const activeLeads = leads.filter((l) =>
    l.pipelineId ? l.pipelineId === activePipeline.id : activePipeline.id === 'pipe_b2b'
  );

  // Move Lead across stages
  const handleMoveStage = (leadId: string, currentStage: string, direction: 'next' | 'prev') => {
    const stageKeys = stages.map((s) => s.key);
    const currentIndex = stageKeys.indexOf(currentStage);
    const newIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;

    if (newIndex >= 0 && newIndex < stageKeys.length) {
      const targetStage = stageKeys[newIndex];
      setLeads((prev) =>
        prev.map((l) => (l.id === leadId ? { ...l, stage: targetStage } : l))
      );
      const stageName = stages.find((s) => s.key === targetStage)?.label || targetStage;
      toast(`Deal moved to "${stageName}"`, 'success');
    }
  };

  // Handle Switch Pipeline
  const handleSelectPipeline = (pipeline: Pipeline) => {
    setActivePipelineId(pipeline.id);
    setSelectedCurrency(pipeline.currency);
    setNewCurrency(pipeline.currency);
    setNewStage(pipeline.stages[0]?.key || 'new');
  };

  // Create New Deal
  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newValue) {
      toast('Please enter title and deal value', 'error');
      return;
    }

    const newLead: Lead = {
      id: `lead_${Date.now()}`,
      pipelineId: activePipeline.id,
      title: newTitle.trim(),
      contact: {
        id: `cnt_new_${Date.now()}`,
        name: newLeadName.trim() || 'WhatsApp Inbound Client',
        phoneNumber: newLeadPhone.trim() || '+91 98000 00000',
        tags: [activePipeline.name.split(' ')[0]],
        lastActive: 'Just now',
      },
      stage: newStage,
      value: parseFloat(newValue) || 50000,
      currency: newCurrency,
      confidence: 60,
      expectedCloseDate: '2026-12-31',
      assignedTo: CURRENT_USER,
      notesCount: 1,
      updatedAt: 'Just now',
    };

    setLeads([newLead, ...leads]);
    setIsAddLeadModalOpen(false);
    setNewTitle('');
    setNewValue('');
    setNewLeadName('');
    toast(`New deal added to ${activePipeline.name}!`, 'success');
  };

  // Create New Pipeline
  const handleCreatePipeline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPipelineName.trim()) {
      toast('Pipeline name is required', 'error');
      return;
    }

    const parsedStages = newPipelineStages
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => ({
        key: s.toLowerCase().replace(/[^a-z0-9]/g, '_'),
        label: s,
      }));

    if (parsedStages.length === 0) {
      toast('At least one stage is required', 'error');
      return;
    }

    const createdPipeline: Pipeline = {
      id: `pipe_${Date.now()}`,
      name: newPipelineName.trim(),
      description: newPipelineDesc.trim() || 'Custom WhatsApp conversion pipeline.',
      currency: newPipelineCurrency,
      stages: parsedStages,
    };

    setPipelines([...pipelines, createdPipeline]);
    setActivePipelineId(createdPipeline.id);
    setSelectedCurrency(createdPipeline.currency);
    setIsAddPipelineModalOpen(false);
    setNewPipelineName('');
    setNewPipelineDesc('');
    toast(`Pipeline "${createdPipeline.name}" created!`, 'success');
  };

  // Pipeline Metrics (using active pipeline leads and active currency)
  const isWonStage = (stageKey: string) =>
    stageKey === 'won' || stageKey === 'booked' || stageKey.includes('won');
  const isLostStage = (stageKey: string) =>
    stageKey === 'lost' || stageKey === 'cancelled' || stageKey.includes('lost');

  const totalPipelineValue = activeLeads
    .filter((l) => !isLostStage(l.stage))
    .reduce((sum, l) => sum + l.value, 0);

  const wonDealsValue = activeLeads
    .filter((l) => isWonStage(l.stage))
    .reduce((sum, l) => sum + l.value, 0);

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-[#14243A]">WhatsApp Sales & Booking Pipelines</h1>
            <Badge variant="whatsapp" size="sm">
              Multi-Pipeline Active
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Track inquiries, quotations, client advances, and revenue with multi-currency support (INR ₹, USD $, EUR €, GBP £).
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Currency Selector */}
          <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 shadow-2xs">
            <Coins className="h-4 w-4 text-emerald-600 shrink-0" />
            <span className="text-xs text-slate-500 font-medium hidden sm:inline">Currency:</span>
            <select
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className="text-xs font-bold text-[#14243A] bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="INR">INR (₹ - Indian Rupee)</option>
              <option value="USD">USD ($ - US Dollar)</option>
              <option value="EUR">EUR (€ - Euro)</option>
              <option value="GBP">GBP (£ - British Pound)</option>
            </select>
          </div>

          <Button
            variant="outline"
            size="sm"
            leftIcon={<Layers className="h-4 w-4" />}
            onClick={() => setIsAddPipelineModalOpen(true)}
          >
            + Add Pipeline
          </Button>

          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => {
              setNewCurrency(selectedCurrency);
              setIsAddLeadModalOpen(true);
            }}
          >
            + New Deal / Booking
          </Button>
        </div>
      </div>

      {/* Pipeline Type Switcher Bar */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-2">
        {pipelines.map((pipe) => {
          const isActive = pipe.id === activePipelineId;
          const pipeLeadsCount = leads.filter((l) =>
            l.pipelineId ? l.pipelineId === pipe.id : pipe.id === 'pipe_b2b'
          ).length;

          return (
            <button
              key={pipe.id}
              onClick={() => handleSelectPipeline(pipe)}
              className={cn(
                'flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150',
                isActive
                  ? 'bg-[#14243A] text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              )}
            >
              <Target className={cn('h-3.5 w-3.5', isActive ? 'text-[#25D366]' : 'text-slate-400')} />
              <span>{pipe.name}</span>
              <span
                className={cn(
                  'text-[10px] px-1.5 py-0.2 rounded-full font-bold',
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                )}
              >
                {pipeLeadsCount}
              </span>
              <span
                className={cn(
                  'text-[10px] font-mono px-1 rounded',
                  isActive ? 'bg-[#25D366] text-[#075E54]' : 'bg-slate-100 text-slate-600'
                )}
              >
                {pipe.currency}
              </span>
            </button>
          );
        })}
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium">Active Pipeline Value</p>
              <p className="text-xl font-bold text-[#14243A] mt-1">
                {formatCurrency(totalPipelineValue, selectedCurrency)}
              </p>
              <span className="text-[10px] text-slate-400 font-medium">
                {activeLeads.length} active deals in this pipeline
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600">
              <TrendingUp className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium">Closed Won / Confirmed Revenue</p>
              <p className="text-xl font-bold text-emerald-600 mt-1">
                {formatCurrency(wonDealsValue, selectedCurrency)}
              </p>
              <span className="text-[10px] text-emerald-600/80 font-medium">
                Payments & contracts confirmed
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium">Active Pipeline Stages</p>
              <p className="text-xl font-bold text-[#14243A] mt-1">{stages.length} Stages</p>
              <span className="text-[10px] text-slate-400">
                Currency: <strong className="text-slate-700">{selectedCurrency}</strong>
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-100 text-slate-700">
              <Target className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Kanban Pipeline Board */}
      <div className="flex gap-3.5 overflow-x-auto pb-4">
        {stages.map((stage) => {
          const stageLeads = activeLeads.filter((l) => l.stage === stage.key);
          const stageTotal = stageLeads.reduce((sum, l) => sum + l.value, 0);

          return (
            <div
              key={stage.key}
              className="flex flex-col rounded-xl bg-slate-100/70 p-3 min-w-[250px] max-w-[280px] shrink-0 border border-slate-200/80"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200">
                <div>
                  <h3 className="text-xs font-bold text-[#14243A]">{stage.label}</h3>
                  <span className="text-[10px] text-emerald-700 font-semibold">
                    {formatCurrency(stageTotal, selectedCurrency)}
                  </span>
                </div>
                <span className="h-5 w-5 rounded-full bg-white text-slate-700 text-[10px] font-bold flex items-center justify-center border border-slate-200 shadow-2xs">
                  {stageLeads.length}
                </span>
              </div>

              {/* Column Cards */}
              <div className="space-y-2.5 flex-1 overflow-y-auto max-h-[calc(100vh-22rem)]">
                {stageLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="group rounded-lg bg-white p-3 shadow-2xs border border-slate-200/90 hover:border-slate-300 hover:shadow-xs transition-all space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-1">
                      <p className="text-xs font-semibold text-[#14243A] leading-tight">
                        {lead.title}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold text-emerald-700">
                        {formatCurrency(lead.value, selectedCurrency)}
                      </div>
                      <Badge variant="whatsapp" size="sm">
                        {lead.confidence}% Win Prob
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[10px] text-slate-500">
                      <div className="flex items-center gap-1.5 truncate">
                        <Avatar
                          src={lead.contact.avatarUrl}
                          name={lead.contact.name}
                          size="sm"
                        />
                        <div className="truncate">
                          <p className="font-semibold text-slate-800 truncate">{lead.contact.name}</p>
                          <p className="text-[9px] text-slate-400 font-mono truncate">{lead.contact.phoneNumber}</p>
                        </div>
                      </div>
                      <NavLink
                        to="/inbox"
                        className="text-slate-400 hover:text-[#25D366] transition-colors p-1 shrink-0"
                        title="Chat on WhatsApp"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                      </NavLink>
                    </div>

                    {/* Move Stage Quick Controls */}
                    <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                      <button
                        onClick={() => handleMoveStage(lead.id, lead.stage, 'prev')}
                        disabled={stage.key === stages[0]?.key}
                        className="text-[10px] text-slate-400 hover:text-slate-700 disabled:opacity-20 cursor-pointer"
                      >
                        ← Prev
                      </button>
                      <button
                        onClick={() => handleMoveStage(lead.id, lead.stage, 'next')}
                        disabled={stage.key === stages[stages.length - 1]?.key}
                        className="text-[10px] font-semibold text-slate-700 hover:text-[#14243A] disabled:opacity-20 flex items-center gap-0.5 cursor-pointer"
                      >
                        Next →
                      </button>
                    </div>
                  </div>
                ))}

                {stageLeads.length === 0 && (
                  <div className="py-8 text-center text-[11px] text-slate-400 border border-dashed border-slate-200 rounded-lg">
                    No deals in this stage
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal 1: Create New Deal / Booking */}
      <Modal
        isOpen={isAddLeadModalOpen}
        onClose={() => setIsAddLeadModalOpen(false)}
        title="Create New Deal / Client Booking"
        description={`Add an inquiry or confirmed booking to "${activePipeline.name}".`}
      >
        <form onSubmit={handleCreateLead} className="space-y-4">
          <Input
            label="Deal / Booking Title"
            placeholder="e.g. Udaipur 3-Day Wedding Package or Enterprise 10k WhatsApp Suite"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Deal Value Amount"
              type="number"
              placeholder="150000"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              required
            />

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Currency</label>
              <select
                value={newCurrency}
                onChange={(e) => setNewCurrency(e.target.value)}
                className="w-full text-xs rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-medium text-slate-800 focus:outline-none"
              >
                <option value="INR">INR (₹ - Indian Rupee)</option>
                <option value="USD">USD ($ - US Dollar)</option>
                <option value="EUR">EUR (€ - Euro)</option>
                <option value="GBP">GBP (£ - British Pound)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Client Name"
              placeholder="e.g. Priyanshu & Neha"
              value={newLeadName}
              onChange={(e) => setNewLeadName(e.target.value)}
            />

            <Input
              label="WhatsApp Phone (E.164)"
              placeholder="+91 98200 12345"
              value={newLeadPhone}
              onChange={(e) => setNewLeadPhone(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Initial Pipeline Stage</label>
            <select
              value={newStage}
              onChange={(e) => setNewStage(e.target.value)}
              className="w-full text-xs rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-medium text-slate-800 focus:outline-none"
            >
              {stages.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsAddLeadModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Create Deal
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: Create New Custom Pipeline */}
      <Modal
        isOpen={isAddPipelineModalOpen}
        onClose={() => setIsAddPipelineModalOpen(false)}
        title="Create New Custom Pipeline"
        description="Set up a new workflow pipeline tailored to your sales process or service offerings."
      >
        <form onSubmit={handleCreatePipeline} className="space-y-4">
          <Input
            label="Pipeline Name"
            placeholder="e.g. Wedding & Event Bookings, Real Estate Leads, B2B Dispatch"
            value={newPipelineName}
            onChange={(e) => setNewPipelineName(e.target.value)}
            required
          />

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Default Currency</label>
            <select
              value={newPipelineCurrency}
              onChange={(e) => setNewPipelineCurrency(e.target.value)}
              className="w-full text-xs rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-medium text-slate-800 focus:outline-none"
            >
              <option value="INR">INR (₹ - Indian Rupee)</option>
              <option value="USD">USD ($ - US Dollar)</option>
              <option value="EUR">EUR (€ - Euro)</option>
              <option value="GBP">GBP (£ - British Pound)</option>
            </select>
          </div>

          <Input
            label="Description (Optional)"
            placeholder="Brief explanation of this pipeline's goal"
            value={newPipelineDesc}
            onChange={(e) => setNewPipelineDesc(e.target.value)}
          />

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">
              Stages (Comma-separated list)
            </label>
            <textarea
              rows={3}
              value={newPipelineStages}
              onChange={(e) => setNewPipelineStages(e.target.value)}
              placeholder="Inquiry, Availability Check, Quote Sent, Advance Received, Confirmed, Lost"
              className="w-full text-xs rounded-lg border border-slate-300 p-2.5 text-slate-800 focus:outline-none focus:border-[#14243A]"
              required
            />
            <p className="text-[11px] text-slate-400">
              Stages will be displayed as columns in your Kanban board from left to right.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsAddPipelineModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Create Pipeline
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
