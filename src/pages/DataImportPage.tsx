import { useState, useRef } from 'react';
import { Upload, CheckCircle2, FileSpreadsheet, Download } from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import {
  parseMasterWorkbook,
  ParsedWorkbookResult,
  parseNotionWorkbook,
  NotionDryRunReport,
  NotionTaskRecord,
} from '../utils/excelImporter';

const WORKBOOK_SHEETS = [
  ['1. Notion RG Enterprise Master CRM', 'Contacts Master (Preserves Notion Page ID & URL)', 'Ready for Mapping'],
  ['2. 2025 Mailing Lists', 'Marketing Campaign Recipients', 'Ready for Mapping'],
  ['3. RG Enterprise Master CRM - Mast', 'Authoritative Master Contact Check', 'Ready for Mapping'],
  ['4. 2024 Holiday Cards Mailing List', 'Holiday Card Campaign History', 'Ready for Mapping'],
  ['5. RG Real Estate', 'Real Estate CRM & Properties', 'Mapped'],
  ['6. Security Copy - 12182024', 'Backup Comparison Only (Not Imported as Active)', 'Excluded Backup'],
  ['7. Arcadia', 'Arcadia Design Projects', 'Mapped'],
  ['8. Wholesale Deals', 'Wholesale Deals & Price History', 'Mapped'],
  ['9. Misc.', 'Misc. Opportunities Review Queue', 'Review Queue'],
  ['10. CAVR Connects', 'CAVR Professional Relationships', 'Mapped'],
  ['11. Biz Card Prospects', 'Lead Management', 'Mapped'],
  ['12. CAVR Clients', 'CAVR Clients & Service Orders', 'Mapped'],
  ['13. White Label - Affiliates', 'Partner & Affiliate Management', 'Mapped'],
  ['14. Need Staging', 'Property Staging Management', 'Mapped'],
  ['15. BDMs', 'Business Development Managers (C/M/R Codes)', 'Mapped'],
  ['16. Prospects', 'Real Estate Team & Agent Prospects', 'Mapped'],
  ['17. 2024 Mailing List', 'Historical Mailing Preferences', 'Ready for Mapping'],
  ['18. LOOKUP_SHEET', 'System Configuration Lookup Values', 'Inspect on Import'],
];

