import { useState } from 'react';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

interface ApprovalItem {
  id: string;
  category: 'Design Approval' | 'Pricing Approval' | 'Vendor Approval' | 'Purchase Approval' | 'Project Approval';
  title: string;
  relatedProject: string;
  submittedBy: string;
  reviewer: string;
  submittedDate: string;
  status: 'Submitted for Review' | 'Approved' | 'Changes Requested' | 'Rejected';
  comments: string;
}

const INITIAL_APPROVALS: ApprovalItem[] = [
  {
    id: 'APR-101',
    category: 'Design Approval',
    title: 'Living Room 3D Renderings & Moodboard v2',
    relatedProject: 'Arcadia Design Co.',
    submittedBy: 'PATTERNS Team',
    reviewer: 'Raul',
    submittedDate: '2026-12-15',
    status: 'Submitted for Review',
    comments: 'Awaiting management sign-off before client presentation.',
  },
  {
    id: 'APR-102',
    category: 'Vendor Approval',
    title: 'HVAC & Fireplace Maintenance Contractor Quote',
    relatedProject: 'CAVR Operations',
    submittedBy: 'Agustin',
    reviewer: 'Raul',
    submittedDate: '2026-12-14',
    status: 'Submitted for Review',
    comments: 'Three vendor quotes compared; recommending preferred vendor.',
  },
  {
    id: 'APR-103',
    category: 'Purchase Approval',
    title: 'Trade Account Application & Initial Fixtures Order',
    relatedProject: 'Arcadia Design Co.',
    submittedBy: 'Steven',
    reviewer: 'Raul',
    submittedDate: '2026-12-12',
    status: 'Approved',
    comments: 'Approved for trade account onboarding.',
  },
];

export function ApprovalsPage() {
  const [approvals, setApprovals] = useState<ApprovalItem[]>(INITIAL_APPROVALS);

  const updateStatus = (id: string, status: ApprovalItem['status']) => {
    setApprovals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Reviews & Approvals Center</h2>
        <p className="text-xs text-slate-500">
          Centralized approval workflow for projects, designs, pricing, vendors, and purchases with permanent history.
        </p>
      </div>

      <Card>
        <CardHeader title="Approval Queue & History" subtitle="Authorized reviewers can approve, request changes, or reject submissions" className="mb-3" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                <th className="px-3 py-2">ID</th>
                <th className="px-3 py-2">Category</th>
                <th className="px-3 py-2">Item</th>
                <th className="px-3 py-2">Submitted By</th>
                <th className="px-3 py-2">Reviewer</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {approvals.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50/60">
                  <td className="px-3 py-2 font-mono text-[11px] text-slate-600">{a.id}</td>
                  <td className="px-3 py-2"><Badge variant="indigo">{a.category}</Badge></td>
                  <td className="px-3 py-2">
                    <div className="font-semibold text-slate-900">{a.title}</div>
                    <div className="text-[11px] text-slate-500">{a.relatedProject} • {a.comments}</div>
                  </td>
                  <td className="px-3 py-2 text-slate-700">{a.submittedBy}</td>
                  <td className="px-3 py-2 text-slate-700">{a.reviewer}</td>
                  <td className="px-3 py-2">
                    <Badge
                      variant={
                        a.status === 'Approved'
                          ? 'emerald'
                          : a.status === 'Rejected'
                          ? 'rose'
                          : a.status === 'Changes Requested'
                          ? 'amber'
                          : 'slate'
                      }
                    >
                      {a.status}
                    </Badge>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateStatus(a.id, 'Approved')}
                        className="rounded bg-emerald-600 px-2 py-1 text-[11px] font-medium text-white hover:bg-emerald-700 cursor-pointer"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => updateStatus(a.id, 'Changes Requested')}
                        className="rounded bg-amber-500 px-2 py-1 text-[11px] font-medium text-white hover:bg-amber-600 cursor-pointer"
                      >
                        Changes
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
