import * as XLSX from 'xlsx';

export interface ImportSheetSummary {
  sheetName: string;
  rowCount: number;
  targetModule: string;
}

export interface ParsedWorkbookResult {
  summaries: ImportSheetSummary[];
  totalRecords: number;
  bdmContacts: any[];
  wholesaleDeals: any[];
  stagingJobs: any[];
  prospects: any[];
  leads: any[];
  customers: any[];
}

function cleanStr(val: unknown): string {
  if (val === undefined || val === null) return '';
  return String(val).trim();
}

function isNonEmptyRow(row: Record<string, unknown>): boolean {
  return Object.values(row).some((v) => {
    if (v === undefined || v === null || v === false) return false;
    const s = String(v).trim();
    return s !== '' && s !== 'FALSE' && s !== 'false';
  });
}

export function parseMasterWorkbook(buffer: ArrayBuffer): ParsedWorkbookResult {
  const wb = XLSX.read(buffer, { type: 'array' });
  const summaries: ImportSheetSummary[] = [];

  const bdmContacts: any[] = [];
  const wholesaleDeals: any[] = [];
  const stagingJobs: any[] = [];
  const prospects: any[] = [];
  const leads: any[] = [];
  const customers: any[] = [];

  for (const sheetName of wb.SheetNames) {
    const ws = wb.Sheets[sheetName];
    if (!ws) continue;

    // Sheet 1: Notion RG Enterprise Master CRM has headers on row 2
    const rangeOpts = sheetName === 'Notion RG Enterprise Master CRM' ? { range: 1 } : {};
    const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, {
      defval: '',
      ...rangeOpts,
    });
    const rows = rawRows.filter(isNonEmptyRow);

    let targetModule = 'Legacy / Reference';

    if (sheetName === 'BDMs') {
      targetModule = 'BDMs & Affiliates';
      rows.forEach((r, idx) => {
        const name = cleanStr(r['Name'] || r['BDM Name']);
        if (!name) return;
        bdmContacts.push({
          id: `bdm-imp-${idx + 1}`,
          name,
          linkedinUrl: cleanStr(r['LinkedIn'] || r['LI Link'] || r['LinkedIn URL']),
          company: cleanStr(r['Company']),
          location: cleanStr(r['Location']),
          statusCode: cleanStr(r['Status'] || r['C/M/R'] || 'C'),
          sourceSheet: 'BDMs',
          sourceRow: idx + 2,
        });
      });
    } else if (sheetName === 'Wholesale Deals') {
      targetModule = 'Wholesale Deals';
      rows.forEach((r, idx) => {
        const title = cleanStr(r['Deal Name'] || r['Property'] || r['Project / Opporutnity'] || Object.values(r)[0]);
        if (!title) return;
        wholesaleDeals.push({
          id: `wd-imp-${idx + 1}`,
          dealName: title,
          address: cleanStr(r['Address'] || r['Property Address']),
          askingPrice: Number(String(r['Price'] || r['Asking Price'] || 0).replace(/[^0-9.-]/g, '')) || 0,
          status: cleanStr(r['Status'] || 'Active'),
          notes: cleanStr(r['Notes'] || r['General notes']),
          sourceSheet: 'Wholesale Deals',
          sourceRow: idx + 2,
        });
      });
    } else if (sheetName === 'Need Staging') {
      targetModule = 'Property Staging';
      rows.forEach((r, idx) => {
        const prop = cleanStr(r['Property'] || r['Address'] || Object.values(r)[0]);
        if (!prop) return;
        stagingJobs.push({
          id: `stg-imp-${idx + 1}`,
          propertyAddress: prop,
          mlsNumber: cleanStr(r['MLS'] || r['VIEW/MLS']),
          dom: cleanStr(r['DOM']),
          staged: cleanStr(r['Staged?'] || 'Pending'),
          newPics: cleanStr(r['New Pics?'] || 'No'),
          agentName: cleanStr(r['Agent'] || r['Contact']),
          sourceSheet: 'Need Staging',
          sourceRow: idx + 2,
        });
      });
    } else if (sheetName === 'Prospects') {
      targetModule = 'Prospects';
      rows.forEach((r, idx) => {
        const team = cleanStr(r['Team Name'] || r['Name'] || Object.values(r)[0]);
        if (!team) return;
        prospects.push({
          id: `pros-imp-${idx + 1}`,
          teamName: team,
          company: cleanStr(r['Company'] || r['Brokerage']),
          listings: Number(r['Listings'] || 0) || 0,
          volume: cleanStr(r['Volume']),
          averagePrice: cleanStr(r['Average'] || r['Avg']),
          email: cleanStr(r['Email']),
          phone: cleanStr(r['Phone']),
          website: cleanStr(r['Website']),
          sourceSheet: 'Prospects',
          sourceRow: idx + 2,
        });
      });
    } else if (sheetName === 'Biz Card Prospects') {
      targetModule = 'Leads';
      rows.forEach((r, idx) => {
        const first = cleanStr(r['First Name'] || r['First']);
        const last = cleanStr(r['Last Name'] || r['Last']);
        const fullName = `${first} ${last}`.trim() || cleanStr(Object.values(r)[0]);
        if (!fullName) return;
        leads.push({
          id: `lead-imp-${idx + 1}`,
          title: `${fullName} — Business Card`,
          contactName: fullName,
          company: cleanStr(r['Company']),
          email: cleanStr(r['Email']),
          phone: cleanStr(r['Phone']),
          source: 'Business Card',
          stage: 'New Lead',
          sourceSheet: 'Biz Card Prospects',
          sourceRow: idx + 2,
        });
      });
    } else if (
      sheetName === 'RG Enterprise Master CRM - Mast' ||
      sheetName === 'Notion RG Enterprise Master CRM'
    ) {
      targetModule = 'Customers / Master Contacts';
      rows.forEach((r, idx) => {
        const name = cleanStr(r['Name'] || r['Preferred Name']);
        if (!name) return;
        customers.push({
          id: `cust-imp-${sheetName.slice(0, 4)}-${idx + 1}`,
          name,
          preferredName: cleanStr(r['Preferred Name']),
          email: cleanStr(r['Email']),
          secondaryEmail: cleanStr(r['2nd Email']),
          phone: cleanStr(r['Phone Number']),
          secondaryPhone: cleanStr(r['2nd Phone']),
          address: cleanStr(r['Mailing Adress'] || r['Mailing Address']),
          zipCode: cleanStr(r['Zipcode']),
          relationship: cleanStr(r['Relationship']),
          project: cleanStr(r['Project']),
          holidayCard: cleanStr(r['Holiday Card?']),
          w9Link: cleanStr(r['W9 - Contractors']),
          externalNotionId: cleanStr(r['Page ID']),
          sourceSheet: sheetName,
          sourceRow: idx + 2,
        });
      });
    }

    summaries.push({
      sheetName,
      rowCount: rows.length,
      targetModule,
    });
  }

  const totalRecords = summaries.reduce((acc, s) => acc + s.rowCount, 0);

  return {
    summaries,
    totalRecords,
    bdmContacts,
    wholesaleDeals,
    stagingJobs,
    prospects,
    leads,
    customers,
  };
}

