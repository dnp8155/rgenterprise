import { useState } from 'react';
import { usePortal } from '../store/portalStore';
import { Contractor, VendorPayment } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, statusVariant } from '../components/ui/Badge';
import { useToast } from '../components/ui/Toast';

export function ContractorsPage() {
  const { contractors, vendorPayments, setVendorPayments, properties, formatCurrency } = usePortal();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'directory' | 'payments'>('directory');

  const contractorCols: Column<Contractor>[] = [
    { key: 'id', header: 'ID', render: (c) => <span className="font-mono text-[11px] text-slate-500">{c.id}</span> },
    {
      key: 'company',
      header: 'Company & Contact',
      render: (c) => (
        <div>
          <div className="font-semibold text-slate-900">{c.companyName}</div>
          <div className="text-[11px] text-slate-500">{c.contactPerson} • {c.phone}</div>
        </div>
      ),
    },
    { key: 'category', header: 'Category', render: (c) => <Badge variant="indigo">{c.category}</Badge> },
    { key: 'area', header: 'Service Area', render: (c) => <span className="text-slate-600">{c.serviceArea}</span> },
    { key: 'status', header: 'Status', render: (c) => <Badge variant={statusVariant(c.status)} dot>{c.status}</Badge> },
  ];

  const paymentCols: Column<VendorPayment>[] = [
    { key: 'id', header: 'Pay ID', render: (v) => <span className="font-mono text-[11px] text-slate-500">{v.id}</span> },
    { key: 'vendor', header: 'Contractor', render: (v) => <span className="font-semibold text-slate-900">{contractors.find((c) => c.id === v.contractorId)?.companyName}</span> },
    { key: 'property', header: 'Property', render: (v) => <span>{properties.find((p) => p.id === v.propertyId)?.name}</span> },
    { key: 'ref', header: 'Vendor Inv #', render: (v) => <span className="font-mono text-[11px]">{v.vendorInvoiceRef}</span> },
    { key: 'amount', header: 'Amount (Demo)', render: (v) => <span className="font-semibold">{formatCurrency(v.amount)}</span> },
    {
      key: 'status',
      header: 'Payment Status',
      render: (v) => (
        <select
          value={v.status}
          onChange={(e) => {
            const val = e.target.value as VendorPayment['status'];
            setVendorPayments((prev) => prev.map((x) => (x.id === v.id ? { ...x, status: val } : x)));
            showToast(`Vendor payment ${v.id} marked ${val} (Demo)`);
          }}
          className="rounded border border-slate-200 bg-white px-2 py-1 text-xs"
        >
          {['Pending', 'Approved', 'Scheduled', 'Paid'].map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Contractors & Vendor Management</h2>
        <p className="text-xs text-slate-500">Service providers, assignments, and demo vendor payment tracking (no banking/payment system connected).</p>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-200">
        <button onClick={() => setTab('directory')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'directory' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>
          Contractor Directory ({contractors.length})
        </button>
        <button onClick={() => setTab('payments')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'payments' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>
          Vendor Payment Records ({vendorPayments.length})
        </button>
      </div>

      {tab === 'directory' ? (
        <DataTable data={contractors} columns={contractorCols} keyExtractor={(c) => c.id} />
      ) : (
        <DataTable data={vendorPayments} columns={paymentCols} keyExtractor={(v) => v.id} />
      )}
    </div>
  );
}
