import React, { useState, useMemo } from 'react';
import { Plus, Search, Eye } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { CentralProperty } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, statusVariant, businessVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';

export function PropertiesPage({ globalSearch }: { globalSearch: string }) {
  const { properties, setProperties, customers, projects, maintenanceRequests, recurringServices, invoices, documents, formatCurrency } = usePortal();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<CentralProperty | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    customerId: customers[0]?.id || '',
    address: '',
    location: '',
    type: 'Residential' as CentralProperty['type'],
    sqFt: 2500,
    bedrooms: 3,
    bathrooms: 2.5,
    floors: 2,
    description: '',
  });

  const q = (search || globalSearch).toLowerCase().trim();
  const filtered = useMemo(
    () => properties.filter((p) => !q || p.name.toLowerCase().includes(q) || p.address.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)),
    [properties, q]
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const newProp: CentralProperty = {
      ...form,
      id: `PROP-${101 + properties.length}`,
      constructionDetails: 'Standard construction',
      purchaseDate: new Date().toISOString().slice(0, 10),
      purchaseValue: 850000,
      estimatedValue: 920000,
      managerId: 'Raul',
      status: 'Active',
      timeline: [{ date: new Date().toISOString().slice(0, 10), event: 'Digital Property Profile created', division: 'RG Real Estate' }],
    };
    setProperties((prev) => [newProp, ...prev]);
    setAddOpen(false);
    showToast(`Created digital property profile ${newProp.name}`);
  };

  const columns: Column<CentralProperty>[] = [
    { key: 'id', header: 'Property ID', render: (p) => <span className="font-mono text-[11px] text-slate-600">{p.id}</span> },
    {
      key: 'name',
      header: 'Property',
      sortable: true,
      sortValue: (p) => p.name,
      render: (p) => (
        <div>
          <div className="font-semibold text-slate-900">{p.name}</div>
          <div className="text-[11px] text-slate-500">{p.address}</div>
        </div>
      ),
    },
    { key: 'owner', header: 'Owner / Customer', render: (p) => <span>{customers.find((c) => c.id === p.customerId)?.name || '—'}</span> },
    { key: 'specs', header: 'Specs', render: (p) => <span className="text-slate-600">{p.sqFt.toLocaleString()} sq ft • {p.type}</span> },
    { key: 'status', header: 'Status', render: (p) => <Badge variant={statusVariant(p.status)} dot>{p.status}</Badge> },
    {
      key: 'view',
      header: 'Digital Twin',
      render: (p) => (
        <button onClick={(e) => { e.stopPropagation(); setSelected(p); }} className="rounded p-1.5 text-slate-500 hover:bg-slate-100">
          <Eye className="h-3.5 w-3.5" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Properties — Digital Property Profiles</h2>
          <p className="text-xs text-slate-500">Permanent digital twin shared across RG Real Estate, Arcadia Design Co., and CAVR.</p>
        </div>
        <button onClick={() => setAddOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 self-start">
          <Plus className="h-3.5 w-3.5" /> Add Property
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search properties by name, address, or ID..." className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs" />
      </div>

      <DataTable data={filtered} columns={columns} keyExtractor={(p) => p.id} onRowClick={(p) => setSelected(p)} />

      {/* Digital Property Profile Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name || ''} subtitle={`${selected?.id} • ${selected?.address}`} size="xl">
        {selected && (
          <div className="space-y-5 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4">
              <div><div className="text-slate-400">Owner</div><div className="font-semibold text-slate-900">{customers.find((c) => c.id === selected.customerId)?.name}</div></div>
              <div><div className="text-slate-400">Size</div><div className="font-semibold">{selected.sqFt.toLocaleString()} sq ft</div></div>
              <div><div className="text-slate-400">Bed / Bath / Floors</div><div className="font-semibold">{selected.bedrooms} / {selected.bathrooms} / {selected.floors}</div></div>
              <div><div className="text-slate-400">Est. Value (DEMO)</div><div className="font-semibold text-emerald-700">{formatCurrency(selected.estimatedValue)}</div></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="rounded-lg border border-slate-200 p-3">
                <div className="font-semibold text-slate-900 mb-1">Arcadia Design Projects</div>
                <div className="text-slate-600">{projects.filter((p) => p.propertyId === selected.id).map((p) => p.name).join(', ') || 'None'}</div>
              </div>
              <div className="rounded-lg border border-slate-200 p-3">
                <div className="font-semibold text-slate-900 mb-1">CAVR Maintenance & Recurring</div>
                <div className="text-slate-600">{maintenanceRequests.filter((m) => m.propertyId === selected.id).length} requests • {recurringServices.filter((r) => r.propertyId === selected.id).length} recurring</div>
              </div>
              <div className="rounded-lg border border-slate-200 p-3">
                <div className="font-semibold text-slate-900 mb-1">Invoices & Documents</div>
                <div className="text-slate-600">{invoices.filter((i) => i.propertyId === selected.id).length} invoices • {documents.filter((d) => d.propertyId === selected.id).length} files</div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Property Activity Timeline</h4>
              <div className="space-y-2">
                {selected.timeline.map((t, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
                    <div>
                      <span className="font-mono text-[11px] text-slate-400 mr-2">{t.date}</span>
                      <span className="font-medium text-slate-800">{t.event}</span>
                    </div>
                    <Badge variant={businessVariant(t.division)}>{t.division}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add Digital Property Profile">
        <form onSubmit={handleAdd} className="space-y-3 text-xs">
          <div><label className="block font-medium text-slate-700 mb-1">Property Name *</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
          <div><label className="block font-medium text-slate-700 mb-1">Owner / Customer</label><select value={form.customerId} onChange={(e) => setForm({ ...form, customerId: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2">{customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div><label className="block font-medium text-slate-700 mb-1">Full Address</label><input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setAddOpen(false)} className="rounded-lg border border-slate-200 px-3.5 py-2 font-medium text-slate-700">Cancel</button>
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white">Create Property</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
