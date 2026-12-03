import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AlertTriangle, UserPlus } from 'lucide-react';
import AuthShell from '../../components/AuthShell';
import { Button, Field, Input } from '../../components/ui';
import { getErrorMessage, getFieldErrors } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

export default function RegisterCandidate() {
  const { registerCandidate, user, initializing } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    headline: '',
    location: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  if (!initializing && user) {
    return <Navigate to="/candidate/dashboard" replace />;
  }

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    try {
      await registerCandidate({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        headline: form.headline.trim() || undefined,
        location: form.location.trim() || undefined,
      });
      navigate('/candidate/dashboard', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Could not create your account.'));
      setFieldErrors(getFieldErrors(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Create your candidate account"
      subtitle="Upload a resume, see your real skill match, and track every application."
      asideTitle="Know your fit before you apply."
      asidePoints={[
        'Resume parsing with inspectable extracted text.',
        'Matched and missing skills for every role.',
        'Live application status from recruiters.',
      ]}
      footer={
        <p>
          Already have an account?{' '}
          <Link to="/login" className="link">
            Sign in
          </Link>
          . Hiring instead?{' '}
          <Link to="/register/recruiter" className="link">
            Create a recruiter account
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
        <Field label="Full name" htmlFor="fullName" required error={fieldErrors.fullName}>
          <Input id="fullName" value={form.fullName} onChange={update('fullName')} autoComplete="name" required autoFocus />
        </Field>
        <Field label="Email" htmlFor="email" required error={fieldErrors.email}>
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
        <Field label="Headline" htmlFor="headline" error={fieldErrors.headline} hint="Optional. e.g. Backend engineer focused on Java and distributed systems.">
          <Input id="headline" value={form.headline} onChange={update('headline')} maxLength={180} />
        </Field>
        <Field label="Location" htmlFor="location" error={fieldErrors.location}>
          <Input id="location" value={form.location} onChange={update('location')} placeholder="Bengaluru, India" maxLength={160} />
        </Field>
        <Button type="submit" size="lg" loading={submitting} className="w-full">
          <UserPlus className="h-4 w-4" aria-hidden />
          Create account
        </Button>
        <p className="text-xs leading-relaxed text-ink-500">
          By creating an account you acknowledge that resume analysis is automated and requires human review.
        </p>
      </form>
    </AuthShell>
  );
}
