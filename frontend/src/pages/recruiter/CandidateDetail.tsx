import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  Download,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Save,
  UserRound,
} from 'lucide-react';
import { getErrorMessage, recruiterApi } from '../../lib/api';
import { APPLICATION_STATUSES } from '../../lib/options';
import type { Application, ApplicationStatus } from '../../lib/types';
import {
  Badge,
  Button,
  Card,
  ErrorState,
  Field,
  ScoreRing,
  Select,
  Skeleton,
  SkillChip,
  Textarea,
} from '../../components/ui';
import AuthedImage from '../../components/AuthedImage';
import { useToast } from '../../components/Toast';
import {
  applicationStatusLabel,
  applicationStatusTone,
  formatDateTime,
  formatExperience,
  formatFileSize,
  formatSalaryRange,
  initials,
  scoreTone,
} from '../../lib/format';

export default function RecruiterCandidateDetailPage() {
  const { id } = useParams<{ id: string }>();
  const applicationId = Number(id);
  const toast = useToast();
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [status, setStatus] = useState<ApplicationStatus>('APPLIED');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!Number.isFinite(applicationId)) {
      setError('Invalid application reference.');
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    recruiterApi
      .application(applicationId)
      .then((response) => {
        if (!active) return;
        setApplication(response);
        setStatus(response.status === 'WITHDRAWN' ? 'REVIEWING' : response.status);
        setNote(response.recruiterNote ?? '');
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load this applicant.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [applicationId, reloadKey]);

  const candidateId = application?.candidate.id;
  const loadPhoto = useCallback(
    () => recruiterApi.candidatePhotoBlob(candidateId as number),
    [candidateId],
  );

  const handleDownload = async () => {
    if (!application) return;
    setDownloading(true);
    try {
      await recruiterApi.downloadResume(application.resume.id, application.resume.originalFilename);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not download this resume.'));
    } finally {
      setDownloading(false);
    }
  };

  const handleStatus = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!application) return;
    setSaving(true);
    try {
      await recruiterApi.updateApplicationStatus(application.id, { status, recruiterNote: note.trim() });
      toast.success(`Application moved to ${applicationStatusLabel(status)}.`);
      setReloadKey((key) => key + 1);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update the application status.'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Skeleton className="h-4 w-40" />
        <div className="mt-5 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <Skeleton className="h-[520px]" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (error || !application) {
    return (
      <div>
        <Link to="/recruiter/jobs" className="link inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to jobs
        </Link>
        <div className="mt-5">
          <ErrorState message={error ?? 'Applicant not found.'} onRetry={() => setReloadKey((key) => key + 1)} />
        </div>
      </div>
    );
  }

  const { candidate, match } = application;
  const tone = match ? scoreTone(match.score) : null;

  return (
    <div>
      <Link
        to={`/recruiter/jobs/${application.job.id}/applicants`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-ink-950"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to {application.job.title} applicants
      </Link>

      <div className="mt-4 grid gap-6 xl:grid-cols-[1.4fr_1fr] xl:items-start">
        <div className="space-y-5">
          <Card>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              {candidate.hasPhoto ? (
                <AuthedImage
                  loader={loadPhoto}
                  alt={`${candidate.fullName} photo`}
                  className="h-20 w-20 shrink-0 rounded-2xl object-cover ring-4 ring-ink-100"
                  fallback={
                    <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-teal-900 font-display text-xl font-semibold text-teal-200">
                      {initials(candidate.fullName)}
                    </span>
                  }
                />
              ) : (
                <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-teal-900 font-display text-xl font-semibold text-teal-200">
                  {initials(candidate.fullName)}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-semibold text-ink-950">{candidate.fullName}</h1>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${applicationStatusTone(
                      application.status,
                    )}`}
                  >
                    {applicationStatusLabel(application.status)}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-ink-700">
                  {candidate.headline || 'No headline provided'}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-ink-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-ink-400" aria-hidden />
                    <a href={`mailto:${candidate.email}`} className="hover:text-brand-700 hover:underline">
                      {candidate.email}
                    </a>
                  </span>
                  {candidate.phone && (
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-ink-400" aria-hidden />
                      {candidate.phone}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-ink-400" aria-hidden />
                    {candidate.location || 'Location not set'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <UserRound className="h-3.5 w-3.5 text-ink-400" aria-hidden />
                    {formatExperience(candidate.experienceYears, null)}
                  </span>
                </div>
              </div>
            </div>

            {candidate.bio && (
              <div className="mt-5 border-t border-ink-100 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">About</p>
                <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-ink-700">{candidate.bio}</p>
              </div>
            )}

            <div className="mt-5 grid gap-4 border-t border-ink-100 pt-4 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">Education</p>
                <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-ink-700">
                  {candidate.educationSummary || 'Not provided'}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">Skills on profile</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {candidate.skills.length > 0 ? (
                    candidate.skills.map((skill) => <SkillChip key={skill}>{skill}</SkillChip>)
                  ) : (
                    <span className="text-sm text-ink-500">Not provided</span>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {application.coverLetter && (
            <Card>
              <h2 className="flex items-center gap-2 text-base font-semibold text-ink-950">
                <MessageSquare className="h-4 w-4 text-brand-700" aria-hidden />
                Cover letter
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink-700">{application.coverLetter}</p>
            </Card>
          )}

          {match && (
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-ink-950">Skill overlap for this role</h2>
                  <p className="mt-1 text-sm text-ink-600">{match.explanation}</p>
                </div>
                <ScoreRing score={match.score} size={72} label="match" />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-brand-700">
                    Matched ({match.matchedSkills.length}/{match.requiredSkills.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {match.matchedSkills.length > 0 ? (
                      match.matchedSkills.map((skill) => (
                        <SkillChip key={skill} tone="matched">
                          {skill}
                        </SkillChip>
                      ))
                    ) : (
                      <span className="text-xs text-ink-500">No required skills matched.</span>
                    )}
                  </div>
                </div>
                <div>
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-rose-700">Missing</p>
                  <div className="flex flex-wrap gap-1.5">
                    {match.missingSkills.length > 0 ? (
                      match.missingSkills.map((skill) => (
                        <SkillChip key={skill} tone="missing">
                          {skill}
                        </SkillChip>
                      ))
                    ) : (
                      <span className="text-xs text-ink-500">All required skills present.</span>
                    )}
                  </div>
                </div>
              </div>
              <p className="mt-4 rounded-lg bg-ink-50 p-3 text-[11px] leading-relaxed text-ink-500">
                This is an automated overlap score. Review the full resume and interview before making a
                decision — the platform never rejects candidates automatically.
              </p>
            </Card>
          )}

          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-100 text-ink-700">
                  <FileText className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">{application.resume.originalFilename}</p>
                  <p className="text-xs text-ink-500">
                    {formatFileSize(application.resume.sizeBytes)} · {application.resume.skills.length} detected
                    skills
                  </p>
                </div>
              </div>
              <Button variant="secondary" size="sm" loading={downloading} onClick={handleDownload}>
                <Download className="h-3.5 w-3.5" aria-hidden />
                Download resume
              </Button>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {application.resume.skills.map((skill) => (
                <SkillChip key={skill}>{skill}</SkillChip>
              ))}
            </div>
            {application.resume.educationSummary && (
              <p className="mt-3 flex items-start gap-1.5 text-xs text-ink-600">
                <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-400" aria-hidden />
                {application.resume.educationSummary}
              </p>
            )}
          </Card>
        </div>

        <div className="space-y-5 xl:sticky xl:top-24">
          <Card>
            <h2 className="text-base font-semibold text-ink-950">Application</h2>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-ink-500">Role</dt>
                <dd className="text-right font-medium text-ink-900">{application.job.title}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-ink-500">Applied</dt>
                <dd className="text-right text-ink-800">{formatDateTime(application.appliedAt)}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-ink-500">Last update</dt>
                <dd className="text-right text-ink-800">{formatDateTime(application.updatedAt)}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-ink-500">Salary</dt>
                <dd className="text-right text-ink-800">
                  {formatSalaryRange(application.job.salaryMin, application.job.salaryMax, application.job.currency)}
                </dd>
              </div>
            </dl>
            {tone && match && (
              <div className={`mt-4 rounded-xl px-3 py-2.5 ${tone.bg}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wide text-ink-500">Match score</span>
                  <span className={`font-display text-xl font-semibold ${tone.text}`}>{match.score.toFixed(1)}%</span>
                </div>
              </div>
            )}
            <Link
              to={`/jobs/${application.job.id}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline"
            >
              <Briefcase className="h-3.5 w-3.5" aria-hidden />
              View public posting
            </Link>
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-ink-950">Update pipeline stage</h2>
            <p className="mt-1 text-sm text-ink-600">
              The candidate sees this change and any note you add.
            </p>
            <form onSubmit={handleStatus} className="mt-4 space-y-4">
              <Field label="Status" htmlFor="status" required>
                <Select id="status" value={status} onChange={(event) => setStatus(event.target.value as ApplicationStatus)}>
                  {APPLICATION_STATUSES.filter((option) => option.value !== 'WITHDRAWN').map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field
                label="Note to candidate"
                htmlFor="note"
                hint="Optional, up to 2000 characters. Visible to the candidate."
              >
                <Textarea
                  id="note"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  maxLength={2000}
                  placeholder="Next steps, interview availability, or constructive feedback."
                  className="min-h-[110px]"
                />
              </Field>
              <Button type="submit" loading={saving} className="w-full">
                <Save className="h-4 w-4" aria-hidden />
                Save stage
              </Button>
            </form>
            {application.status === 'WITHDRAWN' && (
              <p className="mt-3 flex items-start gap-2 rounded-lg border border-ink-200 bg-ink-50 p-2.5 text-xs text-ink-600">
                <Badge tone="neutral" className="shrink-0">
                  Withdrawn
                </Badge>
                The candidate withdrew this application. You can still move it to another stage if they ask to
                re-open it.
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
