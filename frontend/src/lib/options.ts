import type { ApplicationStatus, EmploymentType, JobStatus, WorkMode } from './types';

export const EMPLOYMENT_TYPES: Array<{ value: EmploymentType; label: string }> = [
  { value: 'FULL_TIME', label: 'Full-time' },
  { value: 'PART_TIME', label: 'Part-time' },
  { value: 'CONTRACT', label: 'Contract' },
  { value: 'INTERNSHIP', label: 'Internship' },
  { value: 'TEMPORARY', label: 'Temporary' },
];

export const WORK_MODES: Array<{ value: WorkMode; label: string }> = [
  { value: 'ONSITE', label: 'On-site' },
  { value: 'HYBRID', label: 'Hybrid' },
  { value: 'REMOTE', label: 'Remote' },
];

export const JOB_STATUSES: Array<{ value: JobStatus; label: string }> = [
  { value: 'DRAFT', label: 'Draft' },
  { value: 'OPEN', label: 'Open' },
  { value: 'CLOSED', label: 'Closed' },
];

export const APPLICATION_STATUSES: Array<{ value: ApplicationStatus; label: string }> = [
  { value: 'APPLIED', label: 'Applied' },
  { value: 'REVIEWING', label: 'In review' },
  { value: 'SHORTLISTED', label: 'Shortlisted' },
  { value: 'INTERVIEW', label: 'Interview' },
  { value: 'OFFERED', label: 'Offer' },
  { value: 'HIRED', label: 'Hired' },
  { value: 'REJECTED', label: 'Not selected' },
  { value: 'WITHDRAWN', label: 'Withdrawn' },
];

export const APPLICANT_PIPELINE: ApplicationStatus[] = [
  'APPLIED',
  'REVIEWING',
  'SHORTLISTED',
  'INTERVIEW',
  'OFFERED',
  'HIRED',
];
