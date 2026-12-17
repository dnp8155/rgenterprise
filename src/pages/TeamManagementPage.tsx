import { useState } from 'react';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { usePortal } from '../store/portalStore';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  availability: 'Available' | 'Busy' | 'In Review';
  responsibilities: string[];
}

const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'TM-1',
    name: 'Raul',
    role: 'Managing Principal',
    department: 'Executive Management',
    email: 'raul@rgenterprise.com',
    availability: 'Available',
    responsibilities: [
      'Management decisions & project direction',
      'Scope and pricing reviews',
      'Design reviews & vendor selection',
      'Final approvals and sign-offs',
    ],
  },
  {
    id: 'TM-2',
    name: 'Agustin',
    role: 'Operations Coordinator',
    department: 'CAVR & Operations',
    email: 'agustin@rgenterprise.com',
    availability: 'Busy',
    responsibilities: [
      'Operations, vendor & client coordination',
      'Documentation, billing & invoice follow-ups',
      'Maintenance coordination & purchasing/logistics',
    ],
  },
  {
    id: 'TM-3',
    name: 'PATTERNS Team',
    role: 'Design & Creative Studio',
    department: 'Arcadia Design Co.',
    email: 'studio@patterns.design',
    availability: 'Available',
    responsibilities: [
      'Interior design, renderings & virtual staging',
      'Presentations & project books',
      'Website, portfolio & marketing creative execution',
    ],
  },
  {
    id: 'TM-4',
    name: 'Tristain',
    role: 'Portal & Systems Coordinator',
    department: 'Systems & Client Experience',
    email: 'tristain@rgenterprise.com',
    availability: 'Available',
    responsibilities: [
      'Client portal functional demo',
      'Related portal coordination',
    ],
  },
  {
    id: 'TM-5',
    name: 'Steven',
    role: 'Procurement Specialist',
    department: 'Operations & Purchasing',
    email: 'steven@rgenterprise.com',
    availability: 'Available',
    responsibilities: [
      'Specific procurement & trade account application tasks',
    ],
  },
];

export function TeamManagementPage() {
  const { tasks } = usePortal();
  const [team] = useState<TeamMember[]>(INITIAL_TEAM);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Team Management & Responsibility Mapping</h2>
        <p className="text-xs text-slate-500">
          Centralized team directory, live workload tracking, and editable RG Enterprise responsibility references.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {team.map((member) => {
          const memberTasks = tasks.filter((t) =>
            t.assignedTo.toLowerCase().includes(member.name.toLowerCase().split(' ')[0])
          );
          const activeCount = memberTasks.filter((t) => t.status !== 'Completed').length;
          const doneCount = memberTasks.filter((t) => t.status === 'Completed').length;

          return (
            <Card key={member.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{member.name}</h3>
                    <div className="text-xs text-slate-500">{member.role} • {member.department}</div>
                  </div>
                  <Badge variant={member.availability === 'Available' ? 'emerald' : 'amber'}>
                    {member.availability}
                  </Badge>
                </div>

                <div className="mt-3 text-[11px] text-slate-500">{member.email}</div>

                <div className="mt-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Documented Responsibilities
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                    {member.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">Active Tasks: <strong className="text-slate-900">{activeCount}</strong></span>
                <span className="text-slate-500">Completed: <strong className="text-emerald-600">{doneCount}</strong></span>
              </div>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader title="Team Workload Matrix" subtitle="Live task distribution across team members" className="mb-3" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-500">
                <th className="px-3 py-2">Member</th>
                <th className="px-3 py-2">Department</th>
                <th className="px-3 py-2">Active Tasks</th>
                <th className="px-3 py-2">Completed</th>
                <th className="px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {team.map((m) => {
                const mTasks = tasks.filter((t) => t.assignedTo.toLowerCase().includes(m.name.toLowerCase().split(' ')[0]));
                return (
                  <tr key={m.id} className="hover:bg-slate-50/60">
                    <td className="px-3 py-2 font-semibold text-slate-900">{m.name}</td>
                    <td className="px-3 py-2 text-slate-600">{m.department}</td>
                    <td className="px-3 py-2">{mTasks.filter((t) => t.status !== 'Completed').length}</td>
                    <td className="px-3 py-2 text-emerald-700">{mTasks.filter((t) => t.status === 'Completed').length}</td>
                    <td className="px-3 py-2"><Badge variant="slate">{m.availability}</Badge></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
