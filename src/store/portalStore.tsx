import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Customer,
  CentralProperty,
  DesignProject,
  MaintenanceRequest,
  RecurringService,
  Contractor,
  VendorPayment,
  TaskItem,
  Conversation,
  CustomerInvoice,
  ProductItem,
  ProductOrder,
  PropertyInquiry,
  PortalDocument,
  Appointment,
  PortalSettings,
  Company,
  Lead,
  BdmContact,
  Prospect,
  WholesaleDeal,
  StagingJob,
  Campaign,
  MiscOpportunity,
} from '../types/portal';
import {
  INITIAL_CUSTOMERS,
  INITIAL_PROPERTIES,
  INITIAL_PROJECTS,
  INITIAL_MAINTENANCE,
  INITIAL_RECURRING,
  INITIAL_CONTRACTORS,
  INITIAL_VENDOR_PAYMENTS,
  INITIAL_TASKS,
  INITIAL_CONVERSATIONS,
  INITIAL_INVOICES,
  INITIAL_PRODUCTS,
  INITIAL_PRODUCT_ORDERS,
  INITIAL_INQUIRIES,
  INITIAL_DOCUMENTS,
  INITIAL_APPOINTMENTS,
  INITIAL_SETTINGS,
} from '../data/demoData';
import {
  INITIAL_COMPANIES,
  INITIAL_LEADS,
  INITIAL_BDMS,
  INITIAL_PROSPECTS,
  INITIAL_WHOLESALE,
  INITIAL_STAGING,
  INITIAL_CAMPAIGNS,
  INITIAL_MISC_OPPS,
} from '../data/crm2Data';

const STORAGE_KEY = 'rg_enterprise_bos_v2';

interface PortalState {
  customers: Customer[];
  properties: CentralProperty[];
  projects: DesignProject[];
  maintenanceRequests: MaintenanceRequest[];
  recurringServices: RecurringService[];
  contractors: Contractor[];
  vendorPayments: VendorPayment[];
  tasks: TaskItem[];
  conversations: Conversation[];
  invoices: CustomerInvoice[];
  products: ProductItem[];
  productOrders: ProductOrder[];
  inquiries: PropertyInquiry[];
  documents: PortalDocument[];
  appointments: Appointment[];
  settings: PortalSettings;
  companies: Company[];
  leads: Lead[];
  bdms: BdmContact[];
  prospects: Prospect[];
  wholesaleDeals: WholesaleDeal[];
  stagingJobs: StagingJob[];
  campaigns: Campaign[];
  miscOpportunities: MiscOpportunity[];
  operatingRole: 'Role A: Operations / System Manager' | 'Role B: Client-Facing Operations';
}

const DEFAULT_STATE: PortalState = {
  customers: INITIAL_CUSTOMERS,
  properties: INITIAL_PROPERTIES,
  projects: INITIAL_PROJECTS,
  maintenanceRequests: INITIAL_MAINTENANCE,
  recurringServices: INITIAL_RECURRING,
  contractors: INITIAL_CONTRACTORS,
  vendorPayments: INITIAL_VENDOR_PAYMENTS,
  tasks: INITIAL_TASKS,
  conversations: INITIAL_CONVERSATIONS,
  invoices: INITIAL_INVOICES,
  products: INITIAL_PRODUCTS,
  productOrders: INITIAL_PRODUCT_ORDERS,
  inquiries: INITIAL_INQUIRIES,
  documents: INITIAL_DOCUMENTS,
  appointments: INITIAL_APPOINTMENTS,
  settings: INITIAL_SETTINGS,
  companies: INITIAL_COMPANIES,
  leads: INITIAL_LEADS,
  bdms: INITIAL_BDMS,
  prospects: INITIAL_PROSPECTS,
  wholesaleDeals: INITIAL_WHOLESALE,
  stagingJobs: INITIAL_STAGING,
  campaigns: INITIAL_CAMPAIGNS,
  miscOpportunities: INITIAL_MISC_OPPS,
  operatingRole: 'Role A: Operations / System Manager',
};

function loadState(): PortalState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

