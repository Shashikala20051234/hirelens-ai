import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Briefcase,
  Edit3,
  ExternalLink,
  PlusCircle,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { getErrorMessage, recruiterApi } from '../../lib/api';
import { JOB_STATUSES } from '../../lib/options';
import type { JobStatus, JobSummary, PageResponse } from '../../lib/types';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  Input,
  Paginator,
  Select,
  Skeleton,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import {
  formatExperience,
  formatRelative,
  formatSalaryRange,
  jobStatusLabel,
  jobStatusTone,
} from '../../lib/format';

const PAGE_SIZE = 8;

export default function RecruiterJobsPage() {
  const toast = useToast();
  const [status, setStatus] = useState<'' | JobStatus>('');
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<JobSummary> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    recruiterApi
      .jobs({ status: status || undefined, query: search || undefined, page, size: PAGE_SIZE })
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load your jobs.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [status, search, page, reloadKey]);

  const refresh = () => setReloadKey((key) => key + 1);

  const toggleStatus = async (job: JobSummary) => {
    const next: JobStatus = job.status === 'OPEN' ? 'CLOSED' : 'OPEN';
    setBusyId(job.id);
    try {
      await recruiterApi.updateJobStatus(job.id, next);
      toast.success(next === 'OPEN' ? 'Job opened.' : 'Job closed.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not change the job status.'));
    } finally {
      setBusyId(null);
    }
  };

  const deleteJob = async (job: JobSummary) => {
    if (!window.confirm(`Delete "${job.title}"? Jobs with applications cannot be deleted.`)) return;
    setBusyId(job.id);
    try {
      await recruiterApi.deleteJob(job.id);
      toast.success('Job deleted.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not delete this job. It may already have applications.'));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1.5 nx-kicker">Job management</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">Your roles</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-600">
            Create, publish, close and review roles. Required skills drive every candidate match score.
          </p>
        </div>
        <ButtonLink to="/recruiter/jobs/new" variant="primary" size="md">
          <PlusCircle className="h-4 w-4" aria-hidden />
          Create job
        </ButtonLink>
      </div>

      <Card className="mb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <form
            className="relative flex-1"
            onSubmit={(event) => {
              event.preventDefault();
              setPage(0);
              setSearch(query.trim());
            }}
          >
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
            <Input
              aria-label="Search your jobs"
              placeholder="Search by title"
              className="pl-10"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </form>
          <Select
            aria-label="Filter by job status"
            className="sm:w-44"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value as '' | JobStatus);
              setPage(0);
            }}
          >
            <option value="">All statuses</option>
            {JOB_STATUSES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              setPage(0);
              setSearch(query.trim());
            }}
          >
            Search
          </Button>
        </div>
      </Card>

      {loading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-40" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={refresh} />
      ) : !data || data.content.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-6 w-6" />}
          title={search || status ? 'No jobs match those filters' : 'You have not created a job yet'}
          description={
            search || status
              ? 'Try clearing the search or choosing a different status.'
              : 'Publish your first role with a clear set of required skills so candidates get accurate match scores.'
          }
          action={
            <ButtonLink to="/recruiter/jobs/new" variant="primary" size="sm">
              <PlusCircle className="h-4 w-4" aria-hidden />
              Create a job
            </ButtonLink>
          }
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-ink-600">
            {data.totalElements} role{data.totalElements === 1 ? '' : 's'}
          </p>
          <div className="space-y-4">
            {data.content.map((job) => (
              <Card key={job.id}>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-[15px] font-semibold text-ink-950">{job.title}</h2>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${jobStatusTone(job.status)}`}>
                        {jobStatusLabel(job.status)}
                      </span>
                      <Badge tone="neutral">
                        <Users className="h-3 w-3" aria-hidden />
                        {job.applicantCount} applicant{job.applicantCount === 1 ? '' : 's'}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-ink-600">
                      {job.location || 'Location flexible'} Â· {formatExperience(job.minExperience, job.maxExperience)} Â·{' '}
                      {formatSalaryRange(job.salaryMin, job.salaryMax, job.currency)}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {job.requiredSkills.slice(0, 8).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-ink-200 bg-ink-50 px-2 py-0.5 text-[11px] font-medium text-ink-700"
                        >
                          {skill}
                        </span>
                      ))}
                      {job.requiredSkills.length > 8 && (
                        <span className="rounded-md border border-ink-200 bg-ink-50 px-2 py-0.5 text-[11px] font-medium text-ink-700">
                          +{job.requiredSkills.length - 8}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[11px] text-ink-400">
                      Posted {formatRelative(job.postedAt ?? job.createdAt)}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 border-t border-ink-100 pt-3 sm:flex sm:flex-wrap lg:w-[280px] lg:shrink-0 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                    <ButtonLink
                      to={`/recruiter/jobs/${job.id}/applicants`}
                      variant="secondary"
                      size="sm"
                      className="w-full"
                    >
                      <Users className="h-3.5 w-3.5" aria-hidden />
                      Applicants
                    </ButtonLink>
                    <ButtonLink
                      to={`/recruiter/jobs/${job.id}/rankings`}
                      variant="secondary"
                      size="sm"
                      className="w-full"
                    >
                      <BarChart3 className="h-3.5 w-3.5" aria-hidden />
                      Rankings
                    </ButtonLink>
                    <ButtonLink to={`/recruiter/jobs/${job.id}/edit`} variant="secondary" size="sm" className="w-full">
                      <Edit3 className="h-3.5 w-3.5" aria-hidden />
                      Edit
                    </ButtonLink>
                    <Link
                      to={`/jobs/${job.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-ink-200 bg-white px-3 text-sm font-semibold text-ink-800 shadow-sm transition hover:border-ink-300 hover:bg-ink-50"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      Preview
                    </Link>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="w-full"
                      loading={busyId === job.id}
                      onClick={() => toggleStatus(job)}
                    >
                      {job.status === 'OPEN' ? 'Close job' : 'Open job'}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full text-rose-600 hover:bg-rose-50"
                      loading={busyId === job.id}
                      onClick={() => deleteJob(job)}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden />
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <Paginator page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
