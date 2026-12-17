export type Role = 'owner' | 'admin' | 'agent' | 'viewer';

export type LeadStage =
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'proposal'
  | 'won'
  | 'lost'
  | 'inquiry'
  | 'availability_checked'
  | 'quote_sent'
  | 'token_received'
  | 'booked'
  | 'cancelled'
  | string;

export interface PipelineStage {
  key: string;
  label: string;
  color?: string;
}

export interface Pipeline {
  id: string;
  name: string;
  description: string;
  currency: string;
  stages: PipelineStage[];
}

export type MessageStatus = 'sent' | 'delivered' | 'read' | 'failed' | 'pending';

export type ConversationStatus = 'open' | 'pending' | 'resolved' | 'snoozed';

export type AIResponseMode = 'disabled' | 'draft_approval' | 'auto_restricted';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: Role;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  plan: 'Starter' | 'Professional Growth' | 'Enterprise';
  timezone: string;
  phone: string;
  createdAt: string;
  logoUrl?: string;
  membersCount: number;
}

export interface Contact {
  id: string;
  name: string;
  phoneNumber: string;
  email?: string;
  company?: string;
  avatarUrl?: string;
  tags: string[];
  notes?: string;
  leadStage?: LeadStage;
  assignedTo?: User;
  lastActive: string;
  unreadCount?: number;
  customFields?: Record<string, string>;
}

export interface Message {
  id: string;
  conversationId: string;
  senderType: 'customer' | 'agent' | 'bot' | 'system';
  senderName?: string;
  content: string;
  timestamp: string;
  status: MessageStatus;
  mediaUrl?: string;
  mediaType?: 'image' | 'document' | 'audio' | 'video';
  isInternalNote?: boolean;
  aiSuggested?: boolean;
}

export interface Conversation {
  id: string;
  contact: Contact;
  lastMessage: Message;
  status: ConversationStatus;
  unreadCount: number;
  assignedTo?: User;
  tags: string[];
  updatedAt: string;
  slaBreachMinutes?: number;
  channel: 'whatsapp';
  whatsappPhoneNumberId?: string;
}

export interface Lead {
  id: string;
  title: string;
  pipelineId?: string;
  contact: Contact;
  stage: LeadStage;
  value: number;
  currency: string;
  confidence: number;
  expectedCloseDate: string;
  assignedTo: User;
  notesCount: number;
  updatedAt: string;
}

export interface AIPolicy {
  id: string;
  mode: AIResponseMode;
  provider: 'gemini' | 'openai' | 'mock';
  modelName: string;
  apiKeyConfigured: boolean;
  maxTokensPerReply: number;
  temperature: number;
  systemPrompt: string;
  greetingMessage: string;
  humanHandoffKeywords: string[];
  prohibitedTopics: string[];
  knowledgeSnippets: {
    id: string;
    title: string;
    content: string;
    isActive: boolean;
  }[];
  monthlyTokenQuota: number;
  tokensUsedThisMonth: number;
}

export interface AutomationRule {
  id: string;
  name: string;
  description: string;
  trigger: 'message_received' | 'lead_created' | 'tag_added' | 'sla_warning';
  conditions: string;
  action: 'send_template' | 'assign_agent' | 'change_stage' | 'trigger_ai';
  isActive: boolean;
  executionsCount: number;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: 'active' | 'invited' | 'disabled';
  lastSeen: string;
  assignedConversationsCount: number;
}

export interface WhatsAppConfig {
  wabaId: string;
  phoneNumberId: string;
  displayPhoneNumber: string;
  qualityRating: 'GREEN' | 'YELLOW' | 'RED';
  messagingLimit: string;
  webhookStatus: 'connected' | 'error' | 'pending';
  verifyToken: string;
  callbackUrl: string;
  isSimulatedDevMode: boolean;
}
