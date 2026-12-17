import React, { useState, useMemo } from 'react';
import { Plus, Search } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { TaskItem, BusinessUnit } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, statusVariant, businessVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';

export function TasksPage({ globalSearch }: { globalSearch: string }) {
  const { tasks, setTasks, customers, properties } = usePortal();
  const { showToast } = useToast();
  const [view, setView] = useState<'All' | 'Raul' | 'Elena' | 'Completed'>('All');
  const [search, setSearch] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({
    title: '',
    business: 'CAVR' as BusinessUnit,
    customerId: customers[0]?.id || '',
    propertyId: properties[0]?.id || '',
    assignedTo: 'Raul (Operations)',
    priority: 'Normal' as TaskItem['priority'],
    dueDate: '2026-12-22',
  });

  const q = (search || globalSearch).toLowerCase().trim();
  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      if (view === 'Raul' && !t.assignedTo.includes('Raul')) return false;
      if (view === 'Elena' && !t.assignedTo.includes('Elena')) return false;
      if (view === 'Completed' && t.status !== 'Completed') return false;
      if (q) return t.title.toLowerCase().includes(q) || t.id.toLowerCase().includes(q);
      return true;
    });
  }, [tasks, view, q]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const newTask: TaskItem = {
      ...form,
      id: `TSK-${101 + tasks.length}`,
      description: 'Created in RG ENTERPRISE task workspace.',
      relatedRef: 'OPS',
      status: 'To Do',
    };
    setTasks((prev) => [newTask, ...prev]);
    setAddOpen(false);
    setForm({ ...form, title: '' });
    showToast(`Created task ${newTask.id}`);
  };

  const columns: Column<TaskItem>[] = [
    { key: 'id', header: 'ID', render: (t) => <span className="font-mono text-[11px] text-slate-500">{t.id}</span> },
    { key: 'title', header: 'Task', render: (t) => <span className="font-semibold text-slate-900">{t.title}</span> },
    { key: 'business', header: 'Business', render: (t) => <Badge variant={businessVariant(t.business)}>{t.business}</Badge> },
    { key: 'assignedTo', header: 'Delegated To', render: (t) => <span className="text-slate-700">{t.assignedTo}</span> },
    { key: 'priority', header: 'Priority', render: (t) => <Badge variant={statusVariant(t.priority)} dot>{t.priority}</Badge> },
    { key: 'dueDate', header: 'Due Date', render: (t) => <span className="text-slate-500">{t.dueDate}</span> },
    {
      key: 'status',
      header: 'Status',
      render: (t) => (
        <select
          value={t.status}
          onChange={(e) => {
            const val = e.target.value as TaskItem['status'];
            setTasks((prev) => prev.map((x) => (x.id === t.id ? { ...x, status: val } : x)));
            showToast(`Task ${t.id} → ${val}`);
          }}
          className="rounded border border-slate-200 bg-white px-2 py-1 text-xs"
        >
          {['To Do', 'In Progress', 'Waiting', 'Under Review', 'Completed'].map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Projects, Tasks & Delegation</h2>
          <p className="text-xs text-slate-500">Simple 2-operator delegation model (Raul & Elena) across all RG ENTERPRISE workflows.</p>
        </div>
        <button onClick={() => setAddOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 self-start">
          <Plus className="h-3.5 w-3.5" /> Create Task
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 border-b border-slate-200">
          {(['All', 'Raul', 'Elena', 'Completed'] as const).map((v) => (
            <button key={v} onClick={() => setView(v)} className={`px-3.5 py-2 text-xs font-semibold border-b-2 ${view === v ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>
              {v === 'All' ? 'All Tasks' : v === 'Completed' ? 'Completed' : `${v}'s Tasks`}
            </button>
          ))}
        </div>
        <div className="relative w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tasks..." className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs" />
        </div>
      </div>

      <DataTable data={filtered} columns={columns} keyExtractor={(t) => t.id} />

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Create & Delegate Task">
        <form onSubmit={handleAdd} className="space-y-3 text-xs">
          <div><label className="block font-medium text-slate-700 mb-1">Task Title *</label><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-medium text-slate-700 mb-1">Business</label><select value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value as BusinessUnit })} className="w-full rounded-lg border border-slate-200 px-3 py-2"><option value="CAVR">CAVR</option><option value="Arcadia Design Co.">Arcadia Design Co.</option><option value="RG Real Estate">RG Real Estate</option></select></div>
            <div><label className="block font-medium text-slate-700 mb-1">Assign To</label><select value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2"><option value="Raul (Operations)">Raul (Operations)</option><option value="Elena (Client Ops)">Elena (Client Ops)</option></select></div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setAddOpen(false)} className="rounded-lg border border-slate-200 px-3.5 py-2 font-medium text-slate-700">Cancel</button>
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white">Create Task</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
