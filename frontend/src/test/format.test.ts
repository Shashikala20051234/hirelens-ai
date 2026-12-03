import { describe, expect, it } from 'vitest';
import {
  applicationStatusLabel,
  applicationStatusTone,
  employmentTypeLabel,
  formatDate,
  formatExperience,
  formatFileSize,
  formatSalaryRange,
  initials,
  jobStatusLabel,
  metric,
  scoreTone,
  workModeLabel,
} from '../lib/format';

describe('formatExperience', () => {
  it('describes open-ended, entry-level and fixed ranges', () => {
    expect(formatExperience(0, null)).toBe('Entry level');
    expect(formatExperience(3, null)).toBe('3+ years');
    expect(formatExperience(2, 2)).toBe('2 years');
    expect(formatExperience(2, 5)).toBe('2–5 years');
    expect(formatExperience(null, 5)).toBe('Any experience');
    expect(formatExperience(1.5, 4.5)).toBe('1.5–4.5 years');
  });
});

describe('formatSalaryRange', () => {
  it('formats both bounds, single bounds and undisclosed salaries', () => {
    expect(formatSalaryRange(1_200_000, 1_800_000, 'INR')).toContain('12,00,000');
    expect(formatSalaryRange(1_200_000, 1_800_000, 'INR')).toContain('18,00,000');
    expect(formatSalaryRange(5000, null, 'USD')).toMatch(/^From \$5,000$/);
    expect(formatSalaryRange(null, 9000, 'USD')).toMatch(/^Up to \$9,000$/);
    expect(formatSalaryRange(null, null, 'USD')).toBe('Not disclosed');
  });
});

describe('scoreTone', () => {
  it('bands scores into strong, partial and weak tones', () => {
    expect(scoreTone(100).text).toBe('text-brand-700');
    expect(scoreTone(75).text).toBe('text-brand-700');
    expect(scoreTone(74).text).toBe('text-accent-700');
    expect(scoreTone(45).text).toBe('text-accent-700');
    expect(scoreTone(44).text).toBe('text-rose-700');
    expect(scoreTone(0).text).toBe('text-rose-700');
  });
});

describe('labels', () => {
  it('maps enum values to human labels', () => {
    expect(employmentTypeLabel('FULL_TIME')).toBe('Full-time');
    expect(employmentTypeLabel('INTERNSHIP')).toBe('Internship');
    expect(workModeLabel('REMOTE')).toBe('Remote');
    expect(jobStatusLabel('DRAFT')).toBe('Draft');
    expect(applicationStatusLabel('REVIEWING')).toBe('In review');
    expect(applicationStatusLabel('REJECTED')).toBe('Not selected');
  });

  it('returns status-specific tailwind tones', () => {
    expect(applicationStatusTone('HIRED')).toContain('brand');
    expect(applicationStatusTone('SHORTLISTED')).toContain('accent');
    expect(applicationStatusTone('WITHDRAWN')).toContain('ink');
    expect(applicationStatusTone('APPLIED')).toContain('white');
  });
});

describe('metric', () => {
  it('renders zero for missing values and keeps decimal precision', () => {
    expect(metric(0, '%')).toBe('0%');
    expect(metric(null, '%')).toBe('0%');
    expect(metric(undefined)).toBe('0');
    expect(metric(94.44, '%')).toBe('94.4%');
    expect(metric(12)).toBe('12');
  });
});

describe('dates and small helpers', () => {
  it('formats invalid dates as an em dash', () => {
    expect(formatDate(null)).toBe('—');
    expect(formatDate('not-a-date')).toBe('—');
    expect(formatDate('2026-02-03T00:00:00Z')).not.toBe('—');
  });

  it('formats file sizes from bytes', () => {
    expect(formatFileSize(0)).toBe('0 KB');
    expect(formatFileSize(900)).toBe('1 KB');
    expect(formatFileSize(2 * 1024 * 1024)).toBe('2.0 MB');
  });

  it('builds initials from the first two words', () => {
    expect(initials('Ananya Rao')).toBe('AR');
    expect(initials('  rohan   kumar  singh ')).toBe('RK');
    expect(initials('')).toBe('');
  });
});
