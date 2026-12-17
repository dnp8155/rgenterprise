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
} from '../types/portal';

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'CUST-1001', name: 'Arthur Pendelton', email: 'arthur.pendelton@oakridge.example.com', phone: '+1 (555) 310-1001', company: 'Oakridge Holdings LLC', business: 'Arcadia Design Co.', lifecycleStage: 'Recurring Service Customer', status: 'Active', registeredDate: '2025-03-14', address: '412 Oakridge Blvd, Austin, TX', notes: 'Purchased via RG Real Estate, designed by Arcadia, now on CAVR recurring maintenance.' },
  { id: 'CUST-1002', name: 'Claire Beaumont', email: 'claire.beaumont@atelier.example.com', phone: '+1 (555) 310-1002', company: 'Beaumont Hospitality Group', business: 'Arcadia Design Co.', lifecycleStage: 'Design Client', status: 'Active', registeredDate: '2025-06-03', address: '88 Harbor View Dr, San Diego, CA', notes: 'Coastal hospitality lobby & suite redesign.' },
  { id: 'CUST-1003', name: 'Victor Alvarez', email: 'v.alvarez@meridian.example.com', phone: '+1 (555) 310-1003', company: 'Meridian Residential Trust', business: 'CAVR', lifecycleStage: 'Property Management Client', status: 'Active', registeredDate: '2025-08-19', address: '1250 Meridian Ave, Denver, CO', notes: 'Multi-unit residential portfolio.' },
  { id: 'CUST-1004', name: 'Hannah Lindqvist', email: 'hannah@nordicventures.example.com', phone: '+1 (555) 310-1004', company: 'Nordic Ventures Inc.', business: 'RG Real Estate', lifecycleStage: 'Property Buyer/Seller', status: 'Active', registeredDate: '2025-11-08', address: '740 Pinecrest Way, Seattle, WA', notes: 'Commercial office tenant & buyer.' },
  { id: 'CUST-1005', name: 'Rajesh Kapoor', email: 'rajesh.kapoor@kapoorgroup.example.com', phone: '+1 (555) 310-1005', company: 'Kapoor Commercial Partners', business: 'CAVR', lifecycleStage: 'Recurring Service Customer', status: 'Active', registeredDate: '2026-01-22', address: '900 Commerce St, Dallas, TX', notes: 'Priority SLA client for retail plaza.' },
  { id: 'CUST-1006', name: 'Evelyn Sinclair', email: 'evelyn@sinclairstudio.example.com', phone: '+1 (555) 310-1006', company: 'Sinclair Private Estates', business: 'RG Real Estate', lifecycleStage: 'Property Buyer/Seller', status: 'Active', registeredDate: '2026-02-11', address: '2100 Belvedere Ln, Scottsdale, AZ', notes: 'Looking for luxury villa acquisitions.' },
  { id: 'CUST-1007', name: 'Daniel Cho', email: 'daniel.cho@veritas.example.com', phone: '+1 (555) 310-1007', company: 'Veritas Tech Labs', business: 'Arcadia Design Co.', lifecycleStage: 'Renovation Client', status: 'Active', registeredDate: '2026-03-02', address: '350 Innovation Pkwy, San Jose, CA', notes: '14,000 sq ft HQ adaptive reuse.' },
  { id: 'CUST-1008', name: 'Miriam Goldstein', email: 'm.goldstein@crestview.example.com', phone: '+1 (555) 310-1008', company: 'Crestview Properties', business: 'CAVR', lifecycleStage: 'Property Management Client', status: 'Pending', registeredDate: '2026-04-15', address: '510 Crestview Terrace, Chicago, IL', notes: 'Onboarding 3 mid-rise apartment buildings.' },
  { id: 'CUST-1009', name: 'Thomas Wright', email: 'twright@wrightbuilders.example.com', phone: '+1 (555) 310-1009', company: 'Wright Family Office', business: 'RG Real Estate', lifecycleStage: 'Property Buyer/Seller', status: 'Active', registeredDate: '2026-05-09', address: '1900 Riverside Dr, Nashville, TN', notes: 'Mixed-use investment buyer.' },
  { id: 'CUST-1010', name: 'Nadia Al-Mansoor', email: 'nadia@almansoor.example.com', phone: '+1 (555) 310-1010', company: 'Al-Mansoor Design Group', business: 'Arcadia Design Co.', lifecycleStage: 'Product Customer', status: 'Active', registeredDate: '2026-06-18', address: '6200 Coral Gables Way, Miami, FL', notes: 'Exterior facade + custom furniture.' },
  { id: 'CUST-1011', name: 'Gregory Vance', email: 'gvance@summitlogistics.example.com', phone: '+1 (555) 310-1011', company: 'Summit Logistics Corp', business: 'CAVR', lifecycleStage: 'Property Management Client', status: 'Inactive', registeredDate: '2026-07-04', address: '4400 Industrial Blvd, Columbus, OH', notes: 'Seasonal warehouse inspection.' },
  { id: 'CUST-1012', name: 'Olivia Mercer', email: 'olivia.mercer@mercerlaw.example.com', phone: '+1 (555) 310-1012', company: 'Mercer & Associates', business: 'RG Real Estate', lifecycleStage: 'Design Client', status: 'Active', registeredDate: '2026-08-12', address: '150 Beacon St, Boston, MA', notes: 'Brownstone restoration & lease.' },
  { id: 'CUST-1013', name: 'Julian Vance', email: 'julian.vance@horizon.example.com', phone: '+1 (555) 310-1013', company: 'Horizon Capital', business: 'RG Real Estate', lifecycleStage: 'New Lead', status: 'Active', registeredDate: '2026-10-01', address: '800 Silverton Rd, Austin, TX', notes: 'Inquiring about development parcel.' },
  { id: 'CUST-1014', name: 'Sophia Patel', email: 'sophia.patel@lumina.example.com', phone: '+1 (555) 310-1014', company: 'Lumina Wellness', business: 'Arcadia Design Co.', lifecycleStage: 'Product Customer', status: 'Active', registeredDate: '2026-11-05', address: '2200 Sunset Blvd, Los Angeles, CA', notes: 'Ordered lighting & lounge seating.' },
  { id: 'CUST-1015', name: 'Liam O’Connor', email: 'liam@oconnorholdings.example.com', phone: '+1 (555) 310-1015', company: 'O’Connor Holdings', business: 'CAVR', lifecycleStage: 'Recurring Service Customer', status: 'Active', registeredDate: '2026-11-20', address: '310Lakeview Ave, Orlando, FL', notes: 'Monthly pool & landscaping.' },
];

