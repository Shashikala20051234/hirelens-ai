import { useEffect, useState } from 'react';
import { Briefcase, Search, SlidersHorizontal, Target, X } from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import { EMPLOYMENT_TYPES, WORK_MODES } from '../../lib/options';
import type { EmploymentType, JobWithMatch, PageResponse, WorkMode } from '../../lib/types';
import JobCard from '../../components/JobCard';
import {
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

interface Filters {
  query: string;
  location: string;
  employmentType: '' | EmploymentType;
  workMode: '' | WorkMode;
}

const EMPTY_FILTERS: Filters = { query: '', location: '', employmentType: '', workMode: '' };
const PAGE_SIZE = 9;

export default function CandidateJobsPage() {
  const [draft, setDraft] = useState<Filters>(EMPTY_FILTERS);
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<JobWithMatch> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
      .jobs({
        query: filters.query || undefined,
        location: filters.location || undefined,
        employmentType: filters.employmentType || undefined,
        workMode: filters.workMode || undefined,
        page,
        size: PAGE_SIZE,
      })
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load roles.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [filters, page, reloadKey]);

  const applyFilters = (event: React.FormEvent) => {
    event.preventDefault();
    setPage(0);
    setFilters({
      query: draft.query.trim(),
      location: draft.location.trim(),
      employmentType: draft.employmentType,
      workMode: draft.workMode,
    });
  };

  const resetFilters = () => {
    setDraft(EMPTY_FILTERS);
    setFilters(EMPTY_FILTERS);
    setPage(0);
  };

  const activeFilterCount = [filters.query, filters.location, filters.employmentType, filters.workMode].filter(
    Boolean,
  ).length;

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="mb-1.5 nx-kicker">Job discovery</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">Roles ranked by your real overlap</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">
            Each score is the share of a roleâ€™s required skills found in your primary resume. Missing skills
            are shown up front.
          </p>
        </div>
        <ButtonLink to="/candidate/skill-gap" variant="secondary" size="md">
          <Target className="h-4 w-4" aria-hidden />
          Skill gap analysis
        </ButtonLink>
      </div>

      <Card className="mb-6">
        <form onSubmit={applyFilters} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.9fr_0.9fr_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
            <Input
              aria-label="Search jobs"
              placeholder="Title, company or skill"
              className="pl-10"
              value={draft.query}
              onChange={(event) => setDraft((current) => ({ ...current, query: event.target.value }))}
            />
          </div>
          <Input
            aria-label="Location"
            placeholder="Location"
            value={draft.location}
            onChange={(event) => setDraft((current) => ({ ...current, location: event.target.value }))}
          />
          <Select
            aria-label="Employment type"
            value={draft.employmentType}
            onChange={(event) =>
              setDraft((current) => ({ ...current, employmentType: event.target.value as Filters['employmentType'] }))
            }
          >
            <option value="">All types</option>
            {EMPLOYMENT_TYPES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Select
            aria-label="Work mode"
            value={draft.workMode}
            onChange={(event) =>
              setDraft((current) => ({ ...current, workMode: event.target.value as Filters['workMode'] }))
            }
          >
            <option value="">All modes</option>
            {WORK_MODES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Button type="submit" variant="primary" size="md">
            <SlidersHorizontal className="h-4 w-4" aria-hidden />
            Filter
          </Button>
        </form>
        {activeFilterCount > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink-500">
            <span>
              {activeFilterCount} filter{activeFilterCount === 1 ? '' : 's'} active
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-md border border-ink-200 bg-white px-2 py-1 font-medium text-ink-700 transition hover:bg-ink-50"
            >
              <X className="h-3 w-3" aria-hidden />
              Clear
            </button>
          </div>
        )}
      </Card>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((key) => (
            <Skeleton key={key} className="h-64" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : !data || data.content.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-6 w-6" />}
          title="No roles match those filters"
          description="Try a broader search or clear the filters. New roles appear as recruiters publish them."
          action={
            activeFilterCount > 0 ? (
              <Button variant="secondary" onClick={resetFilters}>
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-ink-600">
            {data.totalElements} role{data.totalElements === 1 ? '' : 's'} Â· sorted by compatibility
          </p>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.content.map((item) => (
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
          <Paginator page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
