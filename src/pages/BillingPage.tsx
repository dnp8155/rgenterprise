import React, { useState } from 'react';
import { Plus, Printer, Download, Eye } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { CustomerInvoice, BusinessUnit } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, statusVariant, businessVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import { exportToCsv } from '../utils/exportCsv';

export function BillingPage() {
  const { invoices, setInvoices, customers, properties, formatCurrency } = usePortal();
  const { showToast } = useToast();
  const [createOpen, setCreateOpen] = useState(false);
  const [previewInv, setPreviewInv] = useState<CustomerInvoice | null>(null);
  const [form, setForm] = useState({
    customerId: customers[0]?.id || '',
    propertyId: properties[0]?.id || '',
    business: 'CAVR' as BusinessUnit,
    serviceCost: 450,
    vendorCost: 300,
    companyFee: 90,
  });

  const totalInvoiced = invoices.reduce((a, b) => a + b.totalAmount, 0);
  const paidTotal = invoices.filter((i) => i.status === 'Paid (Demo)').reduce((a, b) => a + b.totalAmount, 0);
  const outstandingTotal = invoices.filter((i) => !['Paid (Demo)', 'Cancelled'].includes(i.status)).reduce((a, b) => a + b.totalAmount, 0);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const tax = Math.round((form.serviceCost + form.companyFee) * 0.08);
    const inv: CustomerInvoice = {
      id: `INV-${1001 + invoices.length}`,
      customerId: form.customerId,
      propertyId: form.propertyId,
      business: form.business,
      relatedRef: 'MANUAL',
      invoiceDate: new Date().toISOString().slice(0, 10),
      dueDate: '2026-12-31',
      serviceCost: form.serviceCost,
      vendorCost: form.vendorCost,
      companyFee: form.companyFee,
      tax,
      totalAmount: form.serviceCost + form.companyFee + tax,
      status: 'Draft',
      lineItems: [
        { description: 'Service Execution', amount: form.serviceCost },
        { description: 'RG Enterprise Coordination Fee', amount: form.companyFee },
      ],
    };
    setInvoices((prev) => [inv, ...prev]);
    setCreateOpen(false);
    showToast(`Created demo invoice ${inv.id}`);
  };

  const columns: Column<CustomerInvoice>[] = [
    { key: 'id', header: 'Invoice #', render: (i) => <span className="font-mono text-[11px] font-semibold text-slate-700">{i.id}</span> },
    { key: 'customer', header: 'Customer', render: (i) => <span className="font-semibold text-slate-900">{customers.find((c) => c.id === i.customerId)?.name}</span> },
    { key: 'business', header: 'Division', render: (i) => <Badge variant={businessVariant(i.business)}>{i.business}</Badge> },
    { key: 'vendor', header: 'Vendor Cost', render: (i) => <span className="text-slate-600">{formatCurrency(i.vendorCost)}</span> },
    { key: 'fee', header: 'Company Fee', render: (i) => <span className="text-emerald-700 font-medium">{formatCurrency(i.companyFee)}</span> },
    { key: 'total', header: 'Total (Demo)', render: (i) => <span className="font-bold text-slate-900">{formatCurrency(i.totalAmount)}</span> },
    {
      key: 'status',
      header: 'Status',
      render: (i) => (
        <select
          value={i.status}
          onChange={(e) => {
            const val = e.target.value as CustomerInvoice['status'];
            setInvoices((prev) => prev.map((x) => (x.id === i.id ? { ...x, status: val } : x)));
            showToast(`Invoice ${i.id} → ${val}`);
          }}
          className="rounded border border-slate-200 bg-white px-2 py-1 text-xs"
        >
          {['Draft', 'Pending Review', 'Sent (Simulated)', 'Partially Paid', 'Paid (Demo)', 'Overdue', 'Cancelled'].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      ),
    },
    {
      key: 'preview',
      header: 'Template',
      render: (i) => (
        <button onClick={(e) => { e.stopPropagation(); setPreviewInv(i); }} className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50">
          <Eye className="h-3 w-3" /> Preview
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Billing, Invoices & Financial Tracking</h2>
          <p className="text-xs text-slate-500">Fictional demonstration data only. No real payments or bank transfers are processed.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              exportToCsv('rg-enterprise-invoices-demo.csv', invoices.map((i) => ({ ID: i.id, Business: i.business, Total: i.totalAmount, Status: i.status })));
              showToast('Exported demo invoices CSV');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" /> Export
          </button>
          <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
            <Printer className="h-3.5 w-3.5" /> Print
          </button>
          <button onClick={() => setCreateOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800">
            <Plus className="h-3.5 w-3.5" /> Create Invoice
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4"><div className="text-xs text-slate-500">Total Customer Invoicing (Demo)</div><div className="text-xl font-bold text-slate-900 mt-1">{formatCurrency(totalInvoiced)}</div></div>
        <div className="rounded-xl border border-slate-200 bg-white p-4"><div className="text-xs text-slate-500">Paid Invoices (Demo)</div><div className="text-xl font-bold text-emerald-700 mt-1">{formatCurrency(paidTotal)}</div></div>
        <div className="rounded-xl border border-slate-200 bg-white p-4"><div className="text-xs text-slate-500">Outstanding Invoices (Demo)</div><div className="text-xl font-bold text-amber-700 mt-1">{formatCurrency(outstandingTotal)}</div></div>
      </div>

      <DataTable data={invoices} columns={columns} keyExtractor={(i) => i.id} onRowClick={(i) => setPreviewInv(i)} />

      {/* Standard Enterprise Invoice Template Preview Modal */}
      <Modal open={!!previewInv} onClose={() => setPreviewInv(null)} title={`Standard Invoice — ${previewInv?.id || ''}`} size="xl">
        {previewInv && (
          <div className="mx-auto max-w-[794px] rounded-lg border border-slate-200 bg-white p-6 sm:p-8 space-y-6 text-xs print:max-w-none print:border-0 print:p-0">
            {/* Standard Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b-2 border-slate-900 pb-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white shrink-0">
                  RG
                </div>
                <div>
                  <div className="text-base font-bold tracking-tight text-slate-900">RG ENTERPRISE</div>
                  <div className="text-[11px] text-slate-500">100 Enterprise Plaza, Suite 1200, Austin, TX 78701</div>
                  <div className="text-[11px] text-slate-500">operations@rgenterprise.example.com • +1 (555) 200-9000</div>
                </div>
              </div>
              <div className="sm:text-right">
                <div className="text-xl font-bold tracking-wider uppercase text-slate-900">INVOICE</div>
                <div className="font-mono text-xs font-semibold text-slate-700 mt-0.5">{previewInv.id}</div>
                <div className="mt-1.5"><Badge variant={statusVariant(previewInv.status)}>{previewInv.status}</Badge></div>
              </div>
            </div>

            {/* Bill To & Invoice Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Bill To</div>
                <div className="font-semibold text-slate-900 mt-1">{customers.find((c) => c.id === previewInv.customerId)?.name}</div>
                <div className="text-slate-600">{customers.find((c) => c.id === previewInv.customerId)?.company}</div>
                <div className="text-slate-500">{customers.find((c) => c.id === previewInv.customerId)?.email}</div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Property & Division</div>
                <div className="font-semibold text-slate-900 mt-1">{properties.find((p) => p.id === previewInv.propertyId)?.name}</div>
                <div className="text-slate-600">{properties.find((p) => p.id === previewInv.propertyId)?.address}</div>
                <div className="text-slate-500">{previewInv.business} • Ref: {previewInv.relatedRef}</div>
              </div>
              <div className="sm:text-right space-y-1">
                <div><span className="text-slate-400">Invoice Date: </span><span className="font-medium text-slate-800">{previewInv.invoiceDate}</span></div>
                <div><span className="text-slate-400">Due Date: </span><span className="font-medium text-slate-800">{previewInv.dueDate}</span></div>
                <div><span className="text-slate-400">Terms: </span><span className="font-medium text-slate-800">Net 15 (Demo)</span></div>
              </div>
            </div>

            {/* Standard Itemized Table */}
            <div className="overflow-hidden rounded-lg border border-slate-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-4 py-2.5 w-10">#</th>
                    <th className="px-4 py-2.5">Description</th>
                    <th className="px-4 py-2.5 text-right">Qty</th>
                    <th className="px-4 py-2.5 text-right">Unit Price</th>
                    <th className="px-4 py-2.5 text-right">Line Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {previewInv.lineItems.map((li, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-3 text-slate-400">{idx + 1}</td>
                      <td className="px-4 py-3 font-medium text-slate-800">{li.description}</td>
                      <td className="px-4 py-3 text-right text-slate-600">1</td>
                      <td className="px-4 py-3 text-right text-slate-600">{formatCurrency(li.amount)}</td>
                      <td className="px-4 py-3 text-right font-semibold text-slate-900">{formatCurrency(li.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Right-Aligned Totals Summary */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pt-2">
              <div className="text-[11px] text-slate-500 max-w-sm space-y-1">
                <div className="font-semibold text-slate-700">Notes & Terms</div>
                <p>Thank you for choosing RG ENTERPRISE. This is a fictional demonstration invoice; no real payment is due or processed.</p>
              </div>
              <div className="w-full sm:w-64 rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-slate-900">{formatCurrency(previewInv.serviceCost + previewInv.companyFee)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-medium text-slate-900">{formatCurrency(previewInv.tax)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
                  <span>Total Due</span>
                  <span>{formatCurrency(previewInv.totalAmount)}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 no-print">
              <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800">
                <Printer className="h-3.5 w-3.5" /> Print / Save PDF
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create Demo Invoice">
        <form onSubmit={handleCreate} className="space-y-3 text-xs">
          <div><label className="block font-medium text-slate-700 mb-1">Customer</label><select value={form.customerId} onChange={(e) => setForm({ ...form, customerId: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2">{customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className="block font-medium text-slate-700 mb-1">Service Cost</label><input type="number" value={form.serviceCost} onChange={(e) => setForm({ ...form, serviceCost: Number(e.target.value) })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
            <div><label className="block font-medium text-slate-700 mb-1">Vendor Cost</label><input type="number" value={form.vendorCost} onChange={(e) => setForm({ ...form, vendorCost: Number(e.target.value) })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
            <div><label className="block font-medium text-slate-700 mb-1">Company Fee</label><input type="number" value={form.companyFee} onChange={(e) => setForm({ ...form, companyFee: Number(e.target.value) })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setCreateOpen(false)} className="rounded-lg border border-slate-200 px-3.5 py-2 font-medium text-slate-700">Cancel</button>
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white">Create Invoice</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