export const INITIAL_PROPERTIES: CentralProperty[] = [
  {
    id: 'PROP-101', name: 'Oakridge Executive Penthouse', customerId: 'CUST-1001', address: '412 Oakridge Blvd, Penthouse A, Austin, TX', location: 'Austin, TX',
    type: 'Residential', sqFt: 4200, bedrooms: 4, bathrooms: 4.5, floors: 1, constructionDetails: 'Steel & glass high-rise, custom walnut millwork',
    description: 'Full-floor penthouse purchased via RG Real Estate, designed by Arcadia, maintained by CAVR.',
    purchaseDate: '2025-04-01', purchaseValue: 1850000, estimatedValue: 2250000, managerId: 'Raul', status: 'Active',
    timeline: [
      { date: '2025-04-01', event: 'Property purchased via RG Real Estate', division: 'RG Real Estate' },
      { date: '2026-08-01', event: 'Arcadia interior design project created', division: 'Arcadia Design Co.' },
      { date: '2026-12-05', event: 'Annual fire sprinkler inspection completed', division: 'CAVR' },
    ],
  },
  {
    id: 'PROP-102', name: 'Harbor View Boutique Suites', customerId: 'CUST-1002', address: '88 Harbor View Dr, San Diego, CA', location: 'San Diego, CA',
    type: 'Mixed-Use', sqFt: 18500, bedrooms: 24, bathrooms: 26, floors: 4, constructionDetails: 'Coastal concrete & cedar',
    description: 'Boutique hospitality property undergoing lobby & lounge redesign.',
    purchaseDate: '2024-09-10', purchaseValue: 5400000, estimatedValue: 6100000, managerId: 'Raul', status: 'Active',
    timeline: [{ date: '2026-09-15', event: 'Arcadia commercial lobby redesign started', division: 'Arcadia Design Co.' }],
  },
  {
    id: 'PROP-103', name: 'Meridian Towers North', customerId: 'CUST-1003', address: '1250 Meridian Ave, Denver, CO', location: 'Denver, CO',
    type: 'Apartment', sqFt: 42000, bedrooms: 48, bathrooms: 48, floors: 6, constructionDetails: 'Brick & precast concrete',
    description: '48-unit residential tower under CAVR full maintenance.',
    purchaseDate: '2023-05-12', purchaseValue: 7200000, estimatedValue: 8150000, managerId: 'Raul', status: 'Under Maintenance',
    timeline: [{ date: '2026-12-14', event: 'Urgent HVAC Chiller #2 ticket opened', division: 'CAVR' }],
  },
  {
    id: 'PROP-104', name: 'Pinecrest Corporate Center', customerId: 'CUST-1004', address: '740 Pinecrest Way, Seattle, WA', location: 'Seattle, WA',
    type: 'Office Space', sqFt: 28500, bedrooms: 0, bathrooms: 8, floors: 3, constructionDetails: 'Class-A curtain wall',
    description: 'Corporate office building leased to Nordic Ventures Inc.',
    purchaseDate: '2023-05-18', purchaseValue: 4100000, estimatedValue: 4850000, managerId: 'Raul', status: 'For Rent',
    rentalInfo: { monthlyRent: 34500, leaseStart: '2025-01-01', leaseEnd: '2027-12-31', tenantName: 'Nordic Ventures Inc.', rentalStatus: 'Occupied', deposit: 69000 },
    timeline: [{ date: '2025-01-01', event: 'Commercial lease commenced', division: 'RG Real Estate' }],
  },
  {
    id: 'PROP-105', name: 'Kapoor Commerce Plaza', customerId: 'CUST-1005', address: '900 Commerce St, Dallas, TX', location: 'Dallas, TX',
    type: 'Commercial', sqFt: 16400, bedrooms: 0, bathrooms: 6, floors: 2, constructionDetails: 'Tilt-wall retail',
    description: 'Retail & office plaza with priority CAVR SLA.',
    purchaseDate: '2021-08-14', purchaseValue: 1850000, estimatedValue: 2100000, managerId: 'Raul', status: 'Rented',
    rentalInfo: { monthlyRent: 16200, leaseStart: '2024-03-01', leaseEnd: '2029-02-28', tenantName: 'Kapoor Commercial Partners', rentalStatus: 'Occupied', deposit: 32400 },
    timeline: [{ date: '2026-12-12', event: 'Plumbing pressure regulator repair scheduled', division: 'CAVR' }],
  },
  {
    id: 'PROP-106', name: 'Belvedere Desert Villa', customerId: 'CUST-1006', address: '2100 Belvedere Ln, Scottsdale, AZ', location: 'Scottsdale, AZ',
    type: 'Villa', sqFt: 5800, bedrooms: 5, bathrooms: 6, floors: 2, constructionDetails: 'Stucco, rammed earth & steel',
    description: 'Luxury desert sanctuary with vanishing-edge pool and fireplace.',
    purchaseDate: '2022-11-04', purchaseValue: 2400000, estimatedValue: 2950000, managerId: 'Raul', status: 'For Sale',
    timeline: [{ date: '2026-12-15', event: 'Fireplace issue reported by owner', division: 'CAVR' }],
  },
  {
    id: 'PROP-107', name: 'Veritas Tech HQ', customerId: 'CUST-1007', address: '350 Innovation Pkwy, San Jose, CA', location: 'San Jose, CA',
    type: 'Commercial', sqFt: 14000, bedrooms: 0, bathrooms: 6, floors: 2, constructionDetails: 'Adaptive reuse steel truss',
    description: 'Engineering studio & acoustic pod renovation.',
    purchaseDate: '2024-01-15', purchaseValue: 3200000, estimatedValue: 3750000, managerId: 'Raul', status: 'Active',
    timeline: [{ date: '2026-12-14', event: 'Arcadia renovation approved (92%)', division: 'Arcadia Design Co.' }],
  },
  {
    id: 'PROP-108', name: 'Crestview Terrace Apts', customerId: 'CUST-1008', address: '510 Crestview Terrace, Chicago, IL', location: 'Chicago, IL',
    type: 'Apartment', sqFt: 32000, bedrooms: 36, bathrooms: 36, floors: 4, constructionDetails: 'Masonry mid-rise',
    description: '36-unit residential complex managed by CAVR.',
    purchaseDate: '2022-07-20', purchaseValue: 4800000, estimatedValue: 5300000, managerId: 'Raul', status: 'Active',
    timeline: [{ date: '2026-12-10', event: 'Exterior LED lighting repair scheduled', division: 'CAVR' }],
  },
  {
    id: 'PROP-109', name: 'Riverside Mixed-Use Lofts', customerId: 'CUST-1009', address: '1900 Riverside Dr, Nashville, TN', location: 'Nashville, TN',
    type: 'Mixed-Use', sqFt: 18000, bedrooms: 12, bathrooms: 12, floors: 3, constructionDetails: 'Timber & brick loft',
    description: '12 luxury lofts with ground-floor cafe.',
    purchaseDate: '2024-02-12', purchaseValue: 3150000, estimatedValue: 3600000, managerId: 'Raul', status: 'Under Offer',
    timeline: [{ date: '2026-12-09', event: 'Purchase LOI in negotiation', division: 'RG Real Estate' }],
  },
  {
    id: 'PROP-110', name: 'Coral Gables Marina Villa', customerId: 'CUST-1010', address: '6200 Coral Gables Way, Miami, FL', location: 'Miami, FL',
    type: 'Villa', sqFt: 6400, bedrooms: 6, bathrooms: 7, floors: 2, constructionDetails: 'Limestone & hurricane glazing',
    description: 'Waterfront estate with private dock & pool.',
    purchaseDate: '2023-03-11', purchaseValue: 3750000, estimatedValue: 4200000, managerId: 'Raul', status: 'Sold',
    timeline: [{ date: '2026-10-05', event: 'Exterior facade modernization started', division: 'Arcadia Design Co.' }],
  },
  {
    id: 'PROP-111', name: 'Beacon Hill Heritage Townhouse', customerId: 'CUST-1012', address: '150 Beacon St, Boston, MA', location: 'Boston, MA',
    type: 'Residential', sqFt: 3600, bedrooms: 4, bathrooms: 3.5, floors: 4, constructionDetails: 'Historic brick brownstone',
    description: 'Historic brownstone restoration and suite leasing.',
    purchaseDate: '2023-09-20', purchaseValue: 1420000, estimatedValue: 1650000, managerId: 'Raul', status: 'For Rent',
    rentalInfo: { monthlyRent: 7800, leaseStart: '2026-06-01', leaseEnd: '2027-05-31', tenantName: 'Vacant (Available)', rentalStatus: 'Vacant', deposit: 15600 },
    timeline: [{ date: '2026-11-01', event: 'Laser scan & restoration planning', division: 'Arcadia Design Co.' }],
  },
  {
    id: 'PROP-112', name: 'Lakeview Pool & Estate', customerId: 'CUST-1015', address: '310 Lakeview Ave, Orlando, FL', location: 'Orlando, FL',
    type: 'Villa', sqFt: 4100, bedrooms: 4, bathrooms: 4, floors: 1, constructionDetails: 'Stucco & tile roof',
    description: 'Lakefront residence with heated pool on weekly/monthly CAVR service.',
    purchaseDate: '2024-05-15', purchaseValue: 1150000, estimatedValue: 1320000, managerId: 'Raul', status: 'Active',
    timeline: [{ date: '2026-11-20', event: 'Monthly pool cleaning recurring service started', division: 'CAVR' }],
  },
];

