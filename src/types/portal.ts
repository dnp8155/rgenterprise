export type BusinessUnit = 'Arcadia Design Co.' | 'CAVR' | 'RG Real Estate';

export type NavPage =
  | 'overview'
  | 'customers'
  | 'companies'
  | 'leads'
  | 'properties'
  | 'arcadia'
  | 'cavr'
  | 'realestate'
  | 'wholesale'
  | 'staging'
  | 'tasks'
  | 'contractors'
  | 'products'
  | 'communications'
  | 'marketing'
  | 'billing'
  | 'documents'
  | 'appointments'
  | 'data_import'
  | 'integrations'
  | 'customer_preview'
  | 'settings'
  | 'mgmt_dashboard'
  | 'mgmt_team'
  | 'mgmt_approvals'
  | 'mgmt_audit'
  | 'master_data'
  | 'cavr_connects'
  | 'cavr_clients';

export type LifecycleStage =
  | 'New Lead'
  | 'Property Buyer/Seller'
  | 'Design Client'
  | 'Renovation Client'
  | 'Product Customer'
  | 'Property Management Client'
  | 'Recurring Service Customer';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  business: BusinessUnit;
  lifecycleStage: LifecycleStage;
  status: 'Active' | 'Pending' | 'Inactive';
  registeredDate: string;
  address: string;
  notes: string;
}

export interface CentralProperty {
  id: string;
  name: string;
  customerId: string;
  address: string;
  location: string;
  type: 'Residential' | 'Commercial' | 'Industrial' | 'Villa' | 'Apartment' | 'Office Space' | 'Mixed-Use';
  sqFt: number;
  bedrooms: number;
  bathrooms: number;
  floors: number;
  constructionDetails: string;
  description: string;
  purchaseDate: string;
  purchaseValue: number;
  estimatedValue: number;
  managerId: string;
  status: 'Active' | 'For Sale' | 'For Rent' | 'Under Offer' | 'Under Maintenance' | 'Sold' | 'Rented';
  rentalInfo?: {
    monthlyRent: number;
    leaseStart: string;
    leaseEnd: string;
    tenantName: string;
    rentalStatus: 'Occupied' | 'Vacant';
    deposit: number;
  };
  timeline: { date: string; event: string; division: BusinessUnit }[];
}

export type ProjectCategory =
  | 'Interior Design'
  | 'Exterior Design'
  | 'Residential Design'
  | 'Commercial Design'
  | 'Architectural Design'
  | 'Renovation'
  | 'Furniture Selection'
  | '3D Visualization';

export type ProjectStatus =
  | 'New'
  | 'Planning'
  | 'Design in Progress'
  | 'Internal Review'
  | 'Customer Review'
  | 'Revision Required'
  | 'Approved'
  | 'Ordering'
  | 'Installation'
  | 'Completed'
  | 'On Hold';

export interface DesignProject {
  id: string;
  name: string;
  customerId: string;
  propertyId: string;
  category: ProjectCategory;
  startDate: string;
  expectedCompletion: string;
  managerId: string;
  status: ProjectStatus;
  progress: number;
  description: string;
  budget: number;
  floorPlans: string[];
  gallery3d: string[];
  photographs: string[];
  feedback: { id: string; date: string; author: string; text: string; type: 'Feedback' | 'Revision' }[];
  updates: { id: string; date: string; author: string; message: string }[];
  internalNotes: string;
}

export type MaintenanceCategory =
  | 'Plumbing'
  | 'Electrical'
  | 'HVAC'
  | 'Pool Cleaning'
  | 'Landscaping'
  | 'Fireplace Services'
  | 'General Maintenance'
  | 'Cleaning'
  | 'Structural Repairs'
  | 'Inspection'
  | 'Other';

export type MaintenancePriority = 'Low' | 'Normal' | 'High' | 'Urgent';

export type MaintenanceStatus =
  | 'New'
  | 'Under Review'
  | 'Contractor Required'
  | 'Contractor Contacted'
  | 'Awaiting Contractor Response'
  | 'Appointment Proposed'
  | 'Customer Confirmation Pending'
  | 'Scheduled'
  | 'In Progress'
  | 'Awaiting Completion Evidence'
  | 'Completed'
  | 'Invoice Pending'
  | 'Closed';

