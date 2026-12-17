import { Menu, Search } from 'lucide-react';
import { NavPage } from '../../types/portal';
import { usePortal } from '../../store/portalStore';

interface TopbarProps {
  activePage: NavPage;
  onOpenMobile: () => void;
  globalSearch: string;
  onGlobalSearch: (val: string) => void;
}

const PAGE_TITLES: Record<NavPage, string> = {
  overview: 'Executive Overview',
  customers: 'Contacts & Customers — Central CRM',
  companies: 'Companies & Organizations',
  leads: 'Leads, BDMs & Prospects',
  properties: 'Properties — Digital Twin',
  arcadia: 'Arcadia Design Co.',
  cavr: 'CAVR Operations',
  realestate: 'RG Real Estate',
  wholesale: 'Wholesale Deals',
  staging: 'Property Staging',
  tasks: 'Projects & Tasks',
  contractors: 'Contractors & Vendors',
  products: 'Products & Shopping',
  communications: 'Communication Center',
  marketing: 'Marketing & Misc Opportunities',
  billing: 'Billing & Invoices',
  documents: 'Documents & Files',
  appointments: 'Appointments & Scheduling',
  data_import: 'Master CRM Workbook Import (18 Sheets)',
  integrations: 'Integrations & System Settings',
  customer_preview: 'Customer-Facing Portal Preview',
  settings: 'System Settings',
  mgmt_dashboard: 'Management Dashboard',
  mgmt_team: 'Team Management',
  mgmt_approvals: 'Reviews & Approvals',
  mgmt_audit: 'Activity & Audit Logs',
  master_data: 'Master Data Center',
  cavr_connects: 'CAVR Connects (All 12 Columns)',
  cavr_clients: 'CAVR Clients (All 7 Columns)',
};

export function Topbar({ activePage, onOpenMobile, globalSearch, onGlobalSearch }: TopbarProps) {
  const { operatingRole, setOperatingRole } = usePortal();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/90 bg-white/95 backdrop-blur px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onOpenMobile} className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden" aria-label="Open menu">
          <Menu className="h-4 w-4" />
        </button>
        <h1 className="text-sm sm:text-base font-semibold text-slate-900">{PAGE_TITLES[activePage]}</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => onGlobalSearch(e.target.value)}
            placeholder="Quick filter..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50/70 py-1.5 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={operatingRole}
          onChange={(e) => setOperatingRole(e.target.value as typeof operatingRole)}
          className="hidden sm:block max-w-[210px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-medium text-slate-700 focus:outline-none"
          title="Illustrative Operating Perspective (No enforced auth)"
        >
          <option value="Role A: Operations / System Manager">Role A: Operations / System Manager</option>
          <option value="Role B: Client-Facing Operations">Role B: Client-Facing Operations</option>
        </select>
      </div>
    </header>
  );
}
