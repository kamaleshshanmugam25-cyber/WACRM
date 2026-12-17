import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Users,
  Search,
  Plus,
  Filter,
  MessageSquare,
  Phone,
  Mail,
  Building,
  Tag,
  Download,
  Upload,
  MoreHorizontal,
  CheckCircle2,
} from 'lucide-react';
import { DEMO_CONTACTS, TEAM_MEMBERS } from '../../constants/demoData';
import { Contact, LeadStage } from '../../types';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../context/ToastContext';
import { SimulatedBadge } from '../../components/ui/SimulatedBadge';

export const ContactsPage: React.FC = () => {
  const { toast } = useToast();
  const [contacts, setContacts] = useState<Contact[]>(DEMO_CONTACTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Contact Form State
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newTag, setNewTag] = useState('');

  // Collect all unique tags
  const allTags = Array.from(new Set(contacts.flatMap((c) => c.tags)));

  // Filtered contacts
  const filteredContacts = contacts.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phoneNumber.includes(searchQuery) ||
      (c.company && c.company.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTag = selectedTag === 'all' || c.tags.includes(selectedTag);

    return matchesSearch && matchesTag;
  });

  const handleCreateContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim()) {
      toast('Name and WhatsApp phone number are required', 'error');
      return;
    }

    const newContact: Contact = {
      id: `cnt_${Date.now()}`,
      name: newName.trim(),
      phoneNumber: newPhone.trim(),
      email: newEmail.trim() || undefined,
      company: newCompany.trim() || undefined,
      tags: newTag.trim() ? [newTag.trim()] : ['New Inbound'],
      leadStage: 'new',
      lastActive: 'Just now',
      notes: 'Manually created contact profile in CRM.',
    };

    setContacts([newContact, ...contacts]);
    setIsAddModalOpen(false);
    setNewName('');
    setNewPhone('');
    setNewEmail('');
    setNewCompany('');
    setNewTag('');

    toast(`Contact "${newContact.name}" created successfully!`, 'success');
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-[#14243A]">Contacts & Accounts</h1>
            <Badge variant="neutral" size="sm">
              {contacts.length} Total
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Synchronized WhatsApp address book with business tags, CRM stages, and chat history.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Download className="h-4 w-4" />}
            onClick={() => toast('Exported CSV with 5 contacts (Simulated)', 'info')}
          >
            Export
          </Button>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => setIsAddModalOpen(true)}
          >
            Add Contact
          </Button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, phone, or company..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#14243A]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <span className="text-xs text-slate-500 font-medium shrink-0">Tag:</span>
          <select
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none"
          >
            <option value="all">All Tags</option>
            {allTags.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Contacts Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50/70 text-slate-500 font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Phone (WhatsApp)</th>
                <th className="px-5 py-3">Tags</th>
                <th className="px-5 py-3">Lead Stage</th>
                <th className="px-5 py-3">Assigned To</th>
                <th className="px-5 py-3">Last Active</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredContacts.map((contact) => (
                <tr key={contact.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={contact.avatarUrl}
                        name={contact.name}
                        size="md"
                        status="online"
                      />
                      <div>
                        <p className="font-semibold text-[#14243A]">{contact.name}</p>
                        <p className="text-[11px] text-slate-400">{contact.company || contact.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-[11px] text-slate-600">
                    {contact.phoneNumber}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex flex-wrap gap-1">
                      {contact.tags.map((t) => (
                        <span
                          key={t}
                          className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge
                      variant={
                        contact.leadStage === 'won'
                          ? 'success'
                          : contact.leadStage === 'proposal'
                          ? 'warning'
                          : 'default'
                      }
                      size="sm"
                    >
                      {(contact.leadStage || 'new').toUpperCase()}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    {contact.assignedTo ? contact.assignedTo.name : 'Unassigned'}
                  </td>
                  <td className="px-5 py-3.5 text-slate-400">{contact.lastActive}</td>
                  <td className="px-5 py-3.5 text-right">
                    <NavLink to="/inbox">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-[#25D366] hover:bg-emerald-50 h-8 px-2.5"
                        leftIcon={<MessageSquare className="h-3.5 w-3.5 text-[#25D366]" />}
                      >
                        Chat
                      </Button>
                    </NavLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Contact Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New WhatsApp Contact"
        description="Create a new customer profile and immediately initiate or receive WhatsApp messages."
      >
        <form onSubmit={handleCreateContact} className="space-y-4">
          <Input
            label="Full Name"
            placeholder="e.g. Rachel Adams"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
          />

          <Input
            label="WhatsApp Phone Number (E.164 format)"
            placeholder="e.g. +14155550198"
            value={newPhone}
            onChange={(e) => setNewPhone(e.target.value)}
            helperText="Include country code (+1 for US, +44 for UK, etc.)"
            required
          />

          <Input
            label="Email Address (Optional)"
            type="email"
            placeholder="rachel@company.com"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
          />

          <Input
            label="Company Name (Optional)"
            placeholder="Acme Corporation"
            value={newCompany}
            onChange={(e) => setNewCompany(e.target.value)}
          />

          <Input
            label="Initial Tag"
            placeholder="e.g. Enterprise, High Priority"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
          />

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsAddModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Contact
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
