import React from 'react';
import { UserRole } from '../types';
import { Shield, Clock, ScrollText, Users } from 'lucide-react';

interface HeaderProps {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  onOpenAuditLogs: () => void;
  auditLogsCount: number;
}

const ROLES: UserRole[] = [
  'Admin',
  'Management',
  'Project Manager',
  'Developer',
  'QA Engineer',
  'Support Team',
  'Sales Team',
  'Finance Team',
  'HR Team'
];

export default function Header({
  currentRole,
  setCurrentRole,
  onOpenAuditLogs,
  auditLogsCount
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-6 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          <span>Simulated Time: Jun 12, 10:45 UTC</span>
        </div>
        <div className="hidden items-center gap-2 text-xs text-slate-400 md:flex">
          <span>•</span>
          <span>Enterprise Tenant: v1.0.0-PRO</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Role Selector Simulated RBAC */}
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <Shield className="h-3.5 w-3.5 text-violet-500" />
            Active Role:
          </label>
          <select
            value={currentRole}
            onChange={(e) => setCurrentRole(e.target.value as UserRole)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 focus:border-violet-500 focus:outline-none"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Audit Log Panel Trigger */}
        <button
          onClick={onOpenAuditLogs}
          className="relative flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 hover:text-slate-900 active:scale-95"
        >
          <ScrollText className="h-3.5 w-3.5 text-slate-500" />
          <span>System Audits</span>
          {auditLogsCount > 0 && (
            <span className="absolute -top-1.5 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[9px] font-bold text-white">
              {auditLogsCount}
            </span>
          )}
        </button>

        <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white shadow-sm shadow-violet-100">
            {currentRole.substring(0, 2).toUpperCase()}
          </div>
          <div className="hidden flex-col text-left md:flex">
            <span className="text-xs font-medium text-slate-800">Kedar G.</span>
            <span className="text-[10px] text-slate-400">{currentRole}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
