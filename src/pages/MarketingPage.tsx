import { useState } from 'react';
import { usePortal } from '../store/portalStore';
import { Campaign, MiscOpportunity } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, statusVariant } from '../components/ui/Badge';

export function MarketingPage() {
  const { campaigns, miscOpportunities, formatCurrency } = usePortal();
  const [tab, setTab] = useState<'campaigns' | 'misc'>('campaigns');

  const campCols: Column<Campaign>[] = [
    { key: 'id', header: 'ID', render: (c) => <span className="font-mono text-[11px] text-slate-500">{c.id}</span> },
    { key: 'title', header: 'Campaign', render: (c) => <div><div className="font-semibold text-slate-900">{c.title}</div><div className="text-[11px] text-slate-500">{c.type} • {c.year}</div></div> },
    { key: 'recipients', header: 'Recipients', render: (c) => <span className="font-medium">{c.recipientCount}</span> },
    { key: 'date', header: 'Scheduled', render: (c) => <span className="text-slate-500">{c.scheduledDate}</span> },
    { key: 'status', header: 'Status', render: (c) => <Badge variant={statusVariant(c.status)}>{c.status}</Badge> },
  ];

  const miscCols: Column<MiscOpportunity>[] = [
    { key: 'id', header: 'ID', render: (m) => <span className="font-mono text-[11px] text-slate-500">{m.id}</span> },
    { key: 'name', header: 'Opportunity', render: (m) => <div><div className="font-semibold text-slate-900">{m.name}</div><div className="text-[11px] text-slate-500">{m.category} • {m.contactName}</div></div> },
    { key: 'dept', header: 'Department', render: (m) => <Badge variant="indigo">{m.department}</Badge> },
    { key: 'val', header: 'Potential Value', render: (m) => <span className="font-semibold">{formatCurrency(m.potentialValue)}</span> },
    { key: 'status', header: 'Status', render: (m) => <Badge variant={statusVariant(m.status)}>{m.status}</Badge> },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Marketing Campaigns & Misc Opportunities</h2>
        <p className="text-xs text-slate-500">2024/2025 Mailing Lists, Holiday/Thanksgiving cards, and Misc. review queue (no automated sending).</p>
      </div>
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button onClick={() => setTab('campaigns')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'campaigns' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>Campaigns & Mailing Lists ({campaigns.length})</button>
        <button onClick={() => setTab('misc')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'misc' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>Misc. Opportunities ({miscOpportunities.length})</button>
      </div>
      {tab === 'campaigns' ? <DataTable data={campaigns} columns={campCols} keyExtractor={(c) => c.id} /> : <DataTable data={miscOpportunities} columns={miscCols} keyExtractor={(m) => m.id} />}
    </div>
  );
}
