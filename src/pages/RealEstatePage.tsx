import { useState, useMemo } from 'react';
import { Search, Eye } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { CentralProperty, PropertyInquiry } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, statusVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';

const INQUIRY_STATUSES: PropertyInquiry['status'][] = ['New', 'Contacted', 'Qualified', 'Viewing Scheduled', 'Negotiation', 'Converted', 'Closed'];

export function RealEstatePage({ globalSearch }: { globalSearch: string }) {
  const { properties, inquiries, setInquiries, customers, formatCurrency } = usePortal();
  const { showToast } = useToast();

  const [tab, setTab] = useState<'portfolio' | 'inquiries'>('portfolio');
  const [search, setSearch] = useState('');
  const [selectedProp, setSelectedProp] = useState<CentralProperty | null>(null);

  const q = (search || globalSearch).toLowerCase().trim();
  const filteredProps = useMemo(() => properties.filter((p) => !q || p.name.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)), [properties, q]);
  const filteredInquiries = useMemo(() => inquiries.filter((i) => !q || i.customerName.toLowerCase().includes(q) || i.email.toLowerCase().includes(q)), [inquiries, q]);

  const propColumns: Column<CentralProperty>[] = [
    { key: 'id', header: 'ID', render: (p) => <span className="font-mono text-[11px] text-slate-600">{p.id}</span> },
    {
      key: 'name',
      header: 'Property',
      render: (p) => (
        <div>
          <div className="font-semibold text-slate-900">{p.name}</div>
          <div className="text-[11px] text-slate-500">{p.location} • {p.sqFt.toLocaleString()} sq ft</div>
        </div>
      ),
    },
    { key: 'owner', header: 'Owner', render: (p) => <span>{customers.find((c) => c.id === p.customerId)?.name || '—'}</span> },
    {
      key: 'value',
      header: 'Est. Value (DEMO)',
      render: (p) => (
        <div>
          <div className="font-semibold text-slate-900">{formatCurrency(p.estimatedValue)}</div>
          <div className="text-[10px] text-amber-700">DEMO ESTIMATE</div>
        </div>
      ),
    },
    { key: 'status', header: 'Status', render: (p) => <Badge variant={statusVariant(p.status)} dot>{p.status}</Badge> },
    {
      key: 'view',
      header: 'Details',
      render: (p) => (
        <button onClick={(e) => { e.stopPropagation(); setSelectedProp(p); }} className="rounded p-1.5 text-slate-500 hover:bg-slate-100">
          <Eye className="h-3.5 w-3.5" />
        </button>
      ),
    },
  ];

  const inquiryColumns: Column<PropertyInquiry>[] = [
    { key: 'id', header: 'ID', render: (i) => <span className="font-mono text-[11px] text-slate-600">{i.id}</span> },
    {
      key: 'customer',
      header: 'Customer',
      render: (i) => (
        <div>
          <div className="font-semibold text-slate-900">{i.customerName}</div>
          <div className="text-[11px] text-slate-500">{i.email}</div>
        </div>
      ),
    },
    { key: 'type', header: 'Type', render: (i) => <Badge variant="indigo">{i.inquiryType}</Badge> },
    { key: 'property', header: 'Property', render: (i) => <span>{properties.find((p) => p.id === i.propertyId)?.name || i.propertyId}</span> },
    { key: 'budget', header: 'Budget', render: (i) => <span className="text-slate-700">{i.budgetRange}</span> },
    {
      key: 'status',
      header: 'Status',
      render: (i) => (
        <select
          value={i.status}
          onChange={(e) => {
            const val = e.target.value as PropertyInquiry['status'];
            setInquiries((prev) => prev.map((x) => (x.id === i.id ? { ...x, status: val } : x)));
            showToast(`Inquiry ${i.id} → ${val}`);
          }}
          className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs"
        >
          {INQUIRY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">RG Real Estate</h2>
        <p className="text-xs text-slate-500">Property portfolio, DEMO ESTIMATES valuation & appreciation, rental leases, and buying/selling inquiries.</p>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-200">
        <button onClick={() => setTab('portfolio')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'portfolio' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>
          Property Portfolio ({properties.length})
        </button>
        <button onClick={() => setTab('inquiries')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'inquiries' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>
          Buying & Selling Inquiries ({inquiries.length})
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search properties or inquiries..." className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs" />
      </div>

      {tab === 'portfolio' ? (
        <DataTable data={filteredProps} columns={propColumns} keyExtractor={(p) => p.id} onRowClick={(p) => setSelectedProp(p)} />
      ) : (
        <DataTable data={filteredInquiries} columns={inquiryColumns} keyExtractor={(i) => i.id} />
      )}

      <Modal open={!!selectedProp} onClose={() => setSelectedProp(null)} title={selectedProp?.name || ''} subtitle={`${selectedProp?.id} • ${selectedProp?.address}`} size="lg">
        {selectedProp && (
          <div className="space-y-4 text-xs">
            <div className="rounded-lg border border-amber-200 bg-amber-50/50 px-3 py-2 text-[11px] font-medium text-amber-800">
              DEMO ESTIMATES: Valuation and appreciation figures below are fictional demonstration estimates, not verified market appraisals.
            </div>
            <div className="grid grid-cols-3 gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4">
              <div><div className="text-slate-400">Purchase Value</div><div className="font-semibold">{formatCurrency(selectedProp.purchaseValue)}</div></div>
              <div><div className="text-slate-400">Est. Current Value (DEMO)</div><div className="font-semibold text-emerald-700">{formatCurrency(selectedProp.estimatedValue)}</div></div>
              <div><div className="text-slate-400">Demo Appreciation</div><div className="font-semibold text-emerald-700">+{(((selectedProp.estimatedValue - selectedProp.purchaseValue) / selectedProp.purchaseValue) * 100).toFixed(1)}%</div></div>
            </div>
            {selectedProp.rentalInfo && (
              <div className="rounded-lg border border-slate-200 p-4">
                <h4 className="font-semibold text-slate-900 mb-2">Rental Information</h4>
                <div className="grid grid-cols-3 gap-3">
                  <div><div className="text-slate-400">Monthly Rent</div><div className="font-semibold">{formatCurrency(selectedProp.rentalInfo.monthlyRent)}</div></div>
                  <div><div className="text-slate-400">Tenant</div><div>{selectedProp.rentalInfo.tenantName}</div></div>
                  <div><div className="text-slate-400">Status</div><Badge variant={statusVariant(selectedProp.rentalInfo.rentalStatus)}>{selectedProp.rentalInfo.rentalStatus}</Badge></div>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
