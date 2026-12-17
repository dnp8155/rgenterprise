import React, { useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import { usePortal } from '../store/portalStore';
import { Card, CardHeader } from '../components/ui/Card';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { useToast } from '../components/ui/Toast';
import { PortalSettings } from '../types/portal';

export function SettingsPage() {
  const { settings, setSettings, resetDemoData } = usePortal();
  const { showToast } = useToast();
  const [form, setForm] = useState<PortalSettings>(settings);
  const [resetOpen, setResetOpen] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings(form);
    showToast('Portal settings saved');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Portal Settings</h2>
        <p className="text-xs text-slate-500">Manage RG ENTERPRISE profile, display preferences, and demo data.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        <Card>
          <CardHeader title="RG Enterprise Business Profile" subtitle="Core organization details" className="mb-4" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-medium text-slate-700 mb-1">Organization Name</label>
              <input value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">Contact Email</label>
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">Headquarters Address</label>
              <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2" />
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Display & Regional Preferences" subtitle="Currency and date formatting" className="mb-4" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-medium text-slate-700 mb-1">Currency</label>
              <select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value as PortalSettings['currency'] })} className="w-full rounded-lg border border-slate-200 px-3 py-2">
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">Date Format</label>
              <select value={form.dateFormat} onChange={(e) => setForm({ ...form, dateFormat: e.target.value as PortalSettings['dateFormat'] })} className="w-full rounded-lg border border-slate-200 px-3 py-2">
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button type="submit" className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800">
              <Save className="h-3.5 w-3.5" /> Save Preferences
            </button>
          </div>
        </Card>
      </form>

      <Card className="border-rose-200 bg-rose-50/30">
        <CardHeader
          title="Demo Data Management"
          subtitle="Restore all customers, projects, maintenance requests, properties, and settings to the original sample dataset."
          action={
            <button
              onClick={() => setResetOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-rose-700"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Demo Data
            </button>
          }
        />
      </Card>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={() => {
          resetDemoData();
          showToast('Demo data restored to defaults', 'info');
        }}
        title="Reset Demo Data"
        message="This will clear all local changes and restore the original RG ENTERPRISE sample dataset."
        confirmLabel="Reset Everything"
      />
    </div>
  );
}
