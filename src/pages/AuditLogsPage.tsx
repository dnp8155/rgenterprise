import { useState } from 'react';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  module: string;
  action: string;
  target: string;
  details: string;
}

const AUDIT_LOGS: AuditEntry[] = [
  {
    id: 'LOG-001',
    timestamp: '2026-12-16 14:22:10',
    actor: 'System Import',
    module: 'Data Import',
    action: 'Workbook Extracted',
    target: 'RG_Enterprise_Master_CRM.xlsx',
    details: 'Extracted 18 sheets into CRM data store (22 BDMs, 11 Wholesale Deals, 42 Staging, 206 Prospects).',
  },
  {
    id: 'LOG-002',
    timestamp: '2026-12-16 11:05:43',
    actor: 'Raul',
    module: 'Approvals',
    action: 'Approved',
    target: 'APR-103',
    details: 'Approved Trade Account Application & Initial Fixtures Order.',
  },
  {
    id: 'LOG-003',
    timestamp: '2026-12-15 17:40:12',
    actor: 'Agustin',
    module: 'CAVR Operations',
    action: 'Vendor Quote Uploaded',
    target: 'APR-102',
    details: 'Submitted HVAC & Fireplace Maintenance Contractor Quote for management review.',
  },
];

export function AuditLogsPage() {
  const [search, setSearch] = useState('');
  const filtered = AUDIT_LOGS.filter(
    (l) =>
      l.actor.toLowerCase().includes(search.toLowerCase()) ||
      l.module.toLowerCase().includes(search.toLowerCase()) ||
      l.target.toLowerCase().includes(search.toLowerCase()) ||
      l.details.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Activity & Audit Logs</h2>
          <p className="text-xs text-slate-500">
            Immutable chronological record of system changes, approvals, assignments, and data imports.
          </p>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter audit logs..."
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
        />
      </div>

      <Card>
        <CardHeader title="System Audit Trail" subtitle="Read-only permanent log" className="mb-3" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                <th className="px-3 py-2">Timestamp</th>
                <th className="px-3 py-2">Actor</th>
                <th className="px-3 py-2">Module</th>
                <th className="px-3 py-2">Action</th>
                <th className="px-3 py-2">Target & Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50/60">
                  <td className="px-3 py-2 font-mono text-[11px] text-slate-500">{l.timestamp}</td>
                  <td className="px-3 py-2 font-semibold text-slate-900">{l.actor}</td>
                  <td className="px-3 py-2"><Badge variant="slate">{l.module}</Badge></td>
                  <td className="px-3 py-2 font-medium text-indigo-700">{l.action}</td>
                  <td className="px-3 py-2 text-slate-600">
                    <span className="font-medium text-slate-900">{l.target}</span> — {l.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
