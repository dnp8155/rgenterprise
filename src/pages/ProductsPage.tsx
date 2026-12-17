import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { Badge, statusVariant } from '../components/ui/Badge';
import { DataTable, Column } from '../components/ui/DataTable';
import { ProductOrder } from '../types/portal';
import { useToast } from '../components/ui/Toast';

export function ProductsPage() {
  const { products, productOrders, customers, properties, formatCurrency } = usePortal();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'showcase' | 'orders'>('showcase');

  const orderCols: Column<ProductOrder>[] = [
    { key: 'id', header: 'Order ID', render: (o) => <span className="font-mono text-[11px]">{o.id}</span> },
    { key: 'customer', header: 'Customer', render: (o) => <span className="font-semibold">{customers.find((c) => c.id === o.customerId)?.name}</span> },
    { key: 'property', header: 'Property', render: (o) => <span>{properties.find((p) => p.id === o.propertyId)?.name}</span> },
    { key: 'product', header: 'Product', render: (o) => <span>{products.find((p) => p.id === o.productId)?.name} (x{o.quantity})</span> },
    { key: 'delivery', header: 'Delivery', render: (o) => <Badge variant={statusVariant(o.deliveryStatus)}>{o.deliveryStatus}</Badge> },
    { key: 'install', header: 'Installation', render: (o) => <Badge variant={statusVariant(o.installationStatus)}>{o.installationStatus}</Badge> },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Products, Furniture & Affiliate Showcase</h2>
        <p className="text-xs text-slate-500">Public-facing curated product showcase with demo affiliate links, separate from customer-specific orders.</p>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-200">
        <button onClick={() => setTab('showcase')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'showcase' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>
          Public Product Showcase ({products.length})
        </button>
        <button onClick={() => setTab('orders')} className={`px-4 py-2 text-xs font-semibold border-b-2 ${tab === 'orders' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>
          Customer Orders & Installations ({productOrders.length})
        </button>
      </div>

      {tab === 'showcase' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((p) => (
            <div key={p.id} className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="indigo">{p.category}</Badge>
                  <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
                </div>
                <h3 className="mt-2 text-sm font-semibold text-slate-900">{p.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{p.brand} • {properties.find((pr) => pr.id === p.propertyId)?.name}</p>
                <p className="text-xs text-slate-600 mt-2">{p.description}</p>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-sm font-bold text-slate-900">{formatCurrency(p.price)}</span>
                <button
                  onClick={() => showToast(`Opened demo affiliate link for ${p.name}`, 'info')}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-slate-800"
                >
                  Affiliate Link (Demo) <ExternalLink className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <DataTable data={productOrders} columns={orderCols} keyExtractor={(o) => o.id} />
      )}
    </div>
  );
}