export const INITIAL_PROJECTS: DesignProject[] = [
  {
    id: 'ARC-201', name: 'Oakridge Penthouse Interiors', customerId: 'CUST-1001', propertyId: 'PROP-101', category: 'Interior Design',
    startDate: '2026-08-01', expectedCompletion: '2026-12-28', managerId: 'Marcus Sterling', status: 'Installation', progress: 82,
    description: 'Custom walnut millwork, smart lighting, and bespoke Italian furniture.', budget: 245000,
    floorPlans: ['Penthouse_Level_Plan_v3.pdf'], gallery3d: ['Living_Room_3D_Render.png'], photographs: ['Millwork_Install.jpg'],
    feedback: [{ id: 'f1', date: '2026-11-15', author: 'Arthur Pendelton', text: 'Approved marble island and walnut tones.', type: 'Feedback' }],
    updates: [{ id: 'u1', date: '2026-12-10', author: 'Marcus Sterling', message: 'Walnut cabinetry installation 82% complete.' }],
    internalNotes: 'Coordinate brass fixture delivery with electrician.',
  },
  {
    id: 'ARC-202', name: 'Harbor View Boutique Lobby', customerId: 'CUST-1002', propertyId: 'PROP-102', category: 'Commercial Design',
    startDate: '2026-09-15', expectedCompletion: '2027-02-15', managerId: 'Marcus Sterling', status: 'Customer Review', progress: 55,
    description: 'Coastal hospitality lobby, concierge desk, and acoustic lounge.', budget: 380000,
    floorPlans: ['Lobby_Zoning_Plan.pdf'], gallery3d: ['Reception_Atrium_3D.png'], photographs: ['Lobby_Survey.jpg'],
    feedback: [{ id: 'f2', date: '2026-12-12', author: 'Claire Beaumont', text: 'Requesting warmer oak finish on concierge desk.', type: 'Revision' }],
    updates: [{ id: 'u2', date: '2026-12-12', author: 'Marcus Sterling', message: 'Sent 3D walkthrough package for sign-off.' }],
    internalNotes: 'Acoustic baffles require fire-rating cert.',
  },
  {
    id: 'ARC-203', name: 'Veritas Tech HQ Collaboration Hub', customerId: 'CUST-1007', propertyId: 'PROP-107', category: 'Renovation',
    startDate: '2026-07-10', expectedCompletion: '2026-12-20', managerId: 'Marcus Sterling', status: 'Approved', progress: 92,
    description: '14,000 sq ft adaptive reuse into engineering studios and acoustic pods.', budget: 520000,
    floorPlans: ['HQ_Floorplan_Final.pdf'], gallery3d: ['Atrium_Pod_Concept.png'], photographs: ['Completed_Mezzanine.jpg'],
    feedback: [], updates: [{ id: 'u3', date: '2026-12-14', author: 'Marcus Sterling', message: 'Final punch-list walkthrough Dec 18.' }],
    internalNotes: 'Final invoice milestone ready.',
  },
  {
    id: 'ARC-204', name: 'Coral Gables Villa Facade', customerId: 'CUST-1010', propertyId: 'PROP-110', category: 'Exterior Design',
    startDate: '2026-10-05', expectedCompletion: '2027-03-01', managerId: 'Marcus Sterling', status: 'Internal Review', progress: 38,
    description: 'Mediterranean-modern exterior facade & infinity pool deck.', budget: 195000,
    floorPlans: ['Site_Elevation_North.pdf'], gallery3d: ['Facade_Dusk_Render.png'], photographs: ['Original_Exterior.jpg'],
    feedback: [], updates: [{ id: 'u4', date: '2026-12-08', author: 'Marcus Sterling', message: 'Structural engineer reviewed pergola.' }],
    internalNotes: 'Awaiting HOA board feedback.',
  },
  {
    id: 'ARC-205', name: 'Beacon Hill Brownstone Restoration', customerId: 'CUST-1012', propertyId: 'PROP-111', category: 'Residential Design',
    startDate: '2026-11-01', expectedCompletion: '2027-04-15', managerId: 'Marcus Sterling', status: 'Planning', progress: 20,
    description: 'Historic brownstone interior restoration.', budget: 310000,
    floorPlans: ['Brownstone_Measured_Survey.pdf'], gallery3d: ['Kitchen_Concept_v1.png'], photographs: [],
    feedback: [], updates: [{ id: 'u5', date: '2026-12-02', author: 'Marcus Sterling', message: 'Laser scan of all 4 floors completed.' }],
    internalNotes: 'Historic commission permit required.',
  },
  {
    id: 'ARC-206', name: 'Meridian Rooftop Pavilion 3D', customerId: 'CUST-1003', propertyId: 'PROP-103', category: '3D Visualization',
    startDate: '2026-06-15', expectedCompletion: '2026-11-30', managerId: 'Marcus Sterling', status: 'Completed', progress: 100,
    description: 'Photorealistic 3D architectural visualization for investor deck.', budget: 45000,
    floorPlans: ['Rooftop_Layout.pdf'], gallery3d: ['Rooftop_Dusk_01.png'], photographs: [],
    feedback: [], updates: [{ id: 'u6', date: '2026-11-29', author: 'Marcus Sterling', message: 'Delivered 12 4K renders.' }],
    internalNotes: 'Completed on schedule.',
  },
  {
    id: 'ARC-207', name: 'Belvedere Desert Villa Furniture', customerId: 'CUST-1006', propertyId: 'PROP-106', category: 'Furniture Selection',
    startDate: '2026-11-10', expectedCompletion: '2027-01-30', managerId: 'Marcus Sterling', status: 'Ordering', progress: 65,
    description: 'Curated desert-modern furniture & lighting package.', budget: 140000,
    floorPlans: ['Furniture_Placement.pdf'], gallery3d: ['Great_Room_Furnished.png'], photographs: [],
    feedback: [], updates: [{ id: 'u7', date: '2026-12-11', author: 'Marcus Sterling', message: 'Sofa & dining table orders placed.' }],
    internalNotes: 'Track freight delivery.',
  },
  {
    id: 'ARC-208', name: 'Lakeview Patio & Pool Cabana', customerId: 'CUST-1015', propertyId: 'PROP-112', category: 'Architectural Design',
    startDate: '2026-12-01', expectedCompletion: '2027-04-01', managerId: 'Marcus Sterling', status: 'Design in Progress', progress: 25,
    description: 'Outdoor kitchen and shaded pool cabana.', budget: 95000,
    floorPlans: ['Cabana_Concept.pdf'], gallery3d: [], photographs: [],
    feedback: [], updates: [], internalNotes: 'Verify setback rules.',
  },
];

