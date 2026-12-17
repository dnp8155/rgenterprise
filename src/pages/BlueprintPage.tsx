import { useState } from 'react';
import { ArrowRight, CheckSquare, Square, Shield, Database, Layers, ClipboardList, Globe, KeyRound } from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

const ROLES = [
  { role: 'Platform Owner / Super Admin', perms: 'Manage business configuration, access, integrations and system-level settings.', boundary: 'Very limited named users; privileged actions logged.' },
  { role: 'Business Admin', perms: 'Manage customers, projects, properties and requests for assigned business area(s).', boundary: 'Cannot access another business unless explicitly assigned.' },
  { role: 'Staff / Manager', perms: 'Work on assigned projects or requests; update statuses and appointments.', boundary: 'Access restricted by business and assigned records.' },
  { role: 'Customer', perms: 'View own permitted records, documents and updates; submit allowed forms.', boundary: 'Cannot view other customers or internal team notes.' },
];

const PERMISSION_CHECKS = [
  ['Identity', 'User must have a valid authenticated session.'],
  ['Business membership', 'User must be assigned to the relevant business area.'],
  ['Record ownership', 'Customer can access only records linked to their customer/account relationship.'],
  ['Staff assignment', 'Staff access should be limited to the business and records they are authorised to manage.'],
  ['File access', 'Documents should be stored privately and served only after permission checks.'],
  ['Admin actions', 'Sensitive changes should be logged and restricted to authorised roles.'],
];

const SUPABASE_TABLES = [
  ['businesses', 'One row per business area: Arcadia Design Co., CAVR, RG Real Estate.'],
  ['profiles', 'User profile linked to Supabase Auth user ID; name, email, account status.'],
  ['business_memberships', 'Maps a user to one or more businesses and their role.'],
  ['customers', 'Customer profile and contact details; linked to business scope.'],
  ['properties', 'Property address, reference and customer/business relationship.'],
  ['projects', 'Arcadia project details, status, customer and property links.'],
  ['project_documents', 'Metadata for private design/project files in Supabase Storage.'],
  ['service_requests', 'CAVR maintenance request details, urgency, status, property & customer links.'],
  ['request_attachments', 'Metadata for photos and documents attached to a service request.'],
  ['appointments', 'Scheduled visit/appointment details and related request/property.'],
  ['request_updates', 'Customer-visible status updates and approved messages.'],
  ['inquiries', 'Real-estate buying, selling and rental enquiries.'],
  ['notifications', 'Email/portal notification history and delivery state.'],
  ['integration_logs', 'Integration outcomes and errors for Notion/Resend processes.'],
  ['audit_logs', 'Important user and admin actions for accountability.'],
];

const WEBSITE_LAYERS = [
  ['Public business websites', 'Keep Arcadia Design Co., CAVR and RG Real Estate public websites as they currently operate unless consolidated.', 'Provide each live website URL and confirm its platform / hosting.'],
  ['Portal entry point', 'Use one agreed portal entry point for customers, linked from the relevant business website(s).', 'Choose portal URL, branding and navigation links.'],
  ['Business selection', 'After sign-in, show only the business areas the customer’s account is permitted to access.', 'Can one customer be linked to multiple businesses?'],
  ['Shared backend', 'Use one Supabase project with business-scoped records and permissions.', 'Confirm data ownership, separation requirements and environment.'],
  ['Existing customer data', 'Audit each website’s current forms, customer records, plugins and databases before migrating.', 'Identify data sources, record counts, fields and migration scope.'],
];

const INTEGRATION_DATA_MOVEMENT = [
  ['WordPress ↔ Supabase', 'Portal pages, sign-in and customer actions.', 'Frontend uses Supabase client; access enforced by Auth & RLS.', 'Confirm website URLs, hosting, plugin constraints.'],
  ['Supabase ↔ Notion', 'Customer/project/request details and internal status changes.', 'Agree field mapping, unique record IDs, create/update rules.', 'Confirm Notion workspace, database structure, owner.'],
  ['Notion → Portal', 'Status / appointment / update fields marked client-visible.', 'Only explicit allowlist of customer-visible fields copied (~5 min cycle).', 'Confirm exact fields, sync frequency, conflict handling.'],
  ['Supabase → Resend', 'Invitations, password resets and notification emails.', 'Trigger email from approved backend workflows; log delivery.', 'Verify sending domain, sender identity, business email.'],
  ['Private file storage', 'Design files, property documents, maintenance photos.', 'Private buckets and permission-checked upload/download.', 'Confirm file types, size limits, retention, ownership.'],
];

