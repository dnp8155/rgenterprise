import { useState } from 'react';
import { PortalProvider } from './store/portalStore';
import { ToastProvider } from './components/ui/Toast';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { NavPage } from './types/portal';
import { OverviewPage } from './pages/OverviewPage';
import { CustomersPage } from './pages/CustomersPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { LeadsPage } from './pages/LeadsPage';
import { PropertiesPage } from './pages/PropertiesPage';
import { ArcadiaPage } from './pages/ArcadiaPage';
import { CavrPage } from './pages/CavrPage';
import { RealEstatePage } from './pages/RealEstatePage';
import { WholesalePage } from './pages/WholesalePage';
import { StagingPage } from './pages/StagingPage';
import { TasksPage } from './pages/TasksPage';
import { ContractorsPage } from './pages/ContractorsPage';
import { ProductsPage } from './pages/ProductsPage';
import { CommunicationPage } from './pages/CommunicationPage';
import { MarketingPage } from './pages/MarketingPage';
import { BillingPage } from './pages/BillingPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { DataImportPage } from './pages/DataImportPage';
import { IntegrationsPage } from './pages/IntegrationsPage';
import { CustomerPortalPreview } from './pages/CustomerPortalPreview';
import { SettingsPage } from './pages/SettingsPage';
import { ManagementDashboardPage } from './pages/ManagementDashboardPage';
import { TeamManagementPage } from './pages/TeamManagementPage';
import { ApprovalsPage } from './pages/ApprovalsPage';
import { AuditLogsPage } from './pages/AuditLogsPage';
import { MasterDataCenterPage } from './pages/MasterDataCenterPage';
import { CavrConnectsPage } from './pages/CavrConnectsPage';
import { CavrClientsPage } from './pages/CavrClientsPage';

function PortalShell() {
  const [activePage, setActivePage] = useState<NavPage>('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  const handleNavigate = (page: NavPage) => {
    setActivePage(page);
    setGlobalSearch('');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="lg:pl-64 flex flex-col min-h-screen">
        <Topbar
          activePage={activePage}
          onOpenMobile={() => setMobileOpen(true)}
          globalSearch={globalSearch}
          onGlobalSearch={setGlobalSearch}
        />

        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          {activePage === 'overview' && <OverviewPage onNavigate={handleNavigate} />}
          {activePage === 'customers' && <CustomersPage globalSearch={globalSearch} />}
          {activePage === 'companies' && <CompaniesPage />}
          {activePage === 'leads' && <LeadsPage />}
          {activePage === 'properties' && <PropertiesPage globalSearch={globalSearch} />}
          {activePage === 'arcadia' && <ArcadiaPage globalSearch={globalSearch} />}
          {activePage === 'cavr' && <CavrPage globalSearch={globalSearch} />}
          {activePage === 'realestate' && <RealEstatePage globalSearch={globalSearch} />}
          {activePage === 'wholesale' && <WholesalePage />}
          {activePage === 'staging' && <StagingPage />}
          {activePage === 'tasks' && <TasksPage globalSearch={globalSearch} />}
          {activePage === 'contractors' && <ContractorsPage />}
          {activePage === 'products' && <ProductsPage />}
          {activePage === 'communications' && <CommunicationPage />}
          {activePage === 'marketing' && <MarketingPage />}
          {activePage === 'billing' && <BillingPage />}
          {activePage === 'documents' && <DocumentsPage globalSearch={globalSearch} />}
          {activePage === 'appointments' && <AppointmentsPage />}
          {activePage === 'data_import' && <DataImportPage />}
          {activePage === 'integrations' && <IntegrationsPage />}
          {activePage === 'customer_preview' && <CustomerPortalPreview />}
          {activePage === 'settings' && <SettingsPage />}
          {activePage === 'mgmt_dashboard' && <ManagementDashboardPage onNavigate={handleNavigate} />}
          {activePage === 'mgmt_team' && <TeamManagementPage />}
          {activePage === 'mgmt_approvals' && <ApprovalsPage />}
          {activePage === 'mgmt_audit' && <AuditLogsPage />}
          {activePage === 'master_data' && <MasterDataCenterPage />}
          {activePage === 'cavr_connects' && <CavrConnectsPage />}
          {activePage === 'cavr_clients' && <CavrClientsPage />}
        </main>
      </div>
    </div>
  );
}

export function App() {
  return (
    <PortalProvider>
      <ToastProvider>
        <PortalShell />
      </ToastProvider>
    </PortalProvider>
  );
}

export default App;