export const INITIAL_CONTRACTORS: Contractor[] = [
  { id: 'CON-01', companyName: 'Apex HVAC & Mechanical', contactPerson: 'Carlos Mendez', email: 'carlos@apexhvac.example.com', phone: '+1 (555) 410-0001', category: 'HVAC', serviceArea: 'Denver & Austin', status: 'Active' },
  { id: 'CON-02', companyName: 'Desert Hearth & Fireplace Co.', contactPerson: 'Ray Kowalski', email: 'ray@deserthearth.example.com', phone: '+1 (555) 410-0002', category: 'Fireplace Services', serviceArea: 'Scottsdale, AZ', status: 'Active' },
  { id: 'CON-03', companyName: 'CrystalClear Pool Care', contactPerson: 'Nina Alvarez', email: 'nina@crystalpool.example.com', phone: '+1 (555) 410-0003', category: 'Pool Cleaning', serviceArea: 'Orlando & Miami, FL', status: 'Active' },
  { id: 'CON-04', companyName: 'Metro Plumbing & Pipe', contactPerson: 'Samir Patel', email: 'samir@metroplumb.example.com', phone: '+1 (555) 410-0004', category: 'Plumbing', serviceArea: 'Dallas, TX', status: 'Active' },
  { id: 'CON-05', companyName: 'BrightLine Electrical', contactPerson: 'Derek Shaw', email: 'derek@brightline.example.com', phone: '+1 (555) 410-0005', category: 'Electrical', serviceArea: 'Chicago, IL', status: 'Active' },
  { id: 'CON-06', companyName: 'Verde Landscape Group', contactPerson: 'Elena Cruz', email: 'elena@verdeland.example.com', phone: '+1 (555) 410-0006', category: 'Landscaping', serviceArea: 'Austin & Orlando', status: 'Active' },
  { id: 'CON-07', companyName: 'Artisan Millwork & Install', contactPerson: 'Jonas Lind', email: 'jonas@artisaninstall.example.com', phone: '+1 (555) 410-0007', category: 'Furniture Installation', serviceArea: 'National', status: 'Active' },
  { id: 'CON-08', companyName: 'Summit Structural & Stucco', contactPerson: 'Mark Bell', email: 'mark@summitstucco.example.com', phone: '+1 (555) 410-0008', category: 'General Maintenance', serviceArea: 'Dallas & Denver', status: 'Active' },
];