export interface NotionTaskRecord {
  externalUniqueKey: string;
  externalSourceId: string;
  sourceUrl: string;
  sourceSystem: string;
  sourceDatabase: string;
  taskName: string;
  projectName: string;
  dueDate: string;
  priority: string;
  sourceAssigneeIds: string[];
  sourceStatus: string;
  normalizedStatus: string;
  description: string;
  category: string;
  migrationStatus: 'Imported' | 'Needs Review' | 'Skipped (Duplicate)';
}

export interface NotionDryRunReport {
  totalRows: number;
  toCreate: number;
  duplicatesSkipped: number;
  flaggedForReview: number;
  tasks: NotionTaskRecord[];
}

function normalizeNotionStatus(raw: string): string {
  const s = raw.trim().toLowerCase();
  if (s === 'done') return 'Completed';
  if (s === 'inprogress' || s === 'started' || s === 'starte') return 'In Progress';
  if (s === 'need review') return 'Under Review';
  if (s === 'pending/ follow-up') return 'Waiting';
  return 'To Do';
}

export function parseNotionWorkbook(
  buffer: ArrayBuffer,
  existingKeys: Set<string>
): NotionDryRunReport {
  const wb = XLSX.read(buffer, { type: 'array' });
  const ws = wb.Sheets['Task_Master'];
  if (!ws) {
    throw new Error('Worksheet "Task_Master" not found in this workbook.');
  }

  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: '' });
  const tasks: NotionTaskRecord[] = [];
  let toCreate = 0;
  let duplicatesSkipped = 0;
  let flaggedForReview = 0;

  for (const r of rows) {
    const taskName = cleanStr(r['Task Name']);
    if (!taskName) continue;

    const externalUniqueKey = cleanStr(r['Source Record Key']) || `notion:${cleanStr(r['Notion Page ID'])}`;
    const isDuplicate = existingKeys.has(externalUniqueKey);

    let assigneeIds: string[] = [];
    const rawAssignees = cleanStr(r['Assigned To (Notion User IDs JSON)']);
    if (rawAssignees) {
      try {
        const parsed = JSON.parse(rawAssignees);
        if (Array.isArray(parsed)) assigneeIds = parsed.map(String);
      } catch {
        assigneeIds = [rawAssignees];
      }
    }

    const projectName = cleanStr(r['Project / Client']);
    const sourceStatus = cleanStr(r['Status']);
    const needsReview = !projectName || assigneeIds.length > 0;

    let migrationStatus: NotionTaskRecord['migrationStatus'] = 'Imported';
    if (isDuplicate) {
      migrationStatus = 'Skipped (Duplicate)';
      duplicatesSkipped++;
    } else {
      toCreate++;
      if (needsReview) {
        migrationStatus = 'Needs Review';
        flaggedForReview++;
      }
    }

    tasks.push({
      externalUniqueKey,
      externalSourceId: cleanStr(r['Notion Page ID']),
      sourceUrl: cleanStr(r['Original Notion URL']),
      sourceSystem: cleanStr(r['Source System']) || 'Notion',
      sourceDatabase: cleanStr(r['Source Database']) || 'Task Management',
      taskName,
      projectName,
      dueDate: cleanStr(r['Due Date Start']),
      priority: cleanStr(r['Priority']),
      sourceAssigneeIds: assigneeIds,
      sourceStatus,
      normalizedStatus: normalizeNotionStatus(sourceStatus),
      description: cleanStr(r['Notes & Details']),
      category: cleanStr(r['Category']),
      migrationStatus,
    });
  }

  return {
    totalRows: tasks.length,
    toCreate,
    duplicatesSkipped,
    flaggedForReview,
    tasks,
  };
}