interface PortalContextValue extends PortalState {
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
  setProperties: React.Dispatch<React.SetStateAction<CentralProperty[]>>;
  setProjects: React.Dispatch<React.SetStateAction<DesignProject[]>>;
  setMaintenanceRequests: React.Dispatch<React.SetStateAction<MaintenanceRequest[]>>;
  setRecurringServices: React.Dispatch<React.SetStateAction<RecurringService[]>>;
  setContractors: React.Dispatch<React.SetStateAction<Contractor[]>>;
  setVendorPayments: React.Dispatch<React.SetStateAction<VendorPayment[]>>;
  setTasks: React.Dispatch<React.SetStateAction<TaskItem[]>>;
  setConversations: React.Dispatch<React.SetStateAction<Conversation[]>>;
  setInvoices: React.Dispatch<React.SetStateAction<CustomerInvoice[]>>;
  setProducts: React.Dispatch<React.SetStateAction<ProductItem[]>>;
  setProductOrders: React.Dispatch<React.SetStateAction<ProductOrder[]>>;
  setInquiries: React.Dispatch<React.SetStateAction<PropertyInquiry[]>>;
  setDocuments: React.Dispatch<React.SetStateAction<PortalDocument[]>>;
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
  setSettings: React.Dispatch<React.SetStateAction<PortalSettings>>;
  setCompanies: React.Dispatch<React.SetStateAction<Company[]>>;
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  setBdms: React.Dispatch<React.SetStateAction<BdmContact[]>>;
  setProspects: React.Dispatch<React.SetStateAction<Prospect[]>>;
  setWholesaleDeals: React.Dispatch<React.SetStateAction<WholesaleDeal[]>>;
  setStagingJobs: React.Dispatch<React.SetStateAction<StagingJob[]>>;
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
  setMiscOpportunities: React.Dispatch<React.SetStateAction<MiscOpportunity[]>>;
  setOperatingRole: React.Dispatch<React.SetStateAction<PortalState['operatingRole']>>;
  resetDemoData: () => void;
  formatCurrency: (amount: number) => string;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PortalState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const makeSetter = <K extends keyof PortalState>(key: K) =>
    useCallback((updater: React.SetStateAction<PortalState[K]>) => {
      setState((prev) => ({
        ...prev,
        [key]: typeof updater === 'function' ? (updater as (p: PortalState[K]) => PortalState[K])(prev[key]) : updater,
      }));
    }, [key]);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  }, []);

  const formatCurrency = useCallback(
    (amount: number) => {
      const symbol = state.settings.currency === 'EUR' ? '€' : state.settings.currency === 'GBP' ? '£' : '$';
      return `${symbol}${amount.toLocaleString('en-US')}`;
    },
    [state.settings.currency]
  );

  return (
    <PortalContext.Provider
      value={{
        ...state,
        setCustomers: makeSetter('customers'),
        setProperties: makeSetter('properties'),
        setProjects: makeSetter('projects'),
        setMaintenanceRequests: makeSetter('maintenanceRequests'),
        setRecurringServices: makeSetter('recurringServices'),
        setContractors: makeSetter('contractors'),
        setVendorPayments: makeSetter('vendorPayments'),
        setTasks: makeSetter('tasks'),
        setConversations: makeSetter('conversations'),
        setInvoices: makeSetter('invoices'),
        setProducts: makeSetter('products'),
        setProductOrders: makeSetter('productOrders'),
        setInquiries: makeSetter('inquiries'),
        setDocuments: makeSetter('documents'),
        setAppointments: makeSetter('appointments'),
        setSettings: makeSetter('settings'),
        setCompanies: makeSetter('companies'),
        setLeads: makeSetter('leads'),
        setBdms: makeSetter('bdms'),
        setProspects: makeSetter('prospects'),
        setWholesaleDeals: makeSetter('wholesaleDeals'),
        setStagingJobs: makeSetter('stagingJobs'),
        setCampaigns: makeSetter('campaigns'),
        setMiscOpportunities: makeSetter('miscOpportunities'),
        setOperatingRole: makeSetter('operatingRole'),
        resetDemoData,
        formatCurrency,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used within PortalProvider');
  return ctx;
}
