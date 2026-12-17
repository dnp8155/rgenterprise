import React, { useState, useMemo } from 'react';
import { Plus, Search, Eye, Lock, MessageSquare } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import {
  MaintenanceCategory, MaintenancePriority, MaintenanceRequest, MaintenanceStatus, RecurringService,
} from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, statusVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';

const CATEGORIES: MaintenanceCategory[] = [
  'Plumbing', 'Electrical', 'HVAC', 'Pool Cleaning', 'Landscaping', 'Fireplace Services',
  'General Maintenance', 'Cleaning', 'Structural Repairs', 'Inspection', 'Other',
];

const PRIORITIES: MaintenancePriority[] = ['Low', 'Normal', 'High', 'Urgent'];

const STATUSES: MaintenanceStatus[] = [
  'New', 'Under Review', 'Contractor Required', 'Contractor Contacted', 'Awaiting Contractor Response',
  'Appointment Proposed', 'Customer Confirmation Pending', 'Scheduled', 'In Progress',
  'Awaiting Completion Evidence', 'Completed', 'Invoice Pending', 'Closed',
];

export function CavrPage({ globalSearch }: { globalSearch: string }) {
  const { properties, maintenanceRequests, setMaintenanceRequests, recurringServices, contractors, customers, formatCurrency } = usePortal();
  const { showToast } = useToast();

  const [tab, setTab] = useState<'requests' | 'recurring'>('requests');
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [prioFilter, setPrioFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [selectedReq, setSelectedReq] = useState<MaintenanceRequest | null>(null);
  const [custUpdate, setCustUpdate] = useState('');
  const [privNote, setPrivNote] = useState('');

  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState({
    propertyId: properties[0]?.id || '',
    category: 'Fireplace Services' as MaintenanceCategory,
    priority: 'High' as MaintenancePriority,
    description: '',
    contractorId: contractors[0]?.id || '',
    appointmentDate: '2026-12-20',
  });

  const q = (search || globalSearch).toLowerCase().trim();

  const filteredRequests = useMemo(() => {
    return maintenanceRequests.filter((m) => {
      if (catFilter !== 'All' && m.category !== catFilter) return false;
      if (prioFilter !== 'All' && m.priority !== prioFilter) return false;
      if (statusFilter !== 'All' && m.status !== statusFilter) return false;
      if (q) {
        const prop = properties.find((p) => p.id === m.propertyId)?.name.toLowerCase() || '';
        return m.id.toLowerCase().includes(q) || m.description.toLowerCase().includes(q) || prop.includes(q);
      }
      return true;
    });
  }, [maintenanceRequests, catFilter, prioFilter, statusFilter, q, properties]);

  const updateReq = (id: string, patch: Partial<MaintenanceRequest>) => {
    setMaintenanceRequests((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
    setSelectedReq((prev) => (prev && prev.id === id ? { ...prev, ...patch } : prev));
    showToast('Maintenance request updated');
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.description.trim()) return;
    const prop = properties.find((p) => p.id === form.propertyId);
    const newReq: MaintenanceRequest = {
      id: `MR-${4001 + maintenanceRequests.length}`,
      customerId: prop?.customerId || customers[0]?.id || '',
      propertyId: form.propertyId,
      category: form.category,
      description: form.description,
      priority: form.priority,
      submittedDate: new Date().toISOString().slice(0, 10),
      assignedStaffId: 'Raul',
      contractorId: form.contractorId,
      appointmentDate: form.appointmentDate,
      estimatedCost: 250,
      actualCost: 0,
      customerFee: 60,
      status: 'New',
      attachments: [],
      customerUpdates: [],
      internalNotes: [],
    };
    setMaintenanceRequests((prev) => [newReq, ...prev]);
    setCreateOpen(false);
    setForm({ ...form, description: '' });
    showToast(`Created maintenance request ${newReq.id}`);
  };

  const reqColumns: Column<MaintenanceRequest>[] = [
    { key: 'id', header: 'ID', render: (m) => <span className="font-mono text-[11px] font-medium text-slate-600">{m.id}</span> },
    {
      key: 'property',
      header: 'Property & Issue',
      render: (m) => (
        <div>
          <div className="font-semibold text-slate-900">{properties.find((p) => p.id === m.propertyId)?.name || m.propertyId}</div>
          <div className="text-[11px] text-slate-500 line-clamp-1 max-w-xs">{m.description}</div>
        </div>
      ),
    },
    { key: 'category', header: 'Category', render: (m) => <Badge variant="slate">{m.category}</Badge> },
    { key: 'priority', header: 'Priority', render: (m) => <Badge variant={statusVariant(m.priority)} dot>{m.priority}</Badge> },
    { key: 'contractor', header: 'Contractor', render: (m) => <span className="text-slate-700">{contractors.find((c) => c.id === m.contractorId)?.companyName || 'Unassigned'}</span> },
    { key: 'status', header: 'Status', render: (m) => <Badge variant={statusVariant(m.status)} dot>{m.status}</Badge> },
    {
      key: 'actions',
      header: 'View',
      render: (m) => (
        <button onClick={(e) => { e.stopPropagation(); setSelectedReq(m); }} className="rounded p-1.5 text-slate-500 hover:bg-slate-100">
          <Eye className="h-3.5 w-3.5" />
        </button>
      ),
    },
  ];

  const recColumns: Column<RecurringService>[] = [
    { key: 'id', header: 'ID', render: (r) => <span className="font-mono text-[11px] text-slate-500">{r.id}</span> },
    { key: 'service', header: 'Service & Property', render: (r) => <div><div className="font-semibold text-slate-900">{r.serviceType}</div><div className="text-[11px] text-slate-500">{properties.find((p) => p.id === r.propertyId)?.name}</div></div> },
    { key: 'freq', header: 'Frequency', render: (r) => <Badge variant="indigo">{r.frequency}</Badge> },
    { key: 'next', header: 'Next Service', render: (r) => <span className="text-slate-600">{r.nextServiceDate}</span> },
    { key: 'billing', header: 'Client Bill (Demo)', render: (r) => <span className="font-semibold">{formatCurrency(r.customerBillingAmount)}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant={statusVariant(r.status)} dot>{r.status}</Badge> },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">CAVR — Property Management & Maintenance</h2>
          <p className="text-xs text-slate-500">Service requests, contractor coordination, completion evidence, and recurring services (e.g. pool cleaning).</p>
        </div>
        <button onClick={() => setCreateOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 self-start">
          <Plus className="h-3.5 w-3.5" /> Create Request
        </button>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-200">
        <button onClick={() => setTab('requests')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'requests' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>
          Maintenance Requests ({maintenanceRequests.length})
        </button>
        <button onClick={() => setTab('recurring')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'recurring' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>
          Recurring Services ({recurringServices.length})
        </button>
      </div>

      {tab === 'requests' ? (
        <>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search requests or properties..." className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs" />
            </div>
            <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"><option value="All">All Categories</option>{CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</select>
            <select value={prioFilter} onChange={(e) => setPrioFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"><option value="All">All Priorities</option>{PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}</select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"><option value="All">All Statuses</option>{STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}</select>
          </div>
          <DataTable data={filteredRequests} columns={reqColumns} keyExtractor={(m) => m.id} onRowClick={(m) => setSelectedReq(m)} />
        </>
      ) : (
        <DataTable data={recurringServices} columns={recColumns} keyExtractor={(r) => r.id} />
      )}

      <Modal open={!!selectedReq} onClose={() => setSelectedReq(null)} title={selectedReq ? `${selectedReq.id} — ${selectedReq.category}` : ''} subtitle={properties.find((p) => p.id === selectedReq?.propertyId)?.name} size="xl">
        {selectedReq && (
          <div className="space-y-5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-lg border border-slate-200 p-4">
              <div><label className="block font-medium text-slate-600 mb-1">Status</label><select value={selectedReq.status} onChange={(e) => updateReq(selectedReq.id, { status: e.target.value as MaintenanceStatus })} className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5">{STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
              <div><label className="block font-medium text-slate-600 mb-1">Priority</label><select value={selectedReq.priority} onChange={(e) => updateReq(selectedReq.id, { priority: e.target.value as MaintenancePriority })} className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5">{PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}</select></div>
              <div><label className="block font-medium text-slate-600 mb-1">Contractor</label><select value={selectedReq.contractorId || ''} onChange={(e) => updateReq(selectedReq.id, { contractorId: e.target.value })} className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5"><option value="">Unassigned</option>{contractors.map((c) => <option key={c.id} value={c.id}>{c.companyName}</option>)}</select></div>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-lg border border-slate-200 bg-slate-50/60 p-3">
              <div><div className="text-slate-400">Est. Vendor Cost (Demo)</div><div className="font-semibold">{formatCurrency(selectedReq.estimatedCost)}</div></div>
              <div><div className="text-slate-400">RG Company Fee (Demo)</div><div className="font-semibold text-emerald-700">{formatCurrency(selectedReq.customerFee)}</div></div>
              <div><div className="text-slate-400">Appointment</div><div className="font-semibold">{selectedReq.appointmentDate}</div></div>
            </div>

            {selectedReq.completionEvidence && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3.5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-semibold text-emerald-900">Contractor Completion Evidence</span>
                  <span className="font-mono text-[11px] text-emerald-700">Inv: {selectedReq.completionEvidence.invoiceRef}</span>
                </div>
                <p className="text-slate-700">{selectedReq.completionEvidence.workDescription}</p>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                  {selectedReq.completionEvidence.beforePhotos.map((p) => <span key={p} className="rounded bg-white border border-emerald-200 px-2 py-0.5 font-mono">Before: {p}</span>)}
                  {selectedReq.completionEvidence.afterPhotos.map((p) => <span key={p} className="rounded bg-white border border-emerald-200 px-2 py-0.5 font-mono">After: {p}</span>)}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-slate-200 p-4">
                <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-1.5"><MessageSquare className="h-3.5 w-3.5 text-blue-600" /> Customer-Visible Updates</h4>
                <div className="flex gap-2 mb-3">
                  <input value={custUpdate} onChange={(e) => setCustUpdate(e.target.value)} placeholder="Add update visible to client..." className="flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5" />
                  <button onClick={() => { if (!custUpdate.trim()) return; updateReq(selectedReq.id, { customerUpdates: [{ id: `cu-${Date.now()}`, date: new Date().toISOString().slice(0, 10), author: 'Raul', text: custUpdate.trim() }, ...selectedReq.customerUpdates] }); setCustUpdate(''); }} className="rounded-lg bg-slate-900 px-3 py-1.5 font-medium text-white">Post</button>
                </div>
                <div className="space-y-2 max-h-36 overflow-y-auto">
                  {selectedReq.customerUpdates.map((u) => <div key={u.id} className="rounded bg-blue-50/50 border border-blue-100 p-2"><div className="text-[10px] text-slate-500">{u.author} • {u.date}</div><div className="text-slate-800 mt-0.5">{u.text}</div></div>)}
                </div>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50/20 p-4">
                <div className="flex items-center justify-between mb-2"><h4 className="font-semibold text-slate-900 flex items-center gap-1.5"><Lock className="h-3.5 w-3.5 text-amber-600" /> Internal Notes</h4><Badge variant="amber">PRIVATE</Badge></div>
                <div className="flex gap-2 mb-3">
                  <input value={privNote} onChange={(e) => setPrivNote(e.target.value)} placeholder="Add private note..." className="flex-1 rounded-lg border border-amber-200 bg-white px-2.5 py-1.5" />
                  <button onClick={() => { if (!privNote.trim()) return; updateReq(selectedReq.id, { internalNotes: [{ id: `in-${Date.now()}`, date: new Date().toISOString().slice(0, 10), author: 'Raul', text: `PRIVATE: ${privNote.trim()}` }, ...selectedReq.internalNotes] }); setPrivNote(''); }} className="rounded-lg bg-amber-600 px-3 py-1.5 font-medium text-white">Save</button>
                </div>
                <div className="space-y-2 max-h-36 overflow-y-auto">
                  {selectedReq.internalNotes.map((n) => <div key={n.id} className="rounded bg-amber-50 border border-amber-200/80 p-2"><div className="text-[10px] text-amber-800">{n.author} • {n.date}</div><div className="text-slate-800 mt-0.5">{n.text}</div></div>)}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create Maintenance Request">
        <form onSubmit={handleCreate} className="space-y-3 text-xs">
          <div><label className="block font-medium text-slate-700 mb-1">Property</label><select value={form.propertyId} onChange={(e) => setForm({ ...form, propertyId: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2">{properties.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-medium text-slate-700 mb-1">Category</label><select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as MaintenanceCategory })} className="w-full rounded-lg border border-slate-200 px-3 py-2">{CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</select></div>
            <div><label className="block font-medium text-slate-700 mb-1">Priority</label><select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as MaintenancePriority })} className="w-full rounded-lg border border-slate-200 px-3 py-2">{PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}</select></div>
          </div>
          <div><label className="block font-medium text-slate-700 mb-1">Issue Description *</label><textarea required rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setCreateOpen(false)} className="rounded-lg border border-slate-200 px-3.5 py-2 font-medium text-slate-700">Cancel</button>
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white">Submit Request</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
