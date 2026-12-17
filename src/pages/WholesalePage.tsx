import { useState } from 'react';
import { usePortal } from '../store/portalStore';
import { WholesaleDeal } from '../types/portal';
import { DataTable, Column } from '../components/ui/DataTable';
import { Badge, statusVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';

export function WholesalePage() {
  const { wholesaleDeals, formatCurrency } = usePortal();
  const [selected, setSelected] = useState<WholesaleDeal | null>(null);

  const cols: Column<WholesaleDeal>[] = [
    { key: 'id', header: 'ID', render: (d) => <span className="font-mono text-[11px] text-slate-500">{d.id}</span> },
    { key: 'title', header: 'Deal', render: (d) => <div><div className="font-semibold text-slate-900">{d.title}</div><div className="text-[11px] text-slate-500">{d.propertyAddress}</div></div> },
    { key: 'asking', header: 'Asking Price', render: (d) => <span className="font-medium">{formatCurrency(d.askingPrice)}</span> },
    { key: 'spread', header: 'Expected Spread', render: (d) => <span className="font-bold text-emerald-700">{formatCurrency(d.expectedSpread)}</span> },
    { key: 'stage', header: 'Stage', render: (d) => <Badge variant={statusVariant(d.stage)}>{d.stage}</Badge> },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Wholesale Deals</h2>
        <p className="text-xs text-slate-500">Off-market wholesale deals with shared-with contacts and preserved price update history.</p>
      </div>
      <DataTable data={wholesaleDeals} columns={cols} keyExtractor={(d) => d.id} onRowClick={(d) => setSelected(d)} />
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title || ''} subtitle={selected?.propertyAddress}>
        {selected && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-3 gap-3 rounded-lg bg-slate-50 p-3">
              <div><div className="text-slate-400">Purchase</div><div className="font-semibold">{formatCurrency(selected.purchasePrice)}</div></div>
              <div><div className="text-slate-400">Asking</div><div className="font-semibold">{formatCurrency(selected.askingPrice)}</div></div>
              <div><div className="text-slate-400">Spread</div><div className="font-bold text-emerald-700">{formatCurrency(selected.expectedSpread)}</div></div>
            </div>
            <div>
              <div className="font-semibold text-slate-900 mb-1">Shared With</div>
              <div className="flex flex-wrap gap-1.5">{selected.sharedWith.map((s) => <Badge key={s} variant="indigo">{s}</Badge>)}</div>
            </div>
            <div>
              <div className="font-semibold text-slate-900 mb-1">Price History</div>
              <div className="space-y-1.5">{selected.priceHistory.map((p, i) => <div key={i} className="rounded border border-slate-200 p-2 flex justify-between"><span>{p.date} — {p.note}</span><span className="font-semibold">{formatCurrency(p.askingPrice)}</span></div>)}</div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
