import React, { useMemo } from 'react';
import { Project, Lead, Ticket, Sprint, Client, Employee } from '../types';
import {
  TrendingUp,
  Award,
  AlertTriangle,
  FolderOpen,
  LifeBuoy,
  FileCheck2,
  CalendarCheck,
  CheckCircle
} from 'lucide-react';

interface ExecutiveProps {
  projects: Project[];
  leads: Lead[];
  tickets: Ticket[];
  sprints: Sprint[];
  clients: Client[];
  employees: Employee[];
}

export default function DashboardExecutive({
  projects,
  leads,
  tickets,
  sprints,
  clients,
  employees
}: ExecutiveProps) {
  // Analytical processing
  const crmForecast = useMemo(() => {
    let sum = 0;
    leads.forEach((l) => {
      sum += l.estimatedValue * (l.confidence / 100);
    });
    return sum;
  }, [leads]);

  const activeProjectsCount = useMemo(() => {
    return projects.filter((p) => p.status === 'Active').length;
  }, [projects]);

  const slaPerformanceRate = useMemo(() => {
    const totalSlaTickets = tickets.filter((t) => t.status === 'Resolved' || t.isEscalated || t.status === 'Escalated');
    if (totalSlaTickets.length === 0) return 100;
    
    // Count breaches (Escalated status count)
    const breaches = tickets.filter((t) => t.status === 'Escalated' || t.isEscalated).length;
    return Math.round(((totalSlaTickets.length - breaches) / totalSlaTickets.length) * 100);
  }, [tickets]);

  const averageSprintVelocityPercentage = useMemo(() => {
    const completedSprints = sprints.filter((s) => s.status === 'Completed');
    if (completedSprints.length === 0) return 92;

    const rate = completedSprints.reduce((acc, s) => acc + (s.completedPoints / s.targetPoints), 0);
    return Math.round((rate / completedSprints.length) * 100);
  }, [sprints]);

  const highRiskCount = useMemo(() => {
    return projects.filter((p) => p.riskRating === 'High' && p.status === 'Active').length;
  }, [projects]);

  return (
    <div className="space-y-6">
      {/* 2x4 grid grid dashboard summary cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1">
            <TrendingUp className="h-4 w-4 text-emerald-500" />
            CRM Pipeline Target
          </span>
          <div className="text-2xl font-black text-slate-800">${Math.round(crmForecast).toLocaleString()}</div>
          <p className="text-[10px] text-slate-500 font-bold">Confidence weighted estimate</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1">
            <FolderOpen className="h-4 w-4 text-indigo-500" />
            Active Delivery Pipelines
          </span>
          <div className="text-2xl font-black text-slate-800">{activeProjectsCount}</div>
          <p className="text-[10px] text-slate-500 font-bold">Projects under development</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1">
            <LifeBuoy className="h-4 w-4 text-rose-500" />
            SLA Response Efficiency
          </span>
          <div className="text-2xl font-black text-slate-800">{slaPerformanceRate}%</div>
          <p className="text-[10px] text-slate-500 font-bold">Total support compliance rate</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1">
            <FileCheck2 className="h-4 w-4 text-emerald-600" />
            Agile Velocity Averages
          </span>
          <div className="text-2xl font-black text-slate-800">{averageSprintVelocityPercentage}%</div>
          <p className="text-[10px] text-slate-500 font-bold">Sprint points hit rate</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: General Project risk status trackers */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-sm font-bold text-slate-800">Operational Project Status Registry</h3>
          
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold uppercase text-slate-400 border-b border-slate-200 tracking-wider">
                  <th className="p-3">Project Title</th>
                  <th className="p-3">Client Account</th>
                  <th className="p-3">Overall Stage</th>
                  <th className="p-3">Operational Budget</th>
                  <th className="p-3 text-right">Delivery Risks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                {projects.map((proj) => {
                  const cli = clients.find((c) => c.id === proj.clientId);
                  return (
                    <tr key={proj.id} className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-slate-900">{proj.name}</td>
                      <td className="p-3 text-slate-500">{cli?.name || 'Unmapped'}</td>
                      <td className="p-3">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-600 uppercase">
                          {proj.status}
                        </span>
                      </td>
                      <td className="p-3 font-semibold text-slate-700">${proj.budget.toLocaleString()}</td>
                      <td className="p-3 text-right">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                          proj.riskRating === 'High'
                            ? 'bg-rose-500 text-white font-semibold'
                            : proj.riskRating === 'Medium'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {proj.riskRating} Risk
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Core high risk predictions indicators */}
          {highRiskCount > 0 && (
            <div className="rounded-xl border border-rose-100 bg-rose-50/50 p-4 space-y-2">
              <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wide flex items-center gap-1.5">
                <AlertTriangle className="h-4.5 w-4.5 text-rose-600" />
                Critical Project Risk prediction alerts
              </h4>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                The platform monitors task velocity drag, overdue QA items, and dependency roadblocks. High-risk profiles require Immediate tactical review.
              </p>

              <div className="space-y-2">
                {projects.filter((p) => p.riskRating === 'High' && p.status === 'Active').map((p) => (
                  <div key={p.id} className="rounded-lg bg-white border border-rose-200/50 p-3 shadow-sm text-xs">
                    <span className="font-bold text-slate-900">{p.name} Warning triggers:</span>
                    <p className="text-rose-750 mt-1 font-medium">{p.riskPredictionReason || 'Sprint metrics targets missed, outstanding support tickets SLA breached.'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Customer Satisfaction & CSAT Performance indicators */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-sm font-bold text-slate-800">CX Customer Satisfaction (CSAT)</h3>

          <div className="rounded-xl border border-slate-200 bg-white p-4.5 shadow-sm space-y-4">
            <div className="flex gap-3.5 items-center justify-between">
              <div className="space-y-1">
                <div className="text-3xl font-black text-slate-800">4.8 / 5.0</div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">CSAT Satisfaction Rate</p>
              </div>

              <div className="flex bg-emerald-50 rounded-lg p-2 items-center gap-1">
                <Award className="h-6 w-6 text-emerald-600" />
                <span className="text-xs font-bold text-emerald-800">Excellent</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Customer Retention index:</span>
                <strong className="text-slate-800">98.4%</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Support response avg time:</span>
                <strong className="text-slate-800">14.8 minutes</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">QA Bug detection efficiency:</span>
                <strong className="text-indigo-600">94.8%</strong>
              </div>
            </div>
          </div>

          {/* Operational Team performance */}
          <div className="rounded-xl border border-slate-200 bg-white p-4.5 shadow-sm space-y-3.5">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">SaaS Operational performance</h4>
            
            <div className="space-y-3 font-semibold text-xs text-slate-600">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span>Sales pipeline closure velocity YTD</span>
                  <span className="text-indigo-600">88%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: '88%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span>QA deployments without regressions</span>
                  <span className="text-emerald-600">97.2%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '97%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
