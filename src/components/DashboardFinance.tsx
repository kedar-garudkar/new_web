import React, { useState, useMemo } from 'react';
import { Contract, Invoice, Client, Project } from '../types';
import {
  Banknote,
  DollarSign,
  TrendingUp,
  FileSpreadsheet,
  Plus,
  Receipt,
  FileCheck2,
  Calendar
} from 'lucide-react';

interface FinanceProps {
  contracts: Contract[];
  invoices: Invoice[];
  clients: Client[];
  projects: Project[];
  onAddInvoice: (invoice: Omit<Invoice, 'id' | 'invoiceNumber'>) => void;
  userRole: string;
}

export default function DashboardFinance({
  contracts,
  invoices,
  clients,
  projects,
  onAddInvoice,
  userRole
}: FinanceProps) {
  const [showInvoiceForm, setShowInvoiceForm] = useState(false);
  const [invoiceClient, setInvoiceClient] = useState(clients[0]?.id || '');
  const [invoiceProject, setInvoiceProject] = useState(projects[0]?.id || '');
  const [invoiceAmount, setInvoiceAmount] = useState(25000);
  const [invoiceDueInDays, setInvoiceDueInDays] = useState(30);

  // Stats computations
  const finances = useMemo(() => {
    let totalRevenueLocked = 0;
    let pendingInvoicesAmt = 0;
    let paidInvoicesAmt = 0;

    contracts.forEach((con) => {
      if (con.status === 'Active') {
        totalRevenueLocked += con.value;
      }
    });

    invoices.forEach((inv) => {
      if (inv.status === 'Paid') {
        paidInvoicesAmt += inv.amount;
      } else {
        pendingInvoicesAmt += inv.amount;
      }
    });

    return {
      activeContractsValue: totalRevenueLocked,
      pendingInvoices: pendingInvoicesAmt,
      collectedRevenue: paidInvoicesAmt
    };
  }, [contracts, invoices]);

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoiceClient) return;

    const issue = new Date('2026-06-12T10:45:00Z');
    const due = new Date('2026-06-12T10:45:00Z');
    due.setDate(due.getDate() + invoiceDueInDays);

    onAddInvoice({
      clientId: invoiceClient,
      projectId: invoiceProject || undefined,
      amount: invoiceAmount,
      status: 'Sent',
      issueDate: issue.toISOString().split('T')[0],
      dueDate: due.toISOString().split('T')[0]
    });

    setShowInvoiceForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Finance header blocks */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <DollarSign className="h-4 w-4 text-emerald-500" />
            Active SaaS + Service Contract Value
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-800">${finances.activeContractsValue.toLocaleString()}</span>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 rounded-full">Annualized</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <TrendingUp className="h-4 w-4 text-indigo-500" />
            Revenue Collected Year-To-Date
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-800">${finances.collectedRevenue.toLocaleString()}</span>
            <span className="text-[10px] font-bold text-indigo-650 bg-indigo-50 px-2 rounded-full">Collected</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Receipt className="h-4 w-4 text-amber-500" />
            Outstanding Pending Invoices
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-800">${finances.pendingInvoices.toLocaleString()}</span>
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 rounded-full">Receivable</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Contracts registry */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
            <Banknote className="h-4.5 w-4.5 text-indigo-500" />
            Active Service Custom Contracts & Subscriptions
          </h3>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
            <div className="space-y-2.5 max-h-[380px] overflow-y-auto">
              {contracts.map((con) => {
                const cli = clients.find((c) => c.id === con.clientId);
                return (
                  <div key={con.id} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 text-xs flex justify-between items-center gap-4">
                    <div className="space-y-1">
                      <span className="text-[9px] font-black text-slate-400 uppercase">{con.type}</span>
                      <h4 className="font-extrabold text-slate-700 leading-tight">{con.title}</h4>
                      <p className="text-[10px] text-slate-450 font-semibold mt-0.5">Account Client: {cli?.name}</p>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-black text-emerald-600">${con.value.toLocaleString()}</div>
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded uppercase tracking-wider ${
                        con.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-450'
                      }`}>
                        {con.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Invoices and Invoice Generator Dialog */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800">Invoices & Receivables Log</h3>
            <button
              onClick={() => setShowInvoiceForm(!showInvoiceForm)}
              className="flex items-center gap-1 rounded bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition"
            >
              <Plus className="h-4.5 w-4.5" />
              Issue Invoice
            </button>
          </div>

          {showInvoiceForm && (
            <form onSubmit={handleCreateInvoice} className="rounded-xl border border-slate-200 bg-white p-5 shadow-lg space-y-3.5 text-xs">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Generate Custom Invoice Row</h4>
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500">Corporate Account Client</label>
                <select
                  value={invoiceClient}
                  onChange={(e) => setInvoiceClient(e.target.value)}
                  className="w-full rounded border border-slate-200 px-2 py-1.5 focus:outline-none"
                >
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500">Related Project Tracker</label>
                <select
                  value={invoiceProject}
                  onChange={(e) => setInvoiceProject(e.target.value)}
                  className="w-full rounded border border-slate-200 px-2 py-1.5 focus:outline-none"
                >
                  <option value="">None / Subscription Line</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Invoice Amount ($)</label>
                  <input
                    type="number"
                    value={invoiceAmount}
                    onChange={(e) => setInvoiceAmount(Number(e.target.value))}
                    className="w-full rounded border border-slate-200 px-2 py-1.5 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500">Grace Period (Days)</label>
                  <input
                    type="number"
                    value={invoiceDueInDays}
                    onChange={(e) => setInvoiceDueInDays(Number(e.target.value))}
                    className="w-full rounded border border-slate-200 px-2 py-1.5 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setShowInvoiceForm(false)}
                  className="rounded border border-slate-200 px-3 py-1 font-medium text-slate-500 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-indigo-600 px-3 py-1 font-black text-white hover:bg-indigo-700"
                >
                  Confirm Issue
                </button>
              </div>
            </form>
          )}

          {/* List of Invoices */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm pb-5">
            <div className="space-y-2.5 max-h-[300px] overflow-y-auto">
              {invoices.map((inv) => {
                const cli = clients.find((c) => c.id === inv.clientId);
                return (
                  <div key={inv.id} className="rounded-lg border border-slate-100 bg-slate-50/50 p-3 text-xs flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-mono font-black text-indigo-500">{inv.invoiceNumber}</span>
                      <h4 className="font-extrabold text-slate-800 block truncate max-w-[150px]">{cli?.name}</h4>
                      <p className="text-[9px] text-slate-450 font-bold tracking-wide">Due date: {new Date(inv.dueDate).toLocaleDateString()}</p>
                    </div>

                    <div className="text-right">
                      <strong className="text-xs font-black text-slate-800">${inv.amount.toLocaleString()}</strong>
                      <span className={`text-[9px] font-black uppercase text-center block ${
                        inv.status === 'Paid'
                          ? 'text-emerald-600'
                          : inv.status === 'Sent'
                          ? 'text-blue-500 font-bold'
                          : 'text-amber-500 font-extrabold'
                      }`}>
                        {inv.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
