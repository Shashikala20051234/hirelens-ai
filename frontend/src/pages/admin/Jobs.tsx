import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, ExternalLink, Search } from 'lucide-react';
import { adminApi, getErrorMessage } from '../../lib/api';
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

const PAGE_SIZE = 12;

export default function AdminJobsPage() {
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
    adminApi
      .jobs({ status: status || undefined, query: search || undefined, page, size: PAGE_SIZE })
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load jobs.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [status, search, page, reloadKey]);

  const moderate = async (job: JobSummary, next: JobStatus) => {
    if (next === 'CLOSED') {
      const confirmed = window.confirm(
        `Close "${job.title}"? It will disappear from the public job board immediately.`,
      );
      if (!confirmed) return;
    }
    setBusyId(job.id);
    try {
      await adminApi.setJobStatus(job.id, next);
      toast.success(`Job set to ${jobStatusLabel(next).toLowerCase()}.`);
      setReloadKey((key) => key + 1);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not moderate this job.'));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1.5 nx-kicker">Job moderation</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">All job postings</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-600">
            Review every role across companies. Closing a job removes it from public listings; opening it
            restores visibility.
          </p>
        </div>
        <ButtonLink to="/admin/users" variant="secondary" size="md">
          Manage users
        </ButtonLink>
      </div>

      <Card className="mb-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_auto]">
          <form
            className="relative"
            onSubmit={(event) => {
              event.preventDefault();
              setPage(0);
              setSearch(query.trim());
            }}
          >
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
            <Input
              aria-label="Search jobs"
              placeholder="Title or company"
              className="pl-10"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </form>
          <Select
            aria-label="Filter by status"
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
        <div className="space-y-3">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-28" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : !data || data.content.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-6 w-6" />}
          title="No jobs match those filters"
          description="Try a different status or search term."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setStatus('');
                setQuery('');
                setSearch('');
                setPage(0);
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-ink-600">
            {data.totalElements} job{data.totalElements === 1 ? '' : 's'}
          </p>
          <div className="space-y-3">
            {data.content.map((job) => (
              <Card key={job.id}>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate text-[15px] font-semibold text-ink-950">{job.title}</h2>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${jobStatusTone(job.status)}`}>
                        {jobStatusLabel(job.status)}
                      </span>
                      <Badge tone="neutral">{job.applicantCount} applicant{job.applicantCount === 1 ? '' : 's'}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-ink-600">
                      {job.companyName} Â· {job.location || 'Location flexible'} Â·{' '}
                      {formatExperience(job.minExperience, job.maxExperience)}
                    </p>
                    <p className="mt-1 text-xs text-ink-500">
                      {formatSalaryRange(job.salaryMin, job.salaryMax, job.currency)} Â· posted{' '}
                      {formatRelative(job.postedAt ?? job.createdAt)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                    <Link
                      to={`/jobs/${job.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-ink-200 bg-white px-3 text-sm font-semibold text-ink-800 shadow-sm transition hover:border-ink-300 hover:bg-ink-50"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      View
                    </Link>
                    <Button
                      variant="secondary"
                      size="sm"
                      loading={busyId === job.id}
                      onClick={() => moderate(job, 'OPEN')}
                      disabled={job.status === 'OPEN'}
                    >
                      Open
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-rose-600 hover:bg-rose-50"
                      loading={busyId === job.id}
                      onClick={() => moderate(job, 'CLOSED')}
                      disabled={job.status === 'CLOSED'}
                    >
                      Close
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
