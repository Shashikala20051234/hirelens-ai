import { useEffect, useState } from 'react';
import { BarChart3, Briefcase, FileText, UserPlus, Users } from 'lucide-react';
import { adminApi, getErrorMessage } from '../../lib/api';
import type { AdminAnalytics } from '../../lib/types';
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
import { SkillDemandChart, StatusBreakdownChart, TrendChart } from '../../components/charts';
import { jobStatusLabel, metric } from '../../lib/format';

const ROLE_LABELS: Record<string, string> = {
  CANDIDATE: 'Candidates',
  RECRUITER: 'Recruiters',
  ADMIN: 'Administrators',
};

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AdminAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    adminApi
      .analytics()
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load platform analytics.'));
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
        <Skeleton className="h-8 w-56" />
        <Skeleton className="mt-3 h-4 w-96" />
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-28" />
          ))}
        </div>
        <Skeleton className="mt-6 h-80" />
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? 'Analytics unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Platform analytics"
        title="Growth, volume and skill demand"
        description="Aggregate metrics across every account, job and application in this installation."
        actions={
          <ButtonLink to="/admin/dashboard" variant="secondary" size="md">
            <BarChart3 className="h-4 w-4" aria-hidden />
            Dashboard
          </ButtonLink>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total users"
          value={data.totalUsers}
          hint={`${data.newUsersLast30Days} new in the last 30 days`}
          icon={<Users className="h-4 w-4" aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="New users (30d)"
          value={data.newUsersLast30Days}
          hint="Accounts created recently"
          icon={<UserPlus className="h-4 w-4" aria-hidden />}
          tone="accent"
        />
        <StatCard
          label="Jobs"
          value={data.totalJobs}
          hint="All statuses"
          icon={<Briefcase className="h-4 w-4" aria-hidden />}
        />
        <StatCard
          label="Applications"
          value={data.totalApplications}
          hint={`Average match ${metric(data.averageMatchScore)}%`}
          icon={<FileText className="h-4 w-4" aria-hidden />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card>
          <SectionHeading title="Application volume" description="Applications platform-wide over the last 30 days." />
          <TrendChart data={data.applicationTrend} label="Applications" height={250} />
        </Card>
        <Card>
          <SectionHeading title="User growth" description="New account creation over the last 30 days." />
          <TrendChart data={data.userGrowthTrend} label="New users" height={250} />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card>
          <SectionHeading title="Application pipeline" />
          <StatusBreakdownChart data={data.applicationStatusCounts} height={240} />
        </Card>

        <Card>
          <SectionHeading title="Accounts by role" />
          <ul className="space-y-3">
            {Object.entries(data.roleCounts).map(([role, count]) => {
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
        </Card>

        <Card>
          <SectionHeading title="Jobs by status" />
          <ul className="space-y-3">
            {Object.entries(data.jobStatusCounts).map(([jobStatus, count]) => {
              const percent = data.totalJobs === 0 ? 0 : (count / data.totalJobs) * 100;
              return (
                <li key={jobStatus}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-ink-800">
                      {jobStatusLabel(jobStatus as 'DRAFT' | 'OPEN' | 'CLOSED')}
                    </span>
                    <span className="text-xs text-ink-500">{count}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink-100">
                    <div className="h-full rounded-full bg-ink-400" style={{ width: `${percent}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <Card className="mt-6">
        <SectionHeading
          title="Skill demand across open roles"
          description="Which catalog skills appear most often in job requirements."
          action={<Badge tone="brand">Top {Math.min(8, data.topSkills.length)}</Badge>}
        />
        <SkillDemandChart data={data.topSkills} height={300} />
      </Card>
    </div>
  );
}
