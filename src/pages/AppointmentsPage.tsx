import React, { useState, useMemo } from 'react';
import { Plus, Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { Appointment, AppointmentType, BusinessUnit } from '../types/portal';
import { Badge, businessVariant, statusVariant } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';

export function AppointmentsPage() {
  const { appointments, setAppointments, customers, properties } = usePortal();
  const { showToast } = useToast();

  const [viewFilter, setViewFilter] = useState<'All' | 'Scheduled' | 'Completed' | 'Cancelled'>('All');
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({
    customerId: customers[0]?.id || '',
    propertyId: properties[0]?.id || '',
    business: 'Arcadia Design Co.' as BusinessUnit,
    type: 'Design Consultation' as AppointmentType,
    assignee: 'Raul + Contractor',
    date: '2026-12-21',
    startTime: '10:00',
    endTime: '11:00',
    notes: '',
  });

  const filtered = useMemo(() => {
    return appointments.filter((a) => viewFilter === 'All' || a.status === viewFilter);
  }, [appointments, viewFilter]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newApt: Appointment = { ...form, id: `APT-${901 + appointments.length}`, status: 'Scheduled' };
    setAppointments((prev) => [newApt, ...prev]);
    setAddOpen(false);
    setForm({ ...form, notes: '' });
    showToast(`Scheduled appointment ${newApt.id}`);
  };

  const updateStatus = (id: string, status: Appointment['status']) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    showToast(`Appointment ${id} marked ${status}`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Appointments & Scheduling</h2>
          <p className="text-xs text-slate-500">Centralized calendar with manual customer confirmation workflow.</p>
        </div>
        <button onClick={() => setAddOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 self-start">
          <Plus className="h-3.5 w-3.5" /> Create Appointment
        </button>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-200">
        {(['All', 'Scheduled', 'Completed', 'Cancelled'] as const).map((tab) => (
          <button key={tab} onClick={() => setViewFilter(tab)} className={`px-4 py-2 text-xs font-semibold border-b-2 ${viewFilter === tab ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((apt) => {
          const prop = properties.find((p) => p.id === apt.propertyId);
          return (
            <div key={apt.id} className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-400">{apt.id}</span>
                    <Badge variant={businessVariant(apt.business)}>{apt.business}</Badge>
                  </div>
                  <h3 className="mt-1 text-sm font-semibold text-slate-900">{prop?.name || apt.propertyId}</h3>
                  <p className="text-xs text-slate-500">{apt.type} • {customers.find((c) => c.id === apt.customerId)?.name}</p>
                </div>
                <Badge variant={statusVariant(apt.status)} dot>{apt.status}</Badge>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 bg-slate-50/70 rounded-lg p-2.5">
                <div className="flex items-center gap-1.5"><CalendarIcon className="h-3.5 w-3.5 text-slate-400" /> {apt.date}</div>
                <div className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-slate-400" /> {apt.startTime} – {apt.endTime}</div>
                <div className="col-span-2 flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-slate-400" /> {prop?.address || '—'}</div>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-xs">
                <span className="text-slate-500">Assignee: <strong className="text-slate-800">{apt.assignee}</strong></span>
                <select value={apt.status} onChange={(e) => updateStatus(apt.id, e.target.value as Appointment['status'])} className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs">
                  {['Proposed', 'Customer Confirmation Pending', 'Scheduled', 'Completed', 'Cancelled'].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Schedule Appointment">
        <form onSubmit={handleAdd} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block font-medium text-slate-700 mb-1">Business</label><select value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value as BusinessUnit })} className="w-full rounded-lg border border-slate-200 px-3 py-2"><option value="Arcadia Design Co.">Arcadia Design Co.</option><option value="CAVR">CAVR</option><option value="RG Real Estate">RG Real Estate</option></select></div>
            <div><label className="block font-medium text-slate-700 mb-1">Type</label><select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as AppointmentType })} className="w-full rounded-lg border border-slate-200 px-3 py-2">{['Design Consultation', 'Property Inspection', 'Maintenance Visit', 'Contractor Visit', 'Real Estate Meeting', 'Furniture Installation'].map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
          </div>
          <div><label className="block font-medium text-slate-700 mb-1">Property</label><select value={form.propertyId} onChange={(e) => setForm({ ...form, propertyId: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2">{properties.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className="block font-medium text-slate-700 mb-1">Date</label><input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
            <div><label className="block font-medium text-slate-700 mb-1">Start</label><input type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
            <div><label className="block font-medium text-slate-700 mb-1">End</label><input type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" /></div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setAddOpen(false)} className="rounded-lg border border-slate-200 px-3.5 py-2 font-medium text-slate-700">Cancel</button>
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white">Schedule</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
