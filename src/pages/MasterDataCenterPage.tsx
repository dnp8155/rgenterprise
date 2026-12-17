import { useMemo, useState } from 'react';
import rawSheetData from '../data/sheetData.json';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { X, Download } from 'lucide-react';

const sheets = rawSheetData as Record<string, Record<string, unknown>[]>;

function str(val: unknown): string {
  if (val === undefined || val === null) return '';
  return String(val).trim();
}

interface MasterContactRecord {
  id: string;
  pageId: string;
  name: string;
  preferredName: string;
  email: string;
  secondaryEmail: string;
  phone: string;
  secondaryPhone: string;
  address: string;
  zipCode: string;
  relationship: string;
  project: string;
  holidayCard: string;
  thanksgivingCard: string;
  w9Ref: string;
  createdTime: string;
  sourceSheet: string;
  sourceRow: number;
  raw: Record<string, unknown>;
}

function buildMasterContacts(): MasterContactRecord[] {
  const list: MasterContactRecord[] = [];
  const addFromSheet = (sheetName: string) => {
    const rows = sheets[sheetName] || [];
    rows.forEach((r, idx) => {
      const name = str(r['Name'] || r['Preferred Name']);
      if (!name) return;
      list.push({
        id: `${sheetName.slice(0, 4).toUpperCase()}-${idx + 1}`,
        pageId: str(r['Page ID']),
        name,
        preferredName: str(r['Preferred Name']),
        email: str(r['Email']),
        secondaryEmail: str(r['2nd Email']),
        phone: str(r['Phone Number']),
        secondaryPhone: str(r['2nd Phone']),
        address: str(r['Mailing Adress'] || r['Mailing Address']),
        zipCode: str(r['Zipcode']),
        relationship: str(r['Relationship']) || 'Unclassified',
        project: str(r['Project']),
        holidayCard: str(r['Holiday Card?']),
        thanksgivingCard: str(r['Thanksgiving Card']),
        w9Ref: str(r['W9 - Contractors']),
        createdTime: str(r['Created time']),
        sourceSheet: sheetName,
        sourceRow: idx + 2,
        raw: r,
      });
    });
  };
  addFromSheet('Notion RG Enterprise Master CRM');
  addFromSheet('RG Enterprise Master CRM - Mast');
  return list;
}

type TabKey = 'contacts' | 'mailing' | 'w9' | 'archive' | 'quality';

