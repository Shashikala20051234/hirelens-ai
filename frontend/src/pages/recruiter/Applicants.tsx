import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  Edit3,
  MapPin,
  Search,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { getErrorMessage, recruiterApi } from '../../lib/api';
import { APPLICATION_STATUSES } from '../../lib/options';
import type { Application, ApplicationStatus, JobDetail, PageResponse } from '../../lib/types';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  Field,
  Input,
  Paginator,
  Select,
  Skeleton,
} from '../../components/ui';
import {
  applicationStatusLabel,
  applicationStatusTone,
  formatExperience,
  formatRelative,
  metric,
  scoreTone,
} from '../../lib/format';

const PAGE_SIZE = 10;

const SORTS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'score', label: 'Highest match' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'name', label: 'Candidate name' },
];

export default function RecruiterApplicantsPage() {
  const { id } = useParams<{ id: string }>();
  const jobId = Number(id);
  const [job, setJob] = useState<JobDetail | null>(null);
  const [status, setStatus] = useState<'' | ApplicationStatus>('');
  const [minScore, setMinScore] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<Application> | null>(null);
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
    Promise.all([
      recruiterApi.job(jobId),
      recruiterApi.applicants(jobId, {
        status: status || undefined,
        minScore: minScore === '' ? undefined : Number(minScore),
        sort,
        page,
        size: PAGE_SIZE,
      }),
    ])
      .then(([jobResponse, applicantResponse]) => {
        if (!active) return;
        setJob(jobResponse);
        setData(applicantResponse);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load applicants.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [jobId, status, minScore, sort, page, reloadKey]);

  return (
    <div>
      <Link to="/recruiter/jobs" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-ink-950">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to jobs
      </Link>

      <div className="mt-4 mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1.5 nx-kicker">Applicants</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">
            {job ? job.title : 'Loading roleâ€¦'}
          </h1>
          {job && (
            <p className="mt-1.5 text-sm text-ink-600">
              {job.companyName} Â· {job.location} Â·{' '}
              {data ? `${data.totalElements} applicant${data.totalElements === 1 ? '' : 's'}` : 'â€”'}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink to={`/recruiter/jobs/${jobId}/rankings`} variant="secondary" size="md">
            <BarChart3 className="h-4 w-4" aria-hidden />
            Rankings
          </ButtonLink>
          <ButtonLink to={`/recruiter/jobs/${jobId}/edit`} variant="secondary" size="md">
            <Edit3 className="h-4 w-4" aria-hidden />
            Edit job
          </ButtonLink>
        </div>
      </div>

      <Card className="mb-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink-800">
          <SlidersHorizontal className="h-4 w-4 text-ink-400" aria-hidden />
          Filter & sort
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Status" htmlFor="status">
            <Select
              id="status"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value as '' | ApplicationStatus);
                setPage(0);
              }}
            >
              <option value="">All statuses</option>
              {APPLICATION_STATUSES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Minimum match" htmlFor="minScore" hint="0â€“100">
            <Input
              id="minScore"
              type="number"
              min={0}
              max={100}
              value={minScore}
              onChange={(event) => {
                setMinScore(event.target.value);
                setPage(0);
              }}
              placeholder="Any"
            />
          </Field>
          <Field label="Sort by" htmlFor="sort">
            <Select
              id="sort"
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setPage(0);
              }}
            >
              {SORTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </Field>
          <div className="flex items-end">
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => {
                setStatus('');
                setMinScore('');
                setSort('newest');
                setPage(0);
              }}
            >
              Reset filters
            </Button>
          </div>
        </div>
      </Card>

      {loading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-36" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : !data || data.content.length === 0 ? (
        <EmptyState
          icon={<Users className="h-6 w-6" />}
          title="No applicants match these filters"
          description="Broaden the filters, or share the role to attract candidates. Applications appear here with their stored match score."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setStatus('');
                setMinScore('');
                setPage(0);
              }}
            >
              Clear filters
            </Button>
          }
        />
      ) : (
        <>
          <div className="space-y-3">
            {data.content.map((application) => {
              const tone = application.match ? scoreTone(application.match.score) : null;
              return (
                <Card key={application.id}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-teal-900 text-xs font-semibold text-teal-200">
                        {application.candidate.fullName
                          .split(' ')
                          .slice(0, 2)
                          .map((part) => part[0]?.toUpperCase())
                          .join('')}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="truncate text-[15px] font-semibold text-ink-950">
                            {application.candidate.fullName}
                          </h2>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${applicationStatusTone(
                              application.status,
                            )}`}
                          >
                            {applicationStatusLabel(application.status)}
                          </span>
                        </div>
                        <p className="truncate text-sm text-ink-600">
                          {application.candidate.headline || 'No headline provided'}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" aria-hidden />
                            {application.candidate.location || 'Location not set'}
                          </span>
                          <span>
                            {formatExperience(application.candidate.experienceYears, null)} Â· applied{' '}
                            {formatRelative(application.appliedAt)}
                          </span>
                        </div>
                        {application.match && (
                          <p className="mt-1.5 text-xs text-ink-500">
                            Matched {application.match.matchedSkills.length} of{' '}
                            {application.match.requiredSkills.length} required skills
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 border-t border-ink-100 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                      {application.match && tone ? (
                        <div className={`rounded-xl px-3 py-2 text-center ${tone.bg}`}>
                          <p className={`font-display text-xl font-semibold ${tone.text}`}>
                            {metric(application.match.score)}%
                          </p>
                          <p className="text-[10px] font-medium uppercase tracking-wide text-ink-500">match</p>
                        </div>
                      ) : (
                        <Badge tone="neutral">No score</Badge>
                      )}
                      <ButtonLink to={`/recruiter/applicants/${application.id}`} variant="primary" size="sm">
                        <Search className="h-3.5 w-3.5" aria-hidden />
                        Review
                      </ButtonLink>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
          <Paginator page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
