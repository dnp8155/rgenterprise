import React, { useState } from 'react';
import {
  LayoutDashboard, Home, Compass, Wrench, Calendar, MessageSquare, FileText,
  ShoppingBag, Receipt, Bell, User, HelpCircle, ArrowLeft, CheckCircle2, Plus, Send, Printer,
} from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { Badge, statusVariant } from '../components/ui/Badge';
import { Card, CardHeader } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { useToast } from '../components/ui/Toast';
import { MaintenanceCategory, MaintenancePriority, MaintenanceRequest } from '../types/portal';

type PortalTab =
  | 'overview'
  | 'properties'
  | 'projects'
  | 'services'
  | 'appointments'
  | 'messages'
  | 'documents'
  | 'orders'
  | 'billing'
  | 'notifications'
  | 'account'
  | 'support';

const PORTAL_NAV: { id: PortalTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'properties', label: 'My Properties', icon: Home },
  { id: 'projects', label: 'Design Projects', icon: Compass },
  { id: 'services', label: 'Home Services', icon: Wrench },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'billing', label: 'Billing', icon: Receipt },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'account', label: 'My Account', icon: User },
  { id: 'support', label: 'Help & Support', icon: HelpCircle },
];

export function CustomerPortalPreview() {
  const {
    customers, setCustomers, properties, projects, setProjects,
    maintenanceRequests, setMaintenanceRequests, appointments, setAppointments,
    documents, invoices, products, productOrders, conversations, setConversations, formatCurrency,
  } = usePortal();
  const { showToast } = useToast();

  const [selectedId, setSelectedId] = useState(customers[0]?.id || '');
  const [tab, setTab] = useState<PortalTab>('overview');

  // Sub-modals & forms
  const [newServiceOpen, setNewServiceOpen] = useState(false);
  const [serviceForm, setServiceForm] = useState({
    propertyId: '',
    category: 'Fireplace Services' as MaintenanceCategory,
    priority: 'Normal' as MaintenancePriority,
    description: '',
  });
  const [approveProjectId, setApproveProjectId] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [msgText, setMsgText] = useState('');
  const [previewInvId, setPreviewInvId] = useState<string | null>(null);

  const customer = customers.find((c) => c.id === selectedId) || customers[0];
  const myProps = properties.filter((p) => p.customerId === customer?.id);
  const myProjects = projects.filter((p) => p.customerId === customer?.id);
  const myMaint = maintenanceRequests.filter((m) => m.customerId === customer?.id);
  const myApts = appointments.filter((a) => a.customerId === customer?.id);
  // Strict Customer Privacy: only Client Visible documents & non-Draft invoices
  const myDocs = documents.filter((d) => d.customerId === customer?.id && d.visibility === 'Client Visible');
  const myInvs = invoices.filter((i) => i.customerId === customer?.id && i.status !== 'Draft');
  const myOrders = productOrders.filter((o) => o.customerId === customer?.id);
  const myConvs = conversations.filter((c) => c.customerId === customer?.id);

  const outstandingBalance = myInvs
    .filter((i) => !['Paid (Demo)', 'Cancelled'].includes(i.status))
    .reduce((acc, i) => acc + i.totalAmount, 0);

  const handleSubmitService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.description.trim()) return;
    const propId = serviceForm.propertyId || myProps[0]?.id || properties[0]?.id;
    const newReq: MaintenanceRequest = {
      id: `MR-${4001 + maintenanceRequests.length}`,
      customerId: customer.id,
      propertyId: propId,
      category: serviceForm.category,
      description: serviceForm.description,
      priority: serviceForm.priority,
      submittedDate: new Date().toISOString().slice(0, 10),
      assignedStaffId: 'Raul',
      appointmentDate: 'Pending Scheduling',
      estimatedCost: 0,
      actualCost: 0,
      customerFee: 0,
      status: 'New',
      attachments: [],
      customerUpdates: [{ id: `cu-${Date.now()}`, date: new Date().toISOString().slice(0, 10), author: 'RG Enterprise', text: 'Service request received and queued for review.' }],
      internalNotes: [],
    };
    setMaintenanceRequests((prev) => [newReq, ...prev]);
    setNewServiceOpen(false);
    setServiceForm({ ...serviceForm, description: '' });
    showToast(`Submitted service request ${newReq.id}`);
  };

  const handleApproveDesign = () => {
    if (!approveProjectId) return;
    setProjects((prev) =>
      prev.map((p) =>
        p.id === approveProjectId
          ? {
              ...p,
              status: 'Approved',
              updates: [{ id: `u-${Date.now()}`, date: new Date().toISOString().slice(0, 10), author: customer.name, message: 'Design approved by customer (Demo).' }, ...p.updates],
            }
          : p
      )
    );
    showToast('Design approved (Demo)');
    setApproveProjectId(null);
  };

  const previewInv = myInvs.find((i) => i.id === previewInvId) || null;

  return (
    <div className="space-y-5">
      {/* Customer Portal Context Banner */}
      <div className="rounded-xl border border-indigo-200 bg-gradient-to-r from-indigo-50/90 to-slate-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="indigo">CUSTOMER PORTAL PREVIEW</Badge>
            <span className="text-xs font-medium text-slate-500">Privacy-Isolated View • No Internal Notes Exposed</span>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Switch between demo customer profiles to preview their exact properties, projects, services, documents, and billing.
          </p>
        </div>
        <select
          value={selectedId}
          onChange={(e) => {
            setSelectedId(e.target.value);
            setTab('overview');
          }}
          className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm"
        >
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} — {c.lifecycleStage}
            </option>
          ))}
        </select>
      </div>

      {/* Dedicated Customer Shell */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Customer Sidebar */}
        <aside className="lg:col-span-3 rounded-xl border border-slate-200/90 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] self-start">
          <div className="px-3 py-2 border-b border-slate-100 mb-2">
            <div className="text-xs font-bold text-slate-900">{customer?.name}</div>
            <div className="text-[11px] text-slate-500">{customer?.company}</div>
          </div>
          <nav className="space-y-0.5">
            {PORTAL_NAV.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                    active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${active ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Customer Main Content */}
        <div className="lg:col-span-9 space-y-5">
          {tab === 'overview' && (
            <div className="space-y-5">
              <div className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <h2 className="text-xl font-semibold text-slate-900">Welcome back, {customer?.name}</h2>
                <p className="text-xs text-slate-500 mt-1">Here's an overview of your properties, projects and services.</p>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {[
                    ['My Properties', myProps.length, 'properties'],
                    ['Active Projects', myProjects.filter((p) => p.status !== 'Completed').length, 'projects'],
                    ['Open Services', myMaint.filter((m) => !['Completed', 'Closed'].includes(m.status)).length, 'services'],
                    ['Appointments', myApts.filter((a) => a.status === 'Scheduled').length, 'appointments'],
                    ['Balance Due', formatCurrency(outstandingBalance), 'billing'],
                  ].map(([label, val, target]) => (
                    <button
                      key={label as string}
                      onClick={() => setTab(target as PortalTab)}
                      className="text-left rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 hover:border-slate-300 transition-colors"
                    >
                      <div className="text-[11px] text-slate-500">{label}</div>
                      <div className="text-lg font-bold text-slate-900 mt-0.5">{val}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Card>
                  <CardHeader title="My Properties" action={<button onClick={() => setTab('properties')} className="text-xs text-indigo-600 hover:underline">View all</button>} className="mb-3" />
                  <div className="space-y-2.5 text-xs">
                    {myProps.length === 0 ? <p className="text-slate-400">No properties linked.</p> : myProps.map((p) => (
                      <div key={p.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3 flex justify-between items-center">
                        <div>
                          <div className="font-semibold text-slate-900">{p.name}</div>
                          <div className="text-slate-500">{p.address}</div>
                        </div>
                        <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card>
                  <CardHeader title="Pending Customer Actions" className="mb-3" />
                  <div className="space-y-2 text-xs">
                    {myProjects.filter((p) => p.status === 'Customer Review').map((p) => (
                      <div key={p.id} className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-3 flex items-center justify-between">
                        <span>Review & approve <strong>{p.name}</strong></span>
                        <button onClick={() => setTab('projects')} className="rounded bg-indigo-600 px-2.5 py-1 text-[11px] font-medium text-white">Review</button>
                      </div>
                    ))}
                    {myApts.filter((a) => a.status === 'Customer Confirmation Pending').map((a) => (
                      <div key={a.id} className="rounded-lg border border-amber-200 bg-amber-50/50 p-3 flex items-center justify-between">
                        <span>Confirm appointment on <strong>{a.date}</strong></span>
                        <button onClick={() => setTab('appointments')} className="rounded bg-amber-600 px-2.5 py-1 text-[11px] font-medium text-white">Confirm</button>
                      </div>
                    ))}
                    {outstandingBalance > 0 && (
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 flex items-center justify-between">
                        <span>Outstanding invoice balance: <strong>{formatCurrency(outstandingBalance)}</strong></span>
                        <button onClick={() => setTab('billing')} className="rounded bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white">View</button>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {tab === 'properties' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myProps.map((p) => (
                <Card key={p.id}>
                  <div className="h-28 rounded-lg bg-gradient-to-br from-slate-800 to-slate-600 mb-3 flex items-end p-3 text-white">
                    <div>
                      <div className="text-xs font-semibold">{p.name}</div>
                      <div className="text-[11px] text-slate-200">{p.type} • {p.sqFt.toLocaleString()} sq ft</div>
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <div>{p.address}</div>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span>{myProjects.filter((pr) => pr.propertyId === p.id).length} Projects • {myMaint.filter((m) => m.propertyId === p.id).length} Services</span>
                      <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {tab === 'projects' && (
            <div className="space-y-4">
              {myProjects.length === 0 ? (
                <Card><p className="text-xs text-slate-400">No design projects for this customer.</p></Card>
              ) : myProjects.map((p) => (
                <Card key={p.id}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">{p.name}</h3>
                      <p className="text-xs text-slate-500">{p.category} • {p.progress}% Complete</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={statusVariant(p.status)}>{p.status}</Badge>
                      {p.status !== 'Approved' && p.status !== 'Completed' && (
                        <button onClick={() => setApproveProjectId(p.id)} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Approve Design (Demo)
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <div className="font-semibold text-slate-800 mb-1">Floor Plans & 3D Previews (Demo)</div>
                      <div className="flex flex-wrap gap-1.5">
                        {[...p.floorPlans, ...p.gallery3d].map((f) => (
                          <span key={f} className="rounded bg-slate-100 px-2 py-1 font-mono text-[11px]">{f}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800 mb-1">Submit Feedback</div>
                      <div className="flex gap-2">
                        <input value={feedbackText} onChange={(e) => setFeedbackText(e.target.value)} placeholder="Add design comment..." className="flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5" />
                        <button
                          onClick={() => {
                            if (!feedbackText.trim()) return;
                            setProjects((prev) => prev.map((x) => (x.id === p.id ? { ...x, feedback: [{ id: `f-${Date.now()}`, date: new Date().toISOString().slice(0, 10), author: customer.name, text: feedbackText.trim(), type: 'Feedback' }, ...x.feedback] } : x)));
                            setFeedbackText('');
                            showToast('Feedback submitted');
                          }}
                          className="rounded-lg bg-slate-900 px-3 py-1.5 text-white font-medium"
                        >
                          Send
                        </button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {tab === 'services' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-semibold text-slate-900">Home Services & Maintenance</h3>
                <button onClick={() => setNewServiceOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800">
                  <Plus className="h-3.5 w-3.5" /> Submit Service Request
                </button>
              </div>
              {myMaint.map((m) => (
                <Card key={m.id}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-semibold text-slate-900">{m.id} — {m.category}</div>
                      <p className="text-xs text-slate-600 mt-1">{m.description}</p>
                      <div className="text-[11px] text-slate-400 mt-1">Submitted: {m.submittedDate} • Appointment: {m.appointmentDate}</div>
                    </div>
                    <Badge variant={statusVariant(m.status)}>{m.status}</Badge>
                  </div>
                  {m.customerUpdates.length > 0 && (
                    <div className="mt-3 rounded-lg bg-blue-50/60 border border-blue-100 p-2.5 text-xs text-blue-900">
                      <span className="font-semibold">Latest Update: </span>{m.customerUpdates[0].text}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}

          {tab === 'appointments' && (
            <div className="space-y-3">
              {myApts.map((a) => (
                <Card key={a.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs">
                    <div className="font-semibold text-slate-900">{a.type} — {properties.find((p) => p.id === a.propertyId)?.name}</div>
                    <div className="text-slate-500 mt-0.5">{a.date} • {a.startTime} – {a.endTime}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusVariant(a.status)}>{a.status}</Badge>
                    {a.status === 'Customer Confirmation Pending' && (
                      <button
                        onClick={() => {
                          setAppointments((prev) => prev.map((x) => (x.id === a.id ? { ...x, status: 'Scheduled' } : x)));
                          showToast('Appointment confirmed');
                        }}
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white"
                      >
                        Confirm
                      </button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}

          {tab === 'messages' && (
            <Card>
              <CardHeader title="Customer Messages" subtitle="Direct communication with RG Enterprise" className="mb-4" />
              <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                {myConvs.flatMap((c) => c.messages).map((m) => (
                  <div key={m.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs">
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1"><span className="font-semibold text-slate-700">{m.sender}</span><span>{m.time}</span></div>
                    <p className="text-slate-700">{m.text}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={msgText} onChange={(e) => setMsgText(e.target.value)} placeholder="Write a message to RG Enterprise..." className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs" />
                <button
                  onClick={() => {
                    if (!msgText.trim() || !myConvs[0]) return;
                    setConversations((prev) => prev.map((c) => (c.id === myConvs[0].id ? { ...c, messages: [...c.messages, { id: `m-${Date.now()}`, sender: customer.name, time: 'Just now', text: msgText.trim() }] } : c)));
                    setMsgText('');
                    showToast('Message sent (Demo)');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white"
                >
                  <Send className="h-3.5 w-3.5" /> Send
                </button>
              </div>
            </Card>
          )}

          {tab === 'documents' && (
            <Card>
              <CardHeader title="Shared Documents" subtitle="Only customer-authorized documents are visible here" className="mb-3" />
              <div className="space-y-2 text-xs">
                {myDocs.map((d) => (
                  <div key={d.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
                    <div><div className="font-semibold text-slate-900">{d.name}</div><div className="text-slate-500">{d.category} • {d.fileSize} • {d.uploadedDate}</div></div>
                    <Badge variant="emerald">Client Visible</Badge>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {tab === 'orders' && (
            <Card>
              <CardHeader title="Product Selections & Orders" className="mb-3" />
              <div className="space-y-2 text-xs">
                {myOrders.length === 0 ? <p className="text-slate-400">No product orders.</p> : myOrders.map((o) => {
                  const prod = products.find((p) => p.id === o.productId);
                  return (
                    <div key={o.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
                      <div><div className="font-semibold">{prod?.name} (x{o.quantity})</div><div className="text-slate-500">Order: {o.orderStatus} • Delivery: {o.deliveryStatus}</div></div>
                      <Badge variant={statusVariant(o.installationStatus)}>{o.installationStatus}</Badge>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          {tab === 'billing' && (
            <Card>
              <CardHeader title="Billing & Invoices (Demo)" subtitle="Simulated invoices & payment history" className="mb-3" />
              <div className="space-y-2 text-xs">
                {myInvs.map((i) => (
                  <div key={i.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
                    <div>
                      <div className="font-semibold text-slate-900">{i.id} — {formatCurrency(i.totalAmount)}</div>
                      <div className="text-slate-500">Issued: {i.invoiceDate} • Due: {i.dueDate}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={statusVariant(i.status)}>{i.status}</Badge>
                      <button onClick={() => setPreviewInvId(i.id)} className="inline-flex items-center gap-1 rounded border border-slate-200 px-2.5 py-1 text-[11px] font-medium hover:bg-slate-50">
                        <Printer className="h-3 w-3" /> View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {tab === 'notifications' && (
            <Card>
              <CardHeader title="Notifications" className="mb-3" />
              <div className="space-y-2 text-xs">
                <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">Your service request updates and design approvals appear here in real time.</div>
              </div>
            </Card>
          )}

          {tab === 'account' && (
            <Card>
              <CardHeader title="My Account & Preferences" className="mb-3" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div><label className="block text-slate-500 mb-1">Full Name</label><input value={customer?.name || ''} onChange={(e) => setCustomers((prev) => prev.map((c) => (c.id === customer.id ? { ...c, name: e.target.value } : c)))} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
                <div><label className="block text-slate-500 mb-1">Phone</label><input value={customer?.phone || ''} onChange={(e) => setCustomers((prev) => prev.map((c) => (c.id === customer.id ? { ...c, phone: e.target.value } : c)))} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
              </div>
            </Card>
          )}

          {tab === 'support' && (
            <Card>
              <CardHeader title="Help & Support" subtitle="Frequently asked questions" className="mb-3" />
              <div className="space-y-2 text-xs text-slate-600">
                <p><strong>How do I submit a service request?</strong> Go to Home Services → Submit Service Request.</p>
                <p><strong>How do I approve a design?</strong> Open Design Projects and click Approve Design (Demo).</p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Submit Service Request Modal */}
      <Modal open={newServiceOpen} onClose={() => setNewServiceOpen(false)} title="Submit a Service Request">
        <form onSubmit={handleSubmitService} className="space-y-3 text-xs">
          <div><label className="block font-medium text-slate-700 mb-1">Property</label><select value={serviceForm.propertyId || myProps[0]?.id || ''} onChange={(e) => setServiceForm({ ...serviceForm, propertyId: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2">{myProps.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-medium text-slate-700 mb-1">Category</label><select value={serviceForm.category} onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value as MaintenanceCategory })} className="w-full rounded-lg border border-slate-200 px-3 py-2">{['Plumbing', 'Electrical', 'HVAC', 'Pool Maintenance', 'Fireplace Services', 'Landscaping', 'General Maintenance', 'Other'].map((c) => <option key={c} value={c}>{c}</option>)}</select></div>
            <div><label className="block font-medium text-slate-700 mb-1">Urgency</label><select value={serviceForm.priority} onChange={(e) => setServiceForm({ ...serviceForm, priority: e.target.value as MaintenancePriority })} className="w-full rounded-lg border border-slate-200 px-3 py-2">{['Low', 'Normal', 'High', 'Urgent'].map((u) => <option key={u} value={u}>{u}</option>)}</select></div>
          </div>
          <div><label className="block font-medium text-slate-700 mb-1">Describe the Issue *</label><textarea required rows={3} value={serviceForm.description} onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setNewServiceOpen(false)} className="rounded-lg border border-slate-200 px-3.5 py-2 font-medium text-slate-700">Cancel</button>
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white">Submit Request</button>
          </div>
        </form>
      </Modal>

      {/* Printable Invoice Modal */}
      <Modal open={!!previewInv} onClose={() => setPreviewInvId(null)} title={`Invoice ${previewInv?.id || ''}`} size="lg">
        {previewInv && (
          <div className="space-y-4 text-xs">
            <div className="flex justify-between border-b border-slate-200 pb-3">
              <div><div className="font-bold text-slate-900">RG ENTERPRISE</div><div className="text-slate-500">Demo Customer Invoice</div></div>
              <div className="text-right"><div className="font-mono font-bold">{previewInv.id}</div><div>Total: {formatCurrency(previewInv.totalAmount)}</div></div>
            </div>
            <div className="flex justify-end"><button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white"><Printer className="h-3.5 w-3.5" /> Print / Save PDF</button></div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!approveProjectId}
        onClose={() => setApproveProjectId(null)}
        onConfirm={handleApproveDesign}
        title="Approve Design (Demo)"
        message="Confirm approval of this design version? This updates demo data only."
        confirmLabel="Approve Design"
        variant="warning"
      />
    </div>
  );
}
