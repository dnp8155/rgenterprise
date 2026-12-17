import React, { useState, useMemo } from 'react';
import { Plus, Search, Eye, Trash2, Download } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { BusinessUnit, DocumentCategory, PortalDocument } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, businessVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { useToast } from '../components/ui/Toast';

const DOC_CATEGORIES: DocumentCategory[] = [
  'Customer Documents',
  'Property Documents',
  'Floor Plans',
  '3D Designs',
  'Project Files',
  'Renovation Documents',
  'Contractor Documents',
  'Service Reports',
  'Before / After Photographs',
  'Vendor Invoices',
  'Customer Invoices',
  'Contracts',
  'Other Files',
];

export function DocumentsPage({ globalSearch }: { globalSearch: string }) {
  const { documents, setDocuments, customers } = usePortal();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [bizFilter, setBizFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('All');
  const [previewDoc, setPreviewDoc] = useState<PortalDocument | null>(null);
  const [deleting, setDeleting] = useState<PortalDocument | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  const [form, setForm] = useState({
    name: '',
    category: 'Project Files' as DocumentCategory,
    business: 'Arcadia Design Co.' as BusinessUnit,
    customerId: customers[0]?.id || '',
    propertyId: 'PROP-101',
    relatedRef: 'ARC-201',
    fileType: 'PDF' as PortalDocument['fileType'],
    visibility: 'Client Visible' as PortalDocument['visibility'],
    storageSource: 'Local Demo' as PortalDocument['storageSource'],
  });

  const q = (search || globalSearch).toLowerCase().trim();

  const filtered = useMemo(() => {
    return documents.filter((d) => {
      if (bizFilter !== 'All' && d.business !== bizFilter) return false;
      if (catFilter !== 'All' && d.category !== catFilter) return false;
      if (q) return d.name.toLowerCase().includes(q) || d.relatedRef.toLowerCase().includes(q);
      return true;
    });
  }, [documents, bizFilter, catFilter, q]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const newDoc: PortalDocument = {
      ...form,
      id: `DOC-${801 + documents.length}`,
      fileSize: '1.8 MB',
      uploadedDate: new Date().toISOString().slice(0, 10),
    };
    setDocuments((prev) => [newDoc, ...prev]);
    setAddOpen(false);
    setForm({ ...form, name: '' });
    showToast(`Added demo document ${newDoc.name}`);
  };

  const columns: Column<PortalDocument>[] = [
    {
      key: 'name',
      header: 'Document Name',
      sortable: true,
      sortValue: (d) => d.name,
      render: (d) => (
        <div>
          <div className="font-semibold text-slate-900">{d.name}</div>
          <div className="text-[11px] text-slate-400">{d.fileType} • {d.fileSize} • Ref: {d.relatedRef}</div>
        </div>
      ),
    },
    { key: 'category', header: 'Category', render: (d) => <Badge variant="slate">{d.category}</Badge> },
    { key: 'business', header: 'Business', render: (d) => <Badge variant={businessVariant(d.business)}>{d.business}</Badge> },
    { key: 'customer', header: 'Customer', render: (d) => <span>{customers.find((c) => c.id === d.customerId)?.name || '—'}</span> },
    { key: 'visibility', header: 'Visibility', render: (d) => <Badge variant={d.visibility === 'Internal' ? 'amber' : 'emerald'}>{d.visibility}</Badge> },
    { key: 'uploadedDate', header: 'Uploaded', render: (d) => <span className="text-slate-500">{d.uploadedDate}</span> },
    {
      key: 'actions',
      header: 'Actions',
      render: (d) => (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => setPreviewDoc(d)} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" title="Preview Demo"><Eye className="h-3.5 w-3.5" /></button>
          <button onClick={() => showToast(`Downloaded demo file ${d.name}`, 'info')} className="rounded p-1.5 text-slate-500 hover:bg-slate-100" title="Download Demo"><Download className="h-3.5 w-3.5" /></button>
          <button onClick={() => setDeleting(d)} className="rounded p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600" title="Delete"><Trash2 className="h-3.5 w-3.5" /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Document Management</h2>
          <p className="text-xs text-slate-500">Centralized demo document repository (local demo records only; no external cloud storage connected).</p>
        </div>
        <button onClick={() => setAddOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 self-start">
          <Plus className="h-3.5 w-3.5" /> Add Demo Document
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search documents or reference IDs..." className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs" />
        </div>
        <select value={bizFilter} onChange={(e) => setBizFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs">
          <option value="All">All Businesses</option>
          <option value="Arcadia Design Co.">Arcadia Design Co.</option>
          <option value="CAVR">CAVR</option>
          <option value="RG Real Estate">RG Real Estate</option>
        </select>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs">
          <option value="All">All Categories</option>
          {DOC_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <DataTable data={filtered} columns={columns} keyExtractor={(d) => d.id} onRowClick={(d) => setPreviewDoc(d)} />

      <Modal open={!!previewDoc} onClose={() => setPreviewDoc(null)} title={previewDoc?.name || ''} subtitle="Sample / Demo Document Preview">
        {previewDoc && (
          <div className="space-y-4 text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-xs font-bold text-white">
                {previewDoc.fileType}
              </div>
              <div className="font-semibold text-slate-900">{previewDoc.name}</div>
              <div className="text-slate-500 mt-1">{previewDoc.category} • {previewDoc.fileSize}</div>
              <p className="mt-3 text-[11px] text-slate-400">This is a fictional demo document record. No external cloud storage is connected.</p>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add Demo Document">
        <form onSubmit={handleAdd} className="space-y-3 text-xs">
          <div>
            <label className="block font-medium text-slate-700 mb-1">Document Name *</label>
            <input required placeholder="e.g. Floorplan_Revision_4.pdf" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-slate-700 mb-1">Business</label>
              <select value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value as BusinessUnit })} className="w-full rounded-lg border border-slate-200 px-3 py-2">
                <option value="Arcadia Design Co.">Arcadia Design Co.</option>
                <option value="CAVR">CAVR</option>
                <option value="RG Real Estate">RG Real Estate</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as DocumentCategory })} className="w-full rounded-lg border border-slate-200 px-3 py-2">
                {DOC_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setAddOpen(false)} className="rounded-lg border border-slate-200 px-3.5 py-2 font-medium text-slate-700">Cancel</button>
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white">Add Document</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (!deleting) return;
          setDocuments((prev) => prev.filter((d) => d.id !== deleting.id));
          showToast(`Deleted ${deleting.name}`, 'info');
          setDeleting(null);
        }}
        title="Delete Document"
        message={`Remove demo document "${deleting?.name}"?`}
        confirmLabel="Delete"
      />
    </div>
  );
}
