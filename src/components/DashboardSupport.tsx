import React, { useState, useEffect, useMemo } from 'react';
import { Ticket, Project, Employee, TicketCategory, TicketStatus } from '../types';
import {
  Mail,
  MailCheck,
  AlertTriangle,
  Play,
  CheckCircle,
  HelpCircle,
  Clock,
  Sparkles,
  Link,
  ChevronRight
} from 'lucide-react';

interface SupportProps {
  tickets: Ticket[];
  projects: Project[];
  agents: Employee[];
  onAddTicket: (ticket: Omit<Ticket, 'id' | 'createdAt' | 'isEscalated' | 'escalationReason'>) => void;
  onUpdateTicketStatus: (id: string, status: TicketStatus) => void;
  onEscalateTicket: (id: string, reason: string) => void;
  userRole: string;
}

export default function DashboardSupport({
  tickets,
  projects,
  agents,
  onAddTicket,
  onUpdateTicketStatus,
  onEscalateTicket,
  userRole
}: SupportProps) {
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(tickets[0]?.id || null);

  // Email intake simulator states
  const [showOutlookSimulator, setShowOutlookSimulator] = useState(false);
  const [simEmailSubject, setSimEmailSubject] = useState('Critical crash observed inside v2 Fleet map interface');
  const [simEmailCust, setSimEmailCust] = useState('Rachel McAdams');
  const [simEmailBody, setSimEmailBody] = useState('Our drivers are complaining that the tracking maps freeze on Firefox browsers. We have deliveries outstanding and need a diagnostic block.');
  const [simEmailProj, setSimEmailProj] = useState('proj-02'); // Apex Project link

  const selectedTicket = useMemo(() => {
    return tickets.find((t) => t.id === selectedTicketId);
  }, [tickets, selectedTicketId]);

  // SLA tracking list countdown simulation helper
  const getSLAStyle = (deadlineStr: string, status: TicketStatus) => {
    if (status === 'Resolved') return { text: 'Resolved', css: 'bg-emerald-100 text-emerald-850' };
    
    const deadline = new Date(deadlineStr).getTime();
    const now = new Date('2026-06-12T10:45:00Z').getTime(); // Mapped to our metadata simulated actual time
    const diffHours = (deadline - now) / (1000 * 60 * 60);

    if (diffHours < 0) {
      return { text: 'SLA BREACHED', css: 'bg-rose-500 text-white animation-pulse font-black' };
    } else if (diffHours < 2) {
      return { text: `SLA WARNING (${diffHours.toFixed(1)}h left)`, css: 'bg-rose-100 text-rose-800 font-extrabold animate-pulse' };
    } else {
      return { text: `SLA Normal (${diffHours.toFixed(1)}h left)`, css: 'bg-slate-100 text-slate-700 font-bold' };
    }
  };

  const handleTriggerSimulatedEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!simEmailSubject || !simEmailCust) return;

    // SLA hours determination
    const category: TicketCategory = simEmailSubject.toLowerCase().includes('critical') || simEmailSubject.toLowerCase().includes('crash') ? 'Bug' : 'Request';
    const slaHours = category === 'Bug' ? 4 : 24;
    
    // Create new target deadline
    const now = new Date('2026-06-12T10:45:00Z');
    now.setHours(now.getHours() + slaHours);

    onAddTicket({
      title: `Outlook Sync: ${simEmailSubject}`,
      category,
      customerName: simEmailCust,
      customerEmail: `${simEmailCust.toLowerCase().replace(/\s/g, '')}@enterprise.internal`,
      slaHours,
      slaDeadline: now.toISOString(),
      status: 'Open',
      assignedToId: 'emp-05', // Default support David Vance
      linkedProjectId: simEmailProj || undefined
    });

    // Reset indicator view
    setShowOutlookSimulator(false);
    setSimEmailSubject('Critical crash observed inside v2 Fleet map interface');
    setSimEmailCust('Rachel McAdams');
    setSimEmailBody('');
  };

  return (
    <div className="space-y-6">
      {/* Outlook simulation trigger banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-600 text-white shadow">
            <Mail className="h-6 w-6" />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-indigo-900">Outlook Mail Integration Simulator</h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Demonstrate **Email-to-Ticket Conversion Automation** rules. Click to simulate incoming customer emails.
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowOutlookSimulator(true)}
          className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow hover:bg-indigo-700 transition active:scale-95 animate-bounce"
        >
          <Sparkles className="h-3.5 w-3.5 text-indigo-200" />
          Receive Simulated Outlook Email
        </button>
      </div>

      {/* Simulator Modal Box */}
      {showOutlookSimulator && (
        <div className="rounded-xl border border-indigo-300 bg-white p-5 shadow-xl space-y-4 max-w-xl mx-auto">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h4 className="text-xs font-black text-indigo-900 uppercase tracking-widest flex items-center gap-2">
              <MailCheck className="h-4 w-4 text-indigo-500" />
              Incoming Microsoft Outlook message header
            </h4>
            <button
              onClick={() => setShowOutlookSimulator(false)}
              className="text-xs font-bold text-slate-400 hover:text-slate-650"
            >
              Close
            </button>
          </div>

          <form onSubmit={handleTriggerSimulatedEmail} className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500">From (Customer)</label>
                <select
                  value={simEmailCust}
                  onChange={(e) => setSimEmailCust(e.target.value)}
                  className="w-full rounded border border-slate-200 bg-slate-50/50 px-2.5 py-1.5 focus:border-indigo-500 focus:outline-none"
                >
                  <option value="David Sterling">David Sterling (Zenith Bank ops)</option>
                  <option value="Rachel McAdams">Rachel McAdams (Apex Logistics)</option>
                  <option value="Nate Harris">Nate Harris (Horizon Telecom tech)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500">Linked Project Context</label>
                <select
                  value={simEmailProj}
                  onChange={(e) => setSimEmailProj(e.target.value)}
                  className="w-full rounded border border-slate-200 bg-slate-50/50 px-2.5 py-1.5 focus:border-indigo-500 focus:outline-none"
                >
                  <option value="">None / Unmapped</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-[10px] font-semibold text-slate-500">Subject Line</label>
              <input
                type="text"
                required
                value={simEmailSubject}
                onChange={(e) => setSimEmailSubject(e.target.value)}
                placeholder="Subject"
                className="w-full rounded border border-slate-200 bg-slate-50/50 px-2.5 py-1.5 focus:border-indigo-500 focus:outline-none font-medium"
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-[10px] font-semibold text-slate-500">Body Payload</label>
              <textarea
                value={simEmailBody}
                onChange={(e) => setSimEmailBody(e.target.value)}
                rows={3}
                className="w-full rounded border border-slate-200 p-2 text-xs focus:border-indigo-500 focus:outline-none bg-slate-50/50"
              />
            </div>

            <div className="flex justify-end gap-2 text-xs">
              <button
                type="button"
                onClick={() => setShowOutlookSimulator(false)}
                className="rounded border border-slate-200 px-3 py-1 font-medium text-slate-500 hover:bg-slate-50"
              >
                Discard
              </button>
              <button
                type="submit"
                className="rounded bg-indigo-600 px-3.5 py-1 font-black text-white hover:bg-indigo-700"
              >
                Injest Outlook Ticket
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main tickets list / board */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Live ticket queues */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800">Support queues</h3>
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
              SLA Watch Active
            </span>
          </div>

          <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
            {tickets.map((t) => {
              const sla = getSLAStyle(t.slaDeadline, t.status);
              const isSelected = t.id === selectedTicketId;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedTicketId(t.id)}
                  className={`flex w-full flex-col text-left rounded-xl border p-4 text-xs transition-all ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/25 shadow-md'
                      : 'border-slate-150 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-3">
                    <div className="leading-tight">
                      <span className="text-[9px] font-black text-slate-400">{t.id}</span>
                      <h4 className="font-extrabold text-slate-700 mt-0.5 line-clamp-1">{t.title}</h4>
                    </div>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0 ${
                      t.category === 'Bug' ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-indigo-50 text-indigo-700'
                    }`}>
                      {t.category}
                    </span>
                  </div>

                  {/* Customer display */}
                  <div className="text-slate-450 mt-1 font-semibold text-[11px]">
                    Customer: {t.customerName}
                  </div>

                  {/* SLA Remaining counter display */}
                  <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[10px]">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${sla.css}`}>
                      {sla.text}
                    </span>
                    <span className={`rounded-md px-2 py-0.5 font-bold uppercase tracking-wide text-[9px] ${
                      t.status === 'Resolved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : t.status === 'Escalated'
                        ? 'bg-rose-100 text-rose-800'
                        : t.status === 'In Progress'
                        ? 'bg-blue-100 text-blue-850'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {t.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed support ticket interactions */}
        <div className="lg:col-span-7">
          {selectedTicket ? (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[9px] font-black text-indigo-600 block">{selectedTicket.id}</span>
                  <h2 className="text-base font-extrabold text-slate-800 leading-snug mt-0.5">{selectedTicket.title}</h2>
                  <p className="text-xs text-slate-400 mt-1">Requester: <strong className="text-slate-600">{selectedTicket.customerName}</strong> ({selectedTicket.customerEmail})</p>
                </div>
              </div>

              {/* Status workflow transitions */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <ChevronRight className="h-4 w-4 text-indigo-500" />
                  Service desk workflow approvals
                </h4>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => onUpdateTicketStatus(selectedTicket.id, 'In Progress')}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition-all ${
                      selectedTicket.status === 'In Progress'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Mark In-Progress
                  </button>
                  <button
                    onClick={() => onUpdateTicketStatus(selectedTicket.id, 'Resolved')}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition-all ${
                      selectedTicket.status === 'Resolved'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Solve Ticket (Resolution SLA logs)
                  </button>
                  <button
                    onClick={() => {
                      if (selectedTicket.status !== 'Escalated') {
                        onEscalateTicket(selectedTicket.id, 'Emergency Escalation triggered manually by agent.');
                      }
                    }}
                    disabled={selectedTicket.status === 'Escalated'}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition-all ${
                      selectedTicket.status === 'Escalated'
                        ? 'bg-rose-600 text-white cursor-not-allowed'
                        : 'bg-slate-100 text-rose-650 hover:bg-rose-50'
                    }`}
                  >
                    {selectedTicket.status === 'Escalated' ? 'Already Escalated' : 'Escalate Ticket'}
                  </button>
                </div>
              </div>

              {/* SLA Details */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mt-4 text-xs">
                <div className="rounded-lg border border-slate-150 bg-slate-50/50 p-4 space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <Clock className="h-4 w-4 text-indigo-500" />
                    SLA Deadlines & logs
                  </h4>
                  <div className="space-y-1.5 font-medium text-slate-505">
                    <div className="flex justify-between">
                      <span>Assigned Agent:</span>
                      <strong className="text-slate-800">David Vance (Support Senior)</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Maximum labor window:</span>
                      <strong className="text-slate-700">{selectedTicket.slaHours} hours</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Absolute Deadline:</span>
                      <strong className="text-slate-700">{new Date(selectedTicket.slaDeadline).toLocaleTimeString()}</strong>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-150 bg-slate-50/50 p-4 space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <Link className="h-4 w-4 text-indigo-500" />
                    Resource Linkages
                  </h4>
                  <div className="space-y-1.5 font-medium text-slate-505">
                    <div className="flex justify-between flex-wrap">
                      <span>Correlated Agile project:</span>
                      <strong className="text-indigo-600 truncate max-w-[150px]">
                        {projects.find((p) => p.id === selectedTicket.linkedProjectId)?.name || 'None'}
                      </strong>
                    </div>
                    <div className="flex justify-between border-t border-slate-200/60 pt-1.5">
                      <span>Outlook conversion:</span>
                      <strong className="text-slate-700">Rules mapping successful</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Automatic escalations reason log banner */}
              {selectedTicket.isEscalated && (
                <div className="rounded-lg border border-rose-200 bg-rose-50/50 p-3.5 text-xs text-rose-800">
                  <div className="flex gap-2">
                    <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <strong className="font-bold">System Escalation Rule Mapped:</strong>
                      <p>{selectedTicket.escalationReason || 'Automatic check determined deadline elapsed without SLA complete registry.'}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Customer logs mock */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Customer context history log</h4>
                <div className="space-y-3">
                  <div className="rounded-lg border border-slate-150 bg-slate-50 p-3 text-xs text-slate-600 leading-relaxed font-medium">
                    "Incoming Outlook payload: We are running some high volume testing and noticed intermittent latency spikes. This correlates directly with the new build versions."
                  </div>
                  <div className="text-[10px] text-slate-400 font-extrabold tracking-wider text-right pr-2 uppercase">
                    Received Dec 12, 2026 - Outlook Sync Node #4
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white text-center text-slate-400">
              <Mail className="h-10 w-10 text-slate-300 mb-2" />
              <p className="text-xs">Select any open customer ticket to assign staff, track SLA clocks, or execute workflow mitigations.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
