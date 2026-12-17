import React, { useState } from 'react';
import { Plus, Pencil, Eye, Download } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { Company, BusinessUnit } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, businessVariant, statusVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import { exportToCsv } from '../utils/exportCsv';

const EMPTY: Omit<Company, 'id'> = {
  name: '',
  type: 'Real Estate',
  website: '',
  email: '',
  phone: '',
  industry: '',
  department: 'RG Real Estate',
  status: 'Active',
  notes: '',
};

export function CompaniesPage() {
  const { companies, setCompanies, customers } = usePortal();
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Company | null>(null);
  const [viewing, setViewing] = useState<Company | null>(null);
  const [form, setForm] = useState(EMPTY);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY);
    setModalOpen(true);
  };

  const openEdit = (c: Company) => {
    setEditing(c);
    setForm({
      name: c.name, type: c.type, website: c.website, email: c.email,
      phone: c.phone, industry: c.industry, department: c.department, status: c.status, notes: c.notes,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editing) {
      setCompanies((prev) => prev.map((c) => (c.id === editing.id ? { ...c, ...form } : c)));
      showToast(`Updated company ${form.name}`);
    } else {
      const newCmp: Company = { ...form, id: `CMP-${String(companies.length + 1).padStart(2, '0')}` };
      setCompanies((prev) => [newCmp, ...prev]);
      showToast(`Added company ${newCmp.name}`);
    }
    setModalOpen(false);
  };

  const cols: Column<Company>[] = [
    { key: 'id', header: 'ID', render: (c) => <span className="font-mono text-[11px] text-slate-500">{c.id}</span> },
    { key: 'name', header: 'Company', render: (c) => <div><div className="font-semibold text-slate-900">{c.name}</div><div className="text-[11px] text-slate-500">{c.type} • {c.industry}</div></div> },
    { key: 'contact', header: 'Contact & Web', render: (c) => <div><div>{c.email}</div><div className="text-[11px] text-slate-400">{c.phone} • {c.website}</div></div> },
    { key: 'dept', header: 'Department', render: (c) => <Badge variant={businessVariant(c.department)}>{c.department}</Badge> },
    { key: 'status', header: 'Status', render: (c) => <Badge variant={statusVariant(c.status)} dot>{c.status}</Badge> },
    {
      key: 'actions',
      header: 'Actions',
      render: (c) => (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => setViewing(c)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100"><Eye className="h-3.5 w-3.5" /></button>
          <button onClick={() => openEdit(c)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100"><Pencil className="h-3.5 w-3.5" /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Companies & Organizations</h2>
          <p className="text-xs text-slate-500">Complete company dictionary linked to contacts, deals, and departments.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => { exportToCsv('rg-companies.csv', companies as unknown as Record<string, unknown>[]); showToast('Exported companies CSV'); }} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
            <Download className="h-3.5 w-3.5" /> Export
          </button>
          <button onClick={openAdd} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800">
            <Plus className="h-3.5 w-3.5" /> Add Company
          </button>
        </div>
      </div>

      <DataTable data={companies} columns={cols} keyExtractor={(c) => c.id} onRowClick={(c) => setViewing(c)} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Company' : 'Add Company'} size="lg">
        <form onSubmit={handleSave} className="space-y-3 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div><label className="block font-medium text-slate-700 mb-1">Company Name *</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
            <div><label className="block font-medium text-slate-700 mb-1">Company Type</label><input value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
            <div><label className="block font-medium text-slate-700 mb-1">Industry</label><input value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
            <div><label className="block font-medium text-slate-700 mb-1">Website</label><input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
            <div><label className="block font-medium text-slate-700 mb-1">Business Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
            <div><label className="block font-medium text-slate-700 mb-1">Phone</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
            <div><label className="block font-medium text-slate-700 mb-1">Assigned Department</label><select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value as BusinessUnit })} className="w-full rounded-lg border border-slate-200 px-3 py-2"><option value="RG Real Estate">RG Real Estate</option><option value="Arcadia Design Co.">Arcadia Design Co.</option><option value="CAVR">CAVR</option></select></div>
            <div><label className="block font-medium text-slate-700 mb-1">Status</label><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Company['status'] })} className="w-full rounded-lg border border-slate-200 px-3 py-2"><option value="Active">Active</option><option value="Prospect">Prospect</option><option value="Inactive">Inactive</option></select></div>
          </div>
          <div><label className="block font-medium text-slate-700 mb-1">Notes</label><textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-slate-200 px-3.5 py-2 font-medium text-slate-700">Cancel</button>
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white">{editing ? 'Save Changes' : 'Create Company'}</button>
          </div>
        </form>
      </Modal>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title={viewing?.name || ''} subtitle={`${viewing?.id} • ${viewing?.type}`} size="lg">
        {viewing && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 rounded-lg bg-slate-50 p-4">
              <div><div className="text-slate-400">Industry</div><div className="font-medium">{viewing.industry || '—'}</div></div>
              <div><div className="text-slate-400">Email</div><div className="font-medium">{viewing.email}</div></div>
              <div><div className="text-slate-400">Phone</div><div className="font-medium">{viewing.phone}</div></div>
              <div><div className="text-slate-400">Website</div><div className="font-medium">{viewing.website || '—'}</div></div>
              <div><div className="text-slate-400">Department</div><Badge variant={businessVariant(viewing.department)}>{viewing.department}</Badge></div>
              <div><div className="text-slate-400">Status</div><Badge variant={statusVariant(viewing.status)}>{viewing.status}</Badge></div>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-1">Related Contacts</h4>
              <div className="flex flex-wrap gap-1.5">
                {customers.filter((c) => c.company === viewing.name).map((c) => (
                  <Badge key={c.id} variant="outline">{c.name}</Badge>
                ))}
              </div>
            </div>
            <div><h4 className="font-semibold text-slate-900 mb-1">Notes</h4><p className="text-slate-600">{viewing.notes || 'No notes.'}</p></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
