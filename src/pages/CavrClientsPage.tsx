import { useState, useEffect } from 'react';
import rawSheetData from '../data/sheetData.json';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Plus, Download, X, Edit2 } from 'lucide-react';

const sheets = rawSheetData as Record<string, Record<string, unknown>[]>;
const STORAGE_KEY = 'rg_cavr_clients_v1';

export interface CavrClientRecord {
  id: string;
  email: string;           // Col A
  firstName: string;       // Col B
  lastName: string;        // Col C
  phone: string;           // Col D
  company: string;         // Col E
  productsOrdered: string; // Col F
  mergeStatus: string;     // Col G
  sourceRow?: number;
}

function str(v: unknown): string {
  return v === undefined || v === null ? '' : String(v).trim();
}

function loadInitial(): CavrClientRecord[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return (sheets['CAVR Clients'] || []).map((r, idx) => ({
    id: `CAVRCL-${idx + 1}`,
    email: str(r['Email']),
    firstName: str(r['First Name']),
    lastName: str(r['Last Name']),
    phone: str(r['Phone']),
    company: str(r['Company']),
    productsOrdered: str(r['Products Ordered']),
    mergeStatus: str(r['Merge status']),
    sourceRow: idx + 2,
  }));
}

const EMPTY_FORM: Omit<CavrClientRecord, 'id'> = {
  email: '',
  firstName: '',
  lastName: '',
  phone: '',
  company: '',
  productsOrdered: '',
  mergeStatus: '',
};

export function CavrClientsPage() {
  const [clients, setClients] = useState<CavrClientRecord[]>(loadInitial);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<CavrClientRecord | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<Omit<CavrClientRecord, 'id'>>(EMPTY_FORM);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
  }, [clients]);

  const filtered = clients.filter((c) => {
    const q = search.toLowerCase();
    return (
      !q ||
      c.firstName.toLowerCase().includes(q) ||
      c.lastName.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.company.toLowerCase().includes(q) ||
      c.productsOrdered.toLowerCase().includes(q) ||
      c.mergeStatus.toLowerCase().includes(q)
    );
  });

  const handleSaveCreate = () => {
    if (!form.firstName.trim() && !form.email.trim()) return;
    setClients((prev) => [{ id: `CAVRCL-${Date.now()}`, ...form }, ...prev]);
    setForm(EMPTY_FORM);
    setShowCreate(false);
  };

  const handleSaveEdit = () => {
    if (!editing) return;
    setClients((prev) => prev.map((c) => (c.id === editing.id ? editing : c)));
    setEditing(null);
  };

  const exportCsv = () => {
    const headers = ['Email', 'First Name', 'Last Name', 'Phone', 'Company', 'Products Ordered', 'Merge status'];
    const lines = [
      headers.join(','),
      ...filtered.map((c) =>
        [c.email, c.firstName, c.lastName, c.phone, c.company, c.productsOrdered, c.mergeStatus]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cavr-clients-7-cols.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">CAVR Clients (All 7 Source Columns A:G)</h2>
          <p className="text-xs text-slate-500">
            {clients.length} clients • Preserves Products Ordered and exact Merge status (BOUNCED, EMAIL_OPENED, EMAIL_SENT, RESPONDED).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            onClick={() => { setForm(EMPTY_FORM); setShowCreate(true); }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add CAVR Client
          </button>
        </div>
      </div>

      <Card>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search client, email, company, products ordered, merge status..."
          className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs mb-3"
        />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs whitespace-nowrap">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                <th className="px-3 py-2">A: Email</th>
                <th className="px-3 py-2">B: First Name</th>
                <th className="px-3 py-2">C: Last Name</th>
                <th className="px-3 py-2">D: Phone</th>
                <th className="px-3 py-2">E: Company</th>
                <th className="px-3 py-2">F: Products Ordered</th>
                <th className="px-3 py-2">G: Merge Status</th>
                <th className="px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-3 py-2 text-slate-700">{c.email || '—'}</td>
                  <td className="px-3 py-2 font-semibold text-slate-900">{c.firstName || '—'}</td>
                  <td className="px-3 py-2 font-semibold text-slate-900">{c.lastName || '—'}</td>
                  <td className="px-3 py-2 text-slate-600">{c.phone || '—'}</td>
                  <td className="px-3 py-2 text-slate-600">{c.company || '—'}</td>
                  <td className="px-3 py-2 text-slate-700">{c.productsOrdered || '—'}</td>
                  <td className="px-3 py-2">
                    <Badge
                      variant={
                        c.mergeStatus === 'RESPONDED'
                          ? 'emerald'
                          : c.mergeStatus === 'BOUNCED'
                          ? 'rose'
                          : c.mergeStatus === 'EMAIL_OPENED'
                          ? 'indigo'
                          : 'slate'
                      }
                    >
                      {c.mergeStatus || '—'}
                    </Badge>
                  </td>
                  <td className="px-3 py-2">
                    <button
                      onClick={() => setEditing({ ...c })}
                      className="inline-flex items-center gap-1 rounded border border-slate-200 px-2 py-1 text-[11px] hover:bg-slate-100 cursor-pointer"
                    >
                      <Edit2 className="w-3 h-3" /> Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {(showCreate || editing) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-sm font-semibold text-slate-900">
                {editing ? 'Edit CAVR Client' : 'Add CAVR Client'}
              </h3>
              <button onClick={() => { setShowCreate(false); setEditing(null); }} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {(
                [
                  ['email', 'A: Email'],
                  ['firstName', 'B: First Name'],
                  ['lastName', 'C: Last Name'],
                  ['phone', 'D: Phone'],
                  ['company', 'E: Company'],
                  ['productsOrdered', 'F: Products Ordered'],
                  ['mergeStatus', 'G: Merge Status'],
                ] as [keyof Omit<CavrClientRecord, 'id' | 'sourceRow'>, string][]
              ).map(([field, label]) => {
                const val = editing ? editing[field] : form[field];
                return (
                  <div key={field}>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">{label}</label>
                    <input
                      type="text"
                      value={val || ''}
                      onChange={(e) =>
                        editing
                          ? setEditing({ ...editing, [field]: e.target.value })
                          : setForm({ ...form, [field]: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                );
              })}
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button onClick={() => { setShowCreate(false); setEditing(null); }} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs cursor-pointer">
                Cancel
              </button>
              <button onClick={editing ? handleSaveEdit : handleSaveCreate} className="rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-slate-800 cursor-pointer">
                {editing ? 'Save Changes' : 'Create Client'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
