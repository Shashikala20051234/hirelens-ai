import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  FileText,
  MessageSquare,
  Search,
  Undo2,
} from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import { APPLICATION_STATUSES } from '../../lib/options';
import type { Application, ApplicationStatus, PageResponse } from '../../lib/types';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  ErrorState,
  Paginator,
  ScoreRing,
  Select,
  Skeleton,
  SkillChip,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import {
  applicationStatusLabel,
  applicationStatusTone,
  formatDateTime,
  formatRelative,
} from '../../lib/format';

const PAGE_SIZE = 8;

export default function CandidateApplicationsPage() {
  const toast = useToast();
  const [status, setStatus] = useState<'' | ApplicationStatus>('');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<Application> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
      .applications({ status: status || undefined, page, size: PAGE_SIZE })
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load your applications.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [status, page, reloadKey]);

  const handleWithdraw = async (application: Application) => {
    if (!window.confirm(`Withdraw your application for ${application.job.title}? Recruiters will see it as withdrawn.`)) {
      return;
    }
    setBusyId(application.id);
    try {
      await candidateApi.withdraw(application.id);
      toast.success('Application withdrawn.');
      setReloadKey((key) => key + 1);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not withdraw this application.'));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1.5 nx-kicker">Applications</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">Your application pipeline</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-600">
            Status changes are made by recruiters. Everything here is read live from the database.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select
            aria-label="Filter by status"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value as '' | ApplicationStatus);
              setPage(0);
            }}
            className="w-44"
          >
            <option value="">All statuses</option>
            {APPLICATION_STATUSES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Link to="/candidate/jobs" className="link whitespace-nowrap text-sm">
            Find roles
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-40" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : !data || data.content.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-6 w-6" />}
          title={status ? 'No applications with that status' : 'No applications yet'}
          description={
            status
              ? 'Try a different status filter to see the rest of your pipeline.'
              : 'Browse roles to see your skill match, then apply with the resume you want reviewed.'
          }
          action={
            <Link
              to="/candidate/jobs"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-brand-700 px-3.5 text-sm font-semibold text-white shadow-brand transition hover:bg-brand-800"
            >
              <Search className="h-3.5 w-3.5" aria-hidden />
              Browse open roles
            </Link>
          }
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-ink-600">
            {data.totalElements} application{data.totalElements === 1 ? '' : 's'}
          </p>
          <div className="space-y-4">
            {data.content.map((application) => {
              const expanded = expandedId === application.id;
              const canWithdraw = application.status !== 'WITHDRAWN' && application.status !== 'HIRED';
              return (
                <Card key={application.id}>
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-teal-900 text-[11px] font-semibold text-teal-200">
                          {application.job.companyName.slice(0, 2).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <h2 className="truncate text-[15px] font-semibold text-ink-950">
                            {application.job.title}
                          </h2>
                          <p className="text-xs text-ink-500">
                            {application.job.companyName} Â· {application.job.location || 'Location flexible'}
                          </p>
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${applicationStatusTone(
                            application.status,
                          )}`}
                        >
                          {applicationStatusLabel(application.status)}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-500">
                        <span>Applied {formatRelative(application.appliedAt)}</span>
                        <span>Updated {formatRelative(application.updatedAt)}</span>
                        <span>Resume: {application.resume.originalFilename}</span>
                      </div>

                      {application.recruiterNote && (
                        <div className="mt-3 flex items-start gap-2 rounded-lg border border-ink-200 bg-ink-50 p-2.5 text-sm text-ink-700">
                          <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-400" aria-hidden />
                          {application.recruiterNote}
                        </div>
                      )}

                      {expanded && (
                        <div className="mt-4 space-y-4 border-t border-ink-100 pt-4">
                          {application.coverLetter ? (
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">
                                Your cover letter
                              </p>
                              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-ink-700">
                                {application.coverLetter}
                              </p>
                            </div>
                          ) : (
                            <p className="text-sm text-ink-500">No cover letter was submitted.</p>
                          )}

                          {application.match && (
                            <div className="grid gap-4 sm:grid-cols-2">
                              <div>
                                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-brand-700">
                                  Matched skills
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {application.match.matchedSkills.length > 0 ? (
                                    application.match.matchedSkills.map((skill) => (
                                      <SkillChip key={skill} tone="matched">
                                        {skill}
                                      </SkillChip>
                                    ))
                                  ) : (
                                    <span className="text-xs text-ink-500">None matched.</span>
                                  )}
                                </div>
                              </div>
                              <div>
                                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-rose-700">
                                  Missing required skills
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {application.match.missingSkills.length > 0 ? (
                                    application.match.missingSkills.map((skill) => (
                                      <SkillChip key={skill} tone="missing">
                                        {skill}
                                      </SkillChip>
                                    ))
                                  ) : (
                                    <span className="text-xs text-ink-500">All required skills covered.</span>
                                  )}
                                </div>
                              </div>
                              <p className="text-xs text-ink-500 sm:col-span-2">{application.match.explanation}</p>
                            </div>
                          )}

                          <div className="flex flex-wrap items-center gap-3 text-xs text-ink-500">
                            <span>Submitted {formatDateTime(application.appliedAt)}</span>
                            <span>Last update {formatDateTime(application.updatedAt)}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 border-t border-ink-100 pt-3 lg:w-48 lg:shrink-0 lg:flex-col lg:items-stretch lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                      {application.match && (
                        <div className="flex items-center gap-2">
                          <ScoreRing score={application.match.score} size={52} />
                          <div className="text-xs text-ink-500">
                            <p className="font-semibold text-ink-800">Skill match</p>
                            <p>
                              {application.match.matchedSkills.length}/{application.match.requiredSkills.length} required
                            </p>
                          </div>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2 lg:flex-col">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setExpandedId(expanded ? null : application.id)}
                        >
                          {expanded ? (
                            <>
                              <ChevronUp className="h-3.5 w-3.5" aria-hidden />
                              Hide details
                            </>
                          ) : (
                            <>
                              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
                              View details
                            </>
                          )}
                        </Button>
                        {canWithdraw && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-rose-600 hover:bg-rose-50"
                            loading={busyId === application.id}
                            onClick={() => handleWithdraw(application)}
                          >
                            <Undo2 className="h-3.5 w-3.5" aria-hidden />
                            Withdraw
                          </Button>
                        )}
                        {application.status === 'WITHDRAWN' && <Badge tone="neutral">Withdrawn</Badge>}
                      </div>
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
