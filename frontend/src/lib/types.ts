export type Role = 'CANDIDATE' | 'RECRUITER' | 'ADMIN';
export type JobStatus = 'DRAFT' | 'OPEN' | 'CLOSED';
export type EmploymentType = 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP' | 'TEMPORARY';
export type WorkMode = 'ONSITE' | 'HYBRID' | 'REMOTE';
export type ApplicationStatus =
  | 'APPLIED'
  | 'REVIEWING'
  | 'SHORTLISTED'
  | 'INTERVIEW'
  | 'OFFERED'
  | 'HIRED'
  | 'REJECTED'
  | 'WITHDRAWN';
export type AnalysisStatus = 'PENDING' | 'PARSED' | 'FAILED';

export interface UserSummary {
  id: number;
  fullName: string;
  email: string;
  role: Role;
  active: boolean;
  createdAt: string | null;
}

export interface AuthResponse {
  token: string;
  tokenType: string;
  expiresInMs: number;
  user: UserSummary;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

export interface Company {
  id: number;
  name: string;
  website: string | null;
  industry: string | null;
  companySize: string | null;
  location: string | null;
  description: string | null;
  logoUrl: string | null;
}

export interface MatchResponse {
  score: number;
  requiredSkills: string[];
  matchedSkills: string[];
  missingSkills: string[];
  additionalSkills: string[];
  suggestedSkills: string[];
  explanation: string;
}

export interface JobSummary {
  id: number;
  title: string;
  companyName: string;
  companyLogoUrl: string | null;
  location: string;
  employmentType: EmploymentType;
  workMode: WorkMode;
  status: JobStatus;
  minExperience: number | null;
  maxExperience: number | null;
  salaryMin: number | null;
  salaryMax: number | null;
  currency: string;
  postedAt: string | null;
  createdAt: string;
  requiredSkills: string[];
  applicantCount: number;
}

export interface JobDetail {
  id: number;
  title: string;
  description: string;
  responsibilities: string | null;
  qualifications: string | null;
  companyName: string;
  companyLogoUrl: string | null;
  company: Company | null;
  recruiterName: string;
  location: string;
  employmentType: EmploymentType;
  workMode: WorkMode;
  status: JobStatus;
  minExperience: number | null;
  maxExperience: number | null;
  salaryMin: number | null;
  salaryMax: number | null;
  currency: string;
  closingDate: string | null;
  postedAt: string | null;
  createdAt: string;
  requiredSkills: string[];
  applicantCount: number;
  match: MatchResponse | null;
  applied: boolean;
}

export interface JobWithMatch {
  job: JobSummary;
  match: MatchResponse | null;
  applied: boolean;
}

export interface ResumeSummary {
  id: number;
  originalFilename: string;
  contentType: string;
  sizeBytes: number;
  primary: boolean;
  analysisStatus: AnalysisStatus;
  skills: string[];
  educationSummary: string | null;
  experienceSummary: string | null;
  parsedAt: string | null;
  createdAt: string;
}

export interface ResumeDetail extends ResumeSummary {
  errorMessage: string | null;
  extractedText: string | null;
}

export interface ResumeUploadResponse {
  resume: ResumeDetail;
  message: string;
}

export interface CandidateSummary {
  id: number;
  fullName: string;
  email: string;
  headline: string | null;
  bio: string | null;
  location: string | null;
  phone: string | null;
  experienceYears: number | null;
  educationSummary: string | null;
  hasPhoto: boolean;
  skills: string[];
}

export interface Application {
  id: number;
  status: ApplicationStatus;
  coverLetter: string | null;
  recruiterNote: string | null;
  appliedAt: string;
  updatedAt: string;
  job: JobSummary;
  candidate: CandidateSummary;
  resume: ResumeSummary;
  match: MatchResponse | null;
}

export interface ApplicationStatusUpdate {
  id: number;
  status: ApplicationStatus;
  recruiterNote: string | null;
  updatedAt: string;
}

export interface CandidateProfile {
  id: number;
  fullName: string;
  email: string;
  headline: string | null;
  bio: string | null;
  location: string | null;
  phone: string | null;
  experienceYears: number | null;
  educationSummary: string | null;
  hasPhoto: boolean;
  createdAt: string;
}

export interface RecruiterProfile {
  id: number;
  fullName: string;
  email: string;
  jobTitle: string | null;
  phone: string | null;
  company: Company;
}

export interface SkillDemand {
  skill: string;
  category: string;
  demand: number;
  learningResource: string;
  hasSkill: boolean;
}

export interface Skill {
  id: number | null;
  name: string;
  category: string;
  learningResource: string;
}

export interface TimePoint {
  date: string;
  count: number;
}

export interface JobPerformance {
  jobId: number;
  title: string;
  status: JobStatus;
  applications: number;
}

export interface CandidateDashboard {
  profileCompletion: number;
  totalApplications: number;
  activeApplications: number;
  interviews: number;
  offers: number;
  resumeCount: number;
  skillCount: number;
  primaryResume: ResumeSummary | null;
  recommendedJobs: JobWithMatch[];
  recentApplications: Application[];
  applicationStatusCounts: Record<string, number>;
  topMissingSkills: SkillDemand[];
}

export interface RecruiterDashboard {
  totalJobs: number;
  openJobs: number;
  totalApplications: number;
  newApplications: number;
  shortlisted: number;
  interviews: number;
  hires: number;
  averageMatchScore: number;
  applicationStatusCounts: Record<string, number>;
  applicationTrend: TimePoint[];
  topJobs: JobPerformance[];
  recentApplications: Application[];
  topRequiredSkills: SkillDemand[];
}

export interface RecruiterAnalytics {
  totalJobs: number;
  openJobs: number;
  totalApplications: number;
  averageMatchScore: number;
  shortlistRate: number;
  applicationStatusCounts: Record<string, number>;
  applicationTrend: TimePoint[];
  jobPerformance: JobPerformance[];
  topRequiredSkills: SkillDemand[];
}

export interface AdminDashboard {
  totalUsers: number;
  candidates: number;
  recruiters: number;
  admins: number;
  activeUsers: number;
  inactiveUsers: number;
  totalJobs: number;
  openJobs: number;
  totalApplications: number;
  totalCompanies: number;
  roleCounts: Record<string, number>;
  jobStatusCounts: Record<string, number>;
  applicationStatusCounts: Record<string, number>;
  applicationTrend: TimePoint[];
  recentUsers: UserSummary[];
  topSkills: SkillDemand[];
}

export interface AdminAnalytics {
  totalUsers: number;
  newUsersLast30Days: number;
  totalJobs: number;
  totalApplications: number;
  averageMatchScore: number;
  roleCounts: Record<string, number>;
  jobStatusCounts: Record<string, number>;
  applicationStatusCounts: Record<string, number>;
  applicationTrend: TimePoint[];
  userGrowthTrend: TimePoint[];
  topSkills: SkillDemand[];
}

export interface SkillGap {
  candidateSkills: string[];
  totalOpenJobs: number;
  jobsAnalyzed: number;
  topMissingSkills: SkillDemand[];
  recommendedJobs: JobWithMatch[];
}

export interface PublicStats {
  openJobs: number;
  companies: number;
  candidates: number;
  applications: number;
}

export interface JobRequest {
  title: string;
  description: string;
  responsibilities: string;
  qualifications: string;
  location: string;
  employmentType: EmploymentType;
  workMode: WorkMode;
  minExperience: number | null;
  maxExperience: number | null;
  salaryMin: number | null;
  salaryMax: number | null;
  currency: string;
  status: JobStatus;
  closingDate: string | null;
  requiredSkills: string[];
}
