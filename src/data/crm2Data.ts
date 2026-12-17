import rawSheetData from './sheetData.json';
import {
  Company,
  Lead,
  BdmContact,
  Prospect,
  WholesaleDeal,
  StagingJob,
  Campaign,
  MiscOpportunity,
} from '../types/portal';

const sheets = rawSheetData as Record<string, Record<string, unknown>[]>;

function str(val: unknown): string {
  if (val === undefined || val === null) return '';
  return String(val).trim();
}

function num(val: unknown): number {
  if (typeof val === 'number') return val;
  const parsed = Number(String(val ?? '').replace(/[^0-9.-]/g, ''));
  return Number.isFinite(parsed) ? parsed : 0;
}

// 1. BDMs (22 rows from 'BDMs' sheet)
export const INITIAL_BDMS: BdmContact[] = (sheets['BDMs'] || []).map((r, idx) => {
  const loc = str(r['Location']);
  const [city = '', state = ''] = loc.split(',').map((s) => s.trim());
  const rawStatus = str(r['Status'] || r['C/M/R'] || 'C');
  return {
    id: `BDM-${idx + 1}`,
    name: str(r['Name'] || r['BDM Name'] || Object.values(r)[0]),
    title: 'Business Development Manager',
    linkedinUrl: str(r['LinkedIn'] || r['LI Link'] || r['LinkedIn URL']),
    company: str(r['Company']),
    city,
    state,
    email: str(r['Email']),
    phone: str(r['Phone']),
    status: (['C', 'M', 'R'].includes(rawStatus) ? rawStatus : 'C') as BdmContact['status'],
    notes: str(r['Notes']),
    sourceSheet: 'BDMs',
    sourceRow: idx + 2,
  };
});

// 2. Wholesale Deals (11 rows from 'Wholesale Deals' sheet)
export const INITIAL_WHOLESALE: WholesaleDeal[] = (sheets['Wholesale Deals'] || []).map((r, idx) => {
  const title = str(r['Deal Name'] || r['Property'] || r['Project / Opporutnity'] || Object.values(r)[0]);
  const price = num(r['Price'] || r['Asking Price']);
  return {
    id: `WD-${idx + 1}`,
    title,
    propertyAddress: str(r['Address'] || r['Property Address']) || title,
    purchasePrice: price,
    askingPrice: price,
    assignmentPrice: price,
    expectedSpread: 0,
    sellerContact: str(r['Seller'] || r['Contact']),
    buyerContact: str(r['Buyer']),
    stage: (str(r['Status']) || 'Evaluating') as WholesaleDeal['stage'],
    sharedWith: str(r['Shared'] || r['Partner']) ? [str(r['Shared'] || r['Partner'])] : [],
    notes: str(r['Notes'] || r['General notes']),
    priceHistory: [
      ...(r['L'] ? [{ date: 'Legacy Col L', askingPrice: num(r['L']), note: str(r['L']) }] : []),
      ...(r['U'] ? [{ date: 'Legacy Col U', askingPrice: num(r['U']), note: str(r['U']) }] : []),
    ],
    sourceSheet: 'Wholesale Deals',
    sourceRow: idx + 2,
  };
});

// 3. Property Staging (42 rows from 'Need Staging' sheet)
export const INITIAL_STAGING: StagingJob[] = (sheets['Need Staging'] || []).map((r, idx) => {
  const prop = str(r['Property'] || r['Address'] || Object.values(r)[0]);
  return {
    id: `STG-${idx + 1}`,
    propertyName: prop,
    propertyAddress: prop,
    mlsNumber: str(r['MLS'] || r['VIEW/MLS']),
    dom: num(r['DOM']),
    stagingStatus: (str(r['Staged?']) || 'Needs Staging') as StagingJob['stagingStatus'],
    photosRequired: str(r['New Pics?']).toLowerCase() === 'yes',
    itemRemovalRequired: false,
    assignedStaff: 'Staging Team',
    agentName: str(r['Agent'] || r['Contact']),
    agentPhone: str(r['Phone']),
    magazineSource: str(r['Magazine'] || r['Source']),
    price: num(r['Price']),
    notes: str(r['Notes']),
    sourceSheet: 'Need Staging',
    sourceRow: idx + 2,
  };
});

