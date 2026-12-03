import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, LogIn } from 'lucide-react';
import AuthShell from '../../components/AuthShell';
import { Button, Field, Input } from '../../components/ui';
import { getErrorMessage, getFieldErrors } from '../../lib/api';
import { useAuth, roleHome } from '../../context/AuthContext';

const DEMO_ACCOUNTS = [
  { role: 'Candidate', email: 'candidate@hirelens.dev' },
  { role: 'Recruiter', email: 'recruiter@hirelens.dev' },
  { role: 'Admin', email: 'admin@hirelens.dev' },
];

export default function Login() {
  const { login, user, initializing } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  if (!initializing && user) {
    const from = (location.state as { from?: string } | null)?.from;
    return <Navigate to={from && from !== '/login' ? from : roleHome(user.role)} replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    try {
      const signedIn = await login({ email: email.trim(), password });
      const from = (location.state as { from?: string } | null)?.from;
      navigate(from && from !== '/login' ? from : roleHome(signedIn.role), { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to sign in. Check your email and password.'));
      setFieldErrors(getFieldErrors(err));
    } finally {
      setSubmitting(false);
    }
  };

  const useDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('HireLens@2026');
    setError(null);
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your role-specific workspace."
      asideTitle="Your pipeline, your evidence, your call."
      asidePoints={[
        'Candidates track applications and skill gaps.',
        'Recruiters manage jobs and review ranked applicants.',
        'Administrators oversee users and platform health.',
      ]}
      footer={
        <p>
          New to HireLens?{' '}
          <Link to="/register/candidate" className="link">
            Create a candidate account
          </Link>{' '}
          or{' '}
          <Link to="/register/recruiter" className="link">
            register a company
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
        <Field label="Email" htmlFor="email" required error={fieldErrors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoFocus
          />
        </Field>
        <Field label="Password" htmlFor="password" required error={fieldErrors.password}>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </Field>
        <Button type="submit" size="lg" loading={submitting} className="w-full">
          <LogIn className="h-4 w-4" aria-hidden />
          Sign in
        </Button>
      </form>

      <div className="mt-7 rounded-xl border border-ink-200 bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">Demo accounts</p>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
          Seeded for local development. Password: <span className="font-mono text-ink-700">HireLens@2026</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {DEMO_ACCOUNTS.map((account) => (
            <button
              key={account.email}
              type="button"
              onClick={() => useDemo(account.email)}
              className="rounded-lg border border-ink-200 px-2.5 py-1.5 text-left text-[11px] font-medium text-ink-700 transition hover:border-brand-300 hover:bg-brand-50"
            >
              <span className="block text-[10px] uppercase tracking-wide text-ink-400">{account.role}</span>
              {account.email}
            </button>
          ))}
        </div>
      </div>
    </AuthShell>
  );
}