export interface MaintenanceRequest {
  id: string;
  customerId: string;
  propertyId: string;
  category: MaintenanceCategory;
  description: string;
  priority: MaintenancePriority;
  submittedDate: string;
  assignedStaffId: string;
  contractorId?: string;
  appointmentDate: string;
  estimatedCost: number;
  actualCost: number;
  customerFee: number;
  status: MaintenanceStatus;
  attachments: string[];
  completionEvidence?: {
    date: string;
    contractorName: string;
    workDescription: string;
    beforePhotos: string[];
    afterPhotos: string[];
    invoiceRef: string;
  };
  customerUpdates: { id: string; date: string; author: string; text: string }[];
  internalNotes: { id: string; date: string; author: string; text: string }[];
}

export interface RecurringService {
  id: string;
  customerId: string;
  propertyId: string;
  serviceType: string;
  contractorId: string;
  frequency: 'Weekly' | 'Monthly' | 'Quarterly' | 'Custom';
  startDate: string;
  nextServiceDate: string;
  vendorCost: number;
  companyFee: number;
  customerBillingAmount: number;
  status: 'Active' | 'Paused' | 'Cancelled';
}

export type ContractorCategory =
  | 'Plumbing'
  | 'Electrical'
  | 'HVAC'
  | 'Pool Cleaning'
  | 'Landscaping'
  | 'Carpentry'
  | 'Fireplace Services'
  | 'General Maintenance'
  | 'Renovation'
  | 'Furniture Installation'
  | 'Cleaning';

export interface Contractor {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  category: ContractorCategory;
  serviceArea: string;
  status: 'Active' | 'On Hold' | 'Inactive';
}

export interface VendorPayment {
  id: string;
  contractorId: string;
  requestId: string;
  propertyId: string;
  vendorInvoiceRef: string;
  amount: number;
  dueDate: string;
  status: 'Pending' | 'Approved' | 'Scheduled' | 'Paid';
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  business: BusinessUnit;
  customerId: string;
  propertyId: string;
  relatedRef: string;
  assignedTo: string;
  contractorId?: string;
  priority: 'Low' | 'Normal' | 'High' | 'Urgent';
  dueDate: string;
  status: 'To Do' | 'In Progress' | 'Waiting' | 'Under Review' | 'Completed';
}

export type CommChannel = 'Google Voice' | 'Gmail' | 'WhatsApp' | 'Internal Note';
export type RoutingGroup = 'Marketing / Administration' | 'Business Operations' | 'Website / Development' | 'Customer Relations';

export interface Conversation {
  id: string;
  participantName: string;
  participantType: 'Customer' | 'Contractor' | 'Internal';
  business: BusinessUnit;
  customerId?: string;
  propertyId?: string;
  relatedRef?: string;
  channel: CommChannel;
  routingGroup: RoutingGroup;
  assignedStaff: string;
  status: 'Open' | 'In Review' | 'Routed' | 'Resolved';
  lastUpdated: string;
  messages: { id: string; sender: string; time: string; text: string }[];
  internalNotes: string;
}

export interface CustomerInvoice {
  id: string;
  customerId: string;
  propertyId: string;
  business: BusinessUnit;
  relatedRef: string;
  invoiceDate: string;
  dueDate: string;
  serviceCost: number;
  vendorCost: number;
  companyFee: number;
  tax: number;
  totalAmount: number;
  status: 'Draft' | 'Pending Review' | 'Sent (Simulated)' | 'Partially Paid' | 'Paid (Demo)' | 'Overdue' | 'Cancelled';
  lineItems: { description: string; amount: number }[];
}

export type ProductCategory =
  | 'Furniture'
  | 'Sofas'
  | 'Chairs'
  | 'Tables'
  | 'Lighting'
  | 'Décor'
  | 'Home Accessories'
  | 'Other Approved Products';

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  projectId: string;
  propertyId: string;
  brand: string;
  price: number;
  affiliateUrl: string;
  status: 'Draft' | 'Approved' | 'Showcased';
}

export interface ProductOrder {
  id: string;
  customerId: string;
  propertyId: string;
  productId: string;
  quantity: number;
  orderStatus: 'Ordered' | 'Shipped' | 'Delivered';
  deliveryStatus: 'Pending' | 'In Transit' | 'Delivered';
  installationStatus: 'Not Started' | 'Scheduled' | 'Installed';
  contractorId?: string;
  projectId: string;
}

export interface PropertyInquiry {
  id: string;
  customerName: string;
  customerId?: string;
  email: string;
  phone: string;
  inquiryType: 'Buy' | 'Sell' | 'Rent' | 'Valuation';
  propertyId: string;
  budgetRange: string;
  message: string;
  assignedOperator: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Viewing Scheduled' | 'Negotiation' | 'Converted' | 'Closed';
  createdDate: string;
}

