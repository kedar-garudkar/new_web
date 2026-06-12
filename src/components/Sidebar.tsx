import React from 'react';
import {
  BarChart3,
  TrendingUp,
  FolderDot,
  Contact2,
  CalendarDays,
  LifeBuoy,
  FileCheck2,
  Banknote,
  Network,
  Users2
} from 'lucide-react';

export type NavItem =
  | 'executive'
  | 'crm'
  | 'delivery'
  | 'resources'
  | 'support'
  | 'qa-releases'
  | 'finance'
  | 'hr';

interface SidebarProps {
  activeTab: NavItem;
  setActiveTab: (tab: NavItem) => void;
  staffCount: number;
}

export default function Sidebar({ activeTab, setActiveTab, staffCount }: SidebarProps) {
  const menuItems = [
    { id: 'executive', name: 'Executive Dashboard', icon: BarChart3, badge: 'CEO Core', color: 'text-violet-600 bg-violet-50 border-violet-100' },
    { id: 'crm', name: 'CRM & Pipelines', icon: TrendingUp, badge: 'Stage v1', color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
    { id: 'delivery', name: 'Project Delivery', icon: FolderDot, badge: 'Agile', color: 'text-blue-600 bg-blue-50 border-blue-100' },
    { id: 'resources', name: 'Resource Allocations', icon: CalendarDays, badge: 'Capacity', color: 'text-amber-600 bg-amber-50 border-amber-100' },
    { id: 'support', name: 'Service Support', icon: LifeBuoy, badge: 'SLA Active', color: 'text-rose-600 bg-rose-50 border-rose-100' },
    { id: 'qa-releases', name: 'QA & Release Hub', icon: FileCheck2, badge: 'CICD', color: 'text-cyan-600 bg-cyan-50 border-cyan-100' },
    { id: 'finance', name: 'Contracts & Finance', icon: Banknote, badge: 'Billing', color: 'text-teal-600 bg-teal-50 border-teal-100' },
    { id: 'hr', name: 'HR Employee Database', icon: Network, badge: `${staffCount} Staff`, color: 'text-slate-600 bg-slate-50 border-slate-100' }
  ] as const;

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-200 bg-slate-900 text-slate-400">
      {/* Brand Header */}
      <div className="flex h-16 items-center gap-3 border-b border-slate-800 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-900/30">
          <FolderDot className="h-5 w-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-tight text-white">EnterpriseFlow</span>
          <span className="text-[10px] font-medium tracking-wide text-indigo-400 uppercase">Modular ERP v1.1</span>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 space-y-1.5 px-4 py-6 overflow-y-auto">
        <div className="px-2 mb-3 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
          Enterprise Modules
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`group flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-xs font-semibold tracking-wide transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
                <span>{item.name}</span>
              </div>
              <span
                className={`rounded-md border px-1.5 py-0.5 text-[9px] font-bold transition-all ${
                  isActive
                    ? 'bg-indigo-700/60 border-indigo-500 text-white/90'
                    : 'bg-slate-800 border-slate-700 text-slate-400 group-hover:border-slate-600'
                }`}
              >
                {item.id === 'hr' ? `${staffCount} Staff` : item.badge}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Footer Meta info */}
      <div className="border-t border-slate-800 p-4">
        <div className="rounded-lg bg-slate-800/60 p-3">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase text-slate-300 tracking-wider">Enterprise Status</span>
          </div>
          <div className="mt-1.5 flex flex-col gap-0.5 text-[10px] text-slate-400">
            <span>Kafka Queues: <strong className="text-emerald-400">Healthy</strong></span>
            <span>Cloud Sync: <strong className="text-emerald-400">Automatic</strong></span>
          </div>
        </div>
      </div>
    </aside>
  );
}
