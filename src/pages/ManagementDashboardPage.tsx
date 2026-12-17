import { usePortal } from '../store/portalStore';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { NavPage } from '../types/portal';

interface Props {
  onNavigate: (page: NavPage) => void;
}

export function ManagementDashboardPage({ onNavigate }: Props) {
  const { projects, tasks, maintenanceRequests } = usePortal();

  const activeProjects = projects.filter((p) => p.status !== 'Completed' && p.status !== 'On Hold');
  const totalTasks = tasks.length;
  const inProgressTasks = tasks.filter((t) => t.status === 'In Progress').length;
  const completedTasks = tasks.filter((t) => t.status === 'Completed').length;
  const highPriorityTasks = tasks.filter((t) => t.priority === 'Urgent' || t.priority === 'High');
  const openRequests = maintenanceRequests.filter((r) => r.status !== 'Completed' && r.status !== 'Closed').length;

  const kpis = [
    { label: 'Active Projects', value: activeProjects.length, tone: 'text-slate-900' },
    { label: 'Total Tasks', value: totalTasks, tone: 'text-slate-900' },
    { label: 'In Progress', value: inProgressTasks, tone: 'text-indigo-600' },
    { label: 'Completed Tasks', value: completedTasks, tone: 'text-emerald-600' },
    { label: 'High / Urgent Priority', value: highPriorityTasks.length, tone: 'text-amber-600' },
    { label: 'Open CAVR Requests', value: openRequests, tone: 'text-rose-600' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Management Dashboard</h2>
          <p className="text-xs text-slate-500">
            Unified operational overview across projects, tasks, team workload, and pending approvals.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('tasks')}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Open Task Board
          </button>
          <button
            onClick={() => onNavigate('mgmt_approvals')}
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 cursor-pointer"
          >
            Reviews & Approvals
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {kpis.map((k) => (
          <Card key={k.label} className="p-3.5">
            <div className="text-[11px] font-medium text-slate-500">{k.label}</div>
            <div className={`mt-1 text-2xl font-bold ${k.tone}`}>{k.value}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader title="Project Overview" subtitle="Active Arcadia & Operations projects" className="mb-3" />
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                  <th className="px-3 py-2">Project</th>
                  <th className="px-3 py-2">Owner</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {projects.slice(0, 6).map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/60">
                    <td className="px-3 py-2 font-medium text-slate-900">{p.name}</td>
                    <td className="px-3 py-2 text-slate-600">{p.managerId || 'Arcadia Team'}</td>
                    <td className="px-3 py-2"><Badge variant="slate">{p.status}</Badge></td>
                    <td className="px-3 py-2 text-slate-700 font-medium">{p.progress}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardHeader title="Priority Work & Management Attention" subtitle="High & Urgent tasks requiring follow-up" className="mb-3" />
          <div className="space-y-2">
            {highPriorityTasks.slice(0, 6).map((t) => (
              <div key={t.id} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs">
                <div>
                  <div className="font-medium text-slate-900">{t.title}</div>
                  <div className="text-[11px] text-slate-500">
                    Assigned: {t.assignedTo} • Due: {t.dueDate || 'TBD'}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Badge variant={t.priority === 'Urgent' ? 'rose' : 'amber'}>{t.priority}</Badge>
                  <Badge variant="slate">{t.status}</Badge>
                </div>
              </div>
            ))}
            {highPriorityTasks.length === 0 && (
              <div className="text-xs text-slate-500 py-4 text-center">No high-priority tasks pending.</div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
