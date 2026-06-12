import React, { useState } from 'react';
import {
  UserRole,
  NavItem,
  Employee,
  Client,
  Lead,
  Project,
  Sprint,
  Task,
  ResourceAllocation,
  Ticket,
  Bug,
  Release,
  Contract,
  Invoice,
  AuditLog,
  TaskStatus,
  LeadPipelineStage,
  BugStatus,
  TicketStatus
} from './types';

// Pre-configured mock data feeds
import {
  INITIAL_EMPLOYEES,
  INITIAL_CLIENTS,
  INITIAL_LEADS,
  INITIAL_PROJECTS,
  INITIAL_SPRINTS,
  INITIAL_TASKS,
  INITIAL_ALLOCATIONS,
  INITIAL_TICKETS,
  INITIAL_BUGS,
  INITIAL_RELEASES,
  INITIAL_CONTRACTS,
  INITIAL_INVOICES,
  INITIAL_AUDIT_LOGS
} from './data/mockData';

// Component layout segments
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardExecutive from './components/DashboardExecutive';
import DashboardCRM from './components/DashboardCRM';
import DashboardDelivery from './components/DashboardDelivery';
import DashboardResources from './components/DashboardResources';
import DashboardSupport from './components/DashboardSupport';
import DashboardQA from './components/DashboardQA';
import DashboardFinance from './components/DashboardFinance';
import DashboardHR from './components/DashboardHR';

