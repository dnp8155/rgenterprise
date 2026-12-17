import React, { useState, useMemo } from 'react';
import { Plus, Download, Search, Eye, Pencil, Trash2 } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { BusinessUnit, Customer } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, statusVariant, businessVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { useToast } from '../components/ui/Toast';
import { exportToCsv } from '../utils/exportCsv';

const EMPTY_FORM: Omit<Customer, 'id' | 'registeredDate'> = {
  name: '',
  email: '',
  phone: '',
  company: '',
  business: 'Arcadia Design Co.',
  lifecycleStage: 'New Lead',
  status: 'Active',
  address: '',
  notes: '',
};

export function CustomersPage({ globalSearch }: { globalSearch: string }) {
  const { customers, setCustomers, projects, maintenanceRequests, documents } = usePortal();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [bizFilter, setBizFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Customer | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const [viewing, setViewing] = useState<Customer | null>(null);
  const [deleting, setDeleting] = useState<Customer | null>(null);

  const q = (search || globalSearch).toLowerCase().trim();

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      if (bizFilter !== 'All' && c.business !== bizFilter) return false;
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (q) {
        return (
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.company.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [customers, bizFilter, statusFilter, q]);

  const getRelatedCount = (customerId: string) => {
    const pCount = projects.filter((p) => p.customerId === customerId).length;
    const mCount = maintenanceRequests.filter((m) => m.customerId === customerId).length;
    return pCount + mCount;
  };

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (c: Customer) => {
    setEditing(c);
    setForm({
      name: c.name,
      email: c.email,
      phone: c.phone,
      company: c.company,
      business: c.business,
      lifecycleStage: c.lifecycleStage,
      status: c.status,
      address: c.address,
      notes: c.notes,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    if (editing) {
      setCustomers((prev) => prev.map((c) => (c.id === editing.id ? { ...c, ...form } : c)));
      showToast(`Updated customer ${form.name}`);
    } else {
      const nextNum = 1001 + customers.length + Math.floor(Math.random() * 50);
      const newCust: Customer = {
        ...form,
        id: `CUST-${nextNum}`,
        registeredDate: new Date().toISOString().slice(0, 10),
      };
      setCustomers((prev) => [newCust, ...prev]);
      showToast(`Added customer ${form.name}`);
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (!deleting) return;
    setCustomers((prev) => prev.filter((c) => c.id !== deleting.id));
    showToast(`Deleted customer ${deleting.name}`, 'info');
    setDeleting(null);
  };

  const columns: Column<Customer>[] = [
    {
      key: 'id',
      header: 'ID',
      sortable: true,
      sortValue: (c) => c.id,
      render: (c) => <span className="font-mono text-[11px] font-medium text-slate-600">{c.id}</span>,
    },
    {
      key: 'name',
      header: 'Customer',
      sortable: true,
      sortValue: (c) => c.name,
      render: (c) => (
        <div>
          <div className="font-semibold text-slate-900">{c.name}</div>
          <div className="text-[11px] text-slate-500">{c.company}</div>
        </div>
      ),
    },
    {
      key: 'contact',
      header: 'Contact',
      render: (c) => (
        <div>
          <div className="text-slate-700">{c.email}</div>
          <div className="text-[11px] text-slate-400">{c.phone}</div>
        </div>
      ),
    },
    {
      key: 'business',
      header: 'Business',
      sortable: true,
      sortValue: (c) => c.business,
      render: (c) => <Badge variant={businessVariant(c.business)}>{c.business}</Badge>,
    },
    {
      key: 'records',
      header: 'Projects / Req',
      sortable: true,
      sortValue: (c) => getRelatedCount(c.id),
      render: (c) => <span className="font-medium text-slate-700">{getRelatedCount(c.id)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      sortValue: (c) => c.status,
      render: (c) => (
        <Badge variant={statusVariant(c.status)} dot>
          {c.status}
        </Badge>
      ),
    },
    {
      key: 'registeredDate',
      header: 'Registered',
      sortable: true,
      sortValue: (c) => c.registeredDate,
      render: (c) => <span className="text-slate-500">{c.registeredDate}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (c) => (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => setViewing(c)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800" title="View Profile">
            <Eye className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => openEdit(c)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800" title="Edit">
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => setDeleting(c)} className="rounded p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600" title="Delete">
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Customers</h2>
          <p className="text-xs text-slate-500">Centralized client directory across all three RG ENTERPRISE businesses.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              exportToCsv(
                'rg-enterprise-customers.csv',
                filtered.map((c) => ({
                  ID: c.id,
                  Name: c.name,
                  Company: c.company,
                  Email: c.email,
                  Phone: c.phone,
                  Business: c.business,
                  Status: c.status,
                  Registered: c.registeredDate,
                }))
              );
              showToast('Exported customers CSV');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
          <button
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800"
          >
            <Plus className="h-3.5 w-3.5" /> Add Customer
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, company, email, or ID..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
          />
        </div>
        <select
          value={bizFilter}
          onChange={(e) => setBizFilter(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:border-slate-400 focus:outline-none"
        >
          <option value="All">All Businesses</option>
          <option value="Arcadia Design Co.">Arcadia Design Co.</option>
          <option value="CAVR">CAVR</option>
          <option value="RG Real Estate">RG Real Estate</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:border-slate-400 focus:outline-none"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Pending">Pending</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <DataTable data={filtered} columns={columns} keyExtractor={(c) => c.id} onRowClick={(c) => setViewing(c)} />

      {/* Add / Edit Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Customer' : 'Add New Customer'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Full Name *</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Company</label>
              <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Email *</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Business</label>
              <select value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value as BusinessUnit })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs">
                <option value="Arcadia Design Co.">Arcadia Design Co.</option>
                <option value="CAVR">CAVR</option>
                <option value="RG Real Estate">RG Real Estate</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Customer['status'] })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs">
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Address</label>
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Internal Notes</label>
            <textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700">Cancel</button>
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800">{editing ? 'Save Changes' : 'Create Customer'}</button>
          </div>
        </form>
      </Modal>

      {/* Customer Profile Modal */}
      <Modal open={!!viewing} onClose={() => setViewing(null)} title={viewing?.name || ''} subtitle={`${viewing?.id} • ${viewing?.company}`} size="lg">
        {viewing && (
          <div className="space-y-5 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-lg border border-slate-100 bg-slate-50/70 p-4">
              <div><div className="text-slate-400">Email</div><div className="font-medium text-slate-800 mt-0.5">{viewing.email}</div></div>
              <div><div className="text-slate-400">Phone</div><div className="font-medium text-slate-800 mt-0.5">{viewing.phone}</div></div>
              <div><div className="text-slate-400">Business</div><div className="mt-0.5"><Badge variant={businessVariant(viewing.business)}>{viewing.business}</Badge></div></div>
              <div><div className="text-slate-400">Status</div><div className="mt-0.5"><Badge variant={statusVariant(viewing.status)} dot>{viewing.status}</Badge></div></div>
              <div className="col-span-2"><div className="text-slate-400">Address</div><div className="font-medium text-slate-800 mt-0.5">{viewing.address}</div></div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3.5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-slate-900">Customer Lifecycle Stage</span>
                <Badge variant="indigo">{viewing.lifecycleStage}</Badge>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {['New Lead', 'Property Buyer/Seller', 'Design Client', 'Renovation Client', 'Product Customer', 'Property Management Client', 'Recurring Service Customer'].map((stage, idx) => {
                  const stages = ['New Lead', 'Property Buyer/Seller', 'Design Client', 'Renovation Client', 'Product Customer', 'Property Management Client', 'Recurring Service Customer'];
                  const currentIdx = stages.indexOf(viewing.lifecycleStage);
                  const active = idx <= currentIdx;
                  return (
                    <div key={stage} className="text-center">
                      <div className={`h-1.5 rounded-full ${active ? 'bg-indigo-600' : 'bg-slate-200'}`} />
                      <div className={`mt-1 text-[9px] leading-tight ${active ? 'font-semibold text-slate-800' : 'text-slate-400'}`}>{stage.split(' ')[0]}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Related Design Projects</h4>
              {projects.filter((p) => p.customerId === viewing.id).length === 0 ? (
                <p className="text-slate-400">No Arcadia Design projects linked.</p>
              ) : (
                <div className="space-y-2">
                  {projects.filter((p) => p.customerId === viewing.id).map((p) => (
                    <div key={p.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-2.5">
                      <div><span className="font-semibold text-slate-800">{p.name}</span> <span className="text-slate-400">({p.id})</span></div>
                      <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Related Maintenance Requests</h4>
              {maintenanceRequests.filter((m) => m.customerId === viewing.id).length === 0 ? (
                <p className="text-slate-400">No CAVR maintenance requests linked.</p>
              ) : (
                <div className="space-y-2">
                  {maintenanceRequests.filter((m) => m.customerId === viewing.id).map((m) => (
                    <div key={m.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-2.5">
                      <div><span className="font-semibold text-slate-800">{m.id} — {m.category}</span></div>
                      <Badge variant={statusVariant(m.status)}>{m.status}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Documents ({documents.filter((d) => d.customerId === viewing.id).length})</h4>
              <div className="flex flex-wrap gap-2">
                {documents.filter((d) => d.customerId === viewing.id).map((d) => (
                  <span key={d.id} className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700">{d.name}</span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-1">Internal Notes</h4>
              <p className="rounded-lg border border-slate-200 bg-amber-50/40 p-3 text-slate-700">{viewing.notes || 'No internal notes.'}</p>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Delete Customer"
        message={`Are you sure you want to delete ${deleting?.name}? This will remove the demo customer record.`}
        confirmLabel="Delete Customer"
      />
    </div>
  );
}
