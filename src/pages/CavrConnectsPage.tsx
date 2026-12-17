import { useState, useEffect } from 'react';
import rawSheetData from '../data/sheetData.json';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Plus, Download, X, Edit2 } from 'lucide-react';

const sheets = rawSheetData as Record<string, Record<string, unknown>[]>;
const STORAGE_KEY = 'rg_cavr_connects_v1';

export interface CavrConnectRecord {
  id: string;
  fullName: string; // Col A
  colB: string;     // Col B (Unnamed Marker)
  colC: string;     // Col C (Unnamed @Handle)
  phone: string;    // Col D
  colE: string;     // Col E (Unnamed Org)
  email: string;    // Col F
  address: string;  // Col G
  zipcode: string;  // Col H
  colI: string;     // Col I (Unnamed)
  relationship: string; // Col J
  project: string;  // Col K
  tag: string;      // Col L
  sourceRow?: number;
}

function str(v: unknown): string {
  return v === undefined || v === null ? '' : String(v).trim();
}

function loadInitial(): CavrConnectRecord[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return (sheets['CAVR Connects'] || []).map((r, idx) => ({
    id: `CAVRC-${idx + 1}`,
    fullName: str(r['Full Name']),
    colB: str(r['__EMPTY']),
    colC: str(r['__EMPTY_1']),
    phone: str(r['Phone Number']),
    colE: str(r['__EMPTY_2']),
    email: str(r['Email']),
    address: str(r['Mailing Adress']),
    zipcode: str(r['Zipcode']),
    colI: str(r['__EMPTY_3']),
    relationship: str(r['Relationship']),
    project: str(r['Project']),
    tag: str(r['Tag']),
    sourceRow: idx + 2,
  }));
}

const EMPTY_FORM: Omit<CavrConnectRecord, 'id'> = {
  fullName: '',
  colB: '',
  colC: '',
  phone: '',
  colE: '',
  email: '',
  address: '',
  zipcode: '',
  colI: '',
  relationship: '',
  project: '',
  tag: '',
};

