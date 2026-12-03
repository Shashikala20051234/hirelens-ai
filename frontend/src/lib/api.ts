import axios, { AxiosError } from 'axios';
import { clearSession, getToken } from './storage';
import type {
  AdminAnalytics,
  AdminDashboard,
  Application,
  ApplicationStatus,
  ApplicationStatusUpdate,
  AuthResponse,
  CandidateDashboard,
  CandidateProfile,
  Company,
  EmploymentType,
  JobDetail,
  JobRequest,
  JobStatus,
  JobSummary,
  JobWithMatch,
  PageResponse,
  PublicStats,
  RecruiterAnalytics,
  RecruiterDashboard,
  RecruiterProfile,
  ResumeDetail,
  ResumeSummary,
  ResumeUploadResponse,
  Role,
  Skill,
  SkillGap,
  UserSummary,
  WorkMode,
} from './types';

export const UNAUTHORIZED_EVENT = 'hirelens:unauthorized';

const configuredBase = (import.meta.env.VITE_API_BASE_URL ?? '').trim();
const baseURL = configuredBase.length > 0 ? configuredBase.replace(/\/$/, '') : '/api';

export const api = axios.create({ baseURL, timeout: 45000 });

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const isAuthCall = (error.config?.url ?? '').includes('/auth/login')
      || (error.config?.url ?? '').includes('/auth/register');
    if (error.response?.status === 401 && !isAuthCall) {
      clearSession();
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
    }
    return Promise.reject(error);
  },
);

export interface ApiErrorBody {
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string> | null;
}

export function getErrorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (error instanceof axios.AxiosError) {
    const body = error.response?.data as ApiErrorBody | string | undefined;
    if (body && typeof body === 'object' && body.message) {
      return body.message;
    }
    if (typeof body === 'string' && body.trim().length > 0 && body.length < 300) {
      return body;
    }
    if (!error.response) {
      return 'Cannot reach the HireLens API. Check that the backend is running and try again.';
    }
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}

export function getFieldErrors(error: unknown): Record<string, string> {
  if (error instanceof axios.AxiosError) {
    const body = error.response?.data as ApiErrorBody | undefined;
    if (body && typeof body === 'object' && body.fieldErrors) {
      return body.fieldErrors;
    }
  }
  return {};
}

async function fetchBlob(path: string): Promise<Blob> {
  const response = await api.get<Blob>(path, { responseType: 'blob' });
  return response.data;
}

