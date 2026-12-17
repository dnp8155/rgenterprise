import React, { useState, useMemo } from 'react';
import { Plus, Search, Eye, Pencil, Image as ImageIcon, FileText, MessageSquarePlus } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { DesignProject, ProjectCategory, ProjectStatus } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, statusVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';

const CATEGORIES: ProjectCategory[] = [
  'Interior Design', 'Exterior Design', 'Residential Design', 'Commercial Design',
  'Architectural Design', 'Renovation', 'Furniture Selection', '3D Visualization',
];

const STATUSES: ProjectStatus[] = [
  'New', 'Planning', 'Design in Progress', 'Internal Review', 'Customer Review',
  'Revision Required', 'Approved', 'Ordering', 'Installation', 'Completed', 'On Hold',
];

export function ArcadiaPage({ globalSearch }: { globalSearch: string }) {
  const { projects, setProjects, customers, properties, formatCurrency } = usePortal();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [selected, setSelected] = useState<DesignProject | null>(null);
  const [newUpdateText, setNewUpdateText] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<DesignProject | null>(null);

  const [form, setForm] = useState({
    name: '',
    customerId: customers[0]?.id || '',
    propertyId: properties[0]?.id || '',
    category: 'Interior Design' as ProjectCategory,
    startDate: '2026-12-15',
    expectedCompletion: '2027-03-30',
    managerId: 'Marcus Sterling',
    status: 'Planning' as ProjectStatus,
    progress: 15,
    budget: 150000,
    description: '',
    internalNotes: '',
  });

  const q = (search || globalSearch).toLowerCase().trim();

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (catFilter !== 'All' && p.category !== catFilter) return false;
      if (statusFilter !== 'All' && p.status !== statusFilter) return false;
      if (q) {
        const cust = customers.find((c) => c.id === p.customerId)?.name.toLowerCase() || '';
        return p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || cust.includes(q);
      }
      return true;
    });
  }, [projects, catFilter, statusFilter, q, customers]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      name: '', customerId: customers[0]?.id || '', propertyId: properties[0]?.id || '',
      category: 'Interior Design', startDate: '2026-12-15', expectedCompletion: '2027-03-30',
      managerId: 'Marcus Sterling', status: 'Planning', progress: 15, budget: 150000, description: '', internalNotes: '',
    });
    setModalOpen(true);
  };

  const openEdit = (p: DesignProject) => {
    setEditing(p);
    setForm({
      name: p.name, customerId: p.customerId, propertyId: p.propertyId, category: p.category,
      startDate: p.startDate, expectedCompletion: p.expectedCompletion, managerId: p.managerId,
      status: p.status, progress: p.progress, budget: p.budget, description: p.description, internalNotes: p.internalNotes,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editing) {
      setProjects((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...form } : p)));
      showToast(`Updated project ${form.name}`);
    } else {
      const newProj: DesignProject = {
        ...form,
        id: `ARC-${201 + projects.length}`,
        floorPlans: ['Preliminary_Floorplan_Demo.pdf'],
        gallery3d: ['Concept_Render_Demo.png'],
        photographs: [],
        feedback: [],
        updates: [{ id: `u-${Date.now()}`, date: new Date().toISOString().slice(0, 10), author: 'Marcus Sterling', message: 'Project initiated in portal.' }],
      };
      setProjects((prev) => [newProj, ...prev]);
      showToast(`Created project ${form.name}`);
    }
    setModalOpen(false);
  };

  const updateProjectField = (id: string, patch: Partial<DesignProject>) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    setSelected((prev) => (prev && prev.id === id ? { ...prev, ...patch } : prev));
    showToast('Project updated');
  };

  const handleAddUpdate = () => {
    if (!selected || !newUpdateText.trim()) return;
    const upd = { id: `u-${Date.now()}`, date: new Date().toISOString().slice(0, 10), author: 'Marcus Sterling', message: newUpdateText.trim() };
    updateProjectField(selected.id, { updates: [upd, ...selected.updates] });
    setNewUpdateText('');
  };

  const columns: Column<DesignProject>[] = [
    { key: 'id', header: 'ID', sortable: true, sortValue: (p) => p.id, render: (p) => <span className="font-mono text-[11px] text-slate-600">{p.id}</span> },
    {
      key: 'name',
      header: 'Project & Property',
      sortable: true,
      sortValue: (p) => p.name,
      render: (p) => {
        const prop = properties.find((pr) => pr.id === p.propertyId);
        return (
          <div>
            <div className="font-semibold text-slate-900">{p.name}</div>
            <div className="text-[11px] text-slate-500">{prop?.name || p.propertyId}</div>
          </div>
        );
      },
    },
    { key: 'customer', header: 'Customer', render: (p) => <span className="text-slate-700">{customers.find((c) => c.id === p.customerId)?.name || '—'}</span> },
    { key: 'category', header: 'Type', render: (p) => <Badge variant="indigo">{p.category}</Badge> },
    {
      key: 'progress',
      header: 'Progress',
      render: (p) => (
        <div className="w-24">
          <div className="text-[10px] font-medium text-slate-600 mb-1">{p.progress}%</div>
          <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full rounded-full bg-indigo-600" style={{ width: `${p.progress}%` }} />
          </div>
        </div>
      ),
    },
    { key: 'status', header: 'Status', render: (p) => <Badge variant={statusVariant(p.status)} dot>{p.status}</Badge> },
    {
      key: 'actions',
      header: 'Actions',
      render: (p) => (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => setSelected(p)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100"><Eye className="h-3.5 w-3.5" /></button>
          <button onClick={() => openEdit(p)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100"><Pencil className="h-3.5 w-3.5" /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Arcadia Design Co.</h2>
          <p className="text-xs text-slate-500">Design projects, floor plans, 3D visualizations, client feedback, and product installations.</p>
        </div>
        <button onClick={openCreate} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 self-start">
          <Plus className="h-3.5 w-3.5" /> Create Project
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search projects or customers..." className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs" />
        </div>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700">
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700">
          <option value="All">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <DataTable data={filtered} columns={columns} keyExtractor={(p) => p.id} onRowClick={(p) => setSelected(p)} />

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name || ''} subtitle={`${selected?.id} • ${selected?.category}`} size="xl">
        {selected && (
          <div className="space-y-5 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg border border-slate-100 bg-slate-50/70 p-4">
              <div><div className="text-slate-400">Customer</div><div className="font-semibold text-slate-800 mt-0.5">{customers.find((c) => c.id === selected.customerId)?.name}</div></div>
              <div><div className="text-slate-400">Property</div><div className="font-semibold text-slate-800 mt-0.5">{properties.find((pr) => pr.id === selected.propertyId)?.name}</div></div>
              <div><div className="text-slate-400">Demo Budget</div><div className="font-semibold text-slate-800 mt-0.5">{formatCurrency(selected.budget)}</div></div>
              <div><div className="text-slate-400">Timeline</div><div className="font-semibold text-slate-800 mt-0.5">{selected.startDate} → {selected.expectedCompletion}</div></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-lg border border-slate-200 p-4">
              <div>
                <label className="block font-medium text-slate-700 mb-1">Update Status</label>
                <select value={selected.status} onChange={(e) => updateProjectField(selected.id, { status: e.target.value as ProjectStatus })} className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs">
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Progress ({selected.progress}%)</label>
                <input type="range" min={0} max={100} value={selected.progress} onChange={(e) => updateProjectField(selected.id, { progress: Number(e.target.value) })} className="w-full accent-indigo-600" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-lg border border-slate-200 p-3">
                <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-1.5"><FileText className="h-3.5 w-3.5 text-indigo-600" /> Floor Plans</h4>
                <div className="space-y-1.5">{selected.floorPlans.map((f) => <div key={f} className="rounded bg-slate-50 px-2.5 py-1.5 font-mono text-[11px]">{f}</div>)}</div>
              </div>
              <div className="rounded-lg border border-slate-200 p-3">
                <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-1.5"><ImageIcon className="h-3.5 w-3.5 text-indigo-600" /> 3D Design Gallery (Demo)</h4>
                <div className="space-y-1.5">{selected.gallery3d.map((g) => <div key={g} className="rounded bg-indigo-50/50 border border-indigo-100 px-2.5 py-1.5 font-mono text-[11px] text-indigo-800">{g}</div>)}</div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Project Updates</h4>
              <div className="flex gap-2 mb-3">
                <input value={newUpdateText} onChange={(e) => setNewUpdateText(e.target.value)} placeholder="Add a project update..." className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs" />
                <button onClick={handleAddUpdate} className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white">
                  <MessageSquarePlus className="h-3.5 w-3.5" /> Post
                </button>
              </div>
              <div className="space-y-2">
                {selected.updates.map((u) => (
                  <div key={u.id} className="rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                    <div className="flex justify-between text-[11px] text-slate-400 mb-0.5"><span className="font-medium text-slate-700">{u.author}</span><span>{u.date}</span></div>
                    <p className="text-slate-700">{u.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Design Project' : 'Create Design Project'}>
        <form onSubmit={handleSave} className="space-y-3 text-xs">
          <div><label className="block font-medium text-slate-700 mb-1">Project Name *</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-medium text-slate-700 mb-1">Customer</label><select value={form.customerId} onChange={(e) => setForm({ ...form, customerId: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2">{customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            <div><label className="block font-medium text-slate-700 mb-1">Property</label><select value={form.propertyId} onChange={(e) => setForm({ ...form, propertyId: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2">{properties.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-slate-200 px-3.5 py-2 font-medium text-slate-700">Cancel</button>
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white">{editing ? 'Save Changes' : 'Create Project'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
