import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  RefreshCw,
  Star,
} from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import type { ResumeDetail } from '../../lib/types';
import { Badge, Button, Card, ErrorState, PageHeader, Skeleton, SkillChip } from '../../components/ui';
import { useToast } from '../../components/Toast';
import { formatDate, formatFileSize } from '../../lib/format';

export default function CandidateResumeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const resumeId = Number(id);
  const navigate = useNavigate();
  const toast = useToast();
  const [resume, setResume] = useState<ResumeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!Number.isFinite(resumeId)) {
      setError('Invalid resume reference.');
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
      .resume(resumeId)
      .then((response) => {
        if (active) setResume(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load this resume.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [resumeId, reloadKey]);

  const refresh = () => setReloadKey((key) => key + 1);

  const handlePrimary = async () => {
    if (!resume) return;
    setBusy(true);
    try {
      await candidateApi.setPrimary(resume.id);
      toast.success('This is now your primary resume.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update the primary resume.'));
    } finally {
      setBusy(false);
    }
  };

  const handleReanalyze = async () => {
    if (!resume) return;
    setBusy(true);
    try {
      const updated = await candidateApi.reanalyze(resume.id);
      setResume(updated);
      toast.success('Resume re-analysed.');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not re-analyse this resume.'));
    } finally {
      setBusy(false);
    }
  };

  const handleDownload = async () => {
    if (!resume) return;
    setBusy(true);
    try {
      await candidateApi.downloadResume(resume.id, resume.originalFilename);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not download this resume.'));
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-3 h-4 w-80" />
        <div className="mt-7 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Skeleton className="h-96" />
          <Skeleton className="h-72" />
        </div>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div>
        <Link to="/candidate/resumes" className="link inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to resumes
        </Link>
        <div className="mt-5">
          <ErrorState message={error ?? 'Resume not found.'} onRetry={refresh} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link to="/candidate/resumes" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-ink-950">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to resumes
      </Link>

      <div className="mt-4">
        <PageHeader
          eyebrow="Resume analysis"
          title={resume.originalFilename}
          description={`${formatFileSize(resume.sizeBytes)} · uploaded ${formatDate(resume.createdAt)} · ${
            resume.parsedAt ? `analysed ${formatDate(resume.parsedAt)}` : 'not analysed yet'
          }`}
          actions={
            <>
              {!resume.primary && (
                <Button variant="secondary" size="md" loading={busy} onClick={handlePrimary}>
                  <Star className="h-4 w-4" aria-hidden />
                  Set as primary
                </Button>
              )}
              <Button variant="secondary" size="md" loading={busy} onClick={handleDownload}>
                <Download className="h-4 w-4" aria-hidden />
                Download
              </Button>
              <Button variant="primary" size="md" loading={busy} onClick={handleReanalyze}>
                <RefreshCw className="h-4 w-4" aria-hidden />
                Re-analyse
              </Button>
            </>
          }
        />
      </div>

      {resume.analysisStatus === 'FAILED' && (
        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden />
          <div>
            <p className="text-sm font-semibold text-rose-900">Analysis failed</p>
            <p className="mt-1 text-sm text-rose-800">
              {resume.errorMessage ?? 'The file could not be parsed. Try re-uploading a text-based PDF or DOCX.'}
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-ink-950">Extracted text</h2>
            <div className="flex items-center gap-2">
              {resume.primary && (
                <Badge tone="brand">
                  <Star className="h-3 w-3 fill-current" aria-hidden />
                  Primary
                </Badge>
              )}
              <Badge tone={resume.analysisStatus === 'PARSED' ? 'brand' : resume.analysisStatus === 'FAILED' ? 'danger' : 'accent'}>
                {resume.analysisStatus}
              </Badge>
            </div>
          </div>
          <p className="mt-1.5 text-xs text-ink-500">
            This is exactly what the parser read. Detection is automated and may miss context.
          </p>
          {resume.extractedText ? (
            <pre className="scrollbar-thin mt-4 max-h-[520px] overflow-auto whitespace-pre-wrap rounded-xl border border-ink-200 bg-ink-50 p-4 font-mono text-[12px] leading-relaxed text-ink-700">
              {resume.extractedText}
            </pre>
          ) : (
            <p className="mt-4 rounded-xl border border-dashed border-ink-200 p-4 text-sm text-ink-500">
              No text was extracted from this file.
            </p>
          )}
        </Card>

        <div className="space-y-5">
          <Card>
            <h2 className="text-base font-semibold text-ink-950">
              Detected skills <span className="text-ink-400">({resume.skills.length})</span>
            </h2>
            {resume.skills.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {resume.skills.map((skill) => (
                  <SkillChip key={skill} tone="matched">
                    <CheckCircle2 className="mr-1 h-3 w-3" aria-hidden />
                    {skill}
                  </SkillChip>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-ink-500">No skills from the catalog were detected.</p>
            )}
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-ink-950">Education</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-700">
              {resume.educationSummary || 'No education summary extracted.'}
            </p>
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-ink-950">Experience</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-700">
              {resume.experienceSummary || 'No experience summary extracted.'}
            </p>
          </Card>

          <Card className="bg-ink-50">
            <div className="flex items-start gap-2.5">
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-ink-500" aria-hidden />
              <p className="text-xs leading-relaxed text-ink-600">
                Applications keep the resume version they were submitted with. Deleting a resume that has been
                used in an application is blocked by the API.
              </p>
            </div>
            <Button variant="secondary" size="sm" className="mt-4 w-full" onClick={() => navigate('/candidate/resumes')}>
              Back to library
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
