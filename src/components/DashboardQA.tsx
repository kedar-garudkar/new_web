import React, { useState, useMemo } from 'react';
import { Bug, Release, Project, Employee, BugSeverity, BugStatus, ReleaseStatus } from '../types';
import {
  FileCheck2,
  Bug as BugIcon,
  PlaySquare,
  CheckSquare,
  ShieldCheck,
  Plus,
  GitBranch,
  Timer,
  Terminal,
  Activity
} from 'lucide-react';

interface QAProps {
  bugs: Bug[];
  releases: Release[];
  projects: Project[];
  developers: Employee[];
  onAddBug: (bug: Omit<Bug, 'id' | 'createdAt'>) => void;
  onUpdateBugStatus: (id: string, status: BugStatus) => void;
  onVerifyReleaseUAT: (id: string) => void;
  onDeployRelease: (id: string) => void;
  userRole: string;
}

export default function DashboardQA({
  bugs,
  releases,
  projects,
  developers,
  onAddBug,
  onUpdateBugStatus,
  onVerifyReleaseUAT,
  onDeployRelease,
  userRole
}: QAProps) {
  const [selectedReleaseId, setSelectedReleaseId] = useState<string | null>(releases[0]?.id || null);
  const [activeTab, setActiveTab] = useState<'releases' | 'bugs'>('releases');

  // New bug creator states
  const [newBugTitle, setNewBugTitle] = useState('');
  const [newBugProj, setNewBugProj] = useState(projects[0]?.id || '');
  const [newBugSeverity, setNewBugSeverity] = useState<BugSeverity>('Major');
  const [newBugAssignee, setNewBugAssignee] = useState('emp-06');
  const [showBugForm, setShowBugForm] = useState(false);

  const selectedRelease = useMemo(() => {
    return releases.find((r) => r.id === selectedReleaseId);
  }, [releases, selectedReleaseId]);

  const handleCreateBug = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBugTitle || !newBugProj) return;

    onAddBug({
      projectId: newBugProj,
      title: newBugTitle,
      severity: newBugSeverity,
      status: 'New',
      reportedBy: 'Elena Rostova', // Mapped QA lead
      assignedToId: newBugAssignee || undefined
    });

    setNewBugTitle('');
    setShowBugForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Tab Switcher */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('releases')}
          className={`flex items-center gap-2 border-b-2 px-6 py-3 text-xs font-black uppercase tracking-wider transition-all ${
            activeTab === 'releases'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-450 hover:text-slate-700'
          }`}
        >
          <FileCheck2 className="h-4 w-4" />
          Releases & CI/CD Pipelines
        </button>

        <button
          onClick={() => setActiveTab('bugs')}
          className={`flex items-center gap-2 border-b-2 px-6 py-3 text-xs font-black uppercase tracking-wider transition-all ${
            activeTab === 'bugs'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-450 hover:text-slate-700'
          }`}
        >
          <BugIcon className="h-4 w-4" />
          Active Bug Tracker
        </button>
      </div>

      {activeTab === 'releases' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left panel: Release history */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-3.5">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-indigo-500" />
                Build Version History
              </h3>

              <div className="space-y-2 max-h-[420px] overflow-y-auto">
                {releases.map((rel) => {
                  const proj = projects.find((p) => p.id === rel.projectId);
                  const isSelected = rel.id === selectedReleaseId;
                  return (
                    <button
                      key={rel.id}
                      onClick={() => setSelectedReleaseId(rel.id)}
                      className={`flex w-full flex-col text-left rounded-lg border p-3.5 text-xs transition-all ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/20 shadow-sm'
                          : 'border-slate-100 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <strong className="text-sm font-black text-slate-800">{rel.version}</strong>
                        <span className={`rounded px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wider ${
                          rel.status === 'Deployed'
                            ? 'bg-emerald-100 text-emerald-850'
                            : rel.status === 'Client UAT Sign-off'
                            ? 'bg-indigo-150 text-indigo-850'
                            : rel.status === 'QA Approved'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-slate-100 text-slate-450'
                        }`}>
                          {rel.status}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1 truncate font-medium">Project: {proj?.name}</p>
                      
                      {/* Sub-line logs sync */}
                      <span className="text-[9px] text-slate-400 mt-2 font-mono">
                        Jenkins: {rel.jenkinsBuildNumber || 'N/A'} • Commit: {rel.githubCommitHash?.substring(0, 7) || 'N/A'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right panel: Deployments / CI/CD pipeline logs */}
          <div className="lg:col-span-8">
            {selectedRelease ? (
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
                      Build Package: {selectedRelease.version}
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Scoped for project: <strong className="text-slate-650">{projects.find((p) => p.id === selectedRelease.projectId)?.name}</strong>
                    </p>
                  </div>

                  {/* Actions: Approvals and Deploys */}
                  <div className="flex items-center gap-2">
                    {!selectedRelease.isClientSignOffObtained && (
                      <button
                        onClick={() => onVerifyReleaseUAT(selectedRelease.id)}
                        className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow hover:bg-indigo-700 transition active:scale-95"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        Simulate Client UAT Sign-Off
                      </button>
                    )}

                    {selectedRelease.status !== 'Deployed' && (
                      <button
                        onClick={() => onDeployRelease(selectedRelease.id)}
                        disabled={!selectedRelease.isClientSignOffObtained}
                        className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm transition active:scale-95 ${
                          selectedRelease.isClientSignOffObtained
                            ? 'bg-rose-600 hover:bg-rose-700'
                            : 'bg-slate-300 cursor-not-allowed text-slate-400'
                        }`}
                        title={!selectedRelease.isClientSignOffObtained ? "Requires Client UAT Sign-off before production deploy" : "Deploy to Kubernetes Cloud environment"}
                      >
                        <PlaySquare className="h-4 w-4" />
                        Deploy to Production
                      </button>
                    )}
                  </div>
                </div>

                {/* Build credentials info panel */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
                  <div className="rounded-lg border border-slate-150 bg-slate-50/50 p-4 space-y-2">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <Terminal className="h-4 w-4 text-slate-500" />
                      CI/CD Repository parameters
                    </h4>
                    <div className="space-y-1.5 font-mono text-[11px] text-slate-600">
                      <div>Build Engine: <strong className="text-indigo-600">Jenkins v2</strong></div>
                      <div>Build Number: <strong>{selectedRelease.jenkinsBuildNumber || 'B-358'}</strong></div>
                      <div>GitHub Commit: <strong>{selectedRelease.githubCommitHash || '1aef42bb390da8db38f902ac91'}</strong></div>
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-150 bg-slate-50/50 p-4 space-y-2">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <Activity className="h-4 w-4 text-emerald-600" />
                      Audited Compliance state
                    </h4>
                    <div className="space-y-1.5 text-xs font-semibold text-slate-600">
                      <div className="flex justify-between">
                        <span>Unit Tests:</span>
                        <span className="text-emerald-600">PASSED (100%)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Client Sign-Off Status:</span>
                        <span className={selectedRelease.isClientSignOffObtained ? 'text-emerald-600' : 'text-amber-500'}>
                          {selectedRelease.isClientSignOffObtained ? 'Approved' : 'Pending Client Signature'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Build Trail Console Logs */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    Build Pipeline Audits Log (Audit Trail)
                  </h4>
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 text-[11px] font-mono leading-relaxed text-slate-300 space-y-2 max-h-[220px] overflow-y-auto">
                    {selectedRelease.deploymentHistory.map((log, idx) => (
                      <div key={idx} className="border-b border-slate-800/85 pb-2">
                        <span className="text-indigo-400 font-extrabold">[{new Date(log.timestamp).toLocaleTimeString()}]</span>{' '}
                        <strong className="text-emerald-400">({log.action})</strong> •{' '}
                        <span className="text-indigo-300">{log.user}:</span>{' '}
                        <span className="text-slate-100">{log.details}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white text-center text-slate-400 text-xs">
                <FileCheck2 className="h-10 w-10 text-slate-300 mb-2" />
                Select build version package on the left to review build logs, sign-offs & CI/CD queues.
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800">QA Bug Tracking Registry</h3>
            <button
              onClick={() => setShowBugForm(!showBugForm)}
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow hover:bg-indigo-700 transition"
            >
              <Plus className="h-4 w-4" />
              File Bug Report
            </button>
          </div>

          {showBugForm && (
            <form onSubmit={handleCreateBug} className="rounded-xl border border-slate-200 bg-white p-5 shadow-lg space-y-4 max-w-xl">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Submit New Bug Diagnostics report</h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Bug Title</label>
                  <input
                    type="text"
                    required
                    value={newBugTitle}
                    onChange={(e) => setNewBugTitle(e.target.value)}
                    placeholder="e.g. Memory Leak when refreshing logs block"
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Related Project</label>
                  <select
                    value={newBugProj}
                    onChange={(e) => setNewBugProj(e.target.value)}
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Severity</label>
                  <select
                    value={newBugSeverity}
                    onChange={(e) => setNewBugSeverity(e.target.value as BugSeverity)}
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="Minor">Minor</option>
                    <option value="Major">Major</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Assign Developer</label>
                  <select
                    value={newBugAssignee}
                    onChange={(e) => setNewBugAssignee(e.target.value)}
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  >
                    {developers.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.role})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setShowBugForm(false)}
                  className="rounded border border-slate-200 px-3 py-1 font-medium text-slate-500 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-indigo-600 px-3.5 py-1 font-black text-white hover:bg-indigo-700"
                >
                  Submit Diagnostic Report
                </button>
              </div>
            </form>
          )}

          {/* Bugs list Grid table */}
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 border-b border-slate-200 tracking-wider">
                  <th className="p-3">Bug Key</th>
                  <th className="p-3">Title / Context</th>
                  <th className="p-3">Project Link</th>
                  <th className="p-3">Severity</th>
                  <th className="p-3">State Status</th>
                  <th className="p-3">Assignee</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {bugs.map((bug) => {
                  const proj = projects.find((p) => p.id === bug.projectId);
                  const dev = developers.find((d) => d.id === bug.assignedToId);
                  return (
                    <tr key={bug.id} className="hover:bg-slate-50/50">
                      <td className="p-3 font-mono font-bold text-slate-450">{bug.id}</td>
                      <td className="p-3 font-extrabold text-slate-800">{bug.title}</td>
                      <td className="p-3 text-slate-500">{proj?.name || 'Unmapped'}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                          bug.severity === 'Critical'
                            ? 'bg-rose-50 text-rose-700 border border-rose-100 font-black'
                            : bug.severity === 'Major'
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-slate-100 text-slate-500'
                        }`}>
                          {bug.severity}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-600 uppercase">
                          {bug.status}
                        </span>
                      </td>
                      <td className="p-3 text-slate-650">{dev?.name || 'Unassigned'}</td>
                      <td className="p-3 text-right">
                        <select
                          value={bug.status}
                          onChange={(e) => onUpdateBugStatus(bug.id, e.target.value as BugStatus)}
                          className="rounded border border-slate-200 bg-white px-2 py-1 text-[10px] font-bold text-slate-700 focus:outline-none focus:border-indigo-500"
                        >
                          <option value="New">New</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Verified">Verified</option>
                          <option value="Retesting">Retesting</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
