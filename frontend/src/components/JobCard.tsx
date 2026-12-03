import { Link } from 'react-router-dom';
import { Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import type { JobSummary, MatchResponse } from '../lib/types';
import {
  formatExperience,
  formatRelative,
  formatSalaryRange,
  scoreTone,
  workModeLabel,
  employmentTypeLabel,
} from '../lib/format';
import { Badge, Card, cn, ScoreRing, SkillChip } from './ui';

export default function JobCard({
  job,
  to,
  match,
  applied = false,
  showScore = false,
}: {
  job: JobSummary;
  to: string;
  match?: MatchResponse | null;
  applied?: boolean;
  showScore?: boolean;
}) {
  const tone = match ? scoreTone(match.score) : null;

  return (
    <Link to={to} className="group block focus-visible:outline-none">
      <Card className="h-full transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-lift group-focus-visible:ring-2 group-focus-visible:ring-ink-900/20">
        <div className="flex items-start gap-3.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-teal-900 text-sm font-semibold text-teal-200">
            {job.companyName.slice(0, 2).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="truncate text-[15px] font-semibold text-ink-950">
                  {job.title}
                </h3>
                <p className="mt-0.5 truncate text-sm text-ink-600">{job.companyName}</p>
              </div>
              {showScore && match ? (
                <ScoreRing score={match.score} size={58} label="match" />
              ) : (
                applied && (
                  <Badge tone="brand">
                    <CheckCircle2 className="h-3 w-3" aria-hidden />
                    Applied
                  </Badge>
                )
              )}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {job.location || 'Location flexible'}
              </span>
              <span className="inline-flex items-center gap-1">
                <Briefcase className="h-3.5 w-3.5" aria-hidden />
                {employmentTypeLabel(job.employmentType)} · {workModeLabel(job.workMode)}
              </span>
              <span>{formatExperience(job.minExperience, job.maxExperience)}</span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {job.requiredSkills.slice(0, 4).map((skill) => (
                <SkillChip
                  key={skill}
                  tone={match?.matchedSkills.includes(skill) ? 'matched' : match ? 'missing' : 'neutral'}
                >
                  {skill}
                </SkillChip>
              ))}
              {job.requiredSkills.length > 4 && (
                <SkillChip>+{job.requiredSkills.length - 4}</SkillChip>
              )}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-ink-200 pt-3">
              <p className="text-sm font-semibold text-ink-900">
                {formatSalaryRange(job.salaryMin, job.salaryMax, job.currency)}
              </p>
              <p className="text-[11px] text-ink-400">
                {job.applicantCount} applicant{job.applicantCount === 1 ? '' : 's'} ·{' '}
                {formatRelative(job.postedAt ?? job.createdAt)}
              </p>
            </div>
            {showScore && match && tone && (
              <p className="mt-2 text-[11px] text-ink-500">
                <span className={cn('font-semibold', tone.text)}>{match.matchedSkills.length}</span> of{' '}
                {match.requiredSkills.length} required skills matched
              </p>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