export async function downloadAuthenticatedFile(path: string, filename: string): Promise<void> {
  const blob = await fetchBlob(path);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export const authApi = {
  login: (input: { email: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', input).then((r) => r.data),
  registerCandidate: (input: {
    fullName: string;
    email: string;
    password: string;
    headline?: string;
    location?: string;
  }) => api.post<AuthResponse>('/auth/register/candidate', input).then((r) => r.data),
  registerRecruiter: (input: {
    fullName: string;
    email: string;
    password: string;
    companyName: string;
    companyWebsite?: string;
    companyIndustry?: string;
    companyLocation?: string;
    jobTitle?: string;
  }) => api.post<AuthResponse>('/auth/register/recruiter', input).then((r) => r.data),
  me: () => api.get<UserSummary>('/auth/me').then((r) => r.data),
};

export const publicApi = {
  stats: () => api.get<PublicStats>('/public/stats').then((r) => r.data),
  jobs: (params: {
    query?: string;
    location?: string;
    employmentType?: EmploymentType;
    workMode?: WorkMode;
    page?: number;
    size?: number;
  }) => api.get<PageResponse<JobSummary>>('/public/jobs', { params }).then((r) => r.data),
  job: (id: number) => api.get<JobDetail>(`/public/jobs/${id}`).then((r) => r.data),
};

export const skillApi = {
  catalog: () => api.get<Skill[]>('/skills').then((r) => r.data),
};

export const candidateApi = {
  profile: () => api.get<CandidateProfile>('/candidate/profile').then((r) => r.data),
  updateProfile: (input: {
    fullName: string;
    headline: string;
    bio: string;
    location: string;
    phone: string;
    experienceYears: number | null;
    educationSummary: string;
  }) => api.put<CandidateProfile>('/candidate/profile', input).then((r) => r.data),
  uploadPhoto: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api
      .post<CandidateProfile>('/candidate/profile/photo', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data);
  },
  photoBlob: () => fetchBlob('/candidate/profile/photo'),
  dashboard: () => api.get<CandidateDashboard>('/candidate/dashboard').then((r) => r.data),
  resumes: () => api.get<ResumeSummary[]>('/candidate/resumes').then((r) => r.data),
  resume: (id: number) => api.get<ResumeDetail>(`/candidate/resumes/${id}`).then((r) => r.data),
  uploadResume: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api
      .post<ResumeUploadResponse>('/candidate/resumes', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data);
  },
  reanalyze: (id: number) => api.post<ResumeDetail>(`/candidate/resumes/${id}/reanalyze`).then((r) => r.data),
  setPrimary: (id: number) =>
    api.put<ResumeSummary>(`/candidate/resumes/${id}/primary`).then((r) => r.data),
  deleteResume: (id: number) => api.delete(`/candidate/resumes/${id}`),
  downloadResume: (id: number, filename: string) =>
    downloadAuthenticatedFile(`/candidate/resumes/${id}/download`, filename),
  jobs: (params: {
    query?: string;
    location?: string;
    employmentType?: EmploymentType;
    workMode?: WorkMode;
    page?: number;
    size?: number;
  }) => api.get<PageResponse<JobWithMatch>>('/candidate/jobs', { params }).then((r) => r.data),
  job: (id: number) => api.get<JobDetail>(`/candidate/jobs/${id}`).then((r) => r.data),
  skillGap: () => api.get<SkillGap>('/candidate/skill-gap').then((r) => r.data),
  applications: (params: { status?: ApplicationStatus; page?: number; size?: number }) =>
    api.get<PageResponse<Application>>('/candidate/applications', { params }).then((r) => r.data),
  application: (id: number) =>
    api.get<Application>(`/candidate/applications/${id}`).then((r) => r.data),
  apply: (input: { jobId: number; resumeId: number; coverLetter?: string }) =>
    api.post<Application>('/candidate/applications', input).then((r) => r.data),
  withdraw: (id: number) =>
    api.patch<Application>(`/candidate/applications/${id}/withdraw`).then((r) => r.data),
};

export const recruiterApi = {
  profile: () => api.get<RecruiterProfile>('/recruiter/profile').then((r) => r.data),
  updateProfile: (input: {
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
  }) => api.put<RecruiterProfile>('/recruiter/profile', input).then((r) => r.data),
  dashboard: () => api.get<RecruiterDashboard>('/recruiter/dashboard').then((r) => r.data),
  analytics: () => api.get<RecruiterAnalytics>('/recruiter/analytics').then((r) => r.data),
  jobs: (params: { status?: JobStatus; query?: string; page?: number; size?: number }) =>
    api.get<PageResponse<JobSummary>>('/recruiter/jobs', { params }).then((r) => r.data),
  job: (id: number) => api.get<JobDetail>(`/recruiter/jobs/${id}`).then((r) => r.data),
  createJob: (input: JobRequest) =>
    api.post<JobDetail>('/recruiter/jobs', input).then((r) => r.data),
  updateJob: (id: number, input: JobRequest) =>
    api.put<JobDetail>(`/recruiter/jobs/${id}`, input).then((r) => r.data),
  updateJobStatus: (id: number, status: JobStatus) =>
    api.patch<JobDetail>(`/recruiter/jobs/${id}/status`, { status }).then((r) => r.data),
  deleteJob: (id: number) => api.delete(`/recruiter/jobs/${id}`),
  applicants: (
    id: number,
    params: { status?: ApplicationStatus; minScore?: number; sort?: string; page?: number; size?: number },
  ) => api.get<PageResponse<Application>>(`/recruiter/jobs/${id}/applicants`, { params }).then((r) => r.data),
  rankings: (id: number) =>
    api.get<Application[]>(`/recruiter/jobs/${id}/rankings`).then((r) => r.data),
  application: (id: number) =>
    api.get<Application>(`/recruiter/applications/${id}`).then((r) => r.data),
  updateApplicationStatus: (id: number, input: { status: ApplicationStatus; recruiterNote: string }) =>
    api.patch<ApplicationStatusUpdate>(`/recruiter/applications/${id}/status`, input).then((r) => r.data),
  downloadResume: (id: number, filename: string) =>
    downloadAuthenticatedFile(`/recruiter/resumes/${id}/download`, filename),
  candidatePhotoBlob: (id: number) => fetchBlob(`/recruiter/candidates/${id}/photo`),
};

export const adminApi = {
  dashboard: () => api.get<AdminDashboard>('/admin/dashboard').then((r) => r.data),
  analytics: () => api.get<AdminAnalytics>('/admin/analytics').then((r) => r.data),
  users: (params: { role?: Role; active?: boolean; query?: string; page?: number; size?: number }) =>
    api.get<PageResponse<UserSummary>>('/admin/users', { params }).then((r) => r.data),
  setUserActive: (id: number, active: boolean) =>
    api.patch<UserSummary>(`/admin/users/${id}/status`, { active }).then((r) => r.data),
  jobs: (params: { status?: JobStatus; query?: string; page?: number; size?: number }) =>
    api.get<PageResponse<JobSummary>>('/admin/jobs', { params }).then((r) => r.data),
  setJobStatus: (id: number, status: JobStatus) =>
    api.patch<JobSummary>(`/admin/jobs/${id}/status`, { status }).then((r) => r.data),
};

export type { Company, JobSummary };
