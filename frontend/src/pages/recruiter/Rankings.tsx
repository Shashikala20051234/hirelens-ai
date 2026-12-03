import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Trophy, Users } from 'lucide-react';
import { getErrorMessage, recruiterApi } from '../../lib/api';
import type { Application, JobDetail } from '../../lib/types';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  ScoreRing,
  Skeleton,
  SkillChip,
} from '../../components/ui';
import { formatExperience, metric, scoreTone } from '../../lib/format';

export default function RecruiterRankingsPage() {
  const { id } = useParams<{ id: string }>();
  const jobId = Number(id);
  const [job, setJob] = useState<JobDetail | null>(null);
  const [rankings, setRankings] = useState<Application[]>([]);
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
    Promise.all([recruiterApi.job(jobId), recruiterApi.rankings(jobId)])
      .then(([jobResponse, rankingResponse]) => {
        if (!active) return;
        setJob(jobResponse);
        setRankings(rankingResponse);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load rankings.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [jobId, reloadKey]);

  return (
    <div>
      <Link to="/recruiter/jobs" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-ink-950">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to jobs
      </Link>

      <div className="mt-4 mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1.5 nx-kicker">Rankings</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">
            {job ? job.title : 'Loading roleâ€¦'}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-600">
            Ordered by the stored skill-overlap score. The formula is matched required skills Ã· total required
            skills Ã— 100 â€” nothing else.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink to={`/recruiter/jobs/${jobId}/applicants`} variant="secondary" size="md">
            <Users className="h-4 w-4" aria-hidden />
            Applicant list
          </ButtonLink>
          <ButtonLink to={`/recruiter/jobs/${jobId}/edit`} variant="secondary" size="md">
            Edit job
          </ButtonLink>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-28" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : rankings.length === 0 ? (
        <EmptyState
          icon={<Trophy className="h-6 w-6" />}
          title="No ranked applicants yet"
          description="Rankings appear once candidates apply. Each application gets a score from the resume selected at apply time."
          action={
            <ButtonLink to={`/recruiter/jobs/${jobId}/applicants`} variant="secondary" size="sm">
              Open applicant list
            </ButtonLink>
          }
        />
      ) : (
        <>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge tone="brand">{rankings.length} ranked</Badge>
            {job && <Badge tone="neutral">{job.requiredSkills.length} required skills</Badge>}
          </div>
          <div className="space-y-3">
            {rankings.map((application, index) => {
              const tone = application.match ? scoreTone(application.match.score) : null;
              return (
                <Card key={application.id}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold ${
                          index === 0
                            ? 'bg-accent-100 text-accent-800'
                            : index === 1
                              ? 'bg-ink-200 text-ink-800'
                              : index === 2
                                ? 'bg-accent-50 text-accent-700'
                                : 'bg-ink-100 text-ink-600'
                        }`}
                      >
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[15px] font-semibold text-ink-950">
                          {application.candidate.fullName}
                        </p>
                        <p className="truncate text-xs text-ink-500">
                          {application.candidate.headline || 'No headline'} Â·{' '}
                          {formatExperience(application.candidate.experienceYears, null)}
                        </p>
                        {application.match && (
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {application.match.matchedSkills.slice(0, 5).map((skill) => (
                              <SkillChip key={skill} tone="matched">
                                {skill}
                              </SkillChip>
                            ))}
                            {application.match.missingSkills.slice(0, 3).map((skill) => (
                              <SkillChip key={skill} tone="missing">
                                {skill}
                              </SkillChip>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 border-t border-ink-100 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                      {application.match ? (
                        <div className="text-right">
                          <p className={`font-display text-2xl font-semibold ${tone?.text ?? 'text-ink-900'}`}>
                            {metric(application.match.score)}%
                          </p>
                          <p className="text-[11px] text-ink-500">
                            {application.match.matchedSkills.length}/{application.match.requiredSkills.length}{' '}
                            matched
                          </p>
                        </div>
                      ) : (
                        <Badge tone="neutral">No score</Badge>
                      )}
                      <ScoreRing score={application.match?.score ?? 0} size={48} />
                      <ButtonLink to={`/recruiter/applicants/${application.id}`} variant="primary" size="sm">
                        Review
                      </ButtonLink>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