import { X, ShieldAlert } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavItem>('executive');
  const [currentRole, setCurrentRole] = useState<UserRole>('Management');

  // Shared application resource states (with persistent in-memory mutation logs)
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [sprints, setSprints] = useState<Sprint[]>(INITIAL_SPRINTS);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [allocations, setAllocations] = useState<ResourceAllocation[]>(INITIAL_ALLOCATIONS);
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [bugs, setBugs] = useState<Bug[]>(INITIAL_BUGS);
  const [releases, setReleases] = useState<Release[]>(INITIAL_RELEASES);
  const [contracts, setContracts] = useState<Contract[]>(INITIAL_CONTRACTS);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  // Layout modals
  const [showAuditPanel, setShowAuditPanel] = useState(false);

  // Log a system action helper
  const logSystemAction = (actionName: string, detailText: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: 'user-01',
      userName: 'Garudkar K.',
      userRole: currentRole,
      action: actionName,
      details: detailText
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // MODULE WORKFLOW 1: CRM ACTIONS
  const handleAddLead = (newLead: Omit<Lead, 'id' | 'createdAt' | 'lastActivityDate' | 'numActivities' | 'duplicateChecked'>) => {
    const leadData: Lead = {
      ...newLead,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
      lastActivityDate: new Date().toISOString(),
      numActivities: 1,
      duplicateChecked: true
    };
    setLeads((prev) => [leadData, ...prev]);
    logSystemAction(
      'Lead Form Ingested',
      `Manual sales lead created for "${newLead.companyName}". Auto-assigned rep: "${newLead.salesRepId}".`
    );
  };

  const handleUpdateLeadStage = (leadId: string, targetStage: LeadPipelineStage) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? { ...l, stage: targetStage, lastActivityDate: new Date().toISOString(), numActivities: l.numActivities + 1 }
          : l
      )
    );
    const target = leads.find((l) => l.id === leadId);
    logSystemAction(
      'Lead Pipeline Shift',
      `Transferred "${target?.companyName || 'Lead'}" level target to standard pipeline stage: "${targetStage}".`
    );
  };

  const handleMergeLeads = (leadToKeepId: string, leadToDeleteId: string) => {
    const targetKeep = leads.find((l) => l.id === leadToKeepId);
    const targetDelete = leads.find((l) => l.id === leadToDeleteId);

    if (!targetKeep || !targetDelete) return;

    // Append notes of deleted lead to kept lead
    setLeads((prev) =>
      prev
        .filter((l) => l.id !== leadToDeleteId)
        .map((l) =>
          l.id === leadToKeepId
            ? {
                ...l,
                notes: `${l.notes}\n[Merged lead details from ${targetDelete.companyName} on Jun 12]: ${targetDelete.notes}`,
                estimatedValue: Math.max(l.estimatedValue, targetDelete.estimatedValue)
              }
            : l
        )
    );

    logSystemAction(
      'Deduplication Merge Command',
      `Merged duplicate records of "${targetDelete.companyName}" with "${targetKeep.companyName}". Record successfully deduplicated.`
    );
  };

  const handleTriggerAutoAssignment = (leadId: string) => {
    // Round robin rotation
    const reps = employees.filter((e) => e.role === 'Sales Team');
    const randomRep = reps[Math.floor(Math.random() * reps.length)];

    if (!randomRep) return;

    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, salesRepId: randomRep.id } : l))
    );

    const targetLead = leads.find((l) => l.id === leadId);
    logSystemAction(
      'Auto Lead Rep Rotation',
      `Assisted auto sales assignation: Pushed "${targetLead?.companyName}" oversight to active sales rep "${randomRep.name}".`
    );
  };

  // MODULE WORKFLOW 2: DELIVERABLES ACTIONS
  const handleAddTask = (newTask: Omit<Task, 'id' | 'cycleTimeDays'>) => {
    const taskDetails: Task = {
      ...newTask,
      id: `task-${Date.now().toString().substring(8)}`
    };
    setTasks((prev) => [...prev, taskDetails]);
    logSystemAction(
      'Agile Story Deployed',
      `Appended user story story points [${newTask.storyPoints} PTS] to Sprint: "${newTask.title}".`
    );
  };

  const handleUpdateTaskStatus = (taskId: string, targetStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          // Calculate cycle time if transitioning complete
          const cycleTime = targetStatus === 'Done' ? Math.floor(Math.random() * 5) + 1 : undefined;
          return {
            ...t,
            status: targetStatus,
            cycleTimeDays: cycleTime
          };
        }
        return t;
      })
    );
    const target = tasks.find((t) => t.id === taskId);
    logSystemAction(
      'Agile Story Status Shift',
      `Transited task "${target?.id}: ${target?.title}" progress status to "${targetStatus}".`
    );
  };

  // MODULE WORKFLOW 3: RESOURCES ACTIONS
  const handleAddAllocation = (newAlloc: Omit<ResourceAllocation, 'id'>) => {
    const item: ResourceAllocation = {
      ...newAlloc,
      id: `alloc-${Date.now()}`
    };
    setAllocations((prev) => [...prev, item]);

    const empObj = employees.find((e) => e.id === newAlloc.employeeId);
    const projObj = projects.find((p) => p.id === newAlloc.projectId);

    logSystemAction(
      'Resource Hours Allocated',
      `Mapped [${newAlloc.allocatedHours} hours / week] for "${empObj?.name}" onto Project: "${projObj?.name}".`
    );
  };

  const handleRemoveAllocation = (allocId: string) => {
    const target = allocations.find((a) => a.id === allocId);
    const empObj = employees.find((e) => e.id === target?.employeeId);

    setAllocations((prev) => prev.filter((a) => a.id !== allocId));
    logSystemAction(
      'Resource Hours De-allocated',
      `De-allocated project hours bounds from employee "${empObj?.name}".`
    );
  };

  // MODULE WORKFLOW 4: SERVICE SUPPORT ACTIONS
  const handleAddTicket = (newTkt: Omit<Ticket, 'id' | 'createdAt' | 'isEscalated' | 'escalationReason'>) => {
    const item: Ticket = {
      ...newTkt,
      id: `tkt-${Math.floor(Math.random() * 9000) + 1000}`,
      createdAt: new Date().toISOString(),
      isEscalated: false
    };
    setTickets((prev) => [item, ...prev]);
    logSystemAction(
      'Ticket Intake Sync',
      `Automated Outlook sync conversion output: Ticket "${item.id}" generated, category "${newTkt.category}".`
    );
  };

  const handleUpdateTicketStatus = (ticketId: string, targetStatus: TicketStatus) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: targetStatus } : t))
    );
    logSystemAction(
      'Ticket Status Resolved',
      `Support rep handled and updated unresolved ticket details of "${ticketId}" to status state: "${targetStatus}".`
    );
  };

  const handleEscalateTicket = (ticketId: string, reasonText: string) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status: 'Escalated',
              isEscalated: true,
              escalationReason: reasonText
            }
          : t
      )
    );
    logSystemAction(
      'Automated Ticket Escalation',
      `SLAs check trigger breached limits: Ticket "${ticketId}" automatically escalated to Emergency level.`
    );
  };

  // MODULE WORKFLOW 5: QA & RELEASES ACTIONS
  const handleAddBug = (newBug: Omit<Bug, 'id' | 'createdAt'>) => {
    const item: Bug = {
      ...newBug,
      id: `bug-${Math.floor(Math.random() * 900) + 100}`,
      createdAt: new Date().toISOString()
    };
    setBugs((prev) => [item, ...prev]);
    logSystemAction(
      'Bug Filed Diagnostics',
      `QA logging - reported critical diagnostics deadlock info: "${newBug.title}".`
    );
  };

  const handleUpdateBugStatus = (bugId: string, targetStatus: BugStatus) => {
    setBugs((prev) =>
      prev.map((b) => {
        if (b.id === bugId) {
          const resolved = targetStatus === 'Closed' ? new Date().toISOString() : undefined;
          return {
            ...b,
            status: targetStatus,
            resolvedAt: resolved
          };
        }
        return b;
      })
    );
    logSystemAction(
      'Bug Tracking Shift',
      `QA team changed status state tracking of bug key "${bugId}" to "${targetStatus}".`
    );
  };

  const handleVerifyReleaseUAT = (releaseId: string) => {
    setReleases((prev) =>
      prev.map((r) =>
        r.id === releaseId
          ? {
              ...r,
              status: 'Client UAT Sign-off',
              isClientSignOffObtained: true,
              deploymentHistory: [
                {
                  timestamp: new Date().toISOString(),
                  action: 'UAT Sign-off Verified',
                  user: 'David Sterling (Zenith Ops)',
                  details: 'Electronically verified cryptographic build container approval.'
                },
                ...r.deploymentHistory
              ]
            }
          : r
      )
    );
    logSystemAction(
      'Client UAT Signed-Off',
      `Client product owner validated staging build, authorizing subsequent production deployments.`
    );
  };

  const handleDeployRelease = (releaseId: string) => {
    setReleases((prev) =>
      prev.map((r) =>
        r.id === releaseId
          ? {
              ...r,
              status: 'Deployed',
              deploymentHistory: [
                {
                  timestamp: new Date().toISOString(),
                  action: 'Production Rollout Deploy',
                  user: 'Alex Mercer (Platform Lead)',
                  details: 'Triggered release bundle replication. Service ingress successfully adjusted.'
                },
                ...r.deploymentHistory
              ]
            }
          : r
      )
    );
    logSystemAction(
      'Production Release Rolled-Out',
      `Containerized bundle uploaded. Pods successfully cycled in production Kubernetes Cloud.`
    );
  };

  // MODULE WORKFLOW 6: FINANCE ACTIONS
  const handleAddInvoice = (newInv: Omit<Invoice, 'id' | 'invoiceNumber'>) => {
    const item: Invoice = {
      ...newInv,
      id: `inv-${Date.now()}`,
      invoiceNumber: `INV-2026-${Math.floor(Math.random() * 800) + 100}`
    };
    setInvoices((prev) => [item, ...prev]);
    logSystemAction(
      'Invoice Issued Receivables',
      `Dispatched invoice mapping: "${item.invoiceNumber}" representing amount [$${newInv.amount.toLocaleString()}].`
    );
  };

  // Sub-component Router
  const renderTabContent = () => {
    switch (activeTab) {
      case 'executive':
        return (
          <DashboardExecutive
            projects={projects}
            leads={leads}
            tickets={tickets}
            sprints={sprints}
            clients={clients}
            employees={employees}
          />
        );
      case 'crm':
        return (
          <DashboardCRM
            leads={leads}
            clients={clients}
            salesReps={employees.filter((e) => e.role === 'Sales Team')}
            onAddLead={handleAddLead}
            onUpdateLeadStage={handleUpdateLeadStage}
            onMergeLeads={handleMergeLeads}
            onTriggerAutoAssignment={handleTriggerAutoAssignment}
            userRole={currentRole}
          />
        );
      case 'delivery':
        return (
          <DashboardDelivery
            projects={projects}
            sprints={sprints}
            tasks={tasks}
            employees={employees}
            onAddTask={handleAddTask}
            onUpdateTaskStatus={handleUpdateTaskStatus}
            onRunDelaysPrediction={() => {}}
            userRole={currentRole}
          />
        );
      case 'resources':
        return (
          <DashboardResources
            employees={employees}
            projects={projects}
            allocations={allocations}
            onAddAllocation={handleAddAllocation}
            onRemoveAllocation={handleRemoveAllocation}
            userRole={currentRole}
          />
        );
      case 'support':
        return (
          <DashboardSupport
            tickets={tickets}
            projects={projects}
            agents={employees.filter((e) => e.role === 'Support Team')}
            onAddTicket={handleAddTicket}
            onUpdateTicketStatus={handleUpdateTicketStatus}
            onEscalateTicket={handleEscalateTicket}
            userRole={currentRole}
          />
        );
      case 'qa-releases':
        return (
          <DashboardQA
            bugs={bugs}
            releases={releases}
            projects={projects}
            developers={employees.filter((e) => e.role === 'Developer')}
            onAddBug={handleAddBug}
            onUpdateBugStatus={handleUpdateBugStatus}
            onVerifyReleaseUAT={handleVerifyReleaseUAT}
            onDeployRelease={handleDeployRelease}
            userRole={currentRole}
          />
        );
      case 'finance':
        return (
          <DashboardFinance
            contracts={contracts}
            invoices={invoices}
            clients={clients}
            projects={projects}
            onAddInvoice={handleAddInvoice}
            userRole={currentRole}
          />
        );
      case 'hr':
        return <DashboardHR employees={employees} userRole={currentRole} />;
      default:
        return <div>Module Under Service Construction</div>;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 font-sans text-slate-900">
      {/* Left Navigation bar panel */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} staffCount={372} />

      {/* Main operational panel */}
      <main className="flex flex-1 flex-col overflow-hidden">
        <Header
          currentRole={currentRole}
          setCurrentRole={setCurrentRole}
          onOpenAuditLogs={() => setShowAuditPanel(true)}
          auditLogsCount={auditLogs.length}
        />

        {/* Content canvas container */}
        <div className="flex-1 overflow-y-auto px-8 py-6 max-w-7xl mx-auto w-full">
          {renderTabContent()}
        </div>
      </main>

      {/* Slide-over custom Audit panel logs tray (Right-Aligned) */}
      {showAuditPanel && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm">
          <div className="w-96 bg-white h-full shadow-2xl flex flex-col animate-slide-left border-l border-slate-200">
            {/* Header audits */}
            <div className="p-4.5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-slate-800">Compliance Audit Trail</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Real-Time Cryptographic Trace</p>
              </div>
              <button
                onClick={() => setShowAuditPanel(false)}
                className="rounded-full hover:bg-slate-100 p-1.5 transition text-slate-450 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* List scroll audits */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {auditLogs.map((log) => (
                <div key={log.id} className="rounded-lg border border-slate-100 bg-slate-50/50 p-3 text-xs leading-relaxed space-y-1">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-indigo-600 block">{log.action}</span>
                    <span className="text-[9px] text-slate-400 font-mono">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-slate-650 font-medium">{log.details}</p>
                  
                  <div className="flex items-center justify-between border-t border-slate-100 pt-1.5 text-[9px] text-slate-400">
                    <span>Role Override: <strong className="text-slate-605">{log.userRole}</strong></span>
                    <span>Operator: {log.userName}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
