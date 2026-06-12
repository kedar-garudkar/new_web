import React, { useState, useMemo } from 'react';
import { Employee, Department, UserRole } from '../types';
import { DEPARTMENT_STATS } from '../data/mockData';
import {
  Users,
  Search,
  CheckCircle,
  Network,
  Lock,
  Award,
  Calendar
} from 'lucide-react';

interface HRProps {
  employees: Employee[];
  userRole: string;
}

// RBAC mappings for visual clarity inside HR DB config
const RBAC_MAPPINGS: Record<UserRole, string[]> = {
  'Admin': ['Unrestricted Core Config Access', 'Provision Databases', 'Override RBAC Gates', 'System Diagnostic Traces'],
  'Management': ['CEO Command Dashboard View', 'Global Revenue Financial Auditing', 'Multi-Project Health Risks Analytics'],
  'Project Manager': ['Agile Board Sprint Config', 'Assign Tasks story points', 'Capacity Allocation Mapping'],
  'Developer': ['Update task status to QA', 'Code execution logs sync', 'Link branch commit hashes'],
  'QA Engineer': ['QA Workflow Approvals', 'Stress bug reports creation', 'Deployment Sign-offs'],
  'Support Team': ['Email conversion manual logs', 'Trigger critical SLA escalations', 'Track unresolved ticket queues'],
  'Sales Team': ['Deduplicate lead rotas', 'CRM pipelines transitions', 'Forecast gross deal valuations'],
  'Marketing Team': ['Launch brand assets campaigns', 'Analyse conversion rate parameters', 'Inspect target demographic metrics'],
  'Finance Team': ['Issue custom invoices', 'Annual SaaS contracts mapping', 'Recognize contract billing scopes'],
  'HR Team': ['Adjust employee role levels', 'Inspect score metrics links', 'Query department lists']
};

export default function DashboardHR({ employees, userRole }: HRProps) {
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState<Department | 'All'>('All');

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchSearch =
        emp.name.toLowerCase().includes(search.toLowerCase()) ||
        emp.email.toLowerCase().includes(search.toLowerCase()) ||
        emp.role.toLowerCase().includes(search.toLowerCase()) ||
        emp.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      
      const matchDept = selectedDept === 'All' || emp.department === selectedDept;

      return matchSearch && matchDept;
    }, [employees, search, selectedDept]);
  });

  return (
    <div className="space-y-6">
      {/* 372 employee aggregate statistics header row */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-4">
          <Network className="h-4.5 w-4.5 text-indigo-500" />
          Enterprise Departmental Hierarchy Breakdown (Total count: 372)
        </h3>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7 text-xs">
          {Object.entries(DEPARTMENT_STATS).map(([dept, details]) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept as Department)}
              className={`rounded-lg p-3 text-left border transition-all ${
                selectedDept === dept
                  ? 'bg-indigo-650 border-indigo-650 text-white shadow shadow-indigo-100'
                  : 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <h4 className="font-extrabold truncate">{dept}</h4>
              <div className="mt-1 flex items-baseline gap-1.5 justify-between">
                <span className="text-base font-black">{details.count}</span>
                <span className="text-[9px] opacity-75 font-bold">Staff</span>
              </div>
              <p className="text-[8px] opacity-80 truncate mt-1">Lead: {details.lead}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Searchable Employee Directory */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <h3 className="text-sm font-bold text-slate-800">Operational Personnel Directory</h3>
            {selectedDept !== 'All' && (
              <button
                onClick={() => setSelectedDept('All')}
                className="text-[10px] text-indigo-600 hover:underline font-bold"
              >
                Clear Department filter (Showing: {selectedDept})
              </button>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-3.5">
            <div className="relative">
              <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Query name, role, email, or physical skill sets..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9.5 pr-4 text-xs focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            {/* Employee lists and score linkings */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-h-[450px] overflow-y-auto pr-1">
              {filteredEmployees.map((emp) => (
                <div key={emp.id} className="rounded-xl border border-slate-150 p-4 bg-white shadow-sm hover:shadow transition space-y-3">
                  <div className="flex items-start gap-3 justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={emp.avatar}
                        alt={emp.name}
                        className="h-9 w-9 rounded-full object-cover"
                      />
                      <div className="leading-tight">
                        <strong className="text-slate-800 text-xs block">{emp.name}</strong>
                        <span className="text-[10px] text-slate-450 font-bold">{emp.role}</span>
                      </div>
                    </div>

                    {/* Performance score connected to delivery metrics */}
                    <div className="text-right flex items-center gap-1 text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-black">
                      <Award className="h-3 w-3" />
                      <span>{emp.performanceScore} / 5.0</span>
                    </div>
                  </div>

                  <div className="text-[10px] space-y-1 text-slate-500">
                    <div>Email: <span className="text-slate-705 font-medium">{emp.email}</span></div>
                    <div>Joined: <span className="text-slate-705 font-medium">{new Date(emp.joinedDate).toLocaleDateString()}</span></div>
                  </div>

                  <div className="flex flex-wrap gap-1 border-t border-slate-100 pt-2">
                    {emp.skills.splice(0, 3).map((sk) => (
                      <span key={sk} className="rounded bg-slate-50 px-1.5 py-0.2 text-[9px] font-bold text-slate-450 border border-slate-100">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Security RBAC Rules Audit board */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
            <Lock className="h-4 w-4 text-violet-500" />
            Active RBAC Security Access
          </h3>

          <div className="rounded-xl border border-slate-200 bg-white p-4.5 shadow-sm space-y-4">
            <p className="text-xs text-slate-500 leading-normal">
              Roles are authorized via standard department segmentation patterns. System actions check roles at each request lifecycle.
            </p>

            <div className="space-y-4 max-h-[350px] overflow-y-auto">
              {Object.entries(RBAC_MAPPINGS).map(([roleName, scopes]) => (
                <div key={roleName} className="text-xs border-b border-slate-100 pb-3">
                  <span className="font-extrabold text-slate-800 block text-xs">{roleName} Scope:</span>
                  <div className="mt-1.5 space-y-1">
                    {scopes.map((sc, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-[10px] text-slate-500">
                        <CheckCircle className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                        <span>{sc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
