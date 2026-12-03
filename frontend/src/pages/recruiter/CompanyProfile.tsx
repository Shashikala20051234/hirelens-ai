import { useEffect, useState, type FormEvent } from 'react';
import { Building2, Globe, Mail, MapPin, Save, Users } from 'lucide-react';
import { getErrorMessage, getFieldErrors, recruiterApi } from '../../lib/api';
import type { RecruiterProfile } from '../../lib/types';
import {
  Button,
  Card,
  ErrorState,
  Field,
  Input,
  PageHeader,
  Skeleton,
  Textarea,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import { useAuth } from '../../context/AuthContext';

interface FormState {
  fullName: string;
  jobTitle: string;
  phone: string;
  companyName: string;
  website: string;
  industry: string;
  companySize: string;
  location: string;
  description: string;
  logoUrl: string;
}

const EMPTY: FormState = {
  fullName: '',
  jobTitle: '',
  phone: '',
  companyName: '',
  website: '',
  industry: '',
  companySize: '',
  location: '',
  description: '',
  logoUrl: '',
};

export default function RecruiterCompanyProfilePage() {
  const { refresh } = useAuth();
  const toast = useToast();
  const [profile, setProfile] = useState<RecruiterProfile | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    recruiterApi
      .profile()
      .then((response) => {
        if (!active) return;
        setProfile(response);
        setForm({
          fullName: response.fullName,
          jobTitle: response.jobTitle ?? '',
          phone: response.phone ?? '',
          companyName: response.company.name,
          website: response.company.website ?? '',
          industry: response.company.industry ?? '',
          companySize: response.company.companySize ?? '',
          location: response.company.location ?? '',
          description: response.company.description ?? '',
          logoUrl: response.company.logoUrl ?? '',
        });
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load your company profile.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const update = (key: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setFieldErrors({});
    try {
      const updated = await recruiterApi.updateProfile({
        fullName: form.fullName.trim(),
        jobTitle: form.jobTitle.trim(),
        phone: form.phone.trim(),
        companyName: form.companyName.trim(),
        website: form.website.trim(),
        industry: form.industry.trim(),
        companySize: form.companySize.trim(),
        location: form.location.trim(),
        description: form.description.trim(),
        logoUrl: form.logoUrl.trim(),
      });
      setProfile(updated);
      await refresh();
      toast.success('Company profile updated.');
    } catch (err) {
      setFieldErrors(getFieldErrors(err));
      toast.error(getErrorMessage(err, 'Could not save the company profile.'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-56" />
        <Skeleton className="mt-3 h-4 w-80" />
        <div className="mt-7 grid gap-6 lg:grid-cols-[0.8fr_1.4fr]">
          <Skeleton className="h-64" />
          <Skeleton className="h-[560px]" />
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return <ErrorState message={error ?? 'Profile unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Company profile"
        title="How candidates see your company"
        description="This information appears on every public job posting and on the recruiter contact card."
      />

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.4fr] lg:items-start">
        <Card className="lg:sticky lg:top-24">
          <div className="flex items-center gap-3">
            {profile.company.logoUrl ? (
              <img
                src={profile.company.logoUrl}
                alt={`${profile.company.name} logo`}
                className="h-16 w-16 rounded-2xl border border-ink-200 object-contain p-1"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />
            ) : (
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-teal-900 font-display text-xl font-semibold text-teal-200">
                {profile.company.name.slice(0, 2).toUpperCase()}
              </span>
            )}
            <div className="min-w-0">
              <h2 className="truncate text-lg font-semibold text-ink-950">{profile.company.name}</h2>
              <p className="text-sm text-ink-600">{profile.company.industry || 'Industry not set'}</p>
            </div>
          </div>

          {profile.company.description && (
            <p className="mt-4 text-sm leading-relaxed text-ink-600">{profile.company.description}</p>
          )}

          <dl className="mt-5 space-y-2.5 border-t border-ink-100 pt-4 text-sm">
            <div className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden />
              <dd className="break-all text-ink-700">{profile.email}</dd>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden />
              <dd className="text-ink-700">{profile.company.location || 'Location not set'}</dd>
            </div>
            <div className="flex items-start gap-2.5">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden />
              <dd className="text-ink-700">{profile.company.companySize || 'Company size not set'}</dd>
            </div>
            {profile.company.website && (
              <div className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden />
                <dd>
                  <a
                    href={profile.company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="break-all text-brand-700 hover:underline"
                  >
                    {profile.company.website}
                  </a>
                </dd>
              </div>
            )}
          </dl>

          <div className="mt-5 rounded-xl bg-ink-50 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">Recruiter contact</p>
            <p className="mt-1 text-sm font-medium text-ink-900">{profile.fullName}</p>
            <p className="text-xs text-ink-600">{profile.jobTitle || 'Recruiter'}</p>
            {profile.phone && <p className="mt-1 text-xs text-ink-600">{profile.phone}</p>}
          </div>
        </Card>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <section>
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">
                <Building2 className="h-4 w-4" aria-hidden />
                Company
              </h2>
              <div className="mt-3 space-y-4">
                <Field label="Company name" htmlFor="companyName" required error={fieldErrors.companyName}>
                  <Input id="companyName" value={form.companyName} onChange={update('companyName')} maxLength={160} required />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Website" htmlFor="website" error={fieldErrors.website}>
                    <Input id="website" value={form.website} onChange={update('website')} placeholder="https://" maxLength={300} />
                  </Field>
                  <Field label="Industry" htmlFor="industry" error={fieldErrors.industry}>
                    <Input id="industry" value={form.industry} onChange={update('industry')} maxLength={120} />
                  </Field>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Company size" htmlFor="companySize" error={fieldErrors.companySize} hint="e.g. 51–200">
                    <Input id="companySize" value={form.companySize} onChange={update('companySize')} maxLength={60} />
                  </Field>
                  <Field label="Location" htmlFor="location" error={fieldErrors.location}>
                    <Input id="location" value={form.location} onChange={update('location')} maxLength={160} />
                  </Field>
                </div>
                <Field label="Logo URL" htmlFor="logoUrl" error={fieldErrors.logoUrl} hint="Optional. A public https image URL.">
                  <Input id="logoUrl" value={form.logoUrl} onChange={update('logoUrl')} maxLength={500} />
                </Field>
                <Field label="Company description" htmlFor="description" error={fieldErrors.description}>
                  <Textarea
                    id="description"
                    value={form.description}
                    onChange={update('description')}
                    maxLength={3000}
                    className="min-h-[130px]"
                  />
                </Field>
              </div>
            </section>

            <section className="border-t border-ink-200 pt-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">Your recruiter profile</h2>
              <div className="mt-3 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" htmlFor="fullName" required error={fieldErrors.fullName}>
                    <Input id="fullName" value={form.fullName} onChange={update('fullName')} maxLength={120} required />
                  </Field>
                  <Field label="Job title" htmlFor="jobTitle" error={fieldErrors.jobTitle}>
                    <Input id="jobTitle" value={form.jobTitle} onChange={update('jobTitle')} maxLength={120} />
                  </Field>
                </div>
                <Field label="Phone" htmlFor="phone" error={fieldErrors.phone}>
                  <Input id="phone" value={form.phone} onChange={update('phone')} maxLength={40} />
                </Field>
              </div>
            </section>

            <div className="flex justify-end border-t border-ink-100 pt-4">
              <Button type="submit" loading={saving}>
                <Save className="h-4 w-4" aria-hidden />
                Save profile
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