export const INITIAL_MAINTENANCE: MaintenanceRequest[] = [
  {
    id: 'MR-4001', customerId: 'CUST-1006', propertyId: 'PROP-106', category: 'Fireplace Services',
    description: 'Gas fireplace pilot light not igniting and glass panel soot buildup reported by owner.',
    priority: 'High', submittedDate: '2026-12-15', assignedStaffId: 'Raul', contractorId: 'CON-02',
    appointmentDate: '2026-12-18', estimatedCost: 320, actualCost: 0, customerFee: 75, status: 'Customer Confirmation Pending',
    attachments: ['fireplace_issue_photo.jpg'],
    customerUpdates: [{ id: 'cu1', date: '2026-12-15', author: 'Raul', text: 'Desert Hearth & Fireplace proposed Dec 18 at 2:00 PM. Please confirm.' }],
    internalNotes: [{ id: 'in1', date: '2026-12-15', author: 'Raul', text: 'PRIVATE: Builder warranty expired; standard $75 coordination fee applies.' }],
  },
  {
    id: 'MR-4002', customerId: 'CUST-1003', propertyId: 'PROP-103', category: 'HVAC',
    description: 'Chiller unit #2 vibrating excessively and tripping breaker on floor 6.',
    priority: 'Urgent', submittedDate: '2026-12-14', assignedStaffId: 'Raul', contractorId: 'CON-01',
    appointmentDate: '2026-12-16', estimatedCost: 1450, actualCost: 1450, customerFee: 220, status: 'In Progress',
    attachments: ['chiller_error_code.jpg'],
    customerUpdates: [{ id: 'cu2', date: '2026-12-14', author: 'Raul', text: 'Apex HVAC dispatched for emergency inspection.' }],
    internalNotes: [{ id: 'in2', date: '2026-12-14', author: 'Raul', text: 'PRIVATE: Compressor bearing worn; vendor quote $1,450.' }],
  },
  {
    id: 'MR-4003', customerId: 'CUST-1005', propertyId: 'PROP-105', category: 'Plumbing',
    description: 'Main lobby restroom water line pressure drop.',
    priority: 'High', submittedDate: '2026-12-12', assignedStaffId: 'Raul', contractorId: 'CON-04',
    appointmentDate: '2026-12-17', estimatedCost: 480, actualCost: 0, customerFee: 90, status: 'Scheduled',
    attachments: ['lobby_valve.jpg'],
    customerUpdates: [{ id: 'cu3', date: '2026-12-13', author: 'Raul', text: 'Metro Plumbing scheduled for Dec 17.' }],
    internalNotes: [],
  },
  {
    id: 'MR-4004', customerId: 'CUST-1008', propertyId: 'PROP-108', category: 'Electrical',
    description: 'Exterior parking lot LED poles 3 and 4 flickering.',
    priority: 'Normal', submittedDate: '2026-12-10', assignedStaffId: 'Raul', contractorId: 'CON-05',
    appointmentDate: '2026-12-19', estimatedCost: 390, actualCost: 0, customerFee: 65, status: 'Scheduled',
    attachments: [], customerUpdates: [], internalNotes: [],
  },
  {
    id: 'MR-4005', customerId: 'CUST-1001', propertyId: 'PROP-101', category: 'Inspection',
    description: 'Annual fire sprinkler & backflow preventer compliance inspection.',
    priority: 'Normal', submittedDate: '2026-12-01', assignedStaffId: 'Raul', contractorId: 'CON-04',
    appointmentDate: '2026-12-05', estimatedCost: 250, actualCost: 250, customerFee: 50, status: 'Completed',
    attachments: ['inspection_cert_2026.pdf'],
    completionEvidence: {
      date: '2026-12-05', contractorName: 'Metro Plumbing & Pipe', workDescription: 'Tested all 4 zones; passed.',
      beforePhotos: ['valve_before.jpg'], afterPhotos: ['valve_tagged.jpg'], invoiceRef: 'INV-1001',
    },
    customerUpdates: [{ id: 'cu4', date: '2026-12-05', author: 'Raul', text: 'Inspection passed. Certificate uploaded.' }],
    internalNotes: [],
  },
  {
    id: 'MR-4006', customerId: 'CUST-1003', propertyId: 'PROP-103', category: 'Landscaping',
    description: 'Winterize courtyard irrigation lines before freeze.',
    priority: 'High', submittedDate: '2026-12-03', assignedStaffId: 'Raul', contractorId: 'CON-06',
    appointmentDate: '2026-12-06', estimatedCost: 310, actualCost: 310, customerFee: 60, status: 'Completed',
    attachments: [], customerUpdates: [], internalNotes: [],
  },
  {
    id: 'MR-4007', customerId: 'CUST-1002', propertyId: 'PROP-102', category: 'General Maintenance',
    description: 'Suite 202 balcony sliding door track misaligned.',
    priority: 'Low', submittedDate: '2026-12-08', assignedStaffId: 'Raul', contractorId: 'CON-08',
    appointmentDate: '2026-12-20', estimatedCost: 180, actualCost: 0, customerFee: 40, status: 'Contractor Contacted',
    attachments: [], customerUpdates: [], internalNotes: [],
  },
  {
    id: 'MR-4008', customerId: 'CUST-1005', propertyId: 'PROP-105', category: 'Structural Repairs',
    description: 'Hairline stucco crack near loading dock overhang.',
    priority: 'Normal', submittedDate: '2026-12-15', assignedStaffId: 'Raul', contractorId: 'CON-08',
    appointmentDate: '2026-12-22', estimatedCost: 420, actualCost: 0, customerFee: 75, status: 'New',
    attachments: ['stucco_crack.jpg'], customerUpdates: [], internalNotes: [],
  },
  {
    id: 'MR-4009', customerId: 'CUST-1015', propertyId: 'PROP-112', category: 'Pool Cleaning',
    description: 'Pool heater thermostat sensor showing fault code E04.',
    priority: 'Normal', submittedDate: '2026-12-11', assignedStaffId: 'Raul', contractorId: 'CON-03',
    appointmentDate: '2026-12-17', estimatedCost: 220, actualCost: 0, customerFee: 45, status: 'Appointment Proposed',
    attachments: [], customerUpdates: [], internalNotes: [],
  },
  {
    id: 'MR-4010', customerId: 'CUST-1007', propertyId: 'PROP-107', category: 'Cleaning',
    description: 'Post-renovation deep clean for executive conference wing.',
    priority: 'Low', submittedDate: '2026-12-13', assignedStaffId: 'Raul',
    appointmentDate: '2026-12-21', estimatedCost: 650, actualCost: 0, customerFee: 100, status: 'Under Review',
    attachments: [], customerUpdates: [], internalNotes: [],
  },
  {
    id: 'MR-4011', customerId: 'CUST-1010', propertyId: 'PROP-110', category: 'HVAC',
    description: 'Guest house mini-split AC condensate drain clogged.',
    priority: 'Normal', submittedDate: '2026-12-07', assignedStaffId: 'Raul', contractorId: 'CON-01',
    appointmentDate: '2026-12-09', estimatedCost: 195, actualCost: 195, customerFee: 45, status: 'Closed',
    attachments: [], customerUpdates: [], internalNotes: [],
  },
  {
    id: 'MR-4012', customerId: 'CUST-1012', propertyId: 'PROP-111', category: 'Plumbing',
    description: '2nd floor guest bath faucet cartridge dripping.',
    priority: 'Low', submittedDate: '2026-12-14', assignedStaffId: 'Raul', contractorId: 'CON-04',
    appointmentDate: '2026-12-23', estimatedCost: 160, actualCost: 0, customerFee: 40, status: 'Contractor Required',
    attachments: [], customerUpdates: [], internalNotes: [],
  },
];

