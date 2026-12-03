import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  FileText,
  Gauge,
  Sparkles,
  Target,
  Upload,
} from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import type { CandidateDashboard } from '../../lib/types';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  PageHeader,
  ProgressBar,
  SectionHeading,
  Skeleton,
  StatCard,
} from '../../components/ui';
import { StatusBreakdownChart } from '../../components/charts';
import JobCard from '../../components/JobCard';
import { useAuth } from '../../context/AuthContext';
import { applicationStatusLabel, applicationStatusTone, formatRelative, metric } from '../../lib/format';

export default function CandidateDashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<CandidateDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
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
    return <DashboardSkeleton />;
  }

  if (error || !data) {
    return <ErrorState message={error ?? 'Dashboard unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Candidate workspace"
        title={`Welcome back, ${user?.fullName.split(' ')[0] ?? 'there'}`}
        description="Your live match data, application pipeline and skill gaps — computed from your own records."
        actions={
          <>
            <ButtonLink to="/candidate/jobs" variant="secondary" size="md">
              <Briefcase className="h-4 w-4" aria-hidden />
              Browse roles
            </ButtonLink>
            <ButtonLink to="/candidate/resumes" variant="primary" size="md">
              <Upload className="h-4 w-4" aria-hidden />
              Manage resumes
            </ButtonLink>
          </>
        }
      />

      {!data.primaryResume && (
        <Card className="mb-6 border-accent-200 bg-accent-50">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-accent-700" aria-hidden />
              <div>
                <p className="text-sm font-semibold text-accent-900">Add a resume to unlock match scores</p>
                <p className="mt-1 text-sm text-accent-800">
                  Upload a PDF or DOCX resume. We extract your skills so every role can show a real overlap
                  score.
                </p>
              </div>
            </div>
            <ButtonLink to="/candidate/resumes" variant="primary" size="sm">
              Upload resume
            </ButtonLink>
          </div>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Applications"
          value={data.totalApplications}
          hint={`${data.activeApplications} still active`}
          icon={<FileText className="h-4 w-4" aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="In interview"
          value={data.interviews}
          hint={`${data.offers} offer${data.offers === 1 ? '' : 's'} received`}
          icon={<CalendarCheck className="h-4 w-4" aria-hidden />}
          tone="accent"
        />
        <StatCard
          label="Resume skills"
          value={data.skillCount}
          hint={`${data.resumeCount} resume${data.resumeCount === 1 ? '' : 's'} on file`}
          icon={<CheckCircle2 className="h-4 w-4" aria-hidden />}
        />
        <StatCard
          label="Profile completion"
          value={`${data.profileCompletion}%`}
          hint="Complete your profile for better context"
          icon={<Gauge className="h-4 w-4" aria-hidden />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <section>
            <SectionHeading
              title="Recommended for you"
              description="Open roles ranked by the share of required skills your primary resume covers."
              action={
                <Link to="/candidate/jobs" className="link text-sm">
                  View all
                </Link>
              }
            />
            {data.recommendedJobs.length === 0 ? (
              <EmptyState
                icon={<Briefcase className="h-6 w-6" />}
                title="No recommendations yet"
                description="Once a resume is parsed, open roles will be ranked against your extracted skills."
                action={
                  <ButtonLink to="/candidate/jobs" variant="secondary" size="sm">
                    Browse all roles
                  </ButtonLink>
                }
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {data.recommendedJobs.map((item) => (
                  <JobCard
                    key={item.job.id}
                    job={item.job}
                    match={item.match}
                    applied={item.applied}
                    showScore
                    to={`/candidate/jobs/${item.job.id}`}
                  />
                ))}
              </div>
            )}
          </section>

          <section>
            <SectionHeading
              title="Recent applications"
              description="Every status change here comes from a recruiter action in the database."
              action={
                <Link to="/candidate/applications" className="link text-sm">
                  Manage
                </Link>
              }
            />
            {data.recentApplications.length === 0 ? (
              <EmptyState
                icon={<FileText className="h-6 w-6" />}
                title="You have not applied yet"
                description="Open a role to see your skill match, then apply with the resume you want reviewed."
                action={
                  <ButtonLink to="/candidate/jobs" variant="primary" size="sm">
                    Find a role
                  </ButtonLink>
                }
              />
            ) : (
              <div className="surface divide-y divide-ink-100 overflow-hidden">
                {data.recentApplications.map((application) => (
                  <Link
                    key={application.id}
                    to="/candidate/applications"
                    className="flex items-center gap-3 px-5 py-4 transition hover:bg-ink-50"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-teal-900 text-[11px] font-semibold text-teal-200">
                      {application.job.companyName.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink-900">{application.job.title}</p>
                      <p className="truncate text-xs text-ink-500">
                        {application.job.companyName} · applied {formatRelative(application.appliedAt)}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${applicationStatusTone(
                        application.status,
                      )}`}
                    >
                      {applicationStatusLabel(application.status)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="space-y-6">
          <Card>
            <SectionHeading title="Application pipeline" />
            <StatusBreakdownChart data={data.applicationStatusCounts} height={200} />
          </Card>

          <Card>
            <SectionHeading
              title="Top skills to learn"
              description="Most requested skills you do not yet have."
              action={
                <Link to="/candidate/skill-gap" className="link text-sm">
                  Details
                </Link>
              }
            />
            {data.topMissingSkills.length === 0 ? (
              <div className="flex items-center gap-2.5 rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm text-brand-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
                No obvious gaps in the currently open roles.
              </div>
            ) : (
              <ul className="space-y-3">
                {data.topMissingSkills.slice(0, 5).map((skill) => (
                  <li key={skill.skill}>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-medium text-ink-800">{skill.skill}</span>
                      <span className="text-xs text-ink-500">
                        {metric(skill.demand)} role{skill.demand === 1 ? '' : 's'}
                      </span>
                    </div>
                    <ProgressBar
                      className="mt-1.5"
                      value={(skill.demand / Math.max(1, data.topMissingSkills[0].demand)) * 100}
                      barClassName="bg-accent-400"
                    />
                  </li>
                ))}
              </ul>
            )}
            <ButtonLink to="/candidate/skill-gap" variant="secondary" size="sm" className="mt-4 w-full">
              <Target className="h-4 w-4" aria-hidden />
              Open skill gap analysis
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </ButtonLink>
          </Card>

          <Card>
            <SectionHeading title="Profile completion" />
            <div className="flex items-baseline justify-between">
              <p className="font-display text-3xl font-semibold text-ink-950">{data.profileCompletion}%</p>
              <Badge tone={data.profileCompletion >= 70 ? 'brand' : 'accent'}>
                {data.profileCompletion >= 70 ? 'Looking good' : 'Add more detail'}
              </Badge>
            </div>
            <ProgressBar value={data.profileCompletion} className="mt-3" />
            <p className="mt-3 text-xs leading-relaxed text-ink-500">
              Completion is calculated from your headline, bio, location, phone, experience and education.
            </p>
            <ButtonLink to="/candidate/profile" variant="secondary" size="sm" className="mt-4 w-full">
              Edit profile
            </ButtonLink>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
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
