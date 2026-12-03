import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Camera, Mail, MapPin, Phone, Save, UserRound } from 'lucide-react';
import { candidateApi, getErrorMessage, getFieldErrors } from '../../lib/api';
import type { CandidateProfile } from '../../lib/types';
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
import AuthedImage from '../../components/AuthedImage';
import { useToast } from '../../components/Toast';
import { useAuth } from '../../context/AuthContext';
import { formatDate, initials } from '../../lib/format';

interface FormState {
  fullName: string;
  headline: string;
  bio: string;
  location: string;
  phone: string;
  experienceYears: string;
  educationSummary: string;
}

function toForm(profile: CandidateProfile): FormState {
  return {
    fullName: profile.fullName,
    headline: profile.headline ?? '',
    bio: profile.bio ?? '',
    location: profile.location ?? '',
    phone: profile.phone ?? '',
    experienceYears: profile.experienceYears === null ? '' : String(profile.experienceYears),
    educationSummary: profile.educationSummary ?? '',
  };
}

export default function CandidateProfilePage() {
  const { refresh } = useAuth();
  const toast = useToast();
  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [form, setForm] = useState<FormState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [photoVersion, setPhotoVersion] = useState(0);
  const [reloadKey, setReloadKey] = useState(0);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
      .profile()
      .then((response) => {
        if (!active) return;
        setProfile(response);
        setForm(toForm(response));
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load your profile.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const loadPhoto = useCallback(() => candidateApi.photoBlob(), [photoVersion]);

  const update = (key: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => (current ? { ...current, [key]: event.target.value } : current));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form) return;
    setSaving(true);
    setFieldErrors({});
    try {
      const updated = await candidateApi.updateProfile({
        fullName: form.fullName.trim(),
        headline: form.headline.trim(),
        bio: form.bio.trim(),
        location: form.location.trim(),
        phone: form.phone.trim(),
        experienceYears: form.experienceYears.trim() === '' ? null : Number(form.experienceYears),
        educationSummary: form.educationSummary.trim(),
      });
      setProfile(updated);
      setForm(toForm(updated));
      await refresh();
      toast.success('Profile updated.');
    } catch (err) {
      setFieldErrors(getFieldErrors(err));
      toast.error(getErrorMessage(err, 'Could not save your profile.'));
    } finally {
      setSaving(false);
    }
  };

  const handlePhoto = async (file: File) => {
    setUploading(true);
    try {
      const updated = await candidateApi.uploadPhoto(file);
      setProfile(updated);
      setPhotoVersion((version) => version + 1);
      toast.success('Photo updated.');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not upload that photo.'));
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-56" />
        <Skeleton className="mt-3 h-4 w-80" />
        <div className="mt-7 grid gap-6 lg:grid-cols-[0.8fr_1.4fr]">
          <Skeleton className="h-64" />
          <Skeleton className="h-[520px]" />
        </div>
      </div>
    );
  }

  if (error || !profile || !form) {
    return <ErrorState message={error ?? 'Profile unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Candidate profile"
        title="Your professional context"
        description="Recruiters see this alongside your resume. Keep it current so your applications read accurately."
      />

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.4fr] lg:items-start">
        <Card className="lg:sticky lg:top-24">
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              {profile.hasPhoto ? (
                <AuthedImage
                  loader={loadPhoto}
                  alt={`${profile.fullName} profile photo`}
                  className="h-24 w-24 rounded-2xl object-cover ring-4 ring-ink-100"
                  fallback={
                    <span className="grid h-24 w-24 place-items-center rounded-2xl bg-teal-900 font-display text-2xl font-semibold text-teal-200">
                      {initials(profile.fullName)}
                    </span>
                  }
                />
              ) : (
                <span className="grid h-24 w-24 place-items-center rounded-2xl bg-teal-900 font-display text-2xl font-semibold text-teal-200">
                  {initials(profile.fullName)}
                </span>
              )}
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                disabled={uploading}
                className="absolute -bottom-1.5 -right-1.5 grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-brand-600 text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
                aria-label="Upload profile photo"
              >
                <Camera className="h-3.5 w-3.5" aria-hidden />
              </button>
              <input
                ref={fileInput}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void handlePhoto(file);
                  event.target.value = '';
                }}
              />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-ink-950">{profile.fullName}</h2>
            <p className="mt-0.5 text-sm text-ink-600">{profile.headline || 'Add a headline below'}</p>
            <p className="mt-1 text-xs text-ink-400">Member since {formatDate(profile.createdAt)}</p>
          </div>

          <dl className="mt-5 space-y-2.5 border-t border-ink-100 pt-4 text-sm">
            <div className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden />
              <dd className="break-all text-ink-700">{profile.email}</dd>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden />
              <dd className="text-ink-700">{profile.phone || 'No phone added'}</dd>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden />
              <dd className="text-ink-700">{profile.location || 'No location added'}</dd>
            </div>
            <div className="flex items-start gap-2.5">
              <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden />
              <dd className="text-ink-700">
                {profile.experienceYears === null ? 'Experience not set' : `${profile.experienceYears} years experience`}
              </dd>
            </div>
          </dl>
          <p className="mt-4 rounded-lg bg-ink-50 p-3 text-[11px] leading-relaxed text-ink-500">
            Photos are served through an authenticated endpoint. Only you and recruiters reviewing your
            applications can fetch them.
          </p>
        </Card>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" htmlFor="fullName" required error={fieldErrors.fullName}>
                <Input id="fullName" value={form.fullName} onChange={update('fullName')} maxLength={120} required />
              </Field>
              <Field label="Location" htmlFor="location" error={fieldErrors.location}>
                <Input id="location" value={form.location} onChange={update('location')} maxLength={160} />
              </Field>
            </div>
            <Field label="Headline" htmlFor="headline" error={fieldErrors.headline} hint="One line that captures what you do.">
              <Input id="headline" value={form.headline} onChange={update('headline')} maxLength={180} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Phone" htmlFor="phone" error={fieldErrors.phone}>
                <Input id="phone" value={form.phone} onChange={update('phone')} maxLength={40} placeholder="+91 98765 43210" />
              </Field>
              <Field
                label="Years of experience"
                htmlFor="experienceYears"
                error={fieldErrors.experienceYears}
                hint="0–60"
              >
                <Input
                  id="experienceYears"
                  type="number"
                  min={0}
                  max={60}
                  step="0.5"
                  value={form.experienceYears}
                  onChange={update('experienceYears')}
                />
              </Field>
            </div>
            <Field label="About you" htmlFor="bio" error={fieldErrors.bio}>
              <Textarea
                id="bio"
                value={form.bio}
                onChange={update('bio')}
                maxLength={2000}
                placeholder="A short paragraph on what you build, how you work, and what you are looking for."
              />
            </Field>
            <Field label="Education" htmlFor="educationSummary" error={fieldErrors.educationSummary}>
              <Textarea
                id="educationSummary"
                value={form.educationSummary}
                onChange={update('educationSummary')}
                maxLength={2000}
                placeholder="Degree, institution, year — or a short summary."
              />
            </Field>
            <div className="flex justify-end border-t border-ink-100 pt-4">
              <Button type="submit" loading={saving}>
                <Save className="h-4 w-4" aria-hidden />
                Save changes
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
