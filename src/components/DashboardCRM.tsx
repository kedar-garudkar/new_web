import React, { useState, useMemo } from 'react';
import { Lead, Client, Employee, LeadPipelineStage } from '../types';
import {
  TrendingUp,
  AlertTriangle,
  UserPlus,
  ArrowRight,
  Sparkles,
  FileSpreadsheet,
  Check,
  Search,
  Users
} from 'lucide-react';

interface CRMProps {
  leads: Lead[];
  clients: Client[];
  salesReps: Employee[];
  onAddLead: (lead: Omit<Lead, 'id' | 'createdAt' | 'lastActivityDate' | 'numActivities' | 'duplicateChecked'>) => void;
  onUpdateLeadStage: (id: string, stage: LeadPipelineStage) => void;
  onMergeLeads: (leadToKeepId: string, leadToDeleteId: string) => void;
  onTriggerAutoAssignment: (leadId: string) => void;
  userRole: string;
}

const PIPELINE_STAGES: LeadPipelineStage[] = [
  'Lead',
  'Qualification',
  'Meeting/Demo',
  'Requirement Gathering',
  'Proposal',
  'Negotiation',
  'Approval',
  'Contract',
  'Order'
];

export default function DashboardCRM({
  leads,
  clients,
  salesReps,
  onAddLead,
  onUpdateLeadStage,
  onMergeLeads,
  onTriggerAutoAssignment,
  userRole
}: CRMProps) {
  const [search, setSearch] = useState('');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(leads[0]?.id || null);

  // Form states
  const [newCompanyName, setNewCompanyName] = useState('');
  const [newContactName, setNewContactName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newValue, setNewValue] = useState(150000);
  const [newConfidence, setNewConfidence] = useState(30);
  const [newNotes, setNewNotes] = useState('');
  const [showForm, setShowForm] = useState(false);

  // Selected lead detailed view
  const selectedLead = useMemo(() => leads.find((l) => l.id === selectedLeadId), [leads, selectedLeadId]);

  // Duplicate candidates scanner
  const duplicatesScan = useMemo(() => {
    const candidates: Array<{ lead1: Lead; lead2: Lead; matchType: string }> = [];
    for (let i = 0; i < leads.length; i++) {
      for (let j = i + 1; j < leads.length; j++) {
        const l1 = leads[i];
        const l2 = leads[j];
        
        // 1. Check if same email or contact
        const emailMatch = l1.email.toLowerCase() === l2.email.toLowerCase();
        
        // 2. Check if highly similar name string (e.g. Apex Global Logistics and Apex Logistics LLC)
        const name1 = l1.companyName.toLowerCase().replace(/[^a-z0-p]/g, '');
        const name2 = l2.companyName.toLowerCase().replace(/[^a-z0-p]/g, '');
        const lcsLength = (str1: string, str2: string) => {
          let common = 0;
          for (let c of str1) {
            if (str2.includes(c)) common++;
          }
          return common / Math.max(str1.length, str2.length);
        };
        const nameSimilarity = lcsLength(name1, name2);
        
        if (emailMatch || nameSimilarity > 0.75) {
          candidates.push({
            lead1: l1,
            lead2: l2,
            matchType: emailMatch ? 'Identical Email Roster Match' : 'Highly Similar Company Name'
          });
        }
      }
    }
    return candidates;
  }, [leads]);

  // Total Forecast analysis
  const stats = useMemo(() => {
    let totalValue = 0;
    let weightedValue = 0;
    leads.forEach((l) => {
      totalValue += l.estimatedValue;
      weightedValue += l.estimatedValue * (l.confidence / 100);
    });
    return {
      totalValue,
      weightedValue,
      count: leads.length
    };
  }, [leads]);

  const filteredLeads = useMemo(() => {
    return leads.filter(
      (l) =>
        l.companyName.toLowerCase().includes(search.toLowerCase()) ||
        l.contactName.toLowerCase().includes(search.toLowerCase()) ||
        l.notes.toLowerCase().includes(search.toLowerCase())
    );
  }, [leads, search]);

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompanyName || !newContactName || !newEmail) return;

    // Pick a sales rep in rotation
    const rotationRepId = salesReps[leads.length % salesReps.length]?.id || salesReps[0]?.id || 'emp-04';

    onAddLead({
      companyName: newCompanyName,
      contactName: newContactName,
      email: newEmail,
      stage: 'Lead',
      estimatedValue: newValue,
      confidence: newConfidence,
      salesRepId: rotationRepId,
      notes: newNotes || 'Lead initiated via manual sales intake wizard.'
    });

    // Reset Form
    setNewCompanyName('');
    setNewContactName('');
    setNewEmail('');
    setNewNotes('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Forecast header section */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Deals</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-800">{stats.count}</span>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Pipeline Active</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Gross Value</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-800">${stats.totalValue.toLocaleString()}</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Weighted Forecast</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-800">${Math.round(stats.weightedValue).toLocaleString()}</span>
            <span className="text-[10px] text-indigo-500 font-semibold bg-indigo-50 px-2 py-0.5 rounded-full">
              Confidence-Based
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Auto Assignment</span>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-xs font-bold text-indigo-600 bg-slate-50 border border-slate-100 rounded px-2 py-1 flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              Round-Robin Active
            </span>
          </div>
        </div>
      </div>

      {/* Duplicate detection warnings bar */}
      {duplicatesScan.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
          <div className="flex gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h5 className="text-xs font-bold text-amber-800">Potential Leads Duplication Triggered</h5>
              <div className="mt-2 space-y-2.5">
                {duplicatesScan.map((dup, idx) => (
                  <div key={idx} className="flex flex-wrap items-center justify-between gap-2.5 rounded-lg border border-amber-200/60 bg-white p-3 text-xs shadow-sm">
                    <div>
                      <span className="font-semibold text-slate-800">
                        "{dup.lead1.companyName}"
                      </span>{' '}
                      and{' '}
                      <span className="font-semibold text-slate-800">
                        "{dup.lead2.companyName}"
                      </span>{' '}
                      share matches: <strong className="text-indigo-600">{dup.matchType}</strong>.
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onMergeLeads(dup.lead2.id, dup.lead1.id)}
                        className="rounded-md bg-amber-600 px-3 py-1 text-[10px] font-bold text-white transition-all hover:bg-amber-700 active:scale-95"
                      >
                        Merge Left (Keep {dup.lead2.companyName})
                      </button>
                      <button
                        onClick={() => onMergeLeads(dup.lead1.id, dup.lead2.id)}
                        className="rounded-md bg-indigo-600 px-3 py-1 text-[10px] font-bold text-white transition-all hover:bg-indigo-700 active:scale-95"
                      >
                        Merge Right (Keep {dup.lead1.companyName})
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main split dashboard view */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left column: Directory Explorer */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800">Enterprise CRM Pipeline</h3>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Intake Lead
            </button>
          </div>

          {/* Lead Creation form toggle */}
          {showForm && (
            <form onSubmit={handleCreateLead} className="rounded-xl border border-slate-200 bg-white p-4.5 shadow-md space-y-3.5">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">Client Intake Pipeline Wizard</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Company Name</label>
                  <input
                    type="text"
                    required
                    value={newCompanyName}
                    onChange={(e) => setNewCompanyName(e.target.value)}
                    placeholder="e.g. Acme Corp"
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Primary Contact</label>
                  <input
                    type="text"
                    required
                    value={newContactName}
                    onChange={(e) => setNewContactName(e.target.value)}
                    placeholder="e.g. Liam Sterling"
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500">Corporate Email</label>
                <input
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="contact@company.com"
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Estimated value ($)</label>
                  <input
                    type="number"
                    value={newValue}
                    onChange={(e) => setNewValue(Number(e.target.value))}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Intended Confidence (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={newConfidence}
                    onChange={(e) => setNewConfidence(Number(e.target.value))}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500">Context Notes</label>
                <textarea
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Details regarding tech stack replacements, timelines, etc."
                  rows={2}
                  className="w-full rounded-md border border-slate-200 p-2 text-xs focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-md border border-slate-200 px-3 py-1.5 font-medium text-slate-500 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-indigo-600 px-3 py-1.5 font-bold text-white hover:bg-indigo-700"
                >
                  Confirm Lead
                </button>
              </div>
            </form>
          )}

          {/* Directory card search & list */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-3.5">
            <div className="relative">
              <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search leads by company, contact, notes..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9.5 pr-4 text-xs focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-2 max-h-[380px] overflow-y-auto">
              {filteredLeads.map((lead) => {
                const rep = salesReps.find((r) => r.id === lead.salesRepId);
                const isSelected = lead.id === selectedLeadId;
                return (
                  <button
                    key={lead.id}
                    onClick={() => setSelectedLeadId(lead.id)}
                    className={`flex w-full flex-col text-left rounded-lg border p-3.5 text-xs transition-all ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/20 shadow-sm'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-2">
                      <span className="font-bold text-slate-800">{lead.companyName}</span>
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 rounded px-1.5 py-0.5">
                        {lead.stage}
                      </span>
                    </div>
                    <div className="mt-1 text-slate-400 font-medium">Contact: {lead.contactName}</div>
                    <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] text-slate-500">
                      <span>Value: <strong className="text-slate-700">${lead.estimatedValue.toLocaleString()}</strong></span>
                      <span>Confidence: <strong className="text-indigo-600">{lead.confidence}%</strong></span>
                    </div>
                  </button>
                );
              })}
              {filteredLeads.length === 0 && (
                <div className="py-8 text-center text-xs text-slate-400">
                  No leads matching search criteria.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column: Lead Detailed Stage Flow */}
        <div className="lg:col-span-7">
          {selectedLead ? (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-800">{selectedLead.companyName}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Contact: {selectedLead.contactName} • ({selectedLead.email})</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-1 rounded">
                    Auto-Assigned Rep: {salesReps.find((r) => r.id === selectedLead.salesRepId)?.name || 'Sarah Jenkins'}
                  </span>
                  <button
                    onClick={() => onTriggerAutoAssignment(selectedLead.id)}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition active:scale-95"
                    title="Triggers sales rotation logic"
                  >
                    Re-assign Rep
                  </button>
                </div>
              </div>

              {/* CRM Flow Progress Tracker */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1">
                  <Sparkles className="h-4 w-4 text-indigo-500" />
                  Sales Workflow Progression (Linear Model)
                </h4>
                
                {/* Visual block flow */}
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-9">
                  {PIPELINE_STAGES.map((stg, idx) => {
                    const isPassed = PIPELINE_STAGES.indexOf(selectedLead.stage) >= idx;
                    const isCurrent = selectedLead.stage === stg;
                    return (
                      <div
                        key={stg}
                        onClick={() => onUpdateLeadStage(selectedLead.id, stg)}
                        title={`Click to shift lead to ${stg}`}
                        className={`cursor-pointer rounded border p-2 text-center transition-all ${
                          isCurrent
                            ? 'border-indigo-600 bg-indigo-600 text-white shadow shadow-indigo-100'
                            : isPassed
                            ? 'border-indigo-200 bg-indigo-50/50 text-indigo-700'
                            : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-300'
                        }`}
                      >
                        <div className="text-[10px] font-black">{idx + 1}</div>
                        <div className="mt-1 truncate text-[9px] font-semibold leading-tight">{stg}</div>
                      </div>
                    );
                  })}
                </div>
                
                {/* Status manual dropdown indicator */}
                <div className="flex items-center gap-2.5 bg-slate-50 rounded-lg p-3 border border-slate-150">
                  <span className="text-xs text-slate-500 font-medium">Quick Transition Stage:</span>
                  <select
                    value={selectedLead.stage}
                    onChange={(e) => onUpdateLeadStage(selectedLead.id, e.target.value as LeadPipelineStage)}
                    className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 focus:border-indigo-500 focus:outline-none"
                  >
                    {PIPELINE_STAGES.map((stg) => (
                      <option key={stg} value={stg}>
                        {stg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Deal parameters */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mt-4">
                <div className="rounded-lg border border-slate-100 bg-slate-50/50 p-4 space-y-2">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">Financial Estimation</h4>
                  <div className="space-y-1.5 text-xs text-slate-500 font-medium">
                    <div className="flex justify-between">
                      <span>Anticipated Revenue:</span>
                      <strong className="text-slate-800">${selectedLead.estimatedValue.toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Deal Confidence:</span>
                      <strong className="text-indigo-600">{selectedLead.confidence}%</strong>
                    </div>
                    <div className="flex justify-between border-t border-slate-200/60 pt-1.5 font-bold">
                      <span>Risk Weighted:</span>
                      <span className="text-emerald-600">
                        ${Math.round(selectedLead.estimatedValue * (selectedLead.confidence / 100)).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-100 bg-slate-50/50 p-4 space-y-2">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">Activity Logs & Metainfo</h4>
                  <div className="space-y-1.5 text-xs text-slate-500 font-medium">
                    <div className="flex justify-between">
                      <span>Created On:</span>
                      <span className="text-slate-800">{new Date(selectedLead.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Activities:</span>
                      <span className="text-slate-800">{selectedLead.numActivities} meetings/emails</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Outlook Calendar Sync:</span>
                      <span className="text-emerald-600 font-bold">Connected</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">Background Notes</h4>
                <div className="rounded-lg border border-slate-200/50 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
                  {selectedLead.notes}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white text-center text-slate-400">
              <Users className="h-10 w-10 text-slate-300 mb-2" />
              <p className="text-xs">Select a CRM lead to assess metrics, transition stages, or inspect duplicate parameters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