const SECURITY_CONTROLS = [
  ['Authentication', 'Use Supabase Auth for account sign-in, session handling and password recovery.'],
  ['Authorisation', 'Apply Row Level Security (RLS) to every customer/business data table; verify on backend.'],
  ['Business separation', 'Use business-scoped access so Arcadia, CAVR and Real Estate data are isolated.'],
  ['File privacy', 'Use private storage buckets; check user and record permissions before granting file access.'],
  ['Secrets', 'Never expose service-role keys, private API keys or database passwords in frontend code.'],
  ['Integration security', 'Use approved integration credentials and least-privilege permissions server-side.'],
  ['Auditability', 'Log important access, permission, status and administrative actions.'],
  ['Backups', 'Confirm production Supabase subscription, backup settings and restore expectations.'],
  ['Testing', 'Test cross-customer denial, cross-business denial, file permissions and session expiry.'],
];

const ACCESS_CHECKLIST = [
  ['WordPress administrator', 'Invite approved implementation account.', 'Portal pages, plugins and website integration.'],
  ['Hostinger / hosting', 'Provide approved access or coordinate with hosting admin.', 'Hosting, domain and environment configuration.'],
  ['DNS settings', 'Identify DNS owner and approve required changes.', 'Portal routing and email-domain verification.'],
  ['Supabase ownership', 'Confirm business ownership and invite implementation team.', 'Backend development, database and production setup.'],
  ['Notion workspace', 'Workspace owner to approve integration and required databases.', 'CRM, project and service-request workflow.'],
  ['Resend account', 'Invite implementation account / confirm account creation.', 'Transactional email setup and testing.'],
  ['Business email', 'Confirm approved sender address and mailbox owner.', 'Customer-facing email identity.'],
  ['GitHub repository', 'Confirm business-owned repository and access.', 'Version control and code collaboration.'],
  ['Account verification', 'Assist with verification approvals when required.', 'Complete platform access and setup.'],
  ['Subscription approval', 'Approve production Supabase plan and additional services.', 'Production readiness and service continuity.'],
];

const ROADMAP = [
  { phase: 'A. Foundation', items: '1. Existing WordPress website; 2. Existing portal design; 3. Initial Supabase project setup.', evidence: 'Confirm website & hosting access, approved design, Supabase ownership.' },
  { phase: 'B. Backend', items: '4. Database tables, relationships, security rules and backend functions.', evidence: 'Review approved schema, test data, RLS policy matrix and backend operations.' },
  { phase: 'C. Access & Files', items: '5. Login and security; 6. Private document storage.', evidence: 'Demonstrate sign-in, recovery, roles, customer isolation and secure file access.' },
  { phase: 'D. Integrations', items: '7. Notion integration; 8. Resend integration; 9. WordPress integration.', evidence: 'Demonstrate request creation, approved status sync, email delivery.' },
  { phase: 'E. Quality & Launch', items: '10. Functionality/security testing; 11. Production setup; 12. Final approval and launch.', evidence: 'Complete test results, backup review, client UAT and written launch approval.' },
];

const ONBOARDING_QUESTIONS = [
  'Share live URLs for Arcadia Design Co., CAVR and RG Real Estate & hosting platforms.',
  'Confirm whether the three public websites remain separate with one shared portal entry point.',
  'Confirm where the portal lives (inside an existing website or dedicated subdomain).',
  'Confirm whether customers self-register or receive invitations, and if existing accounts migrate.',
  'Confirm if one customer can access multiple business areas and who approves cross-business access.',
  'Identify existing customer/property/project/request data to be imported.',
  'For Arcadia: confirm which plans, 3D files, photos and updates are visible to customers.',
  'For CAVR: confirm request categories, urgency levels, statuses, appointments and notifications.',
  'For RG Real Estate: confirm property fields, rental details and enquiry types.',
  'Confirm Notion workspace owner, databases, Raul/team users and client-visible fields.',
  'Confirm email sender address, notification events and Resend domain access.',
  'Confirm which optional services are approved for release one, if any.',
];

