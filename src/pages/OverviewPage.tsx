import { useState } from 'react';
import {
  Users, Home, Compass, Wrench, Building2, HardHat, CheckSquare, Calendar, Receipt, CreditCard, RefreshCw, ArrowUpRight,
} from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { NavPage } from '../types/portal';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge, statusVariant, businessVariant } from '../components/ui/Badge';
import { BarChart, DonutChart } from '../components/ui/Charts';

export function OverviewPage({ onNavigate }: { onNavigate: (p: NavPage) => void }) {
  const {
    customers, properties, projects, maintenanceRequests, inquiries, contractors,
    tasks, appointments, invoices, vendorPayments, recurringServices, conversations, formatCurrency,
  } = usePortal();

  const [bizFilter, setBizFilter] = useState<'All' | 'Arcadia Design Co.' | 'CAVR' | 'RG Real Estate'>('All');
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d' | 'year'>('30d');

  const outstandingInvoices = invoices.filter((i) => !['Paid (Demo)', 'Cancelled'].includes(i.status));
  const pendingVendor = vendorPayments.filter((v) => v.status !== 'Paid');
  const activeRecurring = recurringServices.filter((r) => r.status === 'Active');

  const kpis = [
    { label: 'Total Customers', value: customers.length, icon: Users, page: 'customers' as NavPage },
    { label: 'Total Properties', value: properties.length, icon: Home, page: 'properties' as NavPage },
    { label: 'Active Design Projects', value: projects.filter((p) => p.status !== 'Completed').length, icon: Compass, page: 'arcadia' as NavPage },
    { label: 'Active Maintenance', value: maintenanceRequests.filter((m) => !['Completed', 'Closed'].includes(m.status)).length, icon: Wrench, page: 'cavr' as NavPage },
    { label: 'Real Estate Inquiries', value: inquiries.length, icon: Building2, page: 'realestate' as NavPage },
    { label: 'Active Contractors', value: contractors.filter((c) => c.status === 'Active').length, icon: HardHat, page: 'contractors' as NavPage },
    { label: 'Pending Tasks', value: tasks.filter((t) => t.status !== 'Completed').length, icon: CheckSquare, page: 'tasks' as NavPage },
    { label: 'Upcoming Appointments', value: appointments.filter((a) => a.status !== 'Cancelled' && a.status !== 'Completed').length, icon: Calendar, page: 'appointments' as NavPage },
    { label: 'Outstanding Invoices', value: formatCurrency(outstandingInvoices.reduce((a, b) => a + b.totalAmount, 0)), icon: Receipt, page: 'billing' as NavPage },
    { label: 'Pending Vendor Pay', value: formatCurrency(pendingVendor.reduce((a, b) => a + b.amount, 0)), icon: CreditCard, page: 'contractors' as NavPage },
    { label: 'Active Recurring', value: activeRecurring.length, icon: RefreshCw, page: 'cavr' as NavPage },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">RG ENTERPRISE — Executive Overview</h2>
          <p className="text-xs text-slate-500">Centralized Business Operating System across Arcadia Design Co., CAVR, and RG Real Estate.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select value={bizFilter} onChange={(e) => setBizFilter(e.target.value as typeof bizFilter)} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700">
            <option value="All">All Businesses</option>
            <option value="Arcadia Design Co.">Arcadia Design Co.</option>
            <option value="CAVR">CAVR</option>
            <option value="RG Real Estate">RG Real Estate</option>
          </select>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
            {([['7d', '7D'], ['30d', '30D'], ['90d', '90D'], ['year', 'Year']] as const).map(([k, l]) => (
              <button key={k} onClick={() => setDateRange(k)} className={`rounded-md px-2.5 py-1 text-xs font-medium ${dateRange === k ? 'bg-slate-900 text-white' : 'text-slate-600'}`}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Action Bar */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-4 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-2">Quick Actions:</span>
        {[
          ['+ Add Customer', 'customers'],
          ['+ Add Property', 'properties'],
          ['+ Design Project', 'arcadia'],
          ['+ Maintenance Request', 'cavr'],
          ['+ Delegate Task', 'tasks'],
          ['+ Create Invoice', 'billing'],
        ].map(([label, page]) => (
          <button
            key={label}
            onClick={() => onNavigate(page as NavPage)}
            className="rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors"
          >
            {label}
          </button>
        ))}
      </div>

      {/* 11 Summary KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              onClick={() => onNavigate(kpi.page)}
              className="group text-left rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-slate-300 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500 truncate">{kpi.label}</span>
                <Icon className="h-3.5 w-3.5 text-slate-400 group-hover:text-slate-700 shrink-0" />
              </div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="text-lg font-bold tracking-tight text-slate-900">{kpi.value}</span>
                <ArrowUpRight className="h-3 w-3 text-slate-300 group-hover:text-slate-600" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader title="Operations by Division" subtitle="Active records across RG ENTERPRISE" className="mb-4" />
          <BarChart
            data={[
              { label: 'Arcadia Projects', value: projects.length, color: '#4F46E5' },
              { label: 'CAVR Requests', value: maintenanceRequests.length, color: '#D97706' },
              { label: 'Recurring Svcs', value: recurringServices.length, color: '#059669' },
              { label: 'RE Inquiries', value: inquiries.length, color: '#0F172A' },
            ]}
          />
        </Card>
        <Card>
          <CardHeader title="Customer Lifecycle Distribution" subtitle="Centralized customer retention stages" className="mb-4" />
          <DonutChart
            data={[
              { label: 'Design / Renovation', value: customers.filter((c) => ['Design Client', 'Renovation Client'].includes(c.lifecycleStage)).length, color: '#4F46E5' },
              { label: 'Property Mgmt / Recurring', value: customers.filter((c) => ['Property Management Client', 'Recurring Service Customer'].includes(c.lifecycleStage)).length, color: '#D97706' },
              { label: 'Buyer / Seller / Lead', value: customers.filter((c) => ['Property Buyer/Seller', 'New Lead'].includes(c.lifecycleStage)).length, color: '#059669' },
              { label: 'Product Customer', value: customers.filter((c) => c.lifecycleStage === 'Product Customer').length, color: '#0F172A' },
            ]}
          />
        </Card>
      </div>

      {/* Operational Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card>
          <CardHeader title="Recent Communications" subtitle="Unified inbox activity" action={<button onClick={() => onNavigate('communications')} className="text-xs font-medium text-indigo-600 hover:underline">Open</button>} className="mb-3" />
          <div className="space-y-2">
            {conversations.slice(0, 4).map((c) => (
              <div key={c.id} className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-slate-800">{c.participantName}</div>
                  <div className="text-[11px] text-slate-500">{c.channel} • {c.routingGroup}</div>
                </div>
                <Badge variant={statusVariant(c.status)}>{c.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Pending Tasks" subtitle="Delegated operational items" action={<button onClick={() => onNavigate('tasks')} className="text-xs font-medium text-indigo-600 hover:underline">View all</button>} className="mb-3" />
          <div className="space-y-2">
            {tasks.filter((t) => t.status !== 'Completed').slice(0, 4).map((t) => (
              <div key={t.id} className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5 flex items-center justify-between text-xs">
                <div className="pr-2">
                  <div className="font-semibold text-slate-800 line-clamp-1">{t.title}</div>
                  <div className="text-[11px] text-slate-500">{t.assignedTo} • Due {t.dueDate}</div>
                </div>
                <Badge variant={statusVariant(t.priority)}>{t.priority}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Recent Invoices (Demo)" subtitle="Customer billing overview" action={<button onClick={() => onNavigate('billing')} className="text-xs font-medium text-indigo-600 hover:underline">Billing</button>} className="mb-3" />
          <div className="space-y-2">
            {invoices.slice(0, 4).map((inv) => (
              <div key={inv.id} className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-slate-800">{inv.id} — {formatCurrency(inv.totalAmount)}</div>
                  <div className="text-[11px] text-slate-500"><Badge variant={businessVariant(inv.business)}>{inv.business}</Badge></div>
                </div>
                <Badge variant={statusVariant(inv.status)}>{inv.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
