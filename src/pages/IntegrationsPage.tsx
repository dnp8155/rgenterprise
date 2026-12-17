import { CheckCircle2, Clock } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Card, CardHeader } from '../components/ui/Card';

const PLANNED_STACK = [
  {
    name: 'WordPress',
    purposes: ['Existing website', 'Portal display', 'Website hosting environment'],
    status: 'Available / Connection Pending',
  },
  {
    name: 'Hostinger',
    purposes: ['Existing hosting', 'Domain and DNS management'],
    status: 'Access to Confirm',
  },
  {
    name: 'Supabase',
    purposes: ['Customer records', 'User permissions', 'Private files', 'Backend processing', 'Platform connections'],
    status: 'Initial Setup Completed / Backend Pending',
  },
  {
    name: 'Notion',
    purposes: ['CRM', 'Projects', 'Customers', 'Appointments', 'Service requests'],
    status: 'Integration Pending',
  },
  {
    name: 'Resend',
    purposes: ['Invitations', 'Password reset emails', 'Email notifications', 'Customer updates'],
    status: 'Setup / Integration Pending',
  },
  {
    name: 'GitHub',
    purposes: ['Source code storage', 'Version management'],
    status: 'To Confirm',
  },
  {
    name: 'GitHub Desktop',
    purposes: ['Local source code management'],
    status: 'To Confirm',
  },
  {
    name: 'VS Code',
    purposes: ['Code development and maintenance'],
    status: 'Development Tool',
  },
  {
    name: 'Bitwarden',
    purposes: ['Secure password and private key management'],
    status: 'To Confirm',
  },
];

const AVAILABLE_COMPLETED = [
  'Existing WordPress website',
  'Existing portal design',
  'Initial Supabase project setup',
];

const PENDING_ITEMS = [
  'Backend development',
  'Database development',
  'Login and security',
  'User permissions',
  'Private document storage',
  'Notion integration',
  'Resend integration',
  'WordPress integration',
  'Testing',
  'Production setup',
  'Final approval and launch',
];

const OPTIONAL_SERVICES = [
  'Stripe',
  'Google Drive / Dropbox',
  'Property data service',
  'Twilio',
  'Cloudflare Stream',
  'Sentry',
  'AI chatbot',
  'Advanced booking',
];

export function IntegrationsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Integrations & Implementation Status</h2>
        <p className="text-xs text-slate-500">
          Planned technology stack and implementation roadmap for RG ENTERPRISE. No live APIs are connected in this Phase 1 demo.
        </p>
      </div>

      {/* Planned Technology Stack */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">Planned Technology Stack</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLANNED_STACK.map((item) => (
            <div key={item.name} className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold text-slate-900">{item.name}</h4>
                  <Badge variant={item.status.includes('Completed') || item.status.includes('Available') ? 'blue' : item.status === 'Development Tool' ? 'slate' : 'amber'}>
                    {item.status}
                  </Badge>
                </div>
                <ul className="mt-3 space-y-1 text-xs text-slate-600 list-disc list-inside">
                  {item.purposes.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-slate-100 pt-2.5 text-[11px] text-slate-400">
                Demo Mode — No external connection active
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Current and Future Implementation Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card>
          <CardHeader title="Available / Completed" subtitle="Existing foundation & Phase 1 assets" className="mb-3" />
          <ul className="space-y-2 text-xs text-slate-700">
            {AVAILABLE_COMPLETED.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader title="Pending Implementation" subtitle="Scheduled for backend & production phases" className="mb-3" />
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
            {PENDING_ITEMS.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Optional Services — Do Not Implement */}
      <Card className="border-slate-200 bg-slate-50/60">
        <CardHeader
          title="Optional Services — Do Not Implement"
          subtitle="Subject to future scope confirmation; not included in current phase."
          className="mb-4"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {OPTIONAL_SERVICES.map((svc) => (
            <div key={svc} className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-xs font-semibold text-slate-800">{svc}</div>
              <div className="mt-1.5">
                <Badge variant="outline">Optional — Requires Scope Confirmation</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
