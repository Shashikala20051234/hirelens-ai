import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Plus, Save, X } from 'lucide-react';
import { getErrorMessage, getFieldErrors, recruiterApi, skillApi } from '../../lib/api';
import { EMPLOYMENT_TYPES, JOB_STATUSES, WORK_MODES } from '../../lib/options';
import type { EmploymentType, JobRequest, JobStatus, Skill, WorkMode } from '../../lib/types';
import {
  Button,
  Card,
  ErrorState,
  Field,
  Input,
  PageHeader,
  Select,
  Skeleton,
  Textarea,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import { toDateInputValue } from '../../lib/format';

interface FormState {
  title: string;
  description: string;
  responsibilities: string;
  qualifications: string;
  location: string;
  employmentType: EmploymentType;
  workMode: WorkMode;
  minExperience: string;
  maxExperience: string;
  salaryMin: string;
  salaryMax: string;
  currency: string;
  status: JobStatus;
  closingDate: string;
  requiredSkills: string[];
}

const EMPTY_FORM: FormState = {
  title: '',
  description: '',
  responsibilities: '',
  qualifications: '',
  location: '',
  employmentType: 'FULL_TIME',
  workMode: 'ONSITE',
  minExperience: '',
  maxExperience: '',
  salaryMin: '',
  salaryMax: '',
  currency: 'INR',
  status: 'DRAFT',
  closingDate: '',
  requiredSkills: [],
};

export default function RecruiterJobFormPage() {
  const { id } = useParams<{ id: string }>();
  const editing = Boolean(id);
  const jobId = Number(id);
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [catalog, setCatalog] = useState<Skill[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [loading, setLoading] = useState(editing);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    let active = true;
    skillApi
      .catalog()
      .then((response) => {
        if (active) setCatalog(response);
      })
      .catch(() => {
        /* catalog is a convenience; ignore failures */
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!editing) return;
    let active = true;
    setLoading(true);
    setLoadError(null);
    recruiterApi
      .job(jobId)
      .then((job) => {
        if (!active) return;
        setForm({
          title: job.title,
          description: job.description,
          responsibilities: job.responsibilities ?? '',
          qualifications: job.qualifications ?? '',
          location: job.location,
          employmentType: job.employmentType,
          workMode: job.workMode,
          minExperience: job.minExperience === null ? '' : String(job.minExperience),
          maxExperience: job.maxExperience === null ? '' : String(job.maxExperience),
          salaryMin: job.salaryMin === null ? '' : String(job.salaryMin),
          salaryMax: job.salaryMax === null ? '' : String(job.salaryMax),
          currency: job.currency || 'INR',
          status: job.status,
          closingDate: toDateInputValue(job.closingDate),
          requiredSkills: job.requiredSkills,
        });
      })
      .catch((err) => {
        if (active) setLoadError(getErrorMessage(err, 'Could not load this job.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [editing, jobId]);

  const suggestions = useMemo(() => {
    const term = skillInput.trim().toLowerCase();
    if (!term) return [];
    return catalog
      .filter(
        (skill) =>
          skill.name.toLowerCase().includes(term) && !form.requiredSkills.includes(skill.name),
      )
      .slice(0, 6);
  }, [catalog, skillInput, form.requiredSkills]);

  const update = (key: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed) return;
    if (form.requiredSkills.some((existing) => existing.toLowerCase() === trimmed.toLowerCase())) {
      setSkillInput('');
      return;
    }
    if (form.requiredSkills.length >= 20) {
      toast.error('A job can list at most 20 required skills.');
      return;
    }
    setForm((current) => ({ ...current, requiredSkills: [...current.requiredSkills, trimmed] }));
    setSkillInput('');
  };

  const removeSkill = (skill: string) =>
    setForm((current) => ({ ...current, requiredSkills: current.requiredSkills.filter((item) => item !== skill) }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    if (!form.title.trim()) {
      setError('Job title is required.');
      return;
    }
    if (form.description.trim().length < 50) {
      setError('The description must be at least 50 characters.');
      return;
    }
    if (!form.location.trim()) {
      setError('Location is required.');
      return;
    }
    if (form.requiredSkills.length === 0) {
      setError('Add at least one required skill.');
      return;
    }

    const payload: JobRequest = {
      title: form.title.trim(),
      description: form.description.trim(),
      responsibilities: form.responsibilities.trim(),
      qualifications: form.qualifications.trim(),
      location: form.location.trim(),
      employmentType: form.employmentType,
      workMode: form.workMode,
      minExperience: form.minExperience === '' ? null : Number(form.minExperience),
      maxExperience: form.maxExperience === '' ? null : Number(form.maxExperience),
      salaryMin: form.salaryMin === '' ? null : Number(form.salaryMin),
      salaryMax: form.salaryMax === '' ? null : Number(form.salaryMax),
      currency: form.currency.trim().toUpperCase() || 'INR',
      status: form.status,
      closingDate: form.closingDate || null,
      requiredSkills: form.requiredSkills,
    };

    if (
      payload.minExperience !== null &&
      payload.maxExperience !== null &&
      payload.minExperience > payload.maxExperience
    ) {
      setError('Minimum experience cannot be greater than maximum experience.');
      return;
    }
    if (payload.salaryMin !== null && payload.salaryMax !== null && payload.salaryMin > payload.salaryMax) {
      setError('Minimum salary cannot be greater than maximum salary.');
      return;
    }

    setSaving(true);
    try {
      if (editing) {
        await recruiterApi.updateJob(jobId, payload);
        toast.success('Job updated. Match scores will recompute on the next analysis.');
      } else {
        await recruiterApi.createJob(payload);
        toast.success('Job created.');
      }
      navigate('/recruiter/jobs');
    } catch (err) {
      setError(getErrorMessage(err, 'Could not save this job.'));
      setFieldErrors(getFieldErrors(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-56" />
        <Skeleton className="mt-3 h-4 w-80" />
        <Skeleton className="mt-7 h-[640px]" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div>
        <Link to="/recruiter/jobs" className="link inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to jobs
        </Link>
        <div className="mt-5">
          <ErrorState message={loadError} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link to="/recruiter/jobs" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-ink-950">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to jobs
      </Link>
      <div className="mt-4">
        <PageHeader
          eyebrow={editing ? 'Edit job' : 'New job'}
          title={editing ? 'Update this role' : 'Create a role'}
          description="Required skills are the backbone of matching. Be specific: each listed skill is checked against resumes."
        />
      </div>

      <form onSubmit={handleSubmit} className="grid gap-6 xl:grid-cols-[1.5fr_1fr] xl:items-start">
        <div className="space-y-5">
          <Card>
            <h2 className="text-base font-semibold text-ink-950">Role basics</h2>
            {error && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <p>{error}</p>
              </div>
            )}
            <div className="mt-4 space-y-4">
              <Field label="Job title" htmlFor="title" required error={fieldErrors.title}>
                <Input id="title" value={form.title} onChange={update('title')} maxLength={180} required />
              </Field>
              <Field
                label="Description"
                htmlFor="description"
                required
                error={fieldErrors.description}
                hint={`${form.description.trim().length}/50 characters minimum`}
              >
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={update('description')}
                  maxLength={12000}
                  className="min-h-[160px]"
                  required
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Responsibilities" htmlFor="responsibilities" error={fieldErrors.responsibilities}>
                  <Textarea id="responsibilities" value={form.responsibilities} onChange={update('responsibilities')} maxLength={6000} />
                </Field>
                <Field label="Qualifications" htmlFor="qualifications" error={fieldErrors.qualifications}>
                  <Textarea id="qualifications" value={form.qualifications} onChange={update('qualifications')} maxLength={6000} />
                </Field>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-ink-950">Required skills</h2>
            <p className="mt-1 text-sm text-ink-600">
              Add up to 20. Skills are matched case-insensitively against parsed resumes.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {form.requiredSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 rounded-lg border border-brand-200 bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-800"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="rounded p-0.5 text-brand-600 transition hover:bg-brand-100 hover:text-brand-900"
                    aria-label={`Remove ${skill}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
              {form.requiredSkills.length === 0 && <p className="text-sm text-ink-500">No skills added yet.</p>}
            </div>

            <div className="relative mt-3">
              <div className="flex gap-2">
                <Input
                  aria-label="Add a required skill"
                  placeholder="Type a skill, e.g. Java"
                  value={skillInput}
                  onChange={(event) => setSkillInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      addSkill(skillInput);
                    }
                  }}
                />
                <Button type="button" variant="secondary" onClick={() => addSkill(skillInput)}>
                  <Plus className="h-4 w-4" aria-hidden />
                  Add
                </Button>
              </div>
              {suggestions.length > 0 && (
                <div className="absolute z-10 mt-1 w-full overflow-hidden rounded-xl border border-ink-200 bg-white shadow-lift">
                  {suggestions.map((skill) => (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => addSkill(skill.name)}
                      className="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-ink-800 transition hover:bg-brand-50"
                    >
                      <span>{skill.name}</span>
                      <span className="text-[11px] text-ink-400">{skill.category}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            {fieldErrors.requiredSkills && <p className="field-error">{fieldErrors.requiredSkills}</p>}
          </Card>
        </div>

        <div className="space-y-5 xl:sticky xl:top-24">
          <Card>
            <h2 className="text-base font-semibold text-ink-950">Logistics</h2>
            <div className="mt-4 space-y-4">
              <Field label="Location" htmlFor="location" required error={fieldErrors.location}>
                <Input id="location" value={form.location} onChange={update('location')} maxLength={160} required />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                <Field label="Employment type" htmlFor="employmentType" error={fieldErrors.employmentType}>
                  <Select id="employmentType" value={form.employmentType} onChange={update('employmentType')}>
                    {EMPLOYMENT_TYPES.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Work mode" htmlFor="workMode" error={fieldErrors.workMode}>
                  <Select id="workMode" value={form.workMode} onChange={update('workMode')}>
                    {WORK_MODES.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Min experience" htmlFor="minExperience" error={fieldErrors.minExperience}>
                  <Input
                    id="minExperience"
                    type="number"
                    min={0}
                    max={60}
                    step="0.5"
                    value={form.minExperience}
                    onChange={update('minExperience')}
                  />
                </Field>
                <Field label="Max experience" htmlFor="maxExperience" error={fieldErrors.maxExperience}>
                  <Input
                    id="maxExperience"
                    type="number"
                    min={0}
                    max={60}
                    step="0.5"
                    value={form.maxExperience}
                    onChange={update('maxExperience')}
                  />
                </Field>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-ink-950">Compensation & status</h2>
            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-[1fr_1fr_88px] gap-3">
                <Field label="Salary min" htmlFor="salaryMin" error={fieldErrors.salaryMin}>
                  <Input
                    id="salaryMin"
                    type="number"
                    min={0}
                    step="1000"
                    value={form.salaryMin}
                    onChange={update('salaryMin')}
                  />
                </Field>
                <Field label="Salary max" htmlFor="salaryMax" error={fieldErrors.salaryMax}>
                  <Input
                    id="salaryMax"
                    type="number"
                    min={0}
                    step="1000"
                    value={form.salaryMax}
                    onChange={update('salaryMax')}
                  />
                </Field>
                <Field label="Currency" htmlFor="currency" error={fieldErrors.currency}>
                  <Input id="currency" value={form.currency} onChange={update('currency')} maxLength={3} />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Status" htmlFor="status" error={fieldErrors.status}>
                  <Select id="status" value={form.status} onChange={update('status')}>
                    {JOB_STATUSES.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Closing date" htmlFor="closingDate" error={fieldErrors.closingDate} hint="Optional">
                  <Input id="closingDate" type="date" value={form.closingDate} onChange={update('closingDate')} />
                </Field>
              </div>
            </div>
          </Card>

          <div className="flex flex-wrap justify-end gap-2.5">
            <Button type="button" variant="secondary" onClick={() => navigate('/recruiter/jobs')}>
              Cancel
            </Button>
            <Button type="submit" size="lg" loading={saving}>
              <Save className="h-4 w-4" aria-hidden />
              {editing ? 'Save changes' : 'Create job'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
