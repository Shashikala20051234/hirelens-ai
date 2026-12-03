import type { ApplicationStatus, EmploymentType, JobStatus, WorkMode } from './types';

export function formatCurrency(amount: number | null | undefined, currency = 'USD'): string | null {
  if (amount === null || amount === undefined) return null;
  try {
    return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${Math.round(amount).toLocaleString()}`;
  }
}

export function formatSalaryRange(
  min: number | null | undefined,
  max: number | null | undefined,
  currency = 'USD',
): string {
  const low = formatCurrency(min, currency);
  const high = formatCurrency(max, currency);
  if (low && high) return `${low} – ${high}`;
  if (low) return `From ${low}`;
  if (high) return `Up to ${high}`;
  return 'Not disclosed';
}

export function formatExperience(min: number | null | undefined, max: number | null | undefined): string {
  const format = (value: number) => (Number.isInteger(value) ? `${value}` : value.toFixed(1));
  if (min === null || min === undefined) return 'Any experience';
  if (min === 0 && (max === null || max === undefined)) return 'Entry level';
  if (max === null || max === undefined) return `${format(min)}+ years`;
  if (min === max) return `${format(min)} years`;
  return `${format(min)}–${format(max)} years`;
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatRelative(value: string | null | undefined): string {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  const diffMs = Date.now() - date.getTime();
  const minutes = Math.round(diffMs / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.round(months / 12)}y ago`;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function toDateInputValue(value: string | null | undefined): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

const EMPLOYMENT_LABELS: Record<EmploymentType, string> = {
  FULL_TIME: 'Full-time',
  PART_TIME: 'Part-time',
  CONTRACT: 'Contract',
  INTERNSHIP: 'Internship',
  TEMPORARY: 'Temporary',
};

const WORK_MODE_LABELS: Record<WorkMode, string> = {
  ONSITE: 'On-site',
  HYBRID: 'Hybrid',
  REMOTE: 'Remote',
};

const JOB_STATUS_LABELS: Record<JobStatus, string> = {
  DRAFT: 'Draft',
  OPEN: 'Open',
  CLOSED: 'Closed',
};

const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  APPLIED: 'Applied',
  REVIEWING: 'In review',
  SHORTLISTED: 'Shortlisted',
  INTERVIEW: 'Interview',
  OFFERED: 'Offer',
  HIRED: 'Hired',
  REJECTED: 'Not selected',
  WITHDRAWN: 'Withdrawn',
};

export const employmentTypeLabel = (value: EmploymentType): string => EMPLOYMENT_LABELS[value] ?? value;
export const workModeLabel = (value: WorkMode): string => WORK_MODE_LABELS[value] ?? value;
export const jobStatusLabel = (value: JobStatus): string => JOB_STATUS_LABELS[value] ?? value;
export const applicationStatusLabel = (value: ApplicationStatus): string =>
  APPLICATION_STATUS_LABELS[value] ?? value;

export function applicationStatusTone(status: ApplicationStatus): string {
  switch (status) {
    case 'HIRED':
    case 'OFFERED':
      return 'bg-brand-50 text-brand-800 border-brand-200';
    case 'INTERVIEW':
    case 'SHORTLISTED':
      return 'bg-accent-50 text-accent-800 border-accent-200';
    case 'REJECTED':
    case 'WITHDRAWN':
      return 'bg-ink-100 text-ink-600 border-ink-200';
    case 'REVIEWING':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    default:
      return 'bg-white text-ink-700 border-ink-200';
  }
}

export function jobStatusTone(status: JobStatus): string {
  switch (status) {
    case 'OPEN':
      return 'bg-brand-50 text-brand-800 border-brand-200';
    case 'CLOSED':
      return 'bg-ink-100 text-ink-600 border-ink-200';
    default:
      return 'bg-accent-50 text-accent-800 border-accent-200';
  }
}

export function scoreTone(score: number): { text: string; bg: string; bar: string } {
  if (score >= 75) return { text: 'text-brand-700', bg: 'bg-brand-50', bar: 'bg-brand-600' };
  if (score >= 45) return { text: 'text-accent-700', bg: 'bg-accent-50', bar: 'bg-accent-500' };
  return { text: 'text-rose-700', bg: 'bg-rose-50', bar: 'bg-rose-500' };
}

export function metric(value: number | null | undefined, suffix = ''): string {
  if (value === null || value === undefined || Number.isNaN(value)) return `0${suffix}`;
  if (Number.isInteger(value)) return `${value}${suffix}`;
  return `${value.toFixed(1)}${suffix}`;
}
