import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Briefcase, CheckCircle2, Percent, Users } from 'lucide-react';
import { getErrorMessage, recruiterApi } from '../../lib/api';
import type { RecruiterAnalytics } from '../../lib/types';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  PageHeader,
  SectionHeading,
  Skeleton,
  StatCard,
} from '../../components/ui';
import { SkillDemandChart, StatusBreakdownChart, TrendChart } from '../../components/charts';
import { jobStatusLabel, jobStatusTone, metric } from '../../lib/format';

export default function RecruiterAnalyticsPage() {
  const [data, setData] = useState<RecruiterAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    recruiterApi
      .analytics()
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load recruitment analytics.'));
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
        eyebrow="Recruitment analytics"
        title="Your hiring funnel, measured"
        description="Every figure is aggregated from your company’s jobs, applications and stored match results."
        actions={
          <ButtonLink to="/recruiter/jobs" variant="secondary" size="md">
            <Briefcase className="h-4 w-4" aria-hidden />
            Manage jobs
          </ButtonLink>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total applications"
          value={data.totalApplications}
          hint={`${data.totalJobs} role${data.totalJobs === 1 ? '' : 's'} · ${data.openJobs} open`}
          icon={<Users className="h-4 w-4" aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="Average match"
          value={`${metric(data.averageMatchScore)}%`}
          hint="Mean stored skill overlap"
          icon={<BarChart3 className="h-4 w-4" aria-hidden />}
        />
        <StatCard
          label="Shortlist rate"
          value={`${metric(data.shortlistRate)}%`}
          hint="Shortlisted, interview, offer or hired"
          icon={<Percent className="h-4 w-4" aria-hidden />}
          tone="accent"
        />
        <StatCard
          label="Open roles"
          value={data.openJobs}
          hint={`${data.totalJobs - data.openJobs} closed or draft`}
          icon={<CheckCircle2 className="h-4 w-4" aria-hidden />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <SectionHeading title="Application volume" description="Last 30 days of applications." />
          <TrendChart data={data.applicationTrend} label="Applications" height={250} />
        </Card>
        <Card>
          <SectionHeading title="Pipeline distribution" description="Current status mix across all roles." />
          <StatusBreakdownChart data={data.applicationStatusCounts} height={250} />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <SectionHeading title="Per-role performance" description="Applications received by each role." />
          {data.jobPerformance.length === 0 ? (
            <EmptyState
              icon={<Briefcase className="h-6 w-6" />}
              title="No roles to analyse"
              description="Create a job to start collecting application data."
              action={
                <ButtonLink to="/recruiter/jobs/new" variant="primary" size="sm">
                  Create a job
                </ButtonLink>
              }
            />
          ) : (
            <div className="overflow-hidden rounded-xl border border-ink-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink-200 bg-ink-50 text-left text-[11px] uppercase tracking-wide text-ink-500">
                    <th className="px-4 py-2.5 font-semibold">Role</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Applications</th>
                    <th className="px-3 py-2.5" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {data.jobPerformance.map((job) => (
                    <tr key={job.jobId} className="transition hover:bg-ink-50/60">
                      <td className="max-w-[220px] truncate px-4 py-3 font-medium text-ink-900">{job.title}</td>
                      <td className="px-3 py-3">
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${jobStatusTone(job.status)}`}>
                          {jobStatusLabel(job.status)}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-xs font-semibold text-ink-800">
                        {job.applications}
                      </td>
                      <td className="px-3 py-3 text-right">
                        <Link
                          to={`/recruiter/jobs/${job.jobId}/applicants`}
                          className="text-xs font-semibold text-brand-700 hover:underline"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card>
          <SectionHeading
            title="Skill demand"
            description="Required skills across your open roles."
          />
          {data.topRequiredSkills.length === 0 ? (
            <p className="text-sm text-ink-500">Publish an open role with required skills to see demand.</p>
          ) : (
            <>
              <SkillDemandChart data={data.topRequiredSkills} height={280} />
              <div className="mt-3 flex items-center gap-3 text-[11px] text-ink-500">
                <Badge tone="accent">Top {Math.min(8, data.topRequiredSkills.length)}</Badge>
                Counted from open roles only.
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