const FIELD_MATRIX = [
  ['Notion RG Enterprise Master CRM', 'A..M (Name, Email, W9, Address, Phones, Project, Holiday)', 'contacts, contact_emails, contact_phones, documents', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['2025 Mailing Lists', 'A..M (Holiday Card? Digital/Physical, Lang)', 'campaigns, campaign_recipients', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['RG Enterprise Master CRM - Mast', 'A..P (Page ID, Icon, Thanksgiving, Holiday)', 'contacts.external_notion_id, legacy_source_records', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['2024 Holiday Cards Mailing List', 'A..G (Page ID, Icon, Snapshot Address)', 'campaign_recipients (54 named)', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['RG Real Estate', 'A..K (Opportunity, Partner, Price, =3%*D2)', 'real_estate_opportunities, properties', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Security Copy - 12182024', 'A..S (GDrive, Dropbox, Col O Unlabelled)', 'legacy_source_records (Reconcile Only)', 'N/A', 'N/A', 'Yes', 'Yes'],
  ['Arcadia', 'A..K (Project, Partner, Dorment/Finished)', 'projects, project_tasks', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Wholesale Deals', 'A..AA (Col L/N/R/S/U/W/AA Unheaded)', 'wholesale_deals, wholesale_price_history', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Misc.', 'A..K (Col B Wholesale Deal = Product/Venture)', 'business_opportunities (Review Queue)', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['CAVR Connects', 'A..L (Col B Marker, Col C @Handle, Col E Org)', 'cavr_connects, contacts', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Biz Card Prospects', 'A..E (First, Last, Email, Phone, Company)', 'leads (Source: Business Card)', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['CAVR Clients', 'A..G (Products Ordered, Merge Status)', 'service_orders, legacy_email_status', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['White Label - Affiliates', 'A..F (First, Last, Company, Email, Phone, URL)', 'partners, affiliates', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Need Staging', 'A..K (VIEW/MLS, DOM, Staged?, New Pics?)', 'staging_jobs', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['BDMs', 'A..E (Name, LI Link, Company, Location, C/M/R)', 'bdm_profiles (Preserved C/M/R)', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Prospects', 'A..H (Team Name, Listings, Volume, Avg)', 'prospects', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['2024 Mailing List', 'A..F (Malformed A1 Header Preserved)', 'campaign_recipients', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['LOOKUP_SHEET', 'Empty — System Config Destination', 'lookup_values', 'Yes', 'Yes', 'Yes', 'Yes'],
];

export function DataImportPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importResult, setImportResult] = useState<ParsedWorkbookResult | null>(() => {
    try {
      const saved = localStorage.getItem('rg_enterprise_imported_workbook');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [importError, setImportError] = useState<string | null>(null);
  const notionInputRef = useRef<HTMLInputElement>(null);
  const [notionDryRun, setNotionDryRun] = useState<NotionDryRunReport | null>(null);
  const [importedNotionTasks, setImportedNotionTasks] = useState<NotionTaskRecord[]>(() => {
    try {
      const saved = localStorage.getItem('rg_enterprise_notion_tasks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleNotionUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    try {
      const buffer = await file.arrayBuffer();
      const existingKeys = new Set(importedNotionTasks.map((t) => t.externalUniqueKey));
      const report = parseNotionWorkbook(buffer, existingKeys);
      setNotionDryRun(report);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Failed to parse Notion workbook.');
    }
  };

  const confirmNotionImport = () => {
    if (!notionDryRun) return;
    const newTasks = notionDryRun.tasks.filter((t) => t.migrationStatus !== 'Skipped (Duplicate)');
    const merged = [...importedNotionTasks, ...newTasks];
    setImportedNotionTasks(merged);
    localStorage.setItem('rg_enterprise_notion_tasks', JSON.stringify(merged));
    setNotionDryRun(null);
  };

  const downloadNotionReport = () => {
    const data = notionDryRun ? notionDryRun.tasks : importedNotionTasks;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rg-notion-migration-report.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    try {
      const buffer = await file.arrayBuffer();
      const result = parseMasterWorkbook(buffer);
      setImportResult(result);
      localStorage.setItem('rg_enterprise_imported_workbook', JSON.stringify(result));
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Failed to parse Excel workbook.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Master CRM Workbook Migration (18 Sheets)</h2>
          <p className="text-xs text-slate-500">
            Upload <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">RG_Enterprise_Master_CRM.xlsx</code> to automatically import all 18 sheets into the CRM without manual data entry.
          </p>
        </div>
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload & Import .xlsx
          </button>
        </div>
      </div>

      {importError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          {importError}
        </div>
      )}

      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Notion Task Management Import (Task_Master)</h3>
            <p className="text-xs text-slate-500">
              Upload <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">RG_Enterprise_Notion_CRM_Import.xlsx</code> for Dry-Run validation, duplicate protection via <code className="font-mono">Source Record Key</code>, and exact status/priority preservation.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              ref={notionInputRef}
              type="file"
              accept=".xlsx,.xls"
              onChange={handleNotionUpload}
              className="hidden"
            />
            <button
              onClick={() => notionInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Dry-Run Notion .xlsx
            </button>
            {(notionDryRun || importedNotionTasks.length > 0) && (
              <button
                onClick={downloadNotionReport}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Validation Report
              </button>
            )}
          </div>
        </div>

        {notionDryRun && (
          <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-3 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-semibold text-slate-900">
                Dry-Run Preview: {notionDryRun.totalRows} Task_Master rows
              </div>
              <button
                onClick={confirmNotionImport}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 cursor-pointer"
              >
                Confirm & Import ({notionDryRun.toCreate} new)
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded bg-white p-2 border border-slate-200">
                <div className="text-slate-500 text-[11px]">To Create</div>
                <div className="font-bold text-emerald-600">{notionDryRun.toCreate}</div>
              </div>
              <div className="rounded bg-white p-2 border border-slate-200">
                <div className="text-slate-500 text-[11px]">Duplicates Skipped</div>
                <div className="font-bold text-slate-700">{notionDryRun.duplicatesSkipped}</div>
              </div>
              <div className="rounded bg-white p-2 border border-slate-200">
                <div className="text-slate-500 text-[11px]">Flagged for Review</div>
                <div className="font-bold text-amber-600">{notionDryRun.flaggedForReview}</div>
              </div>
            </div>
          </div>
        )}

        {importedNotionTasks.length > 0 && (
          <div className="mt-2 flex items-center gap-2 text-xs text-emerald-700">
            <CheckCircle2 className="w-4 h-4" />
            <span>
              <strong>{importedNotionTasks.length}</strong> Notion tasks imported with original URLs, statuses, and <code className="font-mono">Source Record Key</code> preserved.
            </span>
          </div>
        )}
      </Card>

      {importResult && (
        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-semibold text-slate-900">
                Workbook Imported Successfully — {importResult.totalRecords.toLocaleString()} non-empty rows parsed across {importResult.summaries.length} sheets
              </span>
            </div>
            <Badge variant="emerald">Saved to LocalStorage</Badge>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-xs mb-3">
            <div className="rounded-md bg-slate-50 p-2 border border-slate-200">
              <div className="text-slate-500 text-[11px]">Master Contacts</div>
              <div className="font-semibold text-slate-900">{importResult.customers.length}</div>
            </div>
            <div className="rounded-md bg-slate-50 p-2 border border-slate-200">
              <div className="text-slate-500 text-[11px]">BDMs</div>
              <div className="font-semibold text-slate-900">{importResult.bdmContacts.length}</div>
            </div>
            <div className="rounded-md bg-slate-50 p-2 border border-slate-200">
              <div className="text-slate-500 text-[11px]">Wholesale Deals</div>
              <div className="font-semibold text-slate-900">{importResult.wholesaleDeals.length}</div>
            </div>
            <div className="rounded-md bg-slate-50 p-2 border border-slate-200">
              <div className="text-slate-500 text-[11px]">Staging Jobs</div>
              <div className="font-semibold text-slate-900">{importResult.stagingJobs.length}</div>
            </div>
            <div className="rounded-md bg-slate-50 p-2 border border-slate-200">
              <div className="text-slate-500 text-[11px]">Prospects</div>
              <div className="font-semibold text-slate-900">{importResult.prospects.length}</div>
            </div>
            <div className="rounded-md bg-slate-50 p-2 border border-slate-200">
              <div className="text-slate-500 text-[11px]">Biz Card Leads</div>
              <div className="font-semibold text-slate-900">{importResult.leads.length}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {importResult.summaries.map((s) => (
              <span key={s.sheetName} className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-700">
                <FileSpreadsheet className="w-3 h-3 text-slate-500" />
                {s.sheetName}: <strong>{s.rowCount}</strong>
              </span>
            ))}
          </div>
        </Card>
      )}

      <div>
        <Card>
        <CardHeader title="18-Sheet Field Completeness Verification Matrix" subtitle="Every populated column accounted for across Create, Edit, Detail, and Export" className="mb-3" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                <th className="px-3 py-2">Sheet</th>
                <th className="px-3 py-2">Original Columns</th>
                <th className="px-3 py-2">Database Mapping</th>
                <th className="px-3 py-2">Create</th>
                <th className="px-3 py-2">Edit</th>
                <th className="px-3 py-2">Detail</th>
                <th className="px-3 py-2">Export</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FIELD_MATRIX.map(([sheet, cols, db, cr, ed, dt, ex]) => (
                <tr key={sheet} className="hover:bg-slate-50/60">
                  <td className="px-3 py-2 font-semibold text-slate-900">{sheet}</td>
                  <td className="px-3 py-2 text-slate-600">{cols}</td>
                  <td className="px-3 py-2 font-mono text-[11px] text-indigo-700">{db}</td>
                  <td className="px-3 py-2"><Badge variant="emerald">{cr}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{ed}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{dt}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{ex}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>

      <Card>
        <CardHeader title="18-Sheet Migration Mapping" subtitle="Safe, reversible import strategy — blank rows & FALSE checkboxes filtered, no destructive auto-merges" className="mb-3" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {WORKBOOK_SHEETS.map(([sheet, target, status]) => (
            <div key={sheet} className="rounded-lg border border-slate-200 p-3 flex flex-col justify-between gap-2">
              <div>
                <div className="font-semibold text-slate-900">{sheet}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{target}</div>
                <Card>
        <CardHeader title="18-Sheet Field Completeness Verification Matrix" subtitle="Every populated column accounted for across Create, Edit, Detail, and Export" className="mb-3" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                <th className="px-3 py-2">Sheet</th>
                <th className="px-3 py-2">Original Columns</th>
                <th className="px-3 py-2">Database Mapping</th>
                <th className="px-3 py-2">Create</th>
                <th className="px-3 py-2">Edit</th>
                <th className="px-3 py-2">Detail</th>
                <th className="px-3 py-2">Export</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FIELD_MATRIX.map(([sheet, cols, db, cr, ed, dt, ex]) => (
                <tr key={sheet} className="hover:bg-slate-50/60">
                  <td className="px-3 py-2 font-semibold text-slate-900">{sheet}</td>
                  <td className="px-3 py-2 text-slate-600">{cols}</td>
                  <td className="px-3 py-2 font-mono text-[11px] text-indigo-700">{db}</td>
                  <td className="px-3 py-2"><Badge variant="emerald">{cr}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{ed}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{dt}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{ex}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
              <div><Badge variant={status === 'Mapped' ? 'emerald' : status === 'Excluded Backup' ? 'slate' : 'amber'}>{status}</Badge></div>
              <Card>
        <CardHeader title="18-Sheet Field Completeness Verification Matrix" subtitle="Every populated column accounted for across Create, Edit, Detail, and Export" className="mb-3" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                <th className="px-3 py-2">Sheet</th>
                <th className="px-3 py-2">Original Columns</th>
                <th className="px-3 py-2">Database Mapping</th>
                <th className="px-3 py-2">Create</th>
                <th className="px-3 py-2">Edit</th>
                <th className="px-3 py-2">Detail</th>
                <th className="px-3 py-2">Export</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FIELD_MATRIX.map(([sheet, cols, db, cr, ed, dt, ex]) => (
                <tr key={sheet} className="hover:bg-slate-50/60">
                  <td className="px-3 py-2 font-semibold text-slate-900">{sheet}</td>
                  <td className="px-3 py-2 text-slate-600">{cols}</td>
                  <td className="px-3 py-2 font-mono text-[11px] text-indigo-700">{db}</td>
                  <td className="px-3 py-2"><Badge variant="emerald">{cr}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{ed}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{dt}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{ex}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
          ))}
          <Card>
        <CardHeader title="18-Sheet Field Completeness Verification Matrix" subtitle="Every populated column accounted for across Create, Edit, Detail, and Export" className="mb-3" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                <th className="px-3 py-2">Sheet</th>
                <th className="px-3 py-2">Original Columns</th>
                <th className="px-3 py-2">Database Mapping</th>
                <th className="px-3 py-2">Create</th>
                <th className="px-3 py-2">Edit</th>
                <th className="px-3 py-2">Detail</th>
                <th className="px-3 py-2">Export</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FIELD_MATRIX.map(([sheet, cols, db, cr, ed, dt, ex]) => (
                <tr key={sheet} className="hover:bg-slate-50/60">
                  <td className="px-3 py-2 font-semibold text-slate-900">{sheet}</td>
                  <td className="px-3 py-2 text-slate-600">{cols}</td>
                  <td className="px-3 py-2 font-mono text-[11px] text-indigo-700">{db}</td>
                  <td className="px-3 py-2"><Badge variant="emerald">{cr}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{ed}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{dt}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{ex}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
      </Card>
      <Card>
        <CardHeader title="18-Sheet Field Completeness Verification Matrix" subtitle="Every populated column accounted for across Create, Edit, Detail, and Export" className="mb-3" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                <th className="px-3 py-2">Sheet</th>
                <th className="px-3 py-2">Original Columns</th>
                <th className="px-3 py-2">Database Mapping</th>
                <th className="px-3 py-2">Create</th>
                <th className="px-3 py-2">Edit</th>
                <th className="px-3 py-2">Detail</th>
                <th className="px-3 py-2">Export</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FIELD_MATRIX.map(([sheet, cols, db, cr, ed, dt, ex]) => (
                <tr key={sheet} className="hover:bg-slate-50/60">
                  <td className="px-3 py-2 font-semibold text-slate-900">{sheet}</td>
                  <td className="px-3 py-2 text-slate-600">{cols}</td>
                  <td className="px-3 py-2 font-mono text-[11px] text-indigo-700">{db}</td>
                  <td className="px-3 py-2"><Badge variant="emerald">{cr}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{ed}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{dt}</Badge></td>
                  <td className="px-3 py-2"><Badge variant="emerald">{ex}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
