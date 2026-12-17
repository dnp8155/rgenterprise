import { useState } from 'react';
import { usePortal } from '../store/portalStore';
import { Lead, BdmContact, Prospect } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, businessVariant, statusVariant } from '../components/ui/Badge';
import { useToast } from '../components/ui/Toast';

export function LeadsPage() {
  const { leads, setLeads, bdms, prospects, formatCurrency } = usePortal();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'leads' | 'bdms' | 'prospects'>('leads');

  const leadCols: Column<Lead>[] = [
    { key: 'id', header: 'ID', render: (l) => <span className="font-mono text-[11px] text-slate-500">{l.id}</span> },
    { key: 'title', header: 'Lead', render: (l) => <div><div className="font-semibold text-slate-900">{l.title}</div><div className="text-[11px] text-slate-500">{l.person} • {l.company}</div></div> },
    { key: 'dept', header: 'Department', render: (l) => <Badge variant={businessVariant(l.department)}>{l.department}</Badge> },
    { key: 'val', header: 'Est. Value', render: (l) => <span className="font-semibold">{formatCurrency(l.expectedValue)}</span> },
    {
      key: 'stage',
      header: 'Stage',
      render: (l) => (
        <select
          value={l.stage}
          onChange={(e) => {
            const val = e.target.value as Lead['stage'];
            setLeads((prev) => prev.map((x) => (x.id === l.id ? { ...x, stage: val } : x)));
            showToast(`Lead ${l.id} → ${val}`);
          }}
          className="rounded border border-slate-200 bg-white px-2 py-1 text-xs"
        >
          {['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'].map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      ),
    },
  ];

  const bdmCols: Column<BdmContact>[] = [
    { key: 'id', header: 'ID', render: (b) => <span className="font-mono text-[11px] text-slate-500">{b.id}</span> },
    { key: 'name', header: 'BDM', render: (b) => <div><div className="font-semibold text-slate-900">{b.name}</div><div className="text-[11px] text-slate-500">{b.title} • {b.company}</div></div> },
    { key: 'loc', header: 'Location', render: (b) => <span>{b.city}, {b.state}</span> },
    { key: 'status', header: 'Legacy Code', render: (b) => <Badge variant="amber">Code: {b.status}</Badge> },
    { key: 'notes', header: 'Notes', render: (b) => <span className="text-slate-500">{b.notes}</span> },
  ];

  const prospectCols: Column<Prospect>[] = [
    { key: 'id', header: 'ID', render: (p) => <span className="font-mono text-[11px] text-slate-500">{p.id}</span> },
    { key: 'name', header: 'Team / Agent', render: (p) => <div><div className="font-semibold text-slate-900">{p.teamOrAgentName}</div><div className="text-[11px] text-slate-500">{p.company}</div></div> },
    { key: 'listings', header: 'Listings', render: (p) => <span className="font-medium">{p.listingsCount}</span> },
    { key: 'vol', header: 'Volume (Demo)', render: (p) => <span className="font-semibold">{formatCurrency(p.transactionVolume)}</span> },
    { key: 'status', header: 'Status', render: (p) => <Badge variant={statusVariant(p.followUpStatus)}>{p.followUpStatus}</Badge> },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Leads, BDMs & Prospects</h2>
        <p className="text-xs text-slate-500">Centralized lead pipeline, Business Development Managers (preserving C/M/R codes), and real estate prospects.</p>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-200">
        <button onClick={() => setTab('leads')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'leads' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>Leads ({leads.length})</button>
        <button onClick={() => setTab('bdms')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'bdms' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>BDMs ({bdms.length})</button>
        <button onClick={() => setTab('prospects')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'prospects' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>Prospects ({prospects.length})</button>
      </div>

      {tab === 'leads' && <DataTable data={leads} columns={leadCols} keyExtractor={(l) => l.id} />}
      {tab === 'bdms' && <DataTable data={bdms} columns={bdmCols} keyExtractor={(b) => b.id} />}
      {tab === 'prospects' && <DataTable data={prospects} columns={prospectCols} keyExtractor={(p) => p.id} />}
    </div>
  );
}
