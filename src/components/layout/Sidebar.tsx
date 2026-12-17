import React from 'react';
import {
  LayoutDashboard,
  Users,
  Home,
  Compass,
  Wrench,
  Building2,
  Briefcase,
  Target,
  Handshake,
  Sparkles,
  Megaphone,
  Upload,
  CheckSquare,
  HardHat,
  ShoppingBag,
  MessageSquare,
  Receipt,
  FileText,
  Calendar,
  Settings,
  Eye,
  X,
  ShieldCheck,
  UserCog,
  ClipboardCheck,
  History,
  Database,
} from 'lucide-react';
import { NavPage } from '../../types/portal';

interface SidebarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: NavPage; label: string; icon: React.ComponentType<{ className?: string }>; section: string }[] = [
  { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard, section: 'Core' },
  { id: 'mgmt_dashboard', label: 'Management Dashboard', icon: ShieldCheck, section: 'Management Workspace' },
  { id: 'mgmt_team', label: 'Team Management', icon: UserCog, section: 'Management Workspace' },
  { id: 'mgmt_approvals', label: 'Reviews & Approvals', icon: ClipboardCheck, section: 'Management Workspace' },
  { id: 'mgmt_audit', label: 'Activity & Audit Logs', icon: History, section: 'Management Workspace' },
  { id: 'customers', label: 'Contacts & Customers', icon: Users, section: 'Core' },
  { id: 'companies', label: 'Companies', icon: Briefcase, section: 'Core' },
  { id: 'leads', label: 'Leads, BDMs & Prospects', icon: Target, section: 'Core' },
  { id: 'properties', label: 'Properties', icon: Home, section: 'Core' },
  { id: 'arcadia', label: 'Arcadia Design Co.', icon: Compass, section: 'Businesses' },
  { id: 'cavr', label: 'CAVR Operations', icon: Wrench, section: 'Businesses' },
  { id: 'cavr_connects', label: 'CAVR Connects (12 Cols)', icon: Users, section: 'Businesses' },
  { id: 'cavr_clients', label: 'CAVR Clients (7 Cols)', icon: Briefcase, section: 'Businesses' },
  { id: 'realestate', label: 'RG Real Estate', icon: Building2, section: 'Businesses' },
  { id: 'wholesale', label: 'Wholesale Deals', icon: Handshake, section: 'Businesses' },
  { id: 'staging', label: 'Property Staging', icon: Sparkles, section: 'Businesses' },
  { id: 'tasks', label: 'Projects & Tasks', icon: CheckSquare, section: 'Operations' },
  { id: 'contractors', label: 'Contractors & Vendors', icon: HardHat, section: 'Operations' },
  { id: 'products', label: 'Products & Shopping', icon: ShoppingBag, section: 'Operations' },
  { id: 'communications', label: 'Communication Center', icon: MessageSquare, section: 'Operations' },
  { id: 'marketing', label: 'Marketing & Misc', icon: Megaphone, section: 'Operations' },
  { id: 'billing', label: 'Billing & Invoices', icon: Receipt, section: 'Finance & Files' },
  { id: 'documents', label: 'Documents & Files', icon: FileText, section: 'Finance & Files' },
  { id: 'appointments', label: 'Appointments & Scheduling', icon: Calendar, section: 'Finance & Files' },
  { id: 'data_import', label: 'Data Import (18 Sheets)', icon: Upload, section: 'System' },
  { id: 'master_data', label: 'Master Data Center', icon: Database, section: 'System' },
  { id: 'integrations', label: 'Integrations & Settings', icon: Settings, section: 'System' },
];

export function Sidebar({ activePage, onNavigate, mobileOpen, onCloseMobile }: SidebarProps) {
  const sections = ['Core', 'Management Workspace', 'Businesses', 'Operations', 'Finance & Files', 'System'];

  const navContent = (
    <div className="flex h-full flex-col bg-white border-r border-slate-200/90">
      <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold tracking-tight text-white">
            RG
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-slate-900">RG ENTERPRISE</div>
            <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Business OS • MVP</div>
          </div>
        </div>
        <button onClick={onCloseMobile} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden" aria-label="Close navigation">
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {sections.map((section) => {
          const items = NAV_ITEMS.filter((i) => i.section === section);
          return (
            <div key={section}>
              <div className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">{section}</div>
              <div className="space-y-0.5">
                {items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        onCloseMobile();
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        isActive ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <Icon className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-slate-100 p-3 space-y-2">
        <button
          onClick={() => {
            onNavigate('customer_preview');
            onCloseMobile();
          }}
          className={`flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
            activePage === 'customer_preview'
              ? 'border-indigo-600 bg-indigo-600 text-white'
              : 'border-indigo-200 bg-indigo-50/70 text-indigo-700 hover:bg-indigo-100'
          }`}
        >
          <Eye className="h-3.5 w-3.5" /> Customer Portal Preview
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">{navContent}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-slate-900/40" onClick={onCloseMobile} />
          <aside className="fixed inset-y-0 left-0 z-50 w-64">{navContent}</aside>
        </div>
      )}
    </>
  );
}
