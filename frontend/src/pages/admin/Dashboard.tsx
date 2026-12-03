import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Users,
  UserX,
} from 'lucide-react';
import { adminApi, getErrorMessage } from '../../lib/api';
import type { AdminDashboard } from '../../lib/types';
import {
  Badge,
  ButtonLink,
  Card,
  ErrorState,
  PageHeader,
  SectionHeading,
  Skeleton,
  StatCard,
} from '../../components/ui';
import { StatusBreakdownChart, TrendChart } from '../../components/charts';
import { formatDate, formatRelative, metric } from '../../lib/format';

const ROLE_LABELS: Record<string, string> = {
  CANDIDATE: 'Candidates',
  RECRUITER: 'Recruiters',
  ADMIN: 'Administrators',
};

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    adminApi
      .dashboard()
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load the admin dashboard.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-3 h-4 w-96" />
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-32" />
          ))}
        </div>
        <Skeleton className="mt-6 h-72" />
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? 'Dashboard unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  const roleEntries = Object.entries(data.roleCounts);

  return (
    <div>
      <PageHeader
        eyebrow="Administration"
        title="Platform health"
        description="Users, roles, jobs and application activity across the entire installation — all live queries."
        actions={
          <ButtonLink to="/admin/analytics" variant="secondary" size="md">
            <BarChart3 className="h-4 w-4" aria-hidden />
            Full analytics
          </ButtonLink>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total users"
          value={data.totalUsers}
          hint={`${data.activeUsers} active · ${data.inactiveUsers} inactive`}
          icon={<Users className="h-4 w-4" aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="Job postings"
          value={data.totalJobs}
          hint={`${data.openJobs} currently open`}
          icon={<Briefcase className="h-4 w-4" aria-hidden />}
        />
        <StatCard
          label="Applications"
          value={data.totalApplications}
          hint="Across all companies"
          icon={<FileText className="h-4 w-4" aria-hidden />}
          tone="accent"
        />
        <StatCard
          label="Companies"
          value={data.totalCompanies}
          hint="Registered recruiter organisations"
          icon={<Building2 className="h-4 w-4" aria-hidden />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <div className="space-y-6">
          <Card>
            <SectionHeading title="Platform activity" description="Applications across all companies, last 30 days." />
            <TrendChart data={data.applicationTrend} label="Applications" height={240} />
          </Card>

          <Card>
            <SectionHeading
              title="Recent users"
              description="Newest accounts first."
              action={
                <Link to="/admin/users" className="link text-sm">
                  Manage users
                </Link>
              }
            />
            <div className="divide-y divide-ink-100 overflow-hidden rounded-xl border border-ink-200">
              {data.recentUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-3 px-4 py-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal-900 text-[11px] font-semibold text-teal-200">
                    {user.fullName
                      .split(' ')
                      .slice(0, 2)
                      .map((part) => part[0]?.toUpperCase())
                      .join('')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink-900">{user.fullName}</p>
                    <p className="truncate text-xs text-ink-500">{user.email}</p>
                  </div>
                  <Badge tone={user.role === 'ADMIN' ? 'accent' : user.role === 'RECRUITER' ? 'info' : 'neutral'}>
                    {user.role}
                  </Badge>
                  <Badge tone={user.active ? 'brand' : 'danger'}>
                    {user.active ? 'Active' : 'Inactive'}
                  </Badge>
                  <span className="hidden text-xs text-ink-400 sm:block">
                    {user.createdAt ? formatRelative(user.createdAt) : '—'}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <SectionHeading title="Application pipeline" />
            <StatusBreakdownChart data={data.applicationStatusCounts} height={220} />
          </Card>

          <Card>
            <SectionHeading title="Accounts by role" />
            <ul className="space-y-3">
              {roleEntries.map(([role, count]) => {
                const percent = data.totalUsers === 0 ? 0 : (count / data.totalUsers) * 100;
                return (
                  <li key={role}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-ink-800">{ROLE_LABELS[role] ?? role}</span>
                      <span className="text-xs text-ink-500">{count}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink-100">
                      <div
                        className={`h-full rounded-full ${
                          role === 'ADMIN' ? 'bg-accent-400' : role === 'RECRUITER' ? 'bg-sky-400' : 'bg-brand-500'
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-ink-100 pt-4 text-center">
              <div>
                <p className="font-display text-lg font-semibold text-ink-950">{data.candidates}</p>
                <p className="text-[11px] text-ink-500">Candidates</p>
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink-950">{data.recruiters}</p>
                <p className="text-[11px] text-ink-500">Recruiters</p>
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink-950">{data.admins}</p>
                <p className="text-[11px] text-ink-500">Admins</p>
              </div>
            </div>
          </Card>

          <Card>
            <SectionHeading
              title="Most requested skills"
              description="Derived from open job postings."
              action={
                <Link to="/admin/analytics" className="link text-sm">
                  All
                </Link>
              }
            />
            {data.topSkills.length === 0 ? (
              <p className="text-sm text-ink-500">No open jobs with required skills yet.</p>
            ) : (
              <ul className="space-y-2.5">
                {data.topSkills.slice(0, 6).map((skill) => (
                  <li key={skill.skill} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-ink-800">{skill.skill}</span>
                    <Badge tone="neutral">
                      {metric(skill.demand)} role{skill.demand === 1 ? '' : 's'}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>

      <Card className="mt-6 border border-teal-800 bg-teal-950 text-white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden />
            <div>
              <p className="text-sm font-semibold">Administrative actions are explicit</p>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-teal-200">
                Deactivating a user blocks their sign-in immediately. Job moderation changes public
                visibility. Both are recorded against the current data, not simulated.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <ButtonLink to="/admin/users" variant="brand" size="md">
              <UserX className="h-4 w-4" aria-hidden />
              Manage users
            </ButtonLink>
            <Link
              to="/admin/jobs"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/20 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              Moderate jobs
            </Link>
          </div>
        </div>
        <p className="mt-4 border-t border-white/10 pt-3 text-[11px] text-ink-500">
          Snapshot generated {formatDate(new Date().toISOString())} from the live database.
        </p>
      </Card>
    </div>
  );
}