export const INITIAL_RECURRING: RecurringService[] = [
  { id: 'REC-01', customerId: 'CUST-1015', propertyId: 'PROP-112', serviceType: 'Pool Cleaning & Chemical Balance', contractorId: 'CON-03', frequency: 'Weekly', startDate: '2026-01-01', nextServiceDate: '2026-12-21', vendorCost: 140, companyFee: 45, customerBillingAmount: 185, status: 'Active' },
  { id: 'REC-02', customerId: 'CUST-1006', propertyId: 'PROP-106', serviceType: 'Pool & Spa Monthly Maintenance', contractorId: 'CON-03', frequency: 'Monthly', startDate: '2025-06-01', nextServiceDate: '2027-01-01', vendorCost: 220, companyFee: 60, customerBillingAmount: 280, status: 'Active' },
  { id: 'REC-03', customerId: 'CUST-1001', propertyId: 'PROP-101', serviceType: 'HVAC Filter & Smart Home Check', contractorId: 'CON-01', frequency: 'Quarterly', startDate: '2025-05-01', nextServiceDate: '2027-02-01', vendorCost: 180, companyFee: 50, customerBillingAmount: 230, status: 'Active' },
  { id: 'REC-04', customerId: 'CUST-1003', propertyId: 'PROP-103', serviceType: 'Courtyard Landscaping & Grounds', contractorId: 'CON-06', frequency: 'Monthly', startDate: '2025-01-01', nextServiceDate: '2027-01-05', vendorCost: 650, companyFee: 150, customerBillingAmount: 800, status: 'Active' },
  { id: 'REC-05', customerId: 'CUST-1005', propertyId: 'PROP-105', serviceType: 'Commercial Plaza Sweeping & Lighting', contractorId: 'CON-08', frequency: 'Monthly', startDate: '2024-04-01', nextServiceDate: '2027-01-03', vendorCost: 480, companyFee: 120, customerBillingAmount: 600, status: 'Active' },
  { id: 'REC-06', customerId: 'CUST-1010', propertyId: 'PROP-110', serviceType: 'Marina Villa Pool & Dock Care', contractorId: 'CON-03', frequency: 'Monthly', startDate: '2025-03-01', nextServiceDate: '2027-01-02', vendorCost: 300, companyFee: 80, customerBillingAmount: 380, status: 'Active' },
  { id: 'REC-07', customerId: 'CUST-1008', propertyId: 'PROP-108', serviceType: 'Common Area HVAC & Boiler Check', contractorId: 'CON-01', frequency: 'Quarterly', startDate: '2026-04-01', nextServiceDate: '2027-01-15', vendorCost: 420, companyFee: 95, customerBillingAmount: 515, status: 'Active' },
  { id: 'REC-08', customerId: 'CUST-1002', propertyId: 'PROP-102', serviceType: 'Exterior Landscaping & Courtyard', contractorId: 'CON-06', frequency: 'Monthly', startDate: '2026-06-01', nextServiceDate: '2027-01-10', vendorCost: 520, companyFee: 110, customerBillingAmount: 630, status: 'Paused' },
];

export const INITIAL_VENDOR_PAYMENTS: VendorPayment[] = [
  { id: 'VP-01', contractorId: 'CON-04', requestId: 'MR-4005', propertyId: 'PROP-101', vendorInvoiceRef: 'MP-9921', amount: 250, dueDate: '2026-12-20', status: 'Paid' },
  { id: 'VP-02', contractorId: 'CON-06', requestId: 'MR-4006', propertyId: 'PROP-103', vendorInvoiceRef: 'VL-4410', amount: 310, dueDate: '2026-12-22', status: 'Approved' },
  { id: 'VP-03', contractorId: 'CON-01', requestId: 'MR-4002', propertyId: 'PROP-103', vendorInvoiceRef: 'AH-8812', amount: 1450, dueDate: '2026-12-28', status: 'Pending' },
  { id: 'VP-04', contractorId: 'CON-01', requestId: 'MR-4011', propertyId: 'PROP-110', vendorInvoiceRef: 'AH-8790', amount: 195, dueDate: '2026-12-18', status: 'Paid' },
  { id: 'VP-05', contractorId: 'CON-03', requestId: 'REC-01', propertyId: 'PROP-112', vendorInvoiceRef: 'CC-3012', amount: 140, dueDate: '2026-12-25', status: 'Scheduled' },
  { id: 'VP-06', contractorId: 'CON-02', requestId: 'MR-4001', propertyId: 'PROP-106', vendorInvoiceRef: 'DH-1029', amount: 320, dueDate: '2026-12-30', status: 'Pending' },
  { id: 'VP-07', contractorId: 'CON-04', requestId: 'MR-4003', propertyId: 'PROP-105', vendorInvoiceRef: 'MP-9955', amount: 480, dueDate: '2026-12-29', status: 'Pending' },
  { id: 'VP-08', contractorId: 'CON-05', requestId: 'MR-4004', propertyId: 'PROP-108', vendorInvoiceRef: 'BL-5501', amount: 390, dueDate: '2026-12-31', status: 'Pending' },
];

export const INITIAL_TASKS: TaskItem[] = Array.from({ length: 20 }, (_, i) => {
  const idx = i + 1;
  const businesses: ('Arcadia Design Co.' | 'CAVR' | 'RG Real Estate')[] = ['CAVR', 'Arcadia Design Co.', 'RG Real Estate'];
  const statuses: TaskItem['status'][] = ['To Do', 'In Progress', 'Waiting', 'Under Review', 'Completed'];
  const priorities: TaskItem['priority'][] = ['Normal', 'High', 'Urgent', 'Low'];
  return {
    id: `TSK-${100 + idx}`,
    title: [
      'Confirm fireplace appointment with Evelyn Sinclair',
      'Upload 3D lobby renders for Beaumont review',
      'Verify Chiller #2 parts delivery for Meridian North',
      'Prepare monthly pool cleaning invoice for Lakeview',
      'Send Belvedere Villa disclosure packet',
      'Follow up with Metro Plumbing on lobby valve',
      'Review Veritas HQ final punch-list',
      'Update Beacon Hill rental listing photos',
      'Log walnut millwork installation progress',
      'Confirm HOA approval for Coral Gables facade',
      'Schedule LED pole inspection at Crestview',
      'Approve CrystalClear Pool Care vendor payment',
      'Route Gmail inquiry from Horizon Capital',
      'Prepare Q1 recurring service schedule',
      'Check furniture freight tracking for Belvedere',
      'Verify fire sprinkler certificate upload',
      'Draft invoice for Oakridge Penthouse milestone',
      'Assign stucco repair to Summit Structural',
      'Update customer-visible notes on MR-4001',
      'Archive completed 3D visualization files',
    ][i],
    description: 'Operational task delegated within RG ENTERPRISE.',
    business: businesses[i % 3],
    customerId: INITIAL_CUSTOMERS[i % INITIAL_CUSTOMERS.length].id,
    propertyId: INITIAL_PROPERTIES[i % INITIAL_PROPERTIES.length].id,
    relatedRef: i % 3 === 0 ? `MR-400${(i % 8) + 1}` : `ARC-20${(i % 6) + 1}`,
    assignedTo: i % 2 === 0 ? 'Raul (Operations)' : 'Elena (Client Ops)',
    priority: priorities[i % 4],
    dueDate: `2026-12-${String(16 + (i % 12)).padStart(2, '0')}`,
    status: statuses[i % 5],
  };
});