export function CavrConnectsPage() {
  const [records, setRecords] = useState<CavrConnectRecord[]>(loadInitial);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<CavrConnectRecord | null>(null);
  const [editing, setEditing] = useState<CavrConnectRecord | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<Omit<CavrConnectRecord, 'id'>>(EMPTY_FORM);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  const filtered = records.filter((r) => {
    const q = search.toLowerCase();
    return (
      !q ||
      r.fullName.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.phone.toLowerCase().includes(q) ||
      r.relationship.toLowerCase().includes(q) ||
      r.project.toLowerCase().includes(q) ||
      r.tag.toLowerCase().includes(q) ||
      r.colE.toLowerCase().includes(q)
    );
  });

  const handleSaveCreate = () => {
    if (!form.fullName.trim()) return;
    const newRec: CavrConnectRecord = { id: `CAVRC-${Date.now()}`, ...form };
    setRecords((prev) => [newRec, ...prev]);
    setForm(EMPTY_FORM);
    setShowCreate(false);
  };

  const handleSaveEdit = () => {
    if (!editing) return;
    setRecords((prev) => prev.map((r) => (r.id === editing.id ? editing : r)));
    if (selected?.id === editing.id) setSelected(editing);
    setEditing(null);
  };

  const exportCsv = () => {
    const headers = [
      'Full Name (A)', 'Col B (Marker)', 'Col C (@Handle)', 'Phone Number (D)',
      'Col E (Org)', 'Email (F)', 'Mailing Adress (G)', 'Zipcode (H)',
      'Col I (Unnamed)', 'Relationship (J)', 'Project (K)', 'Tag (L)',
    ];
    const lines = [
      headers.join(','),
      ...filtered.map((r) =>
        [r.fullName, r.colB, r.colC, r.phone, r.colE, r.email, r.address, r.zipcode, r.colI, r.relationship, r.project, r.tag]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cavr-connects-12-cols.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">CAVR Connects (All 12 Source Columns A:L)</h2>
          <p className="text-xs text-slate-500">
            {records.length} contacts • Includes unheaded Columns B, C, E, and I with full CRUD & CSV export.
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
            Add CAVR Contact
          </button>
        </div>
      </div>

      <Card>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, email, phone, org, relationship, project, tag..."
          className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs mb-3"
        />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs whitespace-nowrap">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                <th className="px-3 py-2">A: Full Name</th>
                <th className="px-3 py-2">B: Marker</th>
                <th className="px-3 py-2">C: Handle</th>
                <th className="px-3 py-2">D: Phone</th>
                <th className="px-3 py-2">E: Org</th>
                <th className="px-3 py-2">F: Email</th>
                <th className="px-3 py-2">G: Mailing Adress</th>
                <th className="px-3 py-2">H: Zip</th>
                <th className="px-3 py-2">I: Unnamed</th>
                <th className="px-3 py-2">J: Relationship</th>
                <th className="px-3 py-2">K: Project</th>
                <th className="px-3 py-2">L: Tag</th>
                <th className="px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((r) => (
                <tr key={r.id} onClick={() => setSelected(r)} className="hover:bg-slate-50 cursor-pointer">
                  <td className="px-3 py-2 font-semibold text-slate-900">{r.fullName}</td>
                  <td className="px-3 py-2">{r.colB ? <Badge variant="slate">{r.colB}</Badge> : '—'}</td>
                  <td className="px-3 py-2 text-indigo-600">{r.colC || '—'}</td>
                  <td className="px-3 py-2 text-slate-600">{r.phone || '—'}</td>
                  <td className="px-3 py-2 text-slate-600">{r.colE || '—'}</td>
                  <td className="px-3 py-2 text-slate-600">{r.email || '—'}</td>
                  <td className="px-3 py-2 text-slate-600">{r.address || '—'}</td>
                  <td className="px-3 py-2 text-slate-600">{r.zipcode || '—'}</td>
                  <td className="px-3 py-2 text-slate-600">{r.colI || '—'}</td>
                  <td className="px-3 py-2 text-slate-600">{r.relationship || '—'}</td>
                  <td className="px-3 py-2 text-slate-600">{r.project || '—'}</td>
                  <td className="px-3 py-2 text-slate-600">{r.tag || '—'}</td>
                  <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => setEditing({ ...r })}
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
          <div className="w-full max-w-2xl rounded-xl bg-white p-5 shadow-xl max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-sm font-semibold text-slate-900">
                {editing ? `Edit CAVR Contact — ${editing.fullName}` : 'Add CAVR Contact (All 12 Fields)'}
              </h3>
              <button onClick={() => { setShowCreate(false); setEditing(null); }} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {(
                [
                  ['fullName', 'A: Full Name *'],
                  ['phone', 'D: Phone Number'],
                  ['email', 'F: Email'],
                  ['address', 'G: Mailing Adress'],
                  ['zipcode', 'H: Zipcode'],
                  ['relationship', 'J: Relationship'],
                  ['project', 'K: Project'],
                  ['tag', 'L: Tag'],
                  ['colB', 'B: Legacy Marker (Unheaded)'],
                  ['colC', 'C: Legacy @Handle (Unheaded)'],
                  ['colE', 'E: Legacy Org (Unheaded)'],
                  ['colI', 'I: Legacy Field (Unheaded)'],
                ] as [keyof Omit<CavrConnectRecord, 'id' | 'sourceRow'>, string][]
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
                {editing ? 'Save Changes' : 'Create Contact'}
              </button>
            </div>
          </div>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-40 flex justify-end bg-slate-900/30">
          <div className="w-full max-w-md bg-white h-full shadow-xl p-5 overflow-y-auto space-y-3">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-semibold text-slate-900">{selected.fullName}</h3>
                <div className="text-xs text-slate-500">CAVR Connects • Row #{selected.sourceRow || 'New'}</div>
              </div>
              <button onClick={() => setSelected(null)} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1.5 text-xs">
              <div><strong>A (Full Name):</strong> {selected.fullName}</div>
              <div><strong>B (Marker):</strong> {selected.colB || '—'}</div>
              <div><strong>C (@Handle):</strong> {selected.colC || '—'}</div>
              <div><strong>D (Phone):</strong> {selected.phone || '—'}</div>
              <div><strong>E (Org):</strong> {selected.colE || '—'}</div>
              <div><strong>F (Email):</strong> {selected.email || '—'}</div>
              <div><strong>G (Address):</strong> {selected.address || '—'}</div>
              <div><strong>H (Zipcode):</strong> {selected.zipcode || '—'}</div>
              <div><strong>I (Unnamed):</strong> {selected.colI || '—'}</div>
              <div><strong>J (Relationship):</strong> {selected.relationship || '—'}</div>
              <div><strong>K (Project):</strong> {selected.project || '—'}</div>
              <div><strong>L (Tag):</strong> {selected.tag || '—'}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