export type DocumentCategory =
  | 'Customer Documents'
  | 'Property Documents'
  | 'Floor Plans'
  | '3D Designs'
  | 'Project Files'
  | 'Renovation Documents'
  | 'Contractor Documents'
  | 'Service Reports'
  | 'Before / After Photographs'
  | 'Vendor Invoices'
  | 'Customer Invoices'
  | 'Contracts'
  | 'Other Files';

export interface PortalDocument {
  id: string;
  name: string;
  category: DocumentCategory;
  business: BusinessUnit;
  customerId: string;
  propertyId: string;
  relatedRef: string;
  fileType: 'PDF' | 'PNG' | 'DOCX' | 'DWG';
  fileSize: string;
  uploadedDate: string;
  visibility: 'Internal' | 'Client Visible';
  storageSource: 'Local Demo' | 'Google Drive (Planned)' | 'Dropbox (Planned)';
}

export type AppointmentType =
  | 'Design Consultation'
  | 'Property Inspection'
  | 'Maintenance Visit'
  | 'Contractor Visit'
  | 'Real Estate Meeting'
  | 'Furniture Installation';

export interface Appointment {
  id: string;
  customerId: string;
  propertyId: string;
  business: BusinessUnit;
  type: AppointmentType;
  assignee: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'Proposed' | 'Customer Confirmation Pending' | 'Scheduled' | 'Completed' | 'Cancelled';
  notes: string;
}

export interface PortalSettings {
  companyName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  currency: 'USD' | 'EUR' | 'GBP';
  dateFormat: 'YYYY-MM-DD' | 'MM/DD/YYYY' | 'DD/MM/YYYY';
}

export interface Company {
  id: string;
  name: string;
  type: string;
  website: string;
  email: string;
  phone: string;
  industry: string;
  department: BusinessUnit;
  status: 'Active' | 'Prospect' | 'Inactive';
  notes: string;
}

export interface Lead {
  id: string;
  title: string;
  person: string;
  company: string;
  email: string;
  phone: string;
  source: string;
  department: BusinessUnit;
  assignedTo: string;
  stage: 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost';
  priority: 'Low' | 'Normal' | 'High';
  expectedValue: number;
  nextFollowUp: string;
}

export interface BdmContact {
  id: string;
  name: string;
  title: string;
  company: string;
  city: string;
  state: string;
  email: string;
  phone: string;
  status: 'C' | 'M' | 'R'; // Preserved original legacy codes
  notes: string;
}

export interface Prospect {
  id: string;
  teamOrAgentName: string;
  company: string;
  listingsCount: number;
  transactionVolume: number;
  email: string;
  phone: string;
  assignedBdm: string;
  followUpStatus: 'New' | 'Contacted' | 'Qualified' | 'Priority';
}

export interface WholesaleDeal {
  id: string;
  title: string;
  propertyAddress: string;
  sellerContact: string;
  buyerContact: string;
  purchasePrice: number;
  askingPrice: number;
  assignmentPrice: number;
  expectedSpread: number;
  stage: 'Underwriting' | 'Shared' | 'Negotiation' | 'Under Contract' | 'Closed';
  sharedWith: string[];
  priceHistory: { date: string; askingPrice: number; note: string }[];
}

export interface StagingJob {
  id: string;
  propertyAddress: string;
  propertyName: string;
  agentName: string;
  agentPhone: string;
  magazineSource: string;
  price: number;
  dom: number;
  stagingStatus: 'Needs Staging' | 'Staging Scheduled' | 'Staging Completed';
  photosRequired: boolean;
  itemRemovalRequired: boolean;
  assignedStaff: string;
}

export interface Campaign {
  id: string;
  title: string;
  type: 'Holiday Cards' | 'Thanksgiving' | 'Email Campaign' | 'Physical Mailing' | 'Business Outreach';
  year: number;
  department: BusinessUnit | 'All';
  status: 'Draft' | 'Scheduled' | 'Completed';
  recipientCount: number;
  scheduledDate: string;
}

export interface MiscOpportunity {
  id: string;
  name: string;
  category: string;
  contactName: string;
  department: BusinessUnit | 'Review Queue';
  potentialValue: number;
  status: 'Unclassified' | 'In Review' | 'Qualified' | 'Closed';
}