export const INITIAL_CONVERSATIONS: Conversation[] = Array.from({ length: 15 }, (_, i) => {
  const channels: Conversation['channel'][] = ['WhatsApp', 'Gmail', 'Google Voice', 'Internal Note'];
  const groups: Conversation['routingGroup'][] = ['Business Operations', 'Customer Relations', 'Marketing / Administration', 'Website / Development'];
  const cust = INITIAL_CUSTOMERS[i % INITIAL_CUSTOMERS.length];
  return {
    id: `CONV-${301 + i}`,
    participantName: cust.name,
    participantType: i % 5 === 4 ? 'Contractor' : 'Customer',
    business: cust.business,
    customerId: cust.id,
    propertyId: INITIAL_PROPERTIES[i % INITIAL_PROPERTIES.length].id,
    relatedRef: i % 2 === 0 ? `MR-400${(i % 8) + 1}` : `ARC-20${(i % 6) + 1}`,
    channel: channels[i % 4],
    routingGroup: groups[i % 4],
    assignedStaff: i % 2 === 0 ? 'Raul' : 'Elena',
    status: i < 4 ? 'Open' : i < 9 ? 'Routed' : 'Resolved',
    lastUpdated: `2026-12-${String(10 + (i % 6)).padStart(2, '0')} 14:20`,
    messages: [
      { id: `m-${i}-1`, sender: cust.name, time: '10:15 AM', text: i === 0 ? 'Hi, our gas fireplace pilot light won’t ignite. Attached a photo.' : `Following up on our ${cust.business} request.` },
    ],
    internalNotes: 'Route to operations and link to property profile.',
  };
});

export const INITIAL_INVOICES: CustomerInvoice[] = Array.from({ length: 10 }, (_, i) => {
  const cust = INITIAL_CUSTOMERS[i % INITIAL_CUSTOMERS.length];
  const serviceCost = 350 + i * 180;
  const vendorCost = 220 + i * 110;
  const companyFee = 75 + i * 35;
  const tax = Math.round((serviceCost + companyFee) * 0.08);
  const statuses: CustomerInvoice['status'][] = ['Paid (Demo)', 'Sent (Simulated)', 'Pending Review', 'Overdue', 'Draft'];
  return {
    id: `INV-${1001 + i}`,
    customerId: cust.id,
    propertyId: INITIAL_PROPERTIES[i % INITIAL_PROPERTIES.length].id,
    business: cust.business,
    relatedRef: i % 2 === 0 ? `MR-400${(i % 8) + 1}` : `ARC-20${(i % 6) + 1}`,
    invoiceDate: `2026-12-${String(1 + i).padStart(2, '0')}`,
    dueDate: `2026-12-${String(15 + i).padStart(2, '0')}`,
    serviceCost,
    vendorCost,
    companyFee,
    tax,
    totalAmount: serviceCost + companyFee + tax,
    status: statuses[i % 5],
    lineItems: [
      { description: 'Service & Contractor Execution', amount: serviceCost },
      { description: 'RG Enterprise Coordination Fee', amount: companyFee },
    ],
  };
});

export const INITIAL_PRODUCTS: ProductItem[] = [
  { id: 'PRD-01', name: 'Oslo Bouclé Modular Sofa', category: 'Sofas', description: 'Curved 3-seater bouclé sofa featured in Oakridge Penthouse.', projectId: 'ARC-201', propertyId: 'PROP-101', brand: 'Nordic Living', price: 3850, affiliateUrl: 'https://affiliate.example.com/oslo-sofa', status: 'Showcased' },
  { id: 'PRD-02', name: 'Walnut Fluted Credenza', category: 'Furniture', description: 'Solid American walnut media console.', projectId: 'ARC-201', propertyId: 'PROP-101', brand: 'Atelier Wood', price: 2400, affiliateUrl: 'https://affiliate.example.com/walnut-credenza', status: 'Showcased' },
  { id: 'PRD-03', name: 'Alabaster Linear Chandelier', category: 'Lighting', description: 'Brass & carved alabaster pendant.', projectId: 'ARC-201', propertyId: 'PROP-101', brand: 'Lumina Studio', price: 1650, affiliateUrl: 'https://affiliate.example.com/alabaster-light', status: 'Showcased' },
  { id: 'PRD-04', name: 'Coastal Teak Lounge Chair', category: 'Chairs', description: 'Woven rope & teak hospitality lounge chair.', projectId: 'ARC-202', propertyId: 'PROP-102', brand: 'Harbor Craft', price: 980, affiliateUrl: 'https://affiliate.example.com/teak-chair', status: 'Showcased' },
  { id: 'PRD-05', name: 'Travertine Plinth Coffee Table', category: 'Tables', description: 'Honed Italian travertine low table.', projectId: 'ARC-207', propertyId: 'PROP-106', brand: 'Stone & Form', price: 1920, affiliateUrl: 'https://affiliate.example.com/travertine-table', status: 'Showcased' },
  ...Array.from({ length: 10 }, (_, i) => ({
    id: `PRD-${String(6 + i).padStart(2, '0')}`,
    name: `Curated Design Piece #${6 + i}`,
    category: (['Décor', 'Home Accessories', 'Lighting', 'Chairs', 'Tables'] as ProductItem['category'][])[i % 5],
    description: 'Approved interior design product from Arcadia projects.',
    projectId: `ARC-20${(i % 6) + 1}`,
    propertyId: INITIAL_PROPERTIES[i % INITIAL_PROPERTIES.length].id,
    brand: 'Arcadia Curated',
    price: 450 + i * 120,
    affiliateUrl: `https://affiliate.example.com/product-${6 + i}`,
    status: (i < 6 ? 'Showcased' : 'Approved') as ProductItem['status'],
  })),
];

