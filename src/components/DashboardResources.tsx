import React, { useState, useMemo } from 'react';
import { Employee, Project, ResourceAllocation } from '../types';
import {
  Users,
  AlertTriangle,
  BadgeAlert,
  ArrowUpRight,
  Search,
  PlusCircle,
  Briefcase
} from 'lucide-react';

interface ResourcesProps {
  employees: Employee[];
  projects: Project[];
  allocations: ResourceAllocation[];
  onAddAllocation: (alloc: Omit<ResourceAllocation, 'id'>) => void;
  onRemoveAllocation: (id: string) => void;
  userRole: string;
}

export default function DashboardResources({
  employees,
  projects,
  allocations,
  onAddAllocation,
  onRemoveAllocation,
  userRole
}: ResourcesProps) {
  const [search, setSearch] = useState('');
  const [selectedEmpId, setSelectedEmpId] = useState<string | null>(employees[0]?.id || null);

  // Form states
  const [newProjectId, setNewProjectId] = useState(projects[0]?.id || '');
  const [newHours, setNewHours] = useState(15);
  const [newRole, setNewRole] = useState('Consulting Advisor');

  // Compute total load per employee
  const employeeAllocationsMap = useMemo(() => {
    const map: Record<string, { totalHours: number; items: ResourceAllocation[]; projectsAllocated: string[] }> = {};
    employees.forEach((emp) => {
      map[emp.id] = { totalHours: 0, items: [], projectsAllocated: [] };
    });

    allocations.forEach((alloc) => {
      if (map[alloc.employeeId]) {
        map[alloc.employeeId].totalHours += alloc.allocatedHours;
        map[alloc.employeeId].items.push(alloc);
        const proj = projects.find((p) => p.id === alloc.projectId);
        if (proj) {
          map[alloc.employeeId].projectsAllocated.push(proj.name);
        }
      }
    });
    return map;
  }, [employees, allocations, projects]);

  // Identify over-allocated individuals (capacity > 40)
  const overAllocatedStaff = useMemo(() => {
    return employees.filter((emp) => {
      const load = employeeAllocationsMap[emp.id]?.totalHours || 0;
      return load > emp.capacityHours;
    });
  }, [employees, employeeAllocationsMap]);

  // Selected employee detailed allocation list
  const selectedEmp = useMemo(() => employees.find((e) => e.id === selectedEmpId), [employees, selectedEmpId]);
  const selectedEmpAllocs = useMemo(() => {
    if (!selectedEmpId) return [];
    return allocations.filter((a) => a.employeeId === selectedEmpId);
  }, [allocations, selectedEmpId]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const skillsMatch = emp.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      const nameMatch = emp.name.toLowerCase().includes(search.toLowerCase());
      const roleMatch = emp.role.toLowerCase().includes(search.toLowerCase());
      return skillsMatch || nameMatch || roleMatch;
    });
  }, [employees, search]);

  const handleCreateAllocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmpId || !newProjectId) return;

    onAddAllocation({
      employeeId: selectedEmpId,
      projectId: newProjectId,
      allocatedHours: newHours,
      roleInProject: newRole
    });

    setNewRole('Consulting Advisor');
  };

  return (
    <div className="space-y-6">
      {/* Over-allocation alert notification */}
      {overAllocatedStaff.length > 0 && (
        <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
          <div className="flex gap-3">
            <BadgeAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-rose-800">Critical Resource Overload Warnings</h5>
              <p className="text-[11px] text-slate-500 mt-0.5">
                The standard contractual labor allowance is capped at 40 hours per week.
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {overAllocatedStaff.map((emp) => {
                  const data = employeeAllocationsMap[emp.id];
                  return (
                    <div key={emp.id} className="flex items-center justify-between gap-3 rounded-lg border border-rose-200 bg-white p-3 text-xs shadow-sm">
                      <div className="flex items-center gap-2">
                        <img
                          src={emp.avatar}
                          alt={emp.name}
                          className="h-8 w-8 rounded-full object-cover"
                        />
                        <div className="leading-tight">
                          <strong className="text-slate-800 block">{emp.name}</strong>
                          <span className="text-[10px] text-rose-600 font-bold">Allocated: {data.totalHours} hrs / week</span>
                        </div>
                      </div>
                      <span className="rounded bg-rose-100 text-rose-800 text-[10px] font-bold px-2 py-0.5 uppercase">
                        +{data.totalHours - emp.capacityHours} hrs Over
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main split capacity grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left pane: Skill Search & Workload Balanced charts */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800">Skill-Based Resource capacity</h3>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Interactive Board</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-4">
            <div className="relative">
              <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search staff by technical skills (React, NestJS, Python) or name..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9.5 pr-4 text-xs focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            {/* List with capacity meters */}
            <div className="space-y-3.5 max-h-[480px] overflow-y-auto pr-1">
              {filteredEmployees.map((emp) => {
                const allocData = employeeAllocationsMap[emp.id];
                const allocationPercentage = Math.round((allocData.totalHours / emp.capacityHours) * 100);
                const isOverloaded = allocData.totalHours > emp.capacityHours;
                const isSelected = emp.id === selectedEmpId;

                return (
                  <div
                    key={emp.id}
                    onClick={() => setSelectedEmpId(emp.id)}
                    className={`flex flex-col gap-3 rounded-xl border p-4 text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/15 shadow'
                        : 'border-slate-150 bg-white hover:bg-slate-50/80 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      {/* Avatar Profile */}
                      <div className="flex items-center gap-3">
                        <img
                          src={emp.avatar}
                          alt={emp.name}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                        <div className="leading-tight">
                          <h4 className="font-extrabold text-slate-800">{emp.name}</h4>
                          <span className="text-[10px] text-slate-450 font-bold">{emp.role} • {emp.department}</span>
                        </div>
                      </div>

                      {/* Capacity metrics badge */}
                      <div className="text-right">
                        <div className={`text-xs font-black ${isOverloaded ? 'text-rose-600' : 'text-slate-700'}`}>
                          {allocData.totalHours} / {emp.capacityHours} Hours
                        </div>
                        <span className="text-[10px] text-slate-400 tracking-tight font-medium">Standard Weekly Load</span>
                      </div>
                    </div>

                    {/* Skill tags */}
                    <div className="flex flex-wrap gap-1">
                      {emp.skills.map((sk) => (
                        <span key={sk} className="rounded bg-slate-100 px-2 py-0.5 text-[9px] font-bold text-slate-500">
                          {sk}
                        </span>
                      ))}
                    </div>

                    {/* Progressive color visual chart */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[9px] font-bold tracking-tight">
                        <span className="text-slate-450">Weekly Work Allocation Percentage:</span>
                        <span className={isOverloaded ? 'text-rose-600' : 'text-indigo-600'}>
                          {allocationPercentage}%
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-150 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isOverloaded
                              ? 'bg-rose-500'
                              : allocationPercentage > 80
                              ? 'bg-amber-400'
                              : 'bg-indigo-600'
                          }`}
                          style={{ width: `${Math.min(100, allocationPercentage)}%` }}
                        />
                      </div>
                    </div>

                    {/* Details of current project-wise links */}
                    {allocData.projectsAllocated.length > 0 && (
                      <div className="flex items-center gap-2 border-t border-slate-100 pt-2 text-[10px] text-slate-450 font-medium">
                        <Briefcase className="h-3 w-3 text-slate-450 shrink-0" />
                        <span>Project mapped: {allocData.projectsAllocated.join(' • ')}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right pane: Manual Project Hours Allocator */}
        <div className="lg:col-span-4">
          {selectedEmp ? (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-sm font-bold text-slate-800">Add Allocation Mapping</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Assign project hours to <span className="font-extrabold text-slate-700">{selectedEmp.name}</span></p>
              </div>

              {/* Form allocator */}
              <form onSubmit={handleCreateAllocation} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-slate-500">Select Agile Project</label>
                  <select
                    value={newProjectId}
                    onChange={(e) => setNewProjectId(e.target.value)}
                    className="w-full rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-35">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-slate-500">Weekly Hours Budget</label>
                    <input
                      type="number"
                      min="1"
                      max="40"
                      value={newHours}
                      onChange={(e) => setNewHours(Number(e.target.value))}
                      className="w-full rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-slate-500">Role In Project</label>
                    <input
                      type="text"
                      required
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value)}
                      placeholder="e.g. Lead QA Developer"
                      className="w-full rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md bg-indigo-600 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition active:scale-95"
                >
                  Confirm Allocation mapping
                </button>
              </form>

              {/* Display existing allocations of this employee */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Historical Allocation Lines</h4>
                <div className="space-y-2 max-h-[180px] overflow-y-auto">
                  {selectedEmpAllocs.map((item) => {
                    const p = projects.find((proj) => proj.id === item.projectId);
                    return (
                      <div key={item.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-xs">
                        <div>
                          <strong className="text-slate-800 block truncate max-w-[150px]">{p?.name || 'Project'}</strong>
                          <span className="text-[10px] text-slate-450 font-bold tracking-wide leading-tight inline-block">
                            {item.roleInProject} • {item.allocatedHours} hrs/wk
                          </span>
                        </div>
                        <button
                          onClick={() => onRemoveAllocation(item.id)}
                          className="text-[10px] text-rose-500 font-bold hover:text-rose-700 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    );
                  })}
                  {selectedEmpAllocs.length === 0 && (
                    <div className="py-6 text-center text-xs text-slate-450 italic">
                      No active projects mapped.
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-[255px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white text-center text-slate-400">
              <Users className="h-8 w-8 text-slate-300 mb-2" />
              <p className="text-xs">Select active staff on the left to assign hours allocation or review current workload totals.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
