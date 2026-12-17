import { useState } from 'react';
import { usePortal } from '../store/portalStore';
import { StagingJob } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, statusVariant } from '../components/ui/Badge';
import { useToast } from '../components/ui/Toast';

export function StagingPage() {
  const { stagingJobs, setStagingJobs, formatCurrency } = usePortal();
  const { showToast } = useToast();
  const [filter, setFilter] = useState('All');

  const filtered = stagingJobs.filter((s) => {
    if (filter === 'Needs Staging') return s.stagingStatus === 'Needs Staging';
    if (filter === 'Photos Required') return s.photosRequired;
    if (filter === 'Items to Remove') return s.itemRemovalRequired;
    return true;
  });

  const cols: Column<StagingJob>[] = [
    { key: 'id', header: 'ID', render: (s) => <span className="font-mono text-[11px] text-slate-500">{s.id}</span> },
    { key: 'prop', header: 'Property', render: (s) => <div><div className="font-semibold text-slate-900">{s.propertyName}</div><div className="text-[11px] text-slate-500">{s.propertyAddress}</div></div> },
    { key: 'agent', header: 'Agent & Source', render: (s) => <div><div>{s.agentName}</div><div className="text-[11px] text-slate-400">{s.magazineSource} • DOM {s.dom}d</div></div> },
    { key: 'price', header: 'Price', render: (s) => <span className="font-semibold">{formatCurrency(s.price)}</span> },
    {
      key: 'status',
      header: 'Staging Status',
      render: (s) => (
        <select
          value={s.stagingStatus}
          onChange={(e) => {
            const val = e.target.value as StagingJob['stagingStatus'];
            setStagingJobs((prev) => prev.map((x) => (x.id === s.id ? { ...x, stagingStatus: val } : x)));
            showToast(`Staging ${s.id} → ${val}`);
          }}
          className="rounded border border-slate-200 bg-white px-2 py-1 text-xs"
        >
          {['Needs Staging', 'Staging Scheduled', 'Staging Completed'].map((st) => <option key={st} value={st}>{st}</option>)}
        </select>
      ),
    },
    { key: 'flags', header: 'Flags', render: (s) => <div className="flex gap-1">{s.photosRequired && <Badge variant="amber">Photos</Badge>}{s.itemRemovalRequired && <Badge variant="rose">Remove Items</Badge>}</div> },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Property Staging Management</h2>
        <p className="text-xs text-slate-500">Mapped from the Need Staging sheet: magazine sources, DOM, item removal, and photography status.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {['All', 'Needs Staging', 'Photos Required', 'Items to Remove'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${filter === f ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'}`}>{f}</button>
        ))}
      </div>
      <DataTable data={filtered} columns={cols} keyExtractor={(s) => s.id} />
    </div>
  );
}
