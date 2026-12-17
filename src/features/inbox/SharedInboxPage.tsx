import React, { useState } from 'react';
import {
  Search,
  Filter,
  Send,
  Sparkles,
  Paperclip,
  Smile,
  Check,
  CheckCheck,
  UserCheck,
  Clock,
  Tag,
  AlertCircle,
  MoreVertical,
  ChevronLeft,
  Info,
  Phone,
  Mail,
  Building,
  Target,
  FileText,
  Shield,
  Bot,
  Zap,
} from 'lucide-react';
import {
  DEMO_CONVERSATIONS,
  DEMO_MESSAGES,
  DEMO_CONTACTS,
  TEAM_MEMBERS,
  CURRENT_USER,
} from '../../constants/demoData';
import { Conversation, Message, Contact, LeadStage, User } from '../../types';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { SimulatedBadge } from '../../components/ui/SimulatedBadge';
import { useToast } from '../../context/ToastContext';
import { cn } from '../../lib/utils';

export const SharedInboxPage: React.FC = () => {
  const { toast } = useToast();

  // State
  const [conversations, setConversations] = useState<Conversation[]>(DEMO_CONVERSATIONS);
  const [selectedConversationId, setSelectedConversationId] = useState<string>('conv_001');
  const [messagesMap, setMessagesMap] = useState<Record<string, Message[]>>(DEMO_MESSAGES);
  const [inputText, setInputText] = useState<string>('');
  const [isInternalNote, setIsInternalNote] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterTab, setFilterTab] = useState<'all' | 'unread' | 'assigned_to_me' | 'open'>('all');
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [aiDraftSuggestion, setAiDraftSuggestion] = useState<string | null>(null);

  // Mobile navigation state: 'list' | 'chat' | 'info'
  const [mobileView, setMobileView] = useState<'list' | 'chat' | 'info'>('list');

  // Active conversation & messages
  const activeConversation =
    conversations.find((c) => c.id === selectedConversationId) || conversations[0];
  const activeMessages = messagesMap[activeConversation.id] || [];

  // Filter conversations
  const filteredConversations = conversations.filter((c) => {
    const matchesSearch =
      c.contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.contact.phoneNumber.includes(searchQuery) ||
      c.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (filterTab === 'unread') return c.unreadCount > 0;
    if (filterTab === 'assigned_to_me') return c.assignedTo?.id === CURRENT_USER.id;
    if (filterTab === 'open') return c.status === 'open';
    return true;
  });

  // Handle Send Message
  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      conversationId: activeConversation.id,
      senderType: isInternalNote ? 'agent' : 'agent',
      senderName: CURRENT_USER.name,
      content: inputText.trim(),
      timestamp: new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date()),
      status: 'delivered',
      isInternalNote: isInternalNote,
    };

    setMessagesMap((prev) => ({
      ...prev,
      [activeConversation.id]: [...(prev[activeConversation.id] || []), newMessage],
    }));

    // Update conversation lastMessage
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversation.id
          ? {
              ...c,
              lastMessage: newMessage,
              updatedAt: 'Just now',
            }
          : c
      )
    );

    setInputText('');
    setAiDraftSuggestion(null);

    toast(
      isInternalNote
        ? 'Internal note saved (visible to team only)'
        : 'Simulated WhatsApp message dispatched to Meta sandbox',
      'success'
    );
  };

  // Trigger Simulated AI Draft
  const handleGenerateAIDraft = () => {
    setIsGeneratingAI(true);
    toast('Generating response with Gemini AI Provider (Simulated)...', 'info');

    setTimeout(() => {
      const generatedDraft = `Hello ${activeConversation.contact.name.split(' ')[0]}, thank you for reaching out to Nexus Logistics. I have verified our dispatch schedule and our SLA uptime of 99.95%. Would you like me to reserve your deployment slot for next Monday?`;
      setAiDraftSuggestion(generatedDraft);
      setInputText(generatedDraft);
      setIsGeneratingAI(false);
      toast('AI reply draft generated based on knowledge base!', 'success');
    }, 700);
  };

  // Change Lead Stage
  const handleStageChange = (newStage: LeadStage) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversation.id
          ? {
              ...c,
              contact: {
                ...c.contact,
                leadStage: newStage,
              },
            }
          : c
      )
    );
    toast(`Lead stage updated to ${newStage.toUpperCase()}`, 'success');
  };

  // Change Assignee
  const handleAssigneeChange = (memberId: string) => {
    const member = TEAM_MEMBERS.find((m) => m.id === memberId);
    if (!member) return;

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversation.id
          ? {
              ...c,
              assignedTo: {
                id: member.id,
                name: member.name,
                email: member.email,
                role: member.role,
              },
            }
          : c
      )
    );
    toast(`Conversation assigned to ${member.name}`, 'info');
  };

  return (
    <div className="flex h-[calc(100vh-3.5rem)] w-full overflow-hidden bg-white">
      {/* =========================================================================
          PANEL 1 (LEFT): Conversations List & Filters
          Hidden on mobile when chat or info view is active
         ========================================================================= */}
      <div
        className={cn(
          'w-full md:w-80 lg:w-96 flex flex-col border-r border-slate-200 bg-white shrink-0',
          mobileView !== 'list' && 'hidden md:flex'
        )}
      >
        {/* Header & Search */}
        <div className="p-3.5 border-b border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#14243A] flex items-center gap-2">
              WhatsApp Inbox
              <Badge variant="whatsapp" size="sm">
                Live
              </Badge>
            </h2>
            <SimulatedBadge type="whatsapp" subtle />
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search conversations, tags, numbers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#14243A]"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <button
              onClick={() => setFilterTab('all')}
              className={cn(
                'px-2.5 py-1 rounded-full font-medium text-[11px] whitespace-nowrap transition-colors',
                filterTab === 'all'
                  ? 'bg-[#14243A] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              )}
            >
              All ({conversations.length})
            </button>
            <button
              onClick={() => setFilterTab('unread')}
              className={cn(
                'px-2.5 py-1 rounded-full font-medium text-[11px] whitespace-nowrap transition-colors',
                filterTab === 'unread'
                  ? 'bg-[#14243A] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              )}
            >
              Unread
            </button>
            <button
              onClick={() => setFilterTab('assigned_to_me')}
              className={cn(
                'px-2.5 py-1 rounded-full font-medium text-[11px] whitespace-nowrap transition-colors',
                filterTab === 'assigned_to_me'
                  ? 'bg-[#14243A] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              )}
            >
              Mine
            </button>
          </div>
        </div>

        {/* Conversation List Items */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
          {filteredConversations.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              No matching WhatsApp conversations found.
            </div>
          ) : (
            filteredConversations.map((conv) => {
              const isSelected = conv.id === selectedConversationId;

              return (
                <div
                  key={conv.id}
                  onClick={() => {
                    setSelectedConversationId(conv.id);
                    setMobileView('chat');
                    // Mark as read in state
                    setConversations((prev) =>
                      prev.map((c) => (c.id === conv.id ? { ...c, unreadCount: 0 } : c))
                    );
                  }}
                  className={cn(
                    'flex items-start gap-3 p-3.5 cursor-pointer transition-colors border-l-3',
                    isSelected
                      ? 'bg-slate-50/90 border-[#25D366]'
                      : 'border-transparent hover:bg-slate-50'
                  )}
                >
                  <Avatar
                    src={conv.contact.avatarUrl}
                    name={conv.contact.name}
                    size="md"
                    status="online"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-xs font-semibold text-[#14243A] truncate">
                        {conv.contact.name}
                      </span>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {conv.updatedAt}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-1">
                      {conv.lastMessage.content}
                    </p>
                    <div className="flex items-center justify-between mt-1.5">
                      <div className="flex items-center gap-1 overflow-hidden">
                        {conv.tags.slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      {conv.unreadCount > 0 && (
                        <span className="h-4 min-w-[16px] px-1 rounded-full bg-[#25D366] text-white text-[10px] font-bold flex items-center justify-center">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* =========================================================================
          PANEL 2 (CENTER): Active Conversation & Composer
          Displayed on mobile when mobileView === 'chat'
         ========================================================================= */}
      <div
        className={cn(
          'flex-1 flex flex-col h-full bg-[#F3F4F6] relative overflow-hidden',
          mobileView !== 'chat' && 'hidden md:flex'
        )}
      >
        {/* Chat Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 shadow-2xs z-10">
          <div className="flex items-center gap-3">
            {/* Back button for mobile */}
            <button
              onClick={() => setMobileView('list')}
              className="md:hidden rounded-lg p-1.5 text-slate-600 hover:bg-slate-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <Avatar
              src={activeConversation.contact.avatarUrl}
              name={activeConversation.contact.name}
              size="sm"
              status="online"
            />

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-bold text-[#14243A]">
                  {activeConversation.contact.name}
                </h3>
                <span className="text-[11px] text-slate-400 font-mono">
                  {activeConversation.contact.phoneNumber}
                </span>
              </div>
              <p className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                WhatsApp 24-hr session open
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setMobileView((prev) => (prev === 'info' ? 'chat' : 'info'))
              }
              className="lg:hidden rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              title="Customer profile"
            >
              <Info className="h-4 w-4" />
            </button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast('Conversation marked as resolved', 'success')}
            >
              Resolve
            </Button>
          </div>
        </div>

        {/* WhatsApp Chat Bubbles Background */}
        <div
          className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#EFEAE2]/30"
          style={{
            backgroundImage:
              'radial-gradient(#CBD5E1 0.75px, transparent 0.75px)',
            backgroundSize: '16px 16px',
          }}
        >
          {/* Simulated Disclaimer Banner */}
          <div className="flex justify-center">
            <div className="bg-white/90 backdrop-blur-xs border border-amber-200 text-amber-900 rounded-lg px-3 py-1 text-[11px] font-medium flex items-center gap-1.5 shadow-2xs">
              <Shield className="h-3.5 w-3.5 text-amber-600" />
              <span>Simulated WhatsApp Sandbox — Local development mode</span>
            </div>
          </div>

          {activeMessages.map((msg) => {
            const isCustomer = msg.senderType === 'customer';
            const isNote = msg.isInternalNote;

            if (isNote) {
              return (
                <div key={msg.id} className="flex justify-center my-2">
                  <div className="max-w-md bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 shadow-2xs">
                    <div className="flex items-center justify-between mb-1 font-semibold text-[11px] text-amber-800">
                      <span>🔒 Internal Team Note</span>
                      <span>{msg.timestamp}</span>
                    </div>
                    <p>{msg.content}</p>
                    <span className="text-[10px] text-amber-700/80 mt-1 block">
                      Added by {msg.senderName} • Only visible to your team
                    </span>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className={cn('flex flex-col', isCustomer ? 'items-start' : 'items-end')}
              >
                <div
                  className={cn(
                    'relative max-w-[85%] sm:max-w-md rounded-2xl px-4 py-2.5 text-xs shadow-xs',
                    isCustomer
                      ? 'bg-white text-slate-800 rounded-tl-xs border border-slate-200/80'
                      : 'bg-[#DCF8C6] text-slate-900 rounded-tr-xs border border-[#b8e899]/70'
                  )}
                >
                  {msg.aiSuggested && (
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-800 mb-1">
                      <Sparkles className="h-3 w-3 text-emerald-600" />
                      <span>AI Draft Suggestion</span>
                    </div>
                  )}

                  <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>

                  <div className="flex items-center justify-end gap-1.5 mt-1 text-[10px] text-slate-400 select-none">
                    <span>{msg.timestamp}</span>
                    {!isCustomer && (
                      <span>
                        {msg.status === 'read' ? (
                          <CheckCheck className="h-3.5 w-3.5 text-sky-500 inline" />
                        ) : msg.status === 'delivered' ? (
                          <CheckCheck className="h-3.5 w-3.5 text-slate-400 inline" />
                        ) : (
                          <Check className="h-3.5 w-3.5 text-slate-400 inline" />
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* AI Suggestion Bar (if available) */}
        {aiDraftSuggestion && (
          <div className="bg-indigo-50/90 border-t border-indigo-100 p-2.5 px-4 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 overflow-hidden">
              <Sparkles className="h-4 w-4 text-indigo-600 shrink-0" />
              <span className="text-indigo-900 font-medium truncate">
                AI Draft ready:{' '}
                <span className="italic font-normal opacity-90">{aiDraftSuggestion}</span>
              </span>
            </div>
            <button
              onClick={() => setAiDraftSuggestion(null)}
              className="text-xs text-indigo-700 hover:text-indigo-900 font-semibold shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Composer Toolbar & Input Area */}
        <div className="border-t border-slate-200 bg-white p-3 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {/* Internal Note Toggle */}
              <button
                type="button"
                onClick={() => setIsInternalNote(!isInternalNote)}
                className={cn(
                  'px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors',
                  isInternalNote
                    ? 'bg-amber-100 text-amber-800 border border-amber-300'
                    : 'text-slate-600 hover:bg-slate-100'
                )}
              >
                <FileText className="h-3.5 w-3.5" />
                {isInternalNote ? 'Internal Note Mode' : 'WhatsApp Message'}
              </button>

              {/* Quick AI Suggestion Trigger */}
              <Button
                size="sm"
                variant="ghost"
                isLoading={isGeneratingAI}
                onClick={handleGenerateAIDraft}
                leftIcon={<Sparkles className="h-3.5 w-3.5 text-indigo-600" />}
                className="text-xs text-indigo-700 hover:bg-indigo-50"
              >
                Draft AI Reply
              </Button>
            </div>

            <span className="text-[10px] text-slate-400">Press Enter to send</span>
          </div>

          <div className="flex items-end gap-2">
            <textarea
              rows={2}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder={
                isInternalNote
                  ? 'Type an internal note visible only to your teammates...'
                  : 'Type a WhatsApp reply (24-hr session active)...'
              }
              className={cn(
                'flex-1 resize-none rounded-lg border p-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1',
                isInternalNote
                  ? 'border-amber-300 bg-amber-50/30 focus:border-amber-500 focus:ring-amber-500'
                  : 'border-slate-300 bg-white focus:border-[#14243A] focus:ring-[#14243A]'
              )}
            />

            <Button
              onClick={handleSendMessage}
              variant={isInternalNote ? 'primary' : 'whatsapp'}
              className="h-10 px-4 shrink-0"
              leftIcon={<Send className="h-3.5 w-3.5" />}
            >
              {isInternalNote ? 'Note' : 'Send'}
            </Button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          PANEL 3 (RIGHT): Customer Profile, CRM Tags, Lead Stage & Assignment
          Visible on desktop or on mobile when mobileView === 'info'
         ========================================================================= */}
      <div
        className={cn(
          'w-full lg:w-80 flex flex-col border-l border-slate-200 bg-white shrink-0 overflow-y-auto p-4 space-y-5',
          mobileView !== 'info' && 'hidden lg:flex'
        )}
      >
        {/* Mobile close button */}
        <div className="flex items-center justify-between lg:hidden pb-2 border-b border-slate-100">
          <span className="text-xs font-semibold text-slate-700">Contact Details</span>
          <button
            onClick={() => setMobileView('chat')}
            className="text-xs text-slate-500 hover:text-slate-800"
          >
            Back to Chat
          </button>
        </div>

        {/* Profile Card */}
        <div className="text-center pb-4 border-b border-slate-100">
          <Avatar
            src={activeConversation.contact.avatarUrl}
            name={activeConversation.contact.name}
            size="lg"
            className="mx-auto mb-2"
          />
          <h4 className="text-sm font-bold text-[#14243A]">
            {activeConversation.contact.name}
          </h4>
          <p className="text-xs text-slate-500">{activeConversation.contact.company}</p>

          <div className="flex justify-center gap-2 mt-3">
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
              <Phone className="h-3 w-3 text-slate-400" />
              {activeConversation.contact.phoneNumber}
            </span>
          </div>
        </div>

        {/* Lead Stage Selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Target className="h-3.5 w-3.5 text-slate-500" />
            CRM Lead Stage
          </label>
          <select
            value={activeConversation.contact.leadStage || 'new'}
            onChange={(e) => handleStageChange(e.target.value as LeadStage)}
            className="w-full text-xs rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-medium text-slate-800 focus:outline-none focus:border-[#14243A]"
          >
            <option value="new">New Lead</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="proposal">Proposal Sent</option>
            <option value="won">Closed Won</option>
            <option value="lost">Closed Lost</option>
          </select>
        </div>

        {/* Assignee Selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <UserCheck className="h-3.5 w-3.5 text-slate-500" />
            Assigned Agent
          </label>
          <select
            value={activeConversation.assignedTo?.id || ''}
            onChange={(e) => handleAssigneeChange(e.target.value)}
            className="w-full text-xs rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-medium text-slate-800 focus:outline-none focus:border-[#14243A]"
          >
            {TEAM_MEMBERS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.role.toUpperCase()})
              </option>
            ))}
          </select>
        </div>

        {/* Tags */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5 text-slate-500" />
              Conversation Tags
            </label>
            <button
              onClick={() => toast('Tag management modal opened', 'info')}
              className="text-[11px] text-slate-500 hover:text-slate-800 font-medium"
            >
              + Add
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {activeConversation.tags.map((t) => (
              <Badge key={t} variant="default" size="sm">
                {t}
              </Badge>
            ))}
          </div>
        </div>

        {/* AI Intent & Policy Card */}
        <div className="rounded-lg border border-indigo-100 bg-indigo-50/50 p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-900">
            <Bot className="h-3.5 w-3.5 text-indigo-600" />
            <span>AI Concierge Classification</span>
          </div>
          <p className="text-[11px] text-indigo-800 leading-snug">
            Intent: <strong>Contract Review & Throughput Inquiries</strong>
          </p>
          <p className="text-[11px] text-slate-600">
            Policy check: Passed. No competitor pricing or sensitive terms detected.
          </p>
        </div>

        {/* Customer History Notes */}
        <div className="space-y-1.5 pt-2 border-t border-slate-100">
          <label className="text-xs font-bold text-slate-700">Account History</label>
          <p className="text-xs text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-200">
            {activeConversation.contact.notes || 'No customer history notes recorded.'}
          </p>
        </div>
      </div>
    </div>
  );
};