export function BlueprintPage() {
  const [tab, setTab] = useState<'architecture' | 'website' | 'data' | 'security' | 'roadmap' | 'decisions'>('architecture');
  const [checkedDecisions, setCheckedDecisions] = useState<Record<number, boolean>>({});
  const [checkedAccess, setCheckedAccess] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Technical Workflow & Client Onboarding Blueprint</h2>
        <p className="text-xs text-slate-500">
          Complete 14-section interactive blueprint for RG ENTERPRISE (Client onboarding draft — for discussion, validation & scope approval).
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200">
        {[
          ['architecture', '1. Architecture & Flow', Layers],
          ['website', '2. Website & Integrations', Globe],
          ['data', '3. Roles & Supabase Schema', Database],
          ['security', '4. Security & Controls', Shield],
          ['roadmap', '5. 12-Step Roadmap', KeyRound],
          ['decisions', '6. Decisions & Access', ClipboardList],
        ].map(([k, label, Icon]) => {
          const Ic = Icon as React.ComponentType<{ className?: string }>;
          return (
            <button
              key={k as string}
              onClick={() => setTab(k as typeof tab)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
                tab === k ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Ic className="h-3.5 w-3.5" />
              {label as string}
            </button>
          );
        })}
      </div>

      {tab === 'architecture' && (
        <div className="space-y-5">
          <Card>
            <CardHeader title="Proposed End-to-End Technical Architecture" subtitle="Recommended implementation model (not a claim that integrations are live)" className="mb-4" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center text-xs">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="font-semibold text-slate-900">1. Customer Layer</div>
                <div className="text-slate-500 mt-1">Existing WordPress website(s) + shared portal UI</div>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="font-semibold text-emerald-900">2. Application Backend</div>
                <div className="text-emerald-700 mt-1">Supabase Auth + PostgreSQL DB + Private Storage</div>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4">
                <div className="font-semibold text-indigo-900">3. Operations</div>
                <div className="text-indigo-700 mt-1">Notion CRM + Projects + Service Workflows</div>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                <div className="font-semibold text-amber-900">4. Email & Alerts</div>
                <div className="text-amber-700 mt-1">Resend invitations, resets & status updates</div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="How a Normal Customer Action Moves Through the System" className="mb-3" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2 text-xs">
              {[
                ['1. Open Portal', 'WordPress / Portal UI'],
                ['2. Sign In', 'Supabase Auth'],
                ['3. Request Data', 'Supabase RLS Check'],
                ['4. Submit Action', 'Portal → Supabase'],
                ['5. Team Works', 'Notion CRM'],
                ['6. Notify Client', 'Resend Email'],
                ['7. Sync Updates', 'Notion ↔ Portal (~5m)'],
              ].map(([title, sub], i) => (
                <div key={title} className="rounded-lg border border-slate-200 bg-white p-3 flex flex-col justify-between">
                  <div className="font-semibold text-slate-900">{title}</div>
                  <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
                    <span>{sub}</span>
                    {i < 6 && <ArrowRight className="h-3 w-3 text-slate-300 hidden lg:inline" />}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'website' && (
        <div className="space-y-5">
          <Card>
            <CardHeader title="Website Structure & Portal Connection" subtitle="Do not merge websites or migrate data until client confirms scope" className="mb-3" />
            <div className="space-y-2.5 text-xs">
              {WEBSITE_LAYERS.map(([layer, rec, req]) => (
                <div key={layer} className="rounded-lg border border-slate-200 p-3 grid grid-cols-1 md:grid-cols-3 gap-2">
                  <div className="font-semibold text-slate-900">{layer}</div>
                  <div className="text-slate-600">{rec}</div>
                  <div className="text-amber-700 font-medium">Confirm: {req}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader title="Integration Design & Data Movement" subtitle="Notion & Resend responsibilities and safeguards" className="mb-3" />
            <div className="space-y-2.5 text-xs">
              {INTEGRATION_DATA_MOVEMENT.map(([intg, trig, hand, open]) => (
                <div key={intg} className="rounded-lg border border-slate-200 p-3 grid grid-cols-1 md:grid-cols-4 gap-2">
                  <div className="font-semibold text-indigo-700">{intg}</div>
                  <div className="text-slate-600">{trig}</div>
                  <div className="text-slate-700">{hand}</div>
                  <div className="text-slate-500">{open}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'data' && (
        <div className="space-y-5">
          <Card>
            <CardHeader title="Proposed User Accounts, Roles & Permissions" subtitle="Starting model for client approval" className="mb-3" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {ROLES.map((r) => (
                <div key={r.role} className="rounded-lg border border-slate-200 p-3.5">
                  <div className="font-semibold text-slate-900">{r.role}</div>
                  <div className="text-slate-600 mt-1">{r.perms}</div>
                  <div className="text-[11px] text-amber-700 mt-1.5 font-medium">Boundary: {r.boundary}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader title="Proposed Supabase Database Design (15 Tables)" subtitle="Logical schema for review; RLS policies to be implemented in backend phase" className="mb-3" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
              {SUPABASE_TABLES.map(([name, desc]) => (
                <div key={name} className="rounded-lg border border-slate-200 bg-slate-50/60 p-3">
                  <div className="font-mono font-semibold text-indigo-700">{name}</div>
                  <div className="text-[11px] text-slate-600 mt-1">{desc}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'security' && (
        <div className="space-y-5">
          <Card>
            <CardHeader title="Security, Privacy & Operational Controls" subtitle="Recommended implementation requirements" className="mb-3" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {SECURITY_CONTROLS.map(([area, req]) => (
                <div key={area} className="rounded-lg border border-slate-200 p-3">
                  <div className="font-semibold text-slate-900">{area}</div>
                  <div className="text-slate-600 mt-1">{req}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader title="Recommended Permission Checks" className="mb-3" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {PERMISSION_CHECKS.map(([chk, rule]) => (
                <div key={chk} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                  <span className="font-semibold text-slate-900">{chk}: </span>
                  <span className="text-slate-600">{rule}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'roadmap' && (
        <Card>
          <CardHeader title="5-Phase / 12-Step Delivery Roadmap" subtitle="Sequential implementation & client acceptance checkpoints" className="mb-4" />
          <div className="space-y-3 text-xs">
            {ROADMAP.map((r) => (
              <div key={r.phase} className="rounded-lg border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="indigo">{r.phase}</Badge>
                    <span className="font-semibold text-slate-900">{r.items}</span>
                  </div>
                  <div className="text-slate-500 mt-1">Checkpoint: {r.evidence}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'decisions' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <CardHeader
              title="Client Onboarding: 12 Decisions Required"
              subtitle={`Confirmed ${Object.values(checkedDecisions).filter(Boolean).length} of ${ONBOARDING_QUESTIONS.length} items`}
              className="mb-4"
            />
            <div className="space-y-2 text-xs">
              {ONBOARDING_QUESTIONS.map((q, idx) => {
                const checked = !!checkedDecisions[idx];
                return (
                  <button
                    key={idx}
                    onClick={() => setCheckedDecisions((p) => ({ ...p, [idx]: !p[idx] }))}
                    className={`w-full text-left flex items-start gap-2.5 rounded-lg border p-2.5 transition-colors ${
                      checked ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    {checked ? <CheckSquare className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" /> : <Square className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />}
                    <span className={checked ? 'text-slate-500 line-through' : 'text-slate-800 font-medium'}>
                      {idx + 1}. {q}
                    </span>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Access Checklist (10 Items)"
              subtitle={`Provided ${Object.values(checkedAccess).filter(Boolean).length} of ${ACCESS_CHECKLIST.length} items`}
              className="mb-4"
            />
            <div className="space-y-2 text-xs">
              {ACCESS_CHECKLIST.map(([item, req, purpose], idx) => {
                const checked = !!checkedAccess[idx];
                return (
                  <button
                    key={item}
                    onClick={() => setCheckedAccess((p) => ({ ...p, [idx]: !p[idx] }))}
                    className={`w-full text-left flex items-start gap-2.5 rounded-lg border p-2.5 transition-colors ${
                      checked ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    {checked ? <CheckSquare className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" /> : <Square className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />}
                    <div>
                      <div className={checked ? 'text-slate-500 line-through font-medium' : 'text-slate-900 font-semibold'}>{item}</div>
                      <div className="text-[11px] text-slate-500">{req} — {purpose}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