export function MasterDataCenterPage() {
  const [tab, setTab] = useState<TabKey>('contacts');
  const [search, setSearch] = useState('');
  const [relFilter, setRelFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [selectedContact, setSelectedContact] = useState<MasterContactRecord | null>(null);

  const allContacts = useMemo(() => buildMasterContacts(), []);

  const relationships = useMemo(() => {
    const set = new Set<string>(['All']);
    allContacts.forEach((c) => {
      if (c.relationship) set.add(c.relationship);
    });
    return Array.from(set).slice(0, 20);
  }, [allContacts]);

  const filteredContacts = useMemo(() => {
    return allContacts.filter((c) => {
      const q = search.toLowerCase();
      const matchQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.project.toLowerCase().includes(q) ||
        c.relationship.toLowerCase().includes(q);
      const matchRel = relFilter === 'All' || c.relationship === relFilter;
      return matchQ && matchRel;
    });
  }, [allContacts, search, relFilter]);

  const pageSize = 25;
  const totalPages = Math.max(1, Math.ceil(filteredContacts.length / pageSize));
  const pagedContacts = filteredContacts.slice((page - 1) * pageSize, page * pageSize);

  const mailingRecords = useMemo(
    () => allContacts.filter((c) => c.holidayCard !== '' || c.thanksgivingCard !== ''),
    [allContacts]
  );

  const w9Records = useMemo(
    () =>
      allContacts.filter(
        (c) =>
          c.w9Ref !== '' ||
          c.relationship.toLowerCase().includes('contractor') ||
          c.relationship.toLowerCase().includes('vendor')
      ),
    [allContacts]
  );

  const qualityStats = useMemo(() => {
    const missingEmail = allContacts.filter((c) => !c.email).length;
    const missingAddress = allContacts.filter((c) => !c.address).length;
    const emailCounts = new Map<string, number>();
    allContacts.forEach((c) => {
      if (c.email) {
        const k = c.email.toLowerCase();
        emailCounts.set(k, (emailCounts.get(k) || 0) + 1);
      }
    });
    const duplicateEmails = Array.from(emailCounts.values()).filter((n) => n > 1).length;
    return { missingEmail, missingAddress, duplicateEmails };
  }, [allContacts]);

  const exportCsv = (rows: MasterContactRecord[], filename: string) => {
    const header = ['Name', 'Preferred Name', 'Relationship', 'Email', 'Phone', 'Address', 'ZIP', 'Project', 'Holiday Card', 'W9', 'Source Sheet'];
    const lines = [
      header.join(','),
      ...rows.map((r) =>
        [r.name, r.preferredName, r.relationship, r.email, r.phone, r.address, r.zipCode, r.project, r.holidayCard, r.w9Ref, r.sourceSheet]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Master Data Center</h2>
          <p className="text-xs text-slate-500">
            Complete source-traceable directory across {allContacts.length.toLocaleString()} master contact records from RG Enterprise Master CRM.xlsx.
          </p>
        </div>
        <button
          onClick={() => exportCsv(filteredContacts, 'rg-master-contacts.csv')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Export CSV
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-2">
        {(
          [
            ['contacts', `Master Contacts (${allContacts.length})`],
            ['mailing', `Mailing Lists (${mailingRecords.length})`],
            ['w9', `Contractor W-9 (${w9Records.length})`],
            ['archive', 'Source Data Archive'],
            ['quality', 'Data Quality Center'],
          ] as [TabKey, string][]
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              tab === k ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'contacts' && (
        <Card>
          <div className="flex flex-col sm:flex-row gap-2 mb-3">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, email, project, relationship..."
              className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
            />
            <select
              value={relFilter}
              onChange={(e) => {
                setRelFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs bg-white"
            >
              {relationships.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                  <th className="px-3 py-2">Contact Name</th>
                  <th className="px-3 py-2">Relationship</th>
                  <th className="px-3 py-2">Email</th>
                  <th className="px-3 py-2">Phone</th>
                  <th className="px-3 py-2">Project</th>
                  <th className="px-3 py-2">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pagedContacts.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedContact(c)}
                    className="hover:bg-slate-50 cursor-pointer"
                  >
                    <td className="px-3 py-2 font-semibold text-slate-900">
                      {c.name}
                      {c.preferredName && c.preferredName !== c.name && (
                        <span className="ml-1 text-[11px] font-normal text-slate-400">({c.preferredName})</span>
                      )}
                    </td>
                    <td className="px-3 py-2"><Badge variant="slate">{c.relationship}</Badge></td>
                    <td className="px-3 py-2 text-slate-600">{c.email || '—'}</td>
                    <td className="px-3 py-2 text-slate-600">{c.phone || '—'}</td>
                    <td className="px-3 py-2 text-slate-600">{c.project || '—'}</td>
                    <td className="px-3 py-2 text-[11px] text-slate-500">{c.sourceSheet}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
            <span>
              Showing {pagedContacts.length} of {filteredContacts.length} contacts (Page {page} of {totalPages})
            </span>
            <div className="flex gap-1.5">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded border border-slate-200 px-2.5 py-1 disabled:opacity-40 cursor-pointer"
              >
                Prev
              </button>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded border border-slate-200 px-2.5 py-1 disabled:opacity-40 cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </Card>
      )}

      {tab === 'mailing' && (
        <Card>
          <CardHeader title="Holiday & Mailing List Preferences" subtitle="Exact source values preserved (Digital - English, Physical - English, Physical - Spanish)" className="mb-3" />
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">Holiday Card?</th>
                  <th className="px-3 py-2">Thanksgiving</th>
                  <th className="px-3 py-2">Mailing Address</th>
                  <th className="px-3 py-2">ZIP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {mailingRecords.slice(0, 50).map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/60">
                    <td className="px-3 py-2 font-semibold text-slate-900">{c.name}</td>
                    <td className="px-3 py-2"><Badge variant="indigo">{c.holidayCard || '—'}</Badge></td>
                    <td className="px-3 py-2 text-slate-600">{c.thanksgivingCard || '—'}</td>
                    <td className="px-3 py-2 text-slate-600">{c.address || <span className="text-amber-600">Missing Address</span>}</td>
                    <td className="px-3 py-2 text-slate-600">{c.zipCode || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'w9' && (
        <Card>
          <CardHeader title="Contractor & W-9 Documentation" subtitle="Only verified references are marked Available" className="mb-3" />
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                  <th className="px-3 py-2">Contractor</th>
                  <th className="px-3 py-2">Relationship</th>
                  <th className="px-3 py-2">W-9 Status</th>
                  <th className="px-3 py-2">Reference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {w9Records.slice(0, 50).map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/60">
                    <td className="px-3 py-2 font-semibold text-slate-900">{c.name}</td>
                    <td className="px-3 py-2 text-slate-600">{c.relationship}</td>
                    <td className="px-3 py-2">
                      <Badge variant={c.w9Ref ? 'emerald' : 'amber'}>
                        {c.w9Ref ? 'W-9 Available' : 'W-9 Missing'}
                      </Badge>
                    </td>
                    <td className="px-3 py-2 text-slate-600 truncate max-w-xs">{c.w9Ref || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'archive' && (
        <Card>
          <CardHeader title="Source Data Archive (18 Worksheets)" subtitle="Read-only inventory of original workbook sheets" className="mb-3" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
            {Object.entries(sheets).map(([name, rows]) => (
              <div key={name} className="rounded-lg border border-slate-200 p-3 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-900">{name}</div>
                  <div className="text-[11px] text-slate-500">Source: RG_Enterprise_Master_CRM.xlsx</div>
                </div>
                <Badge variant="slate">{rows.length} rows</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'quality' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="p-4">
            <div className="text-xs text-slate-500">Contacts Missing Email</div>
            <div className="text-2xl font-bold text-amber-600 mt-1">{qualityStats.missingEmail}</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs text-slate-500">Contacts Missing Mailing Address</div>
            <div className="text-2xl font-bold text-amber-600 mt-1">{qualityStats.missingAddress}</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs text-slate-500">Duplicate Email Candidates</div>
            <div className="text-2xl font-bold text-rose-600 mt-1">{qualityStats.duplicateEmails}</div>
          </Card>
        </div>
      )}

      {selectedContact && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/30">
          <div className="w-full max-w-md bg-white h-full shadow-xl p-5 overflow-y-auto space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-semibold text-slate-900">{selectedContact.name}</h3>
                <div className="text-xs text-slate-500">{selectedContact.relationship} • {selectedContact.sourceSheet}</div>
              </div>
              <button onClick={() => setSelectedContact(null)} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <div><strong>Email:</strong> {selectedContact.email || '—'}</div>
              <div><strong>2nd Email:</strong> {selectedContact.secondaryEmail || '—'}</div>
              <div><strong>Phone:</strong> {selectedContact.phone || '—'}</div>
              <div><strong>2nd Phone:</strong> {selectedContact.secondaryPhone || '—'}</div>
              <div><strong>Address:</strong> {selectedContact.address || '—'} {selectedContact.zipCode}</div>
              <div><strong>Project:</strong> {selectedContact.project || '—'}</div>
              <div><strong>Holiday Card:</strong> {selectedContact.holidayCard || '—'}</div>
              <div><strong>Thanksgiving Card:</strong> {selectedContact.thanksgivingCard || '—'}</div>
              <div><strong>W-9 Reference:</strong> {selectedContact.w9Ref || '—'}</div>
              <div><strong>Original Page ID:</strong> <span className="font-mono">{selectedContact.pageId || '—'}</span></div>
              <div><strong>Source Row:</strong> #{selectedContact.sourceRow}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
