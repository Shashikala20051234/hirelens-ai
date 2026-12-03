import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AlertTriangle, Building2 } from 'lucide-react';
import AuthShell from '../../components/AuthShell';
import { Button, Field, Input } from '../../components/ui';
import { getErrorMessage, getFieldErrors } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

export default function RegisterRecruiter() {
  const { registerRecruiter, user, initializing } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    jobTitle: '',
    companyName: '',
    companyWebsite: '',
    companyIndustry: '',
    companyLocation: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  if (!initializing && user) {
    return <Navigate to="/recruiter/dashboard" replace />;
  }

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    try {
      await registerRecruiter({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        companyName: form.companyName.trim(),
        companyWebsite: form.companyWebsite.trim() || undefined,
        companyIndustry: form.companyIndustry.trim() || undefined,
        companyLocation: form.companyLocation.trim() || undefined,
        jobTitle: form.jobTitle.trim() || undefined,
      });
      navigate('/recruiter/dashboard', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Could not create your recruiter account.'));
      setFieldErrors(getFieldErrors(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Register your company"
      subtitle="Publish roles, review ranked applicants, and run an auditable pipeline."
      asideTitle="Structured hiring without the black box."
      asidePoints={[
        'Required-skill sets drive every match score.',
        'Applicants ranked by real skill overlap, not guesswork.',
        'Company-scoped access to jobs and resumes.',
      ]}
      footer={
        <p>
          Already registered?{' '}
          <Link to="/login" className="link">
            Sign in
          </Link>
          . Looking for a role?{' '}
          <Link to="/register/candidate" className="link">
            Create a candidate account
          </Link>
          .
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>{error}</p>
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Your name" htmlFor="fullName" required error={fieldErrors.fullName}>
            <Input id="fullName" value={form.fullName} onChange={update('fullName')} autoComplete="name" required autoFocus />
          </Field>
          <Field label="Your job title" htmlFor="jobTitle" error={fieldErrors.jobTitle}>
            <Input id="jobTitle" value={form.jobTitle} onChange={update('jobTitle')} placeholder="Talent Partner" maxLength={120} />
          </Field>
        </div>
        <Field label="Work email" htmlFor="email" required error={fieldErrors.email}>
          <Input id="email" type="email" value={form.email} onChange={update('email')} autoComplete="email" required />
        </Field>
        <Field
          label="Password"
          htmlFor="password"
          required
          error={fieldErrors.password}
          hint="8–72 characters, including at least one letter and one number."
        >
          <Input
            id="password"
            type="password"
            value={form.password}
            onChange={update('password')}
            autoComplete="new-password"
            required
          />
        </Field>

        <div className="border-t border-ink-200 pt-4">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink-800">
            <Building2 className="h-4 w-4 text-brand-700" aria-hidden />
            Company details
          </p>
          <div className="space-y-4">
            <Field label="Company name" htmlFor="companyName" required error={fieldErrors.companyName}>
              <Input id="companyName" value={form.companyName} onChange={update('companyName')} required maxLength={160} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Website" htmlFor="companyWebsite" error={fieldErrors.companyWebsite}>
                <Input id="companyWebsite" value={form.companyWebsite} onChange={update('companyWebsite')} placeholder="https://" maxLength={300} />
              </Field>
              <Field label="Industry" htmlFor="companyIndustry" error={fieldErrors.companyIndustry}>
                <Input id="companyIndustry" value={form.companyIndustry} onChange={update('companyIndustry')} placeholder="Software" maxLength={120} />
              </Field>
            </div>
            <Field label="Location" htmlFor="companyLocation" error={fieldErrors.companyLocation}>
              <Input id="companyLocation" value={form.companyLocation} onChange={update('companyLocation')} placeholder="Pune, India" maxLength={160} />
            </Field>
          </div>
        </div>

        <Button type="submit" size="lg" loading={submitting} className="w-full">
          Create recruiter account
        </Button>
      </form>
    </AuthShell>
  );
}
