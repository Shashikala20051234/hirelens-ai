import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import type { JobDetail, ResumeSummary } from '../../lib/types';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  ErrorState,
  Field,
  ScoreRing,
  Select,
  SkillChip,
  Skeleton,
  Textarea,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import {
  employmentTypeLabel,
  formatDate,
  formatExperience,
  formatSalaryRange,
  workModeLabel,
} from '../../lib/format';

export default function CandidateJobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const jobId = Number(id);
  const navigate = useNavigate();
  const toast = useToast();
  const [job, setJob] = useState<JobDetail | null>(null);
  const [resumes, setResumes] = useState<ResumeSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [resumeId, setResumeId] = useState<string>('');
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isFinite(jobId)) {
      setError('Invalid job reference.');
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    Promise.all([candidateApi.job(jobId), candidateApi.resumes()])
      .then(([jobResponse, resumeResponse]) => {
        if (!active) return;
        setJob(jobResponse);
        setResumes(resumeResponse);
        const preferred = resumeResponse.find((resume) => resume.primary) ?? resumeResponse[0];
        setResumeId(preferred ? String(preferred.id) : '');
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

  const handleApply = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!job) return;
    if (!resumeId) {
      setFormError('Select a resume for this application.');
      return;
    }
    setApplying(true);
    setFormError(null);
    try {
      await candidateApi.apply({
        jobId: job.id,
        resumeId: Number(resumeId),
        coverLetter: coverLetter.trim() || undefined,
      });
      toast.success('Application submitted.');
      navigate('/candidate/applications');
    } catch (err) {
      setFormError(getErrorMessage(err, 'Could not submit your application.'));
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Skeleton className="h-4 w-32" />
        <div className="mt-5 grid gap-6 lg:grid-cols-[1.55fr_1fr]">
          <Skeleton className="h-[520px]" />
          <Skeleton className="h-80" />
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div>
        <Link to="/candidate/jobs" className="link inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to jobs
        </Link>
        <div className="mt-5">
          <ErrorState message={error ?? 'Role not found.'} onRetry={() => setReloadKey((key) => key + 1)} />
        </div>
      </div>
    );
  }

  const match = job.match;

  return (
    <div>
      <Link to="/candidate/jobs" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-ink-950">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to job discovery
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:items-start">
        <div className="space-y-5">
          <Card>
            <div className="flex items-start gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-teal-900 text-base font-semibold text-teal-200">
                {job.companyName.slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={job.status === 'OPEN' ? 'brand' : 'neutral'}>{job.status}</Badge>
                  {job.applied && (
                    <Badge tone="info">
                      <CheckCircle2 className="h-3 w-3" aria-hidden />
                      Applied
                    </Badge>
                  )}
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
                  <span>{formatExperience(job.minExperience, job.maxExperience)}</span>
                </div>
              </div>
            </div>
            <div className="mt-5 grid gap-3 border-t border-ink-100 pt-5 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-ink-500">Salary</p>
                <p className="mt-1 text-sm font-semibold text-ink-900">
                  {formatSalaryRange(job.salaryMin, job.salaryMax, job.currency)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-ink-500">Applicants</p>
                <p className="mt-1 text-sm font-semibold text-ink-900">{job.applicantCount}</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-ink-500">Closing date</p>
                <p className="mt-1 text-sm font-semibold text-ink-900">
                  {job.closingDate ? formatDate(job.closingDate) : 'Open until filled'}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-ink-950">About the role</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-700">
              {job.description
                .split(/\n{2,}/)
                .filter((paragraph) => paragraph.trim().length > 0)
                .map((paragraph, index) => (
                  <p key={index} className="whitespace-pre-line">
                    {paragraph.trim()}
                  </p>
                ))}
            </div>
            {job.responsibilities && (
              <>
                <h2 className="mt-6 text-lg font-semibold text-ink-950">Responsibilities</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-700">{job.responsibilities}</p>
              </>
            )}
            {job.qualifications && (
              <>
                <h2 className="mt-6 text-lg font-semibold text-ink-950">Qualifications</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-700">{job.qualifications}</p>
              </>
            )}
          </Card>

          {match && (
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-ink-950">Your skill match</h2>
                  <p className="mt-1 text-sm text-ink-600">{match.explanation}</p>
                </div>
                <ScoreRing score={match.score} size={78} label="match" />
              </div>

              <div className="mt-5 space-y-4">
                <SkillGroup
                  title={`Matched skills (${match.matchedSkills.length}/${match.requiredSkills.length})`}
                  empty="No required skills matched yet."
                >
                  {match.matchedSkills.map((skill) => (
                    <SkillChip key={skill} tone="matched">
                      {skill}
                    </SkillChip>
                  ))}
                </SkillGroup>
                <SkillGroup title={`Missing skills (${match.missingSkills.length})`} empty="You cover every required skill.">
                  {match.missingSkills.map((skill) => (
                    <SkillChip key={skill} tone="missing">
                      {skill}
                    </SkillChip>
                  ))}
                </SkillGroup>
                {match.additionalSkills.length > 0 && (
                  <SkillGroup title="Additional skills on your resume" empty="">
                    {match.additionalSkills.map((skill) => (
                      <SkillChip key={skill} tone="extra">
                        {skill}
                      </SkillChip>
                    ))}
                  </SkillGroup>
                )}
              </div>
              <p className="mt-5 flex items-start gap-2 rounded-lg bg-ink-50 p-3 text-[11px] leading-relaxed text-ink-500">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                Automated overlap only — it does not read context, seniority or achievements. A recruiter
                reviews the full resume before any decision.
              </p>
            </Card>
          )}
        </div>

        <div className="space-y-5 lg:sticky lg:top-24">
          <Card>
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">Required skills</h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {job.requiredSkills.map((skill) => (
                <SkillChip key={skill} tone={match?.matchedSkills.includes(skill) ? 'matched' : match ? 'missing' : 'neutral'}>
                  {skill}
                </SkillChip>
              ))}
            </div>
          </Card>

          {job.applied ? (
            <Card className="border-brand-200 bg-brand-50">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-brand-900">Application submitted</p>
                  <p className="mt-1 text-sm text-brand-800">
                    Track status changes in your applications list. Recruiters move it through the pipeline.
                  </p>
                </div>
              </div>
              <ButtonLink to="/candidate/applications" variant="primary" size="md" className="mt-4 w-full">
                View my applications
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </Card>
          ) : job.status !== 'OPEN' ? (
            <Card>
              <p className="text-sm text-ink-600">This role is not currently accepting applications.</p>
            </Card>
          ) : resumes.length === 0 ? (
            <Card className="border-accent-200 bg-accent-50">
              <p className="text-sm font-semibold text-accent-900">A resume is required to apply</p>
              <p className="mt-1 text-sm text-accent-800">
                Upload a PDF or DOCX resume so the recruiter receives it with your application.
              </p>
              <ButtonLink to="/candidate/resumes" variant="primary" size="sm" className="mt-3 w-full">
                Upload a resume
              </ButtonLink>
            </Card>
          ) : (
            <Card>
              <h2 className="flex items-center gap-2 text-base font-semibold text-ink-950">
                <Sparkles className="h-4 w-4 text-brand-700" aria-hidden />
                Apply with a resume
              </h2>
              <form onSubmit={handleApply} className="mt-3 space-y-4">
                {formError && (
                  <p className="rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-xs text-rose-800">{formError}</p>
                )}
                <Field label="Resume" htmlFor="resumeId" required>
                  <Select id="resumeId" value={resumeId} onChange={(event) => setResumeId(event.target.value)}>
                    {resumes.map((resume) => (
                      <option key={resume.id} value={resume.id}>
                        {resume.originalFilename}
                        {resume.primary ? ' (primary)' : ''}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field
                  label="Cover letter"
                  htmlFor="coverLetter"
                  hint="Optional. Explain your fit beyond the skill overlap."
                >
                  <Textarea
                    id="coverLetter"
                    value={coverLetter}
                    onChange={(event) => setCoverLetter(event.target.value)}
                    maxLength={4000}
                    placeholder="Why this role, and what you would bring to it."
                    className="min-h-[120px]"
                  />
                </Field>
                <Button type="submit" size="lg" loading={applying} className="w-full">
                  <Send className="h-4 w-4" aria-hidden />
                  Submit application
                </Button>
                <p className="text-[11px] leading-relaxed text-ink-500">
                  Your match score is computed from the resume you select and shown alongside your application
                  to the recruiter.
                </p>
              </form>
            </Card>
          )}

          <Card>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500">Hiring team</p>
            <p className="mt-2 text-sm font-semibold text-ink-900">{job.recruiterName}</p>
            <p className="text-sm text-ink-600">{job.companyName}</p>
          </Card>
        </div>
      </div>
    </div>
  );
}

function SkillGroup({ title, empty, children }: { title: string; empty: string; children: React.ReactNode }) {
  const hasChildren = Array.isArray(children) ? children.length > 0 : Boolean(children);
  return (
    <div>
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-500">{title}</p>
      {hasChildren ? (
        <div className="flex flex-wrap gap-1.5">{children}</div>
      ) : (
        empty && <p className="text-xs text-ink-500">{empty}</p>
      )}
    </div>
  );
}
