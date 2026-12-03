import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Download,
  FileText,
  RefreshCw,
  Search,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import type { ResumeSummary } from '../../lib/types';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  ErrorState,
  PageHeader,
  Skeleton,
  SkillChip,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import { formatDate, formatFileSize, formatRelative } from '../../lib/format';

export default function CandidateResumesPage() {
  const toast = useToast();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState<ResumeSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
      .resumes()
      .then((response) => {
        if (active) setResumes(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load your resumes.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const refresh = () => setReloadKey((key) => key + 1);

  const handleFile = async (file: File) => {
    if (!/\.(pdf|docx)$/i.test(file.name)) {
      toast.error('Only PDF and DOCX files are supported.');
      return;
    }
    setUploading(true);
    try {
      const response = await candidateApi.uploadResume(file);
      toast.success(response.message || 'Resume uploaded and analysed.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not upload that resume.'));
    } finally {
      setUploading(false);
    }
  };

  const handlePrimary = async (id: number) => {
    setBusyId(id);
    try {
      await candidateApi.setPrimary(id);
      toast.success('Primary resume updated. Match scores now use it.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update the primary resume.'));
    } finally {
      setBusyId(null);
    }
  };

  const handleReanalyze = async (id: number) => {
    setBusyId(id);
    try {
      await candidateApi.reanalyze(id);
      toast.success('Resume re-analysed.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not re-analyse this resume.'));
    } finally {
      setBusyId(null);
    }
  };

  const handleDownload = async (resume: ResumeSummary) => {
    setBusyId(resume.id);
    try {
      await candidateApi.downloadResume(resume.id, resume.originalFilename);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not download this resume.'));
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (resume: ResumeSummary) => {
    if (!window.confirm(`Delete ${resume.originalFilename}? This cannot be undone.`)) return;
    setBusyId(resume.id);
    try {
      await candidateApi.deleteResume(resume.id);
      toast.success('Resume deleted.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not delete this resume.'));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Resumes"
        title="Your resume library"
        description="Upload PDF or DOCX files. Each resume is parsed for skills and can be chosen per application."
        actions={
          <Button onClick={() => fileInput.current?.click()} loading={uploading}>
            <Upload className="h-4 w-4" aria-hidden />
            Upload resume
          </Button>
        }
      />

      <input
        ref={fileInput}
        type="file"
        accept=".pdf,.docx"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void handleFile(file);
          event.target.value = '';
        }}
      />

      <Card className="mb-6 border border-teal-800 bg-teal-950 text-white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold">How analysis works</p>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-teal-200">
              We extract text server-side, detect skills from a curated catalog, and store the result so it
              is reproducible. Extraction can miss context — always review what was found.
            </p>
          </div>
          <Badge tone="brand" className="shrink-0 border-brand-400/40 bg-brand-500/15 text-brand-200">
            Human review required
          </Badge>
        </div>
      </Card>

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-48" />
          <Skeleton className="h-40" />
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={refresh} />
      ) : resumes.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-6 w-6" />}
          title="No resumes yet"
          description="Upload a PDF or DOCX resume to unlock skill matching across open roles."
          action={
            <Button onClick={() => fileInput.current?.click()} loading={uploading}>
              <Upload className="h-4 w-4" aria-hidden />
              Upload your first resume
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {resumes.map((resume) => (
            <Card key={resume.id}>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-100 text-ink-700">
                      <FileText className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate text-[15px] font-semibold text-ink-950">{resume.originalFilename}</h3>
                      <p className="text-xs text-ink-500">
                        {formatFileSize(resume.sizeBytes)} · uploaded {formatRelative(resume.createdAt)}
                        {resume.parsedAt ? ` · analysed ${formatDate(resume.parsedAt)}` : ''}
                      </p>
                    </div>
                    {resume.primary && (
                      <Badge tone="brand">
                        <Star className="h-3 w-3 fill-current" aria-hidden />
                        Primary
                      </Badge>
                    )}
                    <Badge tone={resume.analysisStatus === 'PARSED' ? 'brand' : resume.analysisStatus === 'FAILED' ? 'danger' : 'accent'}>
                      {resume.analysisStatus === 'PARSED' ? 'Parsed' : resume.analysisStatus === 'FAILED' ? 'Failed' : 'Pending'}
                    </Badge>
                  </div>

                  <div className="mt-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">
                      {resume.skills.length} skill{resume.skills.length === 1 ? '' : 's'} detected
                    </p>
                    {resume.skills.length > 0 ? (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {resume.skills.map((skill) => (
                          <SkillChip key={skill} tone="matched">
                            {skill}
                          </SkillChip>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-1 text-sm text-ink-500">No catalog skills detected in this file.</p>
                    )}
                  </div>

                  {(resume.educationSummary || resume.experienceSummary) && (
                    <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                      {resume.educationSummary && (
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">Education</p>
                          <p className="mt-1 line-clamp-2 text-ink-700">{resume.educationSummary}</p>
                        </div>
                      )}
                      {resume.experienceSummary && (
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">Experience</p>
                          <p className="mt-1 line-clamp-2 text-ink-700">{resume.experienceSummary}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 lg:w-52 lg:shrink-0 lg:flex-col">
                  <Button variant="secondary" size="sm" onClick={() => navigate(`/candidate/resumes/${resume.id}`)}>
                    <Search className="h-3.5 w-3.5" aria-hidden />
                    View analysis
                  </Button>
                  {!resume.primary && (
                    <Button variant="secondary" size="sm" loading={busyId === resume.id} onClick={() => handlePrimary(resume.id)}>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                      Set primary
                    </Button>
                  )}
                  <Button variant="secondary" size="sm" loading={busyId === resume.id} onClick={() => handleReanalyze(resume.id)}>
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden />
                    Re-analyse
                  </Button>
                  <Button variant="secondary" size="sm" loading={busyId === resume.id} onClick={() => handleDownload(resume)}>
                    <Download className="h-3.5 w-3.5" aria-hidden />
                    Download
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-rose-600 hover:bg-rose-50"
                    loading={busyId === resume.id}
                    onClick={() => handleDelete(resume)}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden />
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
          <p className="text-xs text-ink-500">
            Need the full extracted text or the exact skill list?{' '}
            <Link to={`/candidate/resumes/${resumes[0].id}`} className="link">
              Open a resume analysis
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}
