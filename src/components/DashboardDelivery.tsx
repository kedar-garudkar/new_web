import React, { useState, useMemo } from 'react';
import { Project, Sprint, Task, Employee, Epic, TaskStatus, TaskPriority, TaskType } from '../types';
import {
  ListChecks,
  AlertOctagon,
  TrendingDown,
  ArrowRight,
  PlusSquare,
  Sparkles,
  RefreshCw,
  GitPullRequest,
  CheckCircle2,
  CalendarDays,
  ShieldAlert
} from 'lucide-react';

interface DeliveryProps {
  projects: Project[];
  sprints: Sprint[];
  tasks: Task[];
  employees: Employee[];
  onAddTask: (task: Omit<Task, 'id' | 'cycleTimeDays'>) => void;
  onUpdateTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
  onRunDelaysPrediction: (projectId: string) => void;
  userRole: string;
}

const STATUS_COLUMNS: TaskStatus[] = ['Backlog', 'Todo', 'In Progress', 'QA', 'Done'];

export default function DashboardDelivery({
  projects,
  sprints,
  tasks,
  employees,
  onAddTask,
  onUpdateTaskStatus,
  onRunDelaysPrediction,
  userRole
}: DeliveryProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || 'proj-01');
  const [selectedSprintId, setSelectedSprintId] = useState<string>('spr-03'); // Active sprint Zenith

  // Form states
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskPoints, setNewTaskPoints] = useState(3);
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>('Medium');
  const [newTaskType, setNewTaskType] = useState<TaskType>('Feature');
  const [newTaskAssignee, setNewTaskAssignee] = useState<string>('emp-06');
  const [newTaskDependency, setNewTaskDependency] = useState<string>('');
  const [showForm, setShowForm] = useState(false);

  // Selected project & sprints
  const activeProject = useMemo(() => projects.find((p) => p.id === selectedProjectId), [projects, selectedProjectId]);
  const activeProjectSprints = useMemo(() => sprints.filter((s) => s.projectId === selectedProjectId), [sprints, selectedProjectId]);
  const activeProjectTasks = useMemo(() => tasks.filter((t) => t.projectId === selectedProjectId), [tasks, selectedProjectId]);

  // Selected active sprint
  const activeSprint = useMemo(() => {
    return sprints.find((s) => s.id === selectedSprintId && s.projectId === selectedProjectId)
      || activeProjectSprints.find((s) => s.status === 'Active')
      || activeProjectSprints[0];
  }, [sprints, selectedSprintId, selectedProjectId, activeProjectSprints]);

  // Tasks in selected sprint (or backlog)
  const sprintTasks = useMemo(() => {
    if (!activeSprint) return [];
    return activeProjectTasks.filter((t) => t.sprintId === activeSprint.id);
  }, [activeProjectTasks, activeSprint]);

  // Target vs Completed for the Velocity chart
  const completedPoints = useMemo(() => {
    return sprintTasks.filter((t) => t.status === 'Done').reduce((acc, t) => acc + t.storyPoints, 0);
  }, [sprintTasks]);

  const totalPoints = useMemo(() => {
    return sprintTasks.reduce((acc, t) => acc + t.storyPoints, 0);
  }, [sprintTasks]);

  // Dependency block warning system lookup
  const isTaskBlocked = (task: Task): { blocked: boolean; details?: string } => {
    if (!task.dependencies || task.dependencies.length === 0) return { blocked: false };
    
    for (const depId of task.dependencies) {
      const depTask = tasks.find((t) => t.id === depId);
      if (depTask && depTask.status !== 'Done') {
        return {
          blocked: true,
          details: `Requires finish of: "${depTask.title}" (${depTask.status})`
        };
      }
    }
    return { blocked: false };
  };

  // Predict project timelines & risk assessment dynamically!
  const delayRiskMetric = useMemo(() => {
    if (!activeProject) return { score: 'Low', reason: 'Healthy velocity profile.' };
    
    // Check if previous sprints completed <= 80% targets
    const completedSprints = activeProjectSprints.filter((s) => s.status === 'Completed');
    let missedSprintPoints = false;
    let details = '';
    
    completedSprints.forEach((s) => {
      const completionRate = s.completedPoints / s.targetPoints;
      if (completionRate < 0.85) {
        missedSprintPoints = true;
        details += `Sprint "${s.name}" missed velocity target by ${Math.round((1 - completionRate) * 100)}%. `;
      }
    });

    // Check quantity of items currently stuck in QA or In-Progress compared to remaining days
    const openCriticalCount = activeProjectTasks.filter((t) => t.priority === 'Critical' && t.status !== 'Done').length;
    if (openCriticalCount > 0) {
      details += `${openCriticalCount} Critical-priority items currently outstanding. `;
    }

    const qaStuckCount = activeProjectTasks.filter((t) => t.status === 'QA').length;
    if (qaStuckCount >= 2) {
      details += `QA Queue bottleneck detected (${qaStuckCount} unresolved). `;
    }

    if (missedSprintPoints || openCriticalCount > 0 || qaStuckCount >= 2) {
      return {
        score: 'High',
        reason: details || 'Outstanding dependencies and slow resolution averages.'
      };
    }

    return {
      score: 'Low',
      reason: 'All sprint velocity quotients normal. QA queues stable.'
    };
  }, [activeProject, activeProjectSprints, activeProjectTasks]);

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle) return;

    onAddTask({
      projectId: selectedProjectId,
      sprintId: activeSprint?.id,
      title: newTaskTitle,
      description: newTaskDesc || 'No context details provided.',
      status: 'Todo',
      priority: newTaskPriority,
      type: newTaskType,
      storyPoints: newTaskPoints,
      assigneeId: newTaskAssignee || undefined,
      dependencies: newTaskDependency ? [newTaskDependency] : []
    });

    setNewTaskTitle('');
    setNewTaskDesc('');
    setNewTaskPoints(3);
    setNewTaskDependency('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Project selection and prediction bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4.5 shadow-sm">
        <div className="flex items-center gap-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Project Workspace:</label>
          <select
            value={selectedProjectId}
            onChange={(e) => {
              setSelectedProjectId(e.target.value);
              const spr = sprints.find((s) => s.projectId === e.target.value);
              if (spr) setSelectedSprintId(spr.id);
            }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 focus:border-indigo-500 focus:outline-none"
          >
            {projects.map((proj) => (
              <option key={proj.id} value={proj.id}>
                {proj.name} ({proj.status})
              </option>
            ))}
          </select>
        </div>

        {/* Dynamic Timeline Delay Predictor Banner */}
        <div className="flex items-center gap-3 bg-indigo-50/60 rounded-lg p-2.5 border border-indigo-100/50 max-w-lg">
          <Sparkles className="h-4.5 w-4.5 text-indigo-600 shrink-0" />
          <div className="text-[11px] leading-snug">
            <span className="font-extrabold text-indigo-900 block sm:inline">AI Delivery Health Risk: </span>
            <span className={`font-black uppercase px-2 py-0.5 rounded text-[10px] mr-1 inline-block ${
              delayRiskMetric.score === 'High' ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white'
            }`}>
              {delayRiskMetric.score} Risk
            </span>
            <span className="text-slate-600 font-medium">({delayRiskMetric.reason})</span>
          </div>
        </div>
      </div>

      {/* Sprints checklist summary */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left pane: Sprint summary metrics & interactive list */}
        <div className="lg:col-span-3 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-indigo-500" />
              Sprints Registry
            </h3>

            <div className="space-y-2">
              {activeProjectSprints.map((s) => {
                const isSelected = s.id === activeSprint?.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSprintId(s.id)}
                    className={`flex w-full flex-col text-left rounded-lg border p-3.5 text-xs transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/20 shadow-sm'
                        : 'border-slate-100 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-bold text-slate-800">{s.name}</span>
                      <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider ${
                        s.status === 'Active'
                          ? 'bg-amber-100 text-amber-850 border border-amber-200'
                          : s.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-400'
                      }`}>
                        {s.status}
                      </span>
                    </div>
                    
                    {/* Compact velocity mini-bar */}
                    <div className="mt-3 space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-450 font-medium">
                        <span>Sprint Points Rate:</span>
                        <span>{s.completedPoints} / {s.targetPoints} PTS</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            s.completedPoints / s.targetPoints < 0.8 ? 'bg-amber-500' : 'bg-indigo-600'
                          }`}
                          style={{ width: `${Math.min(100, (s.completedPoints / s.targetPoints) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Epics / Milestones Tracking Status */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-3.5">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Project Milestones (Epics)</h3>
            <div className="space-y-2.5">
              {activeProject?.epics.map((ep) => (
                <div key={ep.id} className="text-xs border-b border-slate-100 pb-2">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-slate-800">{ep.title}</span>
                    <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${
                      ep.status === 'Completed'
                        ? 'bg-emerald-150 text-emerald-800'
                        : ep.status === 'In Progress'
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'bg-slate-50 text-slate-400'
                    }`}>
                      {ep.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-450 mt-1 font-medium">{ep.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right pane: Agile Board & task interactions */}
        <div className="lg:col-span-9 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-black text-slate-800">
                {activeSprint?.name} Taskboard
              </h2>
              <p className="text-[11px] text-slate-400">
                Story points loaded: <strong className="text-slate-700">{completedPoints} completed</strong> of {totalPoints} total. (Velocity completion metrics cached).
              </p>
            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition"
            >
              <PlusSquare className="h-4 w-4" />
              Create Agile Story
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleCreateTask} className="rounded-xl border border-slate-200 bg-white p-5 shadow-lg space-y-4">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Agile Backlog / Sprint Planning Wizard</h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Story Title</label>
                  <input
                    type="text"
                    required
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="e.g. Authenticate SSO with Identity layer"
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Assignee</label>
                  <select
                    value={newTaskAssignee}
                    onChange={(e) => setNewTaskAssignee(e.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  >
                    {employees.filter((e) => e.department === 'Project Delivery').map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name} ({emp.role})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500">Detailed Requirements / Description</label>
                <textarea
                  value={newTaskDesc}
                  onChange={(e) => setNewTaskDesc(e.target.value)}
                  placeholder="Acceptance criteria: 1. TLS handshake success, 2. Redis queue retry logic..."
                  rows={2}
                  className="w-full rounded-md border border-slate-200 p-2 text-xs focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Points</label>
                  <input
                    type="number"
                    value={newTaskPoints}
                    onChange={(e) => setNewTaskPoints(Number(e.target.value))}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Priority</label>
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value as TaskPriority)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Type</label>
                  <select
                    value={newTaskType}
                    onChange={(e) => setNewTaskType(e.target.value as TaskType)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="Feature">Feature</option>
                    <option value="Bug">Bug</option>
                    <option value="Chore">Chore</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Depends On (ID)</label>
                  <select
                    value={newTaskDependency}
                    onChange={(e) => setNewTaskDependency(e.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="">None</option>
                    {activeProjectTasks.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.id}: {t.title.substring(0, 30)}...
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-md border border-slate-200 px-3.5 py-1.5 font-medium text-slate-500 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-indigo-600 px-4 py-1.5 font-bold text-white hover:bg-indigo-700"
                >
                  Deploy Task to Sprint
                </button>
              </div>
            </form>
          )}

          {/* Kanban visual stage slots */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-5 overflow-x-auto pb-4">
            {STATUS_COLUMNS.map((status) => {
              const statusTasks = sprintTasks.filter((t) => t.status === status);
              return (
                <div key={status} className="min-w-[160px] rounded-xl border border-slate-200 bg-slate-50/50 p-3 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between border-b border-indigo-100 pb-1.5">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{status}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.2 text-[9px] font-bold text-slate-600">
                      {statusTasks.length}
                    </span>
                  </div>

                  <div className="flex-1 space-y-2.5 min-h-[300px]">
                    {statusTasks.map((task) => {
                      const assignee = employees.find((e) => e.id === task.assigneeId);
                      const blockCheck = isTaskBlocked(task);
                      return (
                        <div
                          key={task.id}
                          className={`rounded-lg border bg-white p-3 text-xs shadow-sm space-y-2 ${
                            blockCheck.blocked
                              ? 'border-rose-400 bg-rose-50/10'
                              : 'border-slate-200'
                          }`}
                        >
                          <div className="flex w-full items-start justify-between gap-1.5">
                            <span className="text-[9px] font-black text-slate-400">{task.id}</span>
                            <span className={`text-[8px] font-bold uppercase tracking-wider rounded px-1.5 ${
                              task.priority === 'Critical'
                                ? 'bg-rose-100 text-rose-800'
                                : task.priority === 'High'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-slate-100 text-slate-500'
                            }`}>
                              {task.priority}
                            </span>
                          </div>

                          <h5 className="font-bold text-slate-700 line-clamp-2 leading-tight">{task.title}</h5>

                          {/* Blocked dependency warnings */}
                          {blockCheck.blocked && (
                            <div className="flex items-center gap-1 text-[9px] font-bold text-rose-600 bg-rose-50 border border-rose-100 rounded p-1 leading-snug">
                              <ShieldAlert className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                              <span>{blockCheck.details}</span>
                            </div>
                          )}

                          {assignee && (
                            <div className="flex items-center gap-2 border-t border-slate-100 pt-2">
                              <img
                                src={assignee.avatar}
                                alt={assignee.name}
                                className="h-5.5 w-5.5 rounded-full object-cover"
                              />
                              <div className="text-[10px] leading-none">
                                <span className="font-bold text-slate-600 block">{assignee.name}</span>
                                <span className="text-[9px] text-slate-400 font-medium tracking-tight">Assignee</span>
                              </div>
                            </div>
                          )}

                          {/* Movement workflow arrow buttons */}
                          <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] text-slate-500 font-medium">
                            <span>Points: <strong className="text-slate-800">{task.storyPoints}</strong></span>
                            
                            <div className="flex gap-1.5">
                              {status !== 'Backlog' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const prevStatus = STATUS_COLUMNS[STATUS_COLUMNS.indexOf(status) - 1];
                                    onUpdateTaskStatus(task.id, prevStatus);
                                  }}
                                  className="text-[11px] font-black text-slate-400 hover:text-slate-700 font-mono"
                                >
                                  ←
                                </button>
                              )}
                              {status !== 'Done' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const nextStatus = STATUS_COLUMNS[STATUS_COLUMNS.indexOf(status) + 1];
                                    onUpdateTaskStatus(task.id, nextStatus);
                                  }}
                                  className="text-[11px] font-black text-slate-400 hover:text-slate-700 font-mono"
                                >
                                  →
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Completed cycle time logger */}
                          {task.cycleTimeDays && (
                            <div className="text-[9px] text-emerald-650 font-bold bg-emerald-50 px-1.5 py-0.5 rounded inline-block">
                              Cycle time: {task.cycleTimeDays} days
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