export const INITIAL_PRODUCT_ORDERS: ProductOrder[] = [
  { id: 'ORD-501', customerId: 'CUST-1001', propertyId: 'PROP-101', productId: 'PRD-01', quantity: 1, orderStatus: 'Delivered', deliveryStatus: 'Delivered', installationStatus: 'Installed', contractorId: 'CON-07', projectId: 'ARC-201' },
  { id: 'ORD-502', customerId: 'CUST-1006', propertyId: 'PROP-106', productId: 'PRD-05', quantity: 2, orderStatus: 'Shipped', deliveryStatus: 'In Transit', installationStatus: 'Scheduled', contractorId: 'CON-07', projectId: 'ARC-207' },
];

export const INITIAL_INQUIRIES: PropertyInquiry[] = [
  { id: 'INQ-701', customerName: 'Evelyn Sinclair', customerId: 'CUST-1006', email: 'evelyn@sinclairstudio.example.com', phone: '+1 (555) 310-1006', inquiryType: 'Buy', propertyId: 'PROP-106', budgetRange: '$2.8M – $3.1M', message: 'Requesting private showing next Thursday.', assignedOperator: 'Elena', status: 'Viewing Scheduled', createdDate: '2026-12-12' },
  { id: 'INQ-702', customerName: 'Olivia Mercer', customerId: 'CUST-1012', email: 'olivia.mercer@mercerlaw.example.com', phone: '+1 (555) 310-1012', inquiryType: 'Rent', propertyId: 'PROP-111', budgetRange: '$7,500 – $8,200/mo', message: '12-month corporate lease inquiry.', assignedOperator: 'Elena', status: 'Qualified', createdDate: '2026-12-13' },
  { id: 'INQ-703', customerName: 'Thomas Wright', customerId: 'CUST-1009', email: 'twright@wrightbuilders.example.com', phone: '+1 (555) 310-1009', inquiryType: 'Buy', propertyId: 'PROP-109', budgetRange: '$3.5M', message: 'Submitting LOI for Riverside Lofts.', assignedOperator: 'Raul', status: 'Negotiation', createdDate: '2026-12-09' },
  { id: 'INQ-704', customerName: 'Hannah Lindqvist', customerId: 'CUST-1004', email: 'hannah@nordicventures.example.com', phone: '+1 (555) 310-1004', inquiryType: 'Rent', propertyId: 'PROP-104', budgetRange: '$34k/mo', message: 'Expanding to Floor 3 in Q1.', assignedOperator: 'Elena', status: 'Contacted', createdDate: '2026-12-14' },
  { id: 'INQ-705', customerName: 'Julian Vance', customerId: 'CUST-1013', email: 'julian.vance@horizon.example.com', phone: '+1 (555) 310-1013', inquiryType: 'Buy', propertyId: 'PROP-105', budgetRange: '$2.1M', message: 'Requesting commercial cap rate summary.', assignedOperator: 'Raul', status: 'New', createdDate: '2026-12-15' },
  { id: 'INQ-706', customerName: 'Nadia Al-Mansoor', customerId: 'CUST-1010', email: 'nadia@almansoor.example.com', phone: '+1 (555) 310-1010', inquiryType: 'Buy', propertyId: 'PROP-110', budgetRange: '$4.2M', message: 'Closed transaction for Coral Gables Villa.', assignedOperator: 'Raul', status: 'Converted', createdDate: '2026-11-20' },
];

export const INITIAL_DOCUMENTS: PortalDocument[] = Array.from({ length: 20 }, (_, i) => {
  const cats: PortalDocument['category'][] = ['Floor Plans', '3D Designs', 'Service Reports', 'Vendor Invoices', 'Customer Invoices', 'Property Documents', 'Contracts', 'Before / After Photographs'];
  const biz: PortalDocument['business'][] = ['Arcadia Design Co.', 'CAVR', 'RG Real Estate'];
  const srcs: PortalDocument['storageSource'][] = ['Local Demo', 'Google Drive (Planned)', 'Dropbox (Planned)'];
  return {
    id: `DOC-${801 + i}`,
    name: `RG_Enterprise_Demo_File_${i + 1}.${i % 4 === 1 ? 'png' : 'pdf'}`,
    category: cats[i % cats.length],
    business: biz[i % 3],
    customerId: INITIAL_CUSTOMERS[i % INITIAL_CUSTOMERS.length].id,
    propertyId: INITIAL_PROPERTIES[i % INITIAL_PROPERTIES.length].id,
    relatedRef: i % 3 === 0 ? `ARC-20${(i % 6) + 1}` : `MR-400${(i % 8) + 1}`,
    fileType: i % 4 === 1 ? 'PNG' : 'PDF',
    fileSize: `${(1.2 + (i % 5) * 0.8).toFixed(1)} MB`,
    uploadedDate: `2026-12-${String(1 + (i % 15)).padStart(2, '0')}`,
    visibility: i % 3 === 0 ? 'Internal' : 'Client Visible',
    storageSource: srcs[i % 3],
  };
});

export const INITIAL_APPOINTMENTS: Appointment[] = Array.from({ length: 10 }, (_, i) => {
  const types: Appointment['type'][] = ['Design Consultation', 'Property Inspection', 'Maintenance Visit', 'Contractor Visit', 'Real Estate Meeting', 'Furniture Installation'];
  const biz: Appointment['business'][] = ['Arcadia Design Co.', 'CAVR', 'RG Real Estate'];
  const statuses: Appointment['status'][] = ['Scheduled', 'Customer Confirmation Pending', 'Proposed', 'Completed', 'Scheduled'];
  return {
    id: `APT-${901 + i}`,
    customerId: INITIAL_CUSTOMERS[i % INITIAL_CUSTOMERS.length].id,
    propertyId: INITIAL_PROPERTIES[i % INITIAL_PROPERTIES.length].id,
    business: biz[i % 3],
    type: types[i % types.length],
    assignee: i % 2 === 0 ? 'Raul + Contractor' : 'Marcus Sterling',
    date: `2026-12-${String(16 + (i % 10)).padStart(2, '0')}`,
    startTime: `${9 + (i % 6)}:00`,
    endTime: `${10 + (i % 6)}:00`,
    status: statuses[i % statuses.length],
    notes: 'Scheduled via RG ENTERPRISE central calendar.',
  };
});

export const INITIAL_SETTINGS: PortalSettings = {
  companyName: 'RG ENTERPRISE',
  tagline: 'Centralized Business Operating System • Arcadia Design Co. • CAVR • RG Real Estate',
  email: 'operations@rgenterprise.example.com',
  phone: '+1 (555) 200-9000',
  address: '100 Enterprise Plaza, Suite 1200, Austin, TX 78701',
  currency: 'USD',
  dateFormat: 'YYYY-MM-DD',
};