// 4. Prospects (206 rows from 'Prospects' sheet)
export const INITIAL_PROSPECTS: Prospect[] = (sheets['Prospects'] || []).map((r, idx) => ({
  id: `PROS-${idx + 1}`,
  teamOrAgentName: str(r['Team Name'] || r['Name'] || Object.values(r)[0]),
  company: str(r['Company'] || r['Brokerage']),
  listingsCount: num(r['Listings']),
  transactionVolume: num(r['Volume']),
  averagePrice: str(r['Average'] || r['Avg']),
  email: str(r['Email']),
  phone: str(r['Phone']),
  website: str(r['Website']),
  assignedBdm: str(r['BDM']),
  followUpStatus: 'New',
  sourceSheet: 'Prospects',
  sourceRow: idx + 2,
}));

// 5. Leads (38 rows from 'Biz Card Prospects' sheet)
export const INITIAL_LEADS: Lead[] = (sheets['Biz Card Prospects'] || []).map((r, idx) => {
  const first = str(r['First Name'] || r['First']);
  const last = str(r['Last Name'] || r['Last']);
  const fullName = `${first} ${last}`.trim() || str(Object.values(r)[0]);
  return {
    id: `LEAD-${idx + 1}`,
    title: `${fullName} — Business Card`,
    person: fullName,
    company: str(r['Company']),
    email: str(r['Email']),
    phone: str(r['Phone']),
    source: 'Business Card',
    department: 'RG Real Estate',
    stage: 'New',
    priority: 'Normal',
    expectedValue: 0,
    assignedTo: 'RG Team',
    nextFollowUp: '',
    sourceSheet: 'Biz Card Prospects',
    sourceRow: idx + 2,
  };
});

// 6. Companies (derived from unique companies in Prospects, BDMs, and White Label - Affiliates)
const companyMap = new Map<string, Company>();
[
  ...(sheets['White Label - Affiliates '] || []),
  ...(sheets['BDMs'] || []),
  ...(sheets['Prospects'] || []),
].forEach((r) => {
  const name = str(r['Company'] || r['Brokerage']);
  if (!name || companyMap.has(name.toLowerCase())) return;
  companyMap.set(name.toLowerCase(), {
    id: `COMP-${companyMap.size + 1}`,
    name,
    type: 'Partner / Brokerage',
    industry: 'Real Estate & Services',
    email: str(r['Email']),
    phone: str(r['Phone']),
    website: str(r['Website']),
    department: 'RG Real Estate',
    notes: '',
    status: 'Active',
  });
});
export const INITIAL_COMPANIES: Company[] = Array.from(companyMap.values());

// 7. Campaigns (from 2025 Mailing Lists, 2024 Holiday Cards Mailing List, 2024 Mailing List)
export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'CAMP-2025-MAIL',
    title: '2025 Mailing Lists',
    type: 'Physical Mailing',
    year: 2025,
    department: 'All',
    scheduledDate: '2025-12-01',
    status: 'Scheduled',
    recipientCount: (sheets['2025 Mailing Lists'] || []).length,
  },
  {
    id: 'CAMP-2024-HOLIDAY',
    title: '2024 Holiday Cards Mailing List',
    type: 'Holiday Cards',
    year: 2024,
    department: 'All',
    scheduledDate: '2024-12-15',
    status: 'Completed',
    recipientCount: (sheets['2024 Holiday Cards Mailing List'] || []).length,
  },
  {
    id: 'CAMP-2024-MAIL',
    title: '2024 Mailing List',
    type: 'Physical Mailing',
    year: 2024,
    department: 'All',
    scheduledDate: '2024-11-01',
    status: 'Completed',
    recipientCount: (sheets['2024 Mailing List'] || []).length,
  },
];

// 8. Misc. Opportunities (7 rows from 'Misc.' sheet)
export const INITIAL_MISC_OPPS: MiscOpportunity[] = (sheets['Misc.'] || []).map((r, idx) => ({
  id: `MISC-${idx + 1}`,
  name: str(Object.values(r)[0]) || `Misc Opportunity #${idx + 1}`,
  category: str(Object.values(r)[1]) || 'General',
  contactName: str(r['Contact'] || r['Name']),
  department: 'Review Queue',
  potentialValue: num(r['Value'] || r['Price']),
  notes: Object.values(r).map(str).filter(Boolean).join(' | '),
  status: 'In Review',
  sourceSheet: 'Misc.',
  sourceRow: idx + 2,
}));
