import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  PlusCircle,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { getErrorMessage, recruiterApi } from '../../lib/api';
import type { RecruiterDashboard } from '../../lib/types';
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
import { StatusBreakdownChart, TrendChart } from '../../components/charts';
import { useAuth } from '../../context/AuthContext';
import {
  applicationStatusLabel,
  applicationStatusTone,
  formatRelative,
  jobStatusTone,
  jobStatusLabel,
  metric,
  scoreTone,
} from '../../lib/format';

export default function RecruiterDashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<RecruiterDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    recruiterApi
      .dashboard()
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load your dashboard.'));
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
        <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
          <Skeleton className="h-72" />
          <Skeleton className="h-72" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? 'Dashboard unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Recruiter workspace"
        title={`Good to see you, ${user?.fullName.split(' ')[0] ?? 'there'}`}
        description="Live pipeline metrics for your company’s roles. Scores are stored skill-overlap results, not estimates."
        actions={
          <>
            <ButtonLink to="/recruiter/analytics" variant="secondary" size="md">
              <BarChart3 className="h-4 w-4" aria-hidden />
              Analytics
            </ButtonLink>
            <ButtonLink to="/recruiter/jobs/new" variant="primary" size="md">
              <PlusCircle className="h-4 w-4" aria-hidden />
              Create job
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Open roles"
          value={`${data.openJobs}/${data.totalJobs}`}
          hint="Open out of all your roles"
          icon={<Briefcase className="h-4 w-4" aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="Applications"
          value={data.totalApplications}
          hint={`${data.newApplications} awaiting first review`}
          icon={<Users className="h-4 w-4" aria-hidden />}
        />
        <StatCard
          label="Average match"
          value={`${metric(data.averageMatchScore)}%`}
          hint="Across all applications"
          icon={<Sparkles className="h-4 w-4" aria-hidden />}
          tone="accent"
        />
        <StatCard
          label="Hires"
          value={data.hires}
          hint={`${data.interviews} in interview · ${data.shortlisted} shortlisted`}
          icon={<CheckCircle2 className="h-4 w-4" aria-hidden />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Card>
            <SectionHeading
              title="Application volume"
              description="Applications received over the last 30 days."
            />
            <TrendChart data={data.applicationTrend} label="Applications" height={230} />
          </Card>

          <Card>
            <SectionHeading
              title="Recent applications"
              description="Newest first. Open an applicant to read the resume and update status."
              action={
                <Link to="/recruiter/jobs" className="link text-sm">
                  All jobs
                </Link>
              }
            />
            {data.recentApplications.length === 0 ? (
              <EmptyState
                icon={<Users className="h-6 w-6" />}
                title="No applications yet"
                description="Publish an open role and share it. Candidates will appear here with their skill overlap."
                action={
                  <ButtonLink to="/recruiter/jobs/new" variant="primary" size="sm">
                    Create your first job
                  </ButtonLink>
                }
              />
            ) : (
              <div className="divide-y divide-ink-100 overflow-hidden rounded-xl border border-ink-200">
                {data.recentApplications.map((application) => {
                  const tone = application.match ? scoreTone(application.match.score) : null;
                  return (
                    <Link
                      key={application.id}
                      to={`/recruiter/applicants/${application.id}`}
                      className="flex items-center gap-3 px-4 py-3.5 transition hover:bg-ink-50"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal-900 text-[11px] font-semibold text-teal-200">
                        {application.candidate.fullName
                          .split(' ')
                          .slice(0, 2)
                          .map((part) => part[0]?.toUpperCase())
                          .join('')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-ink-900">{application.candidate.fullName}</p>
                        <p className="truncate text-xs text-ink-500">
                          {application.job.title} · {formatRelative(application.appliedAt)}
                        </p>
                      </div>
                      {application.match && tone && (
                        <span className={`shrink-0 rounded-md px-2 py-1 font-mono text-xs font-semibold ${tone.bg} ${tone.text}`}>
                          {metric(application.match.score)}%
                        </span>
                      )}
                      <span
                        className={`hidden shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:inline-flex ${applicationStatusTone(
                          application.status,
                        )}`}
                      >
                        {applicationStatusLabel(application.status)}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <SectionHeading title="Pipeline mix" />
            <StatusBreakdownChart data={data.applicationStatusCounts} height={210} />
          </Card>

          <Card>
            <SectionHeading title="Top performing roles" />
            {data.topJobs.length === 0 ? (
              <p className="text-sm text-ink-500">No roles yet.</p>
            ) : (
              <ul className="space-y-2.5">
                {data.topJobs.map((job) => (
                  <li key={job.jobId} className="flex items-center justify-between gap-3">
                    <Link
                      to={`/recruiter/jobs/${job.jobId}/applicants`}
                      className="min-w-0 flex-1 truncate text-sm font-medium text-ink-800 hover:text-brand-800"
                    >
                      {job.title}
                    </Link>
                    <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${jobStatusTone(job.status)}`}>
                      {jobStatusLabel(job.status)}
                    </span>
                    <span className="shrink-0 text-xs text-ink-500">{job.applications} app</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card>
            <SectionHeading
              title="Most requested skills"
              description="Across your currently open roles."
              action={
                <Link to="/recruiter/analytics" className="link text-sm">
                  More
                </Link>
              }
            />
            {data.topRequiredSkills.length === 0 ? (
              <p className="text-sm text-ink-500">Publish a role with required skills to see demand.</p>
            ) : (
              <ul className="space-y-2.5">
                {data.topRequiredSkills.slice(0, 7).map((skill) => (
                  <li key={skill.skill} className="flex items-center justify-between gap-3 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-ink-800">
                      <Star className="h-3.5 w-3.5 text-accent-500" aria-hidden />
                      {skill.skill}
                    </span>
                    <Badge tone="neutral">{skill.demand} role{skill.demand === 1 ? '' : 's'}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="border border-teal-800 bg-teal-950 text-white">
            <div className="flex items-start gap-3">
              <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden />
              <div>
                <p className="text-sm font-semibold">Keep the pipeline moving</p>
                <p className="mt-1 text-sm leading-relaxed text-teal-200">
                  Update statuses so candidates see real progress. No application is auto-rejected by the
                  platform.
                </p>
              </div>
            </div>
            <Link
              to="/recruiter/jobs"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 transition hover:text-brand-200"
            >
              Review applicants
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
