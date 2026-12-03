import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  CalendarClock,
  Globe,
  MapPin,
  Users,
} from 'lucide-react';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  SkillChip,
  Spinner,
} from '../../components/ui';
import { getErrorMessage, publicApi } from '../../lib/api';
import {
  employmentTypeLabel,
  formatDate,
  formatExperience,
  formatRelative,
  formatSalaryRange,
  jobStatusTone,
  jobStatusLabel,
  workModeLabel,
} from '../../lib/format';
import { useAuth } from '../../context/AuthContext';
import type { JobDetail } from '../../lib/types';

export default function PublicJobDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const jobId = Number(id);
  const [job, setJob] = useState<JobDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!Number.isFinite(jobId)) {
      setError('Invalid job reference.');
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    publicApi
      .job(jobId)
      .then((response) => {
        if (active) setJob(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load this role.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [jobId, reloadKey]);

  if (loading) {
    return (
      <div className="container-page py-16">
        <Spinner label="Loading role" />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="container-page py-16">
        <ErrorState message={error ?? 'This role could not be found.'} onRetry={() => setReloadKey((key) => key + 1)} />
        <div className="mt-6">
          <Link to="/jobs" className="link inline-flex items-center gap-1.5">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to all roles
          </Link>
        </div>
      </div>
    );
  }

  const isOpen = job.status === 'OPEN';

  return (
    <div className="bg-ink-50">
      <div className="container-page py-10">
        <Link to="/jobs" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-brand-700">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          All open roles
        </Link>

        <div className="mt-5 grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <div className="space-y-5">
            <Card>
              <div className="flex items-start gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-teal-900 text-base font-semibold text-teal-200">
                  {job.companyName.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={job.status === 'OPEN' ? 'brand' : job.status === 'DRAFT' ? 'accent' : 'neutral'}>
                      {jobStatusLabel(job.status)}
                    </Badge>
                    <span className={`text-[11px] font-medium ${jobStatusTone(job.status)}`}>
                      Posted {formatRelative(job.postedAt ?? job.createdAt)}
                    </span>
                  </div>
                  <h1 className="mt-2 text-2xl font-semibold leading-tight text-ink-950 sm:text-3xl">{job.title}</h1>
                  <p className="mt-1.5 text-sm font-medium text-ink-700">{job.companyName}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-ink-600">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-ink-400" aria-hidden />
                      {job.location || 'Location flexible'}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-4 w-4 text-ink-400" aria-hidden />
                      {employmentTypeLabel(job.employmentType)} · {workModeLabel(job.workMode)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-ink-400" aria-hidden />
                      {job.applicantCount} applicant{job.applicantCount === 1 ? '' : 's'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid gap-3 border-t border-ink-100 pt-5 sm:grid-cols-3">
                <Detail label="Salary" value={formatSalaryRange(job.salaryMin, job.salaryMax, job.currency)} />
                <Detail label="Experience" value={formatExperience(job.minExperience, job.maxExperience)} />
                <Detail
                  label="Closing date"
                  value={job.closingDate ? formatDate(job.closingDate) : 'Open until filled'}
                  icon={<CalendarClock className="h-3.5 w-3.5" aria-hidden />}
                />
              </div>
            </Card>

            <Card>
              <h2 className="text-lg font-semibold text-ink-950">About the role</h2>
              <Prose text={job.description} />
              {job.responsibilities && (
                <>
                  <h2 className="mt-6 text-lg font-semibold text-ink-950">Responsibilities</h2>
                  <Prose text={job.responsibilities} />
                </>
              )}
              {job.qualifications && (
                <>
                  <h2 className="mt-6 text-lg font-semibold text-ink-950">Qualifications</h2>
                  <Prose text={job.qualifications} />
                </>
              )}
            </Card>
          </div>

          <div className="space-y-5 lg:sticky lg:top-24">
            <Card>
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">Required skills</h2>
              {job.requiredSkills.length === 0 ? (
                <p className="mt-3 text-sm text-ink-500">No specific skills listed.</p>
              ) : (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {job.requiredSkills.map((skill) => (
                    <SkillChip key={skill}>{skill}</SkillChip>
                  ))}
                </div>
              )}

              <div className="mt-5 border-t border-ink-100 pt-5">
                {user?.role === 'CANDIDATE' ? (
                  isOpen ? (
                    <ButtonLink to={`/candidate/jobs/${job.id}`} variant="primary" size="lg" className="w-full">
                      View match & apply
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </ButtonLink>
                  ) : (
                    <p className="rounded-xl border border-ink-200 bg-ink-50 p-3 text-sm text-ink-600">
                      This role is not accepting applications right now.
                    </p>
                  )
                ) : user ? (
                  <p className="rounded-xl border border-ink-200 bg-ink-50 p-3 text-sm text-ink-600">
                    You are signed in as a {user.role.toLowerCase()}. Sign in with a candidate account to apply.
                  </p>
                ) : (
                  <>
                    <ButtonLink
                      to="/login"
                      state={{ from: `/jobs/${job.id}` }}
                      variant="primary"
                      size="lg"
                      className="w-full"
                    >
                      Sign in to apply
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </ButtonLink>
                    <p className="mt-2.5 text-center text-xs text-ink-500">
                      New here?{' '}
                      <Link to="/register/candidate" className="link">
                        Create a candidate account
                      </Link>
                    </p>
                  </>
                )}
              </div>
            </Card>

            <Card>
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">
                <Building2 className="h-4 w-4" aria-hidden />
                Company
              </h2>
              <p className="mt-3 text-base font-semibold text-ink-950">{job.companyName}</p>
              {job.company?.industry && <p className="mt-0.5 text-sm text-ink-600">{job.company.industry}</p>}
              {job.company?.description && <p className="mt-2 text-sm leading-relaxed text-ink-600">{job.company.description}</p>}
              <div className="mt-3 space-y-1.5 text-sm text-ink-600">
                {job.company?.location && (
                  <p className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-ink-400" aria-hidden />
                    {job.company.location}
                  </p>
                )}
                {job.company?.website && (
                  <a
                    href={job.company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 break-all text-brand-700 hover:underline"
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    {job.company.website}
                  </a>
                )}
              </div>
              <p className="mt-4 border-t border-ink-100 pt-3 text-xs text-ink-500">
                Posted by {job.recruiterName}
              </p>
            </Card>
          </div>
        </div>

        {!job.description && (
          <EmptyState className="mt-6" title="No description provided" description="The recruiter has not added a detailed description for this role yet." />
        )}
        <div className="mt-6 lg:hidden">
          <Link to="/jobs" className="link">
            Back to all roles
          </Link>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div>
      <p className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-ink-500">
        {icon}
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-ink-900">{value}</p>
    </div>
  );
}

function Prose({ text }: { text: string }) {
  return (
    <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-700">
      {text
        .split(/\n{2,}/)
        .filter((paragraph) => paragraph.trim().length > 0)
        .map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph.trim()}
          </p>
        ))}
    </div>
  );
}
