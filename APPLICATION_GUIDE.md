# HireLens AI — Complete Application Guide

> This is the single reference document for the entire application: what it is, how it is built,
> every file, every table, every endpoint, and how to run it. For the literal source code of all
> 168 files (the original 167 plus this guide), see **[SOURCE_CODE.md](SOURCE_CODE.md)** or the
> source ZIP archive described in section 17.

**Document version:** 1.0  
**Last verified:** 2026-11-21  
**Application version:** 1.0.0  
**Status:** Feature-complete; backend 27/27 tests, frontend 25/25 tests, type-check and builds clean.

---

## Table of contents

1. [What this application is](#1-what-this-application-is)
2. [Technology stack and exact versions](#2-technology-stack-and-exact-versions)
3. [Architecture and request flow](#3-architecture-and-request-flow)
4. [Complete file inventory (all 167 files)](#4-complete-file-inventory-all-167-files)
5. [Database schema (authoritative)](#5-database-schema-authoritative)
6. [Complete API reference (49 operations)](#6-complete-api-reference-49-operations)
7. [Authentication and authorization](#7-authentication-and-authorization)
8. [The matching engine](#8-the-matching-engine)
9. [Resume parsing pipeline](#9-resume-parsing-pipeline)
10. [Frontend routes, pages, and components](#10-frontend-routes-pages-and-components)
11. [Configuration reference](#11-configuration-reference)
12. [Demo data — what is real and what is fictional](#12-demo-data--what-is-real-and-what-is-fictional)
13. [Setup, build, and run commands](#13-setup-build-and-run-commands)
14. [Tests and verification results](#14-tests-and-verification-results)
15. [Security design](#15-security-design)
16. [Limitations and future work](#16-limitations-and-future-work)
17. [Where to find every line of source code](#17-where-to-find-every-line-of-source-code)

---

## 1. What this application is

HireLens AI is a full-stack, role-based recruitment and skill-intelligence platform. It lets
candidates upload and manage resumes, recruiters post jobs and review ranked applicants, and
administrators manage users and moderate content.

### What it deliberately is not

- **There is no AI model, LLM, or paid API.** "Analysis" means deterministic text extraction
  (Apache PDFBox / Apache POI) plus a rule-based keyword catalog and an arithmetic score.
- **It never auto-rejects anyone.** Scores are advisory signals. Application status changes are
  explicit human actions by recruiters.
- **It has no fake statistics.** Every dashboard number, chart point, and public counter is a
  live SQL aggregate returned by the API. There is no hardcoded demo counter in the frontend.
- **Demo jobs are fictional.** Seed data is sample fixture content, disclosed in section 12.

### The three roles

| Role | What they can do |
| --- | --- |
| `CANDIDATE` | Maintain profile/photo, upload PDF/DOCX resumes, view per-job match scores, apply, track status, withdraw, view skill gaps |
| `RECRUITER` | Maintain company profile, create/edit/publish/close/delete own jobs, review and rank applicants, download resumes, update statuses, see company analytics |
| `ADMIN` | Platform-wide dashboard and analytics, search/filter users, activate/deactivate accounts, moderate job visibility |

### Live URLs on this machine

| Service | URL |
| --- | --- |
| Frontend app | <http://localhost:5173> |
| Login | <http://localhost:5173/login> |
| Backend API | <http://localhost:8080> |
| Swagger UI | <http://localhost:8080/swagger-ui.html> |
| OpenAPI JSON | <http://localhost:8080/v3/api-docs> |
| Health check | <http://localhost:8080/actuator/health> |
| MySQL | `localhost:3306`, database `hirelens` |

All demo accounts use password `HireLens@2026`:
`candidate@hirelens.dev`, `rohan@hirelens.dev`, `recruiter@hirelens.dev`,
`meera@hirelens.dev`, `admin@hirelens.dev`.

---

## 2. Technology stack and exact versions

### Backend (`hirelens-ai/backend`)

| Component | Version / detail |
| --- | --- |
| Language | Java 21 |
| Framework | Spring Boot 3.5.7 (parent POM) |
| Web | Spring Web / Spring MVC |
| Persistence | Spring Data JPA, Hibernate, Flyway |
| Security | Spring Security, `jjwt` 0.12.6 (HS256), BCrypt strength 12 |
| Validation | Jakarta Bean Validation (Hibernate Validator) |
| PDF parsing | Apache PDFBox 3.0.5 |
| DOCX parsing | Apache POI 5.4.1 |
| API docs | springdoc-openapi 2.8.13 |
| Database driver | MySQL Connector/J 8 (`com.mysql.cj.jdbc.Driver`) |
| Tests | JUnit 5, Mockito, AssertJ, H2 (PostgreSQL mode) |
| Build | Maven 3.9.16, artifact `hirelens-backend-1.0.0.jar` |

Source of truth: `backend/pom.xml`.

### Frontend (`hirelens-ai/frontend`)

| Component | Version (from `package.json`) |
| --- | --- |
| React / ReactDOM | ^18.3.1 |
| TypeScript | ~5.6.3 |
| Vite | ^5.4.11 |
| Tailwind CSS | ^3.4.17 (+ PostCSS, autoprefixer) |
| React Router DOM | ^6.28.1 |
| Axios | ^1.7.9 |
| Lucide React | ^0.468.0 (icons) |
| Recharts | ^2.15.0 (charts) |
| Tests | Vitest ^2.1.8, Testing Library, jsdom ^25.0.1 |

### Runtime environment used for verification

Java 21.0.10, Maven 3.9.16, Node 24.19.0, npm 11.6.0, MySQL 8.0.46 (Windows service on port 3306, database `hirelens`).

---

## 3. Architecture and request flow

```
Browser (React SPA, port 5173)
   │  Axios: Authorization: Bearer <JWT>
   │  Vite proxy: /api → http://127.0.0.1:8080
   ▼
Spring Security filter chain (stateless)
   │  JwtAuthenticationFilter → validates token, loads UserPrincipal
   │  URL rules: /api/auth/**, /api/public/** permitAll
   │             /api/admin/** hasRole(ADMIN), etc.
   ▼
@Controller (thin HTTP layer, Bean Validation on DTOs)
   ▼
@Service (business logic, @Transactional, ownership checks via CurrentUserService)
   ├─ /service/intelligence  → resume extraction, insight parsing, matching
   ├─ /repository            → Spring Data JPA + aggregate projection queries
   ├─ FileStorageService     → validated local file storage (outside DB)
   └─ /mapper                → entity → DTO conversion
   ▼
MySQL 8.0 on port 3306 (Flyway V1 schema + optional V900 dev seed)
```

Observability: Swagger UI, OpenAPI JSON, Actuator `health` and `info`.
Errors: `GlobalExceptionHandler` converts domain exceptions to consistent JSON with `message`,
`code`, `fieldErrors`, `timestamp`, `path`.

Key design decisions:
- `spring.jpa.hibernate.ddl-auto=validate` — Hibernate never mutates the schema; Flyway owns it.
- `spring.jpa.open-in-view=false` — no lazy loading during serialization; all reads are explicit.
- `PasswordEncoder` = BCrypt(12); CORS is an explicit origin allow-list.
- Match results are **persisted** in `match_results`, not recomputed in the browser.
- Photos and resume downloads are streamed through authenticated endpoints as Axios blobs.

---

## 4. Complete file inventory (all 168 files)

Original source size (before this guide): **881,269 bytes**. Counts: 92 `.java`, 43 `.tsx`, 10 `.ts`, 3 `.properties`,
3 `.json`, 2 `.sql`, 2 `.md`, 2 `.example`, 2 `.gitignore`, 2 `.txt`, 2 `.js`, 1 each `.css`,
`.svg`, `.xml`, `.html`, plus `package-lock.json`.

### 4.1 Root / docs (4 files)

| File | Purpose |
| --- | --- |
| `.gitignore` | Ignores `node_modules/`, `dist/`, `target/`, `uploads/`, `.env`, logs, IDE files |
| `README.md` | Setup, routes, API map, config, demo accounts, security, troubleshooting |
| `DEVELOPMENT_STATUS.md` | Test results, verification log, exact commands, known limitations |
| `APPLICATION_GUIDE.md` | This document |

### 4.2 Backend — build/config (6 files)

| File | Purpose |
| --- | --- |
| `backend/pom.xml` | All dependencies and versions (Spring Boot 3.5.7, Java 21, MySQL Connector/J, Flyway MySQL, jjwt, PDFBox, POI, springdoc) |
| `backend/.env.example` | Environment variable template |
| `backend/.gitignore` | Backend-specific ignores |
| `backend/src/main/resources/application.properties` | DB, JWT, CORS, upload, Swagger, Actuator defaults with env overrides |
| `backend/src/main/resources/application-dev.properties` | Adds `classpath:db/seed` to Flyway locations; DEBUG logging |
| `backend/src/test/resources/application-test.properties` | H2 PostgreSQL-mode test config, Flyway disabled, `ddl-auto=create-drop` |

### 4.3 Backend — Java main sources (86 files)

**Application + config (4)**
`HireLensApplication.java` (bootstrap), `config/DevSeedInitializer.java` (transactional startup
recompute of seeded match results), `config/OpenApiConfig.java` (bearer security scheme),
`config/SecurityConfig.java` (filter chain, URL role rules, CORS, BCrypt bean).

**Controllers (8)**
`AuthController`, `PublicController`, `SkillController`, `CandidateProfileController`,
`CandidateApplicationController`, `RecruiterController`, `AdminController` — plus the route
groups listed in section 6.

**DTOs (8)**
`ApplicationDtos`, `AuthDtos`, `DashboardDtos`, `JobDtos`, `PageResponse`, `ProfileDtos`,
`ResumeDtos`, `SkillDtos` — request records with Bean Validation and response records.

**Entities and enums (17)**
`AuditableEntity`, `User`, `Role`, `Company`, `CandidateProfile`, `RecruiterProfile`, `Skill`,
`Job`, `JobStatus`, `EmploymentType`, `WorkMode`, `Resume`, `AnalysisStatus`, `Application`,
`ApplicationStatus`, `MatchResult` — plus the package-level constants. Exact columns in section 5.

**Exceptions (7)**
`ApiError`, `BadRequestException`, `ConflictException`, `ForbiddenException`,
`ResourceNotFoundException`, `UnauthorizedException`, `GlobalExceptionHandler`.

**Mappers (5)**
`ApplicationMapper`, `JobMapper`, `ProfileMapper`, `ResumeMapper`, `SkillMapper`.

**Repositories (9)**
`ApplicationRepository`, `CandidateProfileRepository`, `CompanyRepository`, `JobRepository`,
`MatchResultRepository`, `RecruiterProfileRepository`, `ResumeRepository`, `SkillRepository`,
`UserRepository`. Several contain JPQL/native aggregate queries for dashboards and analytics.

**Security (7)**
`CurrentUserService` (resolves the authenticated user and enforces ownership),
`CustomUserDetailsService`, `JwtAuthenticationFilter`, `JwtService`, `UserPrincipal`,
`RestAuthenticationEntryPoint`, `RestAccessDeniedHandler`.

**Services (14 general + 10 intelligence)**
General: `AuthService`, `ProfileService`, `JobService`, `CandidateJobService`,
`ResumeService`, `MatchService`, `CandidateDashboardService`, `RecruiterDashboardService`,
`AdminService`, `PublicJobService`, `FileStorageService`.

Intelligence: `JobMatchingEngine` (extension-point interface), `SkillOverlapMatchingEngine`
(the formula), `MatchAnalysis` (record), `ResumeTextExtractor` (interface),
`PdfResumeTextExtractor`, `DocxResumeTextExtractor`, `PlainTextResumeTextExtractor`,
`ResumeTextExtractionService` (dispatcher + guard), `ResumeInsightsParser`, `ResumeInsights`.

**Utilities (2)**
`SkillCatalog` (curated skills, aliases, categories, learning resources, regex extraction),
`TimeSeriesUtil` (30-day bucket helper for charts).

### 4.4 Backend — SQL and seed fixtures (4 files)

| File | Purpose |
| --- | --- |
| `db/migration/V1__initial_schema.sql` | Authoritative MySQL 8 schema (11 application tables, constraints, indexes) |
| `db/seed/V900__seed_dev_data.sql` | Fictional demo users/companies/jobs/applications — dev profile only |
| `seed/ananya-rao-resume.txt` | Plain-text resume fixture for the primary demo candidate |
| `seed/rohan-iyer-resume.txt` | Plain-text resume fixture for the second demo candidate |

### 4.5 Backend — tests (7 files)

`JwtServiceTest`, `AuthServiceTest`, `PlainTextResumeTextExtractorTest`,
`ResumeInsightsParserTest`, `SkillOverlapMatchingEngineTest`, `SkillCatalogTest`,
`application-test.properties`.

### 4.6 Frontend — build/config (8 files)

`package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `tsconfig.json`,
`tailwind.config.js`, `postcss.config.js`, `.env.example`, `public/favicon.svg`.

### 4.7 Frontend — source (56 files)

**App shell (7):** `main.tsx`, `App.tsx` (full route tree), `index.css` (Tailwind + design tokens),
`context/AuthContext.tsx`, `components/ProtectedRoute.tsx`, `components/DashboardLayout.tsx`,
`components/PublicLayout.tsx`.

**UI components (10):** `components/ui.tsx` (Button, Card, Badge, Input, Select, Field, Skeleton,
EmptyState, ErrorState, Paginator), `charts.tsx`, `Brand.tsx`, `AuthShell.tsx`, `JobCard.tsx`,
`AuthedImage.tsx`, `Toast.tsx`.

**Libraries (5):** `lib/api.ts` (Axios instance, JWT interceptor, typed endpoint objects, blob
download, error extraction), `lib/types.ts` (all API contracts), `lib/format.ts` (salary, date,
score tones), `lib/options.ts` (status/type enums and labels), `lib/storage.ts` (session persistence).

**Pages (29):**
- Public (8): `Landing`, `Features`, `About`, `PublicJobs`, `PublicJobDetail`, `Login`,
  `RegisterCandidate`, `RegisterRecruiter` + `NotFound`
- Candidate (8): `Dashboard`, `Jobs`, `JobDetail`, `Applications`, `SkillGap`, `Resumes`,
  `ResumeDetail`, `Profile`
- Recruiter (8): `Dashboard`, `Jobs`, `JobForm`, `Applicants`, `CandidateDetail`, `Rankings`,
  `CompanyProfile`, `Analytics`
- Admin (4): `Dashboard`, `Users`, `Jobs`, `Analytics`

**Tests (5):** `api.test.ts`, `format.test.ts`, `JobCard.test.tsx`, `storage.test.ts`, `setup.ts`.

---

## 5. Database schema (authoritative)

Defined in `backend/src/main/resources/db/migration/V1__initial_schema.sql`. MySQL 8.0;
verified on 8.0.46. All IDs are `BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY`; timestamps are
`DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)`; booleans are `BIT(1)`; enum-backed fields
are MySQL `ENUM`; decimals are `DECIMAL`; JSON arrays are `JSON`. There are **11 application
tables** plus Flyway's `flyway_schema_history`.

| # | Table | Key columns and constraints |
| --- | --- | --- |
| 1 | `users` | `full_name`, `email` UNIQUE (case-insensitive `utf8mb4_unicode_ci`), `password_hash`, `role` ENUM (`ADMIN`/`CANDIDATE`/`RECRUITER`), `active` BIT(1), `created_at`, `updated_at` |
| 2 | `companies` | `name`, `website`, `industry`, `company_size`, `location`, `description`, `logo_url` |
| 3 | `candidate_profiles` | `user_id` UNIQUE FK→users ON DELETE CASCADE, `headline`, `bio`, `location`, `phone`, `experience_years` DECIMAL(4,1) 0–60, `education_summary`, `profile_picture_path` |
| 4 | `recruiter_profiles` | `user_id` UNIQUE FK→users CASCADE, `company_id` FK→companies RESTRICT, `job_title`, `phone` |
| 5 | `skills` | `name` UNIQUE, `category` — populated from the curated catalog |
| 6 | `jobs` | `recruiter_id` FK→recruiter_profiles CASCADE, `company_id` FK→companies RESTRICT, `title`, `description`, `responsibilities`, `qualifications`, `location`, `employment_type` ENUM (CONTRACT/FULL_TIME/INTERNSHIP/PART_TIME/TEMPORARY), `work_mode` ENUM (HYBRID/ONSITE/REMOTE), `min_experience`, `max_experience`, `salary_min`, `salary_max`, `currency`, `status` ENUM (CLOSED/DRAFT/OPEN), `closing_date`, `posted_at`; checks ensure max≥min for experience and salary |
| 7 | `job_required_skills` | Composite PK (`job_id`, `skill_id`) — the denominator of the match formula |
| 8 | `resumes` | `candidate_id` FK→candidate_profiles CASCADE, `original_filename`, `stored_filename` UNIQUE, `content_type`, `size_bytes`, `extracted_text`, `education_summary`, `experience_summary`, `analysis_status` ENUM (FAILED/PARSED/PENDING), `error_message`, `is_primary` BIT(1), `parsed_at`; generated `is_primary_guard` column + UNIQUE (`candidate_id`, `is_primary_guard`) guarantees one primary resume per candidate |
| 9 | `resume_skills` | Composite PK (`resume_id`, `skill_id`) — the candidate skill set used for matching |
| 10 | `applications` | `job_id` FK, `candidate_id` FK, `resume_id` FK RESTRICT, `status` ENUM (APPLIED/HIRED/INTERVIEW/OFFERED/REJECTED/REVIEWING/SHORTLISTED/WITHDRAWN), `cover_letter`, `recruiter_note`, `applied_at`, `updated_at`; UNIQUE (`job_id`, `candidate_id`) prevents duplicate applications |
| 11 | `match_results` | `application_id` UNIQUE FK→applications CASCADE, `score` DECIMAL(5,2) CHECK 0–100, `matched_skills`, `missing_skills`, `additional_skills`, `suggested_skills` (JSON), `explanation` TEXT, `analyzed_at` |

Important indexes: `ux_users_email`, `ix_jobs_status_posted`, `ix_jobs_recruiter`,
`ix_jobs_company`, `ix_jobs_location`, `ix_resumes_candidate`, `ux_resumes_one_primary`,
`ix_resume_skills_skill`, `ix_job_required_skills_skill`, `ix_applications_job`,
`ix_applications_candidate`, `ix_applications_status`, `ix_match_results_score`.

Flyway locations:
- **dev profile:** `classpath:db/migration,classpath:db/seed` → schema + fictional seed.
- **prod/default-without-dev:** `classpath:db/migration` → schema only, empty database.

---

## 6. Complete API reference (49 operations)

Generated from the live OpenAPI document (`/v3/api-docs`): **40 paths, 49 operations**.
All responses are JSON except file downloads. Send `Authorization: Bearer <token>` for protected
routes. Validation errors return HTTP 400 with `fieldErrors` keyed by field name.

### Public and authentication (no token)

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/public/stats` | Public platform counts |
| GET | `/api/public/jobs` | Browse open jobs |
| GET | `/api/public/jobs/{id}` | Read one open job |
| POST | `/api/auth/register/candidate` | Register a candidate |
| POST | `/api/auth/register/recruiter` | Register recruiter + company |
| POST | `/api/auth/login` | Authenticate, receive JWT |
| GET | `/api/auth/me` | Return authenticated user |

### Shared

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/skills` | Curated skill catalog (extraction + autocomplete) |

### Candidate (`CANDIDATE` role; ownership enforced)

| Method | Path | Description |
| --- | --- | --- |
| GET / PUT | `/api/candidate/profile` | Read/update own profile |
| GET / POST | `/api/candidate/profile/photo` | Read/upload own photo |
| GET | `/api/candidate/resumes` | List own resumes |
| POST | `/api/candidate/resumes` | Upload + analyse PDF/DOCX resume |
| GET | `/api/candidate/resumes/{id}` | Full analysis (skills, text, education) |
| POST | `/api/candidate/resumes/{id}/reanalyze` | Re-run extraction + matching |
| PUT | `/api/candidate/resumes/{id}/primary` | Set primary resume |
| DELETE | `/api/candidate/resumes/{id}` | Delete unused resume |
| GET | `/api/candidate/resumes/{id}/download` | Download own resume file |
| GET | `/api/candidate/jobs` | Open jobs with compatibility scores |
| GET | `/api/candidate/jobs/{id}` | Job detail with own match analysis |
| GET | `/api/candidate/applications` | List own applications |
| POST | `/api/candidate/applications` | Apply with one of own resumes |
| GET | `/api/candidate/applications/{id}` | One own application |
| PATCH | `/api/candidate/applications/{id}/withdraw` | Withdraw (allowed statuses) |
| GET | `/api/candidate/dashboard` | Live candidate metrics |
| GET | `/api/candidate/skill-gap` | Missing skills across open jobs |

### Recruiter (`RECRUITER` role; ownership enforced)

| Method | Path | Description |
| --- | --- | --- |
| GET / PUT | `/api/recruiter/profile` | Recruiter + company profile |
| GET | `/api/recruiter/jobs` | Own jobs |
| POST | `/api/recruiter/jobs` | Create job |
| GET / PUT / DELETE | `/api/recruiter/jobs/{id}` | Read/update/delete own job (delete only if no applications) |
| PATCH | `/api/recruiter/jobs/{id}/status` | Open/close job |
| GET | `/api/recruiter/jobs/{id}/applicants` | Filter/sort/paginate applicants |
| GET | `/api/recruiter/jobs/{id}/rankings` | Rank by stored match score |
| GET | `/api/recruiter/applications/{id}` | Review applicant (own job only) |
| PATCH | `/api/recruiter/applications/{id}/status` | Human status change + optional note |
| GET | `/api/recruiter/resumes/{id}/download` | Download an applicant's resume |
| GET | `/api/recruiter/candidates/{id}/photo` | Applicant's photo |
| GET | `/api/recruiter/dashboard` | Live company metrics |
| GET | `/api/recruiter/analytics` | Funnel + skill analytics |

### Administrator (`ADMIN` role)

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/admin/dashboard` | Platform-wide metrics |
| GET | `/api/admin/analytics` | Growth, funnel, skills, volume |
| GET | `/api/admin/users` | Search/filter all users |
| PATCH | `/api/admin/users/{id}/status` | Activate/deactivate (guards against self/last-admin) |
| GET | `/api/admin/jobs` | Search/filter all jobs |
| PATCH | `/api/admin/jobs/{id}/status` | Moderate visibility |

### Docs and operations

| Method | Path | Description |
| --- | --- | --- |
| GET | `/swagger-ui.html` | Interactive API documentation |
| GET | `/v3/api-docs` | OpenAPI JSON |
| GET | `/actuator/health` | Health probe (`UP`) |

---

## 7. Authentication and authorization

1. **Login:** `POST /api/auth/login` with `{ email, password }` → `{ token, user }`.
2. **Token:** HS256 JWT, `app.jwt.secret` (min 32 bytes), 24-hour default lifetime, contains user
   ID, email, and role. Verified by `JwtService`; malformed/expired tokens yield 401.
3. **Transport:** Axios interceptor attaches `Authorization: Bearer <token>`; 401 responses clear
   the stored session and redirect to login.
4. **Server rules** (`SecurityConfig`):
   - permitAll: `/api/auth/**`, `/api/public/**`, Swagger, `/actuator/health|info`, OPTIONS
   - `hasRole("ADMIN")` → `/api/admin/**`
   - `hasRole("RECRUITER")` → `/api/recruiter/**`
   - `hasRole("CANDIDATE")` → `/api/candidate/**`
   - everything else authenticated
5. **Ownership checks** in services via `CurrentUserService`: a candidate can only touch their own
   resumes/applications/profile; a recruiter can only touch jobs owned by their recruiter profile
   and applications/resumes tied to those jobs. Admins cannot deactivate themselves or the last
   active admin.
6. **Frontend guard:** `ProtectedRoute` checks role before rendering `DashboardLayout`. This is
   convenience only — the backend enforces the same rules independently.
7. **Passwords:** BCrypt strength 12; never logged or returned.
8. **Deactivation:** blocks new logins immediately; outstanding JWTs remain valid until expiry but
   still pass through role/ownership checks.

---

## 8. The matching engine

Implemented in
`backend/src/main/java/com/hirelens/service/intelligence/SkillOverlapMatchingEngine.java`
(interface: `JobMatchingEngine`).

```
score = (matched required skills / total required skills) × 100
```

Exact behaviour:

- Both skill sets are normalised: case-insensitive, trimmed, blank/null filtered, de-duplicated
  into `TreeSet`s.
- `matched = required ∩ candidate`; `missing = required − candidate`;
  `additional = candidate − required`; `suggested = missing` (with learning resources added by the
  skill-gap API).
- All required skills have **equal weight**. Extra candidate skills never inflate the score.
- If a job has zero required skills, score = `0.0` with an explicit explanation.
- Score rounded to 1 decimal with `RoundingMode.HALF_UP`; stored in `match_results.score`
  (NUMERIC 5,2) with a plain-language `explanation`.

Example (verified live): a job with 6 required skills and a resume containing all 6 → `100%`;
4 of 5 → `80%`; 5 of 6 → `83.3%`; 1 of 5 → `20%`.

Recompute triggers: resume upload or re-analysis, setting a new primary resume, job skill edits,
and new applications. `DevSeedInitializer` recomputes seeded applications once at startup.

The explanation always states that this is an automated, rule-based signal requiring human review
— never a hiring decision. `JobMatchingEngine` is the extension point for a future semantic engine.

---

## 9. Resume parsing pipeline

```
Upload (multipart)
  → FileStorageService: size ≤ 5 MB, extension PDF/DOCX only,
    declared content type checked, magic bytes validated (%PDF / PK),
    filename sanitised, path traversal blocked,
    stored under uploads/candidate-{id}/resumes/{UUID}.{ext}
  → ResumeTextExtractionService: dispatch to extractor by filename/content type
       PdfResumeTextExtractor  (PDFBox 3.0.5)
       DocxResumeTextExtractor (Apache POI 5.4.1)
       PlainTextResumeTextExtractor (UTF-8 fallback for seeded .txt fixtures only)
  → guard: extracted text must be ≥ 20 chars, else analysis_status = FAILED
  → ResumeInsightsParser:
       skills      = SkillCatalog.extract(text) — curated aliases + token-boundary regex
       education   = degree regex lines or EDUCATION section
       experience  = date-range / role keyword lines
       years       = "N years of experience" / "experience of N years" patterns
  → resume_skills rows written; match results recomputed for all applications using this resume
  → extracted text and insights stored in DB (so results are reproducible and auditable)
```

Notes:
- New uploads are **PDF/DOCX only**. The `.txt` extractor exists solely so seeded fixtures can be
  re-analysed (verified: `PARSED`, 17 skills). It is not reachable through the upload endpoint.
- Scanned/image-only PDFs contain no text and fail the minimum-text guard — no OCR is included.
- Downloads stream the stored bytes through an authenticated endpoint with correct content type.
- Profile photos: PNG/JPG/WEBP only, 2 MB cap, magic bytes checked, served as authenticated blobs.

---

## 10. Frontend routes, pages, and components

Full route tree in `frontend/src/App.tsx` (see section 4.7 for file purposes).

| Path | Page | Guard |
| --- | --- | --- |
| `/` | Landing (live stats) | Public |
| `/features`, `/about` | Feature/principles pages | Public |
| `/jobs`, `/jobs/:id` | Public job board | Public |
| `/login`, `/register/candidate`, `/register/recruiter` | Auth pages | Public |
| `/candidate/*` (9 routes) | Candidate workspace | `CANDIDATE` |
| `/recruiter/*` (10 routes) | Recruiter workspace | `RECRUITER` |
| `/admin/*` (5 routes) | Admin workspace | `ADMIN` |
| `*` | NotFound | Public |

Design system: `index.css` + `tailwind.config.js` keep the nextjs.org-inspired foundation — Geist/
Geist Mono fonts, `#FAFAFA` canvas, `#171717` ink, `#EAEAEA` borders, small radii, faint masked
grid — and layer on the combined reference palette: indigo `#2448A8` primary actions, links and
scores, orange `#FC5400` highlights/CTAs/partial matches, deep teal `#0C1818` dark surfaces and
mint `#6CD890` success signals. Reusable primitives live in `components/ui.tsx` (buttons, cards,
badges, fields, skeletons, empty/error states, paginator). `Brand.tsx` draws the teal/mint/orange
prism mark; `PublicLayout.tsx` and `DashboardLayout.tsx` provide the 56px public header and light
role workspace shell with brand-accented navigation; `AuthShell.tsx` styles login/registration on a
deep-teal panel. `charts.tsx` wraps Recharts with the indigo/orange/mint palette for the three
dashboards. `JobCard` shows real match percentages and matched/missing skills. `ScrollToTop`
preserves hash anchors. Toasts provide non-blocking feedback. This is a presentation layer only:
no routes, API calls or backend behaviour changed in the redesign.

---

## 11. Configuration reference

### Backend environment variables (`application.properties` defaults)

| Variable | Default | Purpose |
| --- | --- | --- |
| `SERVER_PORT` | `8080` | HTTP port |
| `DB_URL` | `jdbc:mysql://localhost:3306/hirelens?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC&createDatabaseIfNotExist=true` | JDBC URL |
| `DB_USERNAME` / `DB_PASSWORD` | `hirelens` / `HireLens#2026` | DB credentials |
| `DB_POOL_SIZE` | `10` | Hikari pool |
| `JWT_SECRET` | dev-only value | HS256 secret (≥ 32 bytes; replace in production) |
| `JWT_EXPIRATION_MS` | `86400000` | Token lifetime (24 h) |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173` | Allow-list |
| `APP_UPLOAD_DIR` | `./uploads` | File storage root |
| `APP_MAX_RESUME_BYTES` | `5242880` | 5 MB |
| `APP_MAX_IMAGE_BYTES` | `2097152` | 2 MB |

Multipart limits: 6 MB file / 8 MB request. Springdoc: `/swagger-ui.html`, `/v3/api-docs`.
Actuator exposes `health,info`; health details hidden. Default profile is `dev`.

Spring Boot does not read `.env` files automatically — export variables or use an IDE run config.

### Frontend

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | empty | Empty = use Vite `/api` proxy to `127.0.0.1:8080` |

### Local services on this machine

MySQL runs as a Windows service on port `3306`. Windows Scheduled Tasks keep the app processes
alive across agent/shell sessions: `HireLensBackend` (fat jar, `dev` profile) and
`HireLensFrontend` (`npm run dev`). Restart with:

```powershell
Start-ScheduledTask -TaskName HireLensBackend
Start-ScheduledTask -TaskName HireLensFrontend
```

Logs: `%LOCALAPPDATA%\HireLensAI\logs\{backend,frontend}.out.log`. Remove the app tasks with
`Unregister-ScheduledTask -TaskName HireLensBackend,HireLensFrontend -Confirm:$false`.

---

## 12. Demo data — what is real and what is fictional

**Fictional (sample fixtures):** the 5 users, 3 companies (Northstar Labs, Aster Health, Vertex
Commerce — all `*.example.com`), 8 jobs (7 open), 6 applications, and the two `.txt` resumes are
inserted by `V900__seed_dev_data.sql` and a startup initializer. They are **not real job
openings**. They load only under the `dev` profile.

**Real:** every API response and dashboard figure is a live SQL query over whatever data exists.
On this dev instance the numbers are 5 users, 8 jobs, 6 applications, 3 companies; the recruiter
dashboard's 94.4% average match and the candidate's 100/83/80/20% scores are computed from stored
`match_results`. The score formula is real for the data present, even though the underlying jobs
are samples.

**Empty production:** start with `--spring.profiles.active=prod` (schema only) for zero users/jobs.

This disclosure is also in `README.md` and `DEVELOPMENT_STATUS.md`.

---

## 13. Setup, build, and run commands

### Prerequisites
Java 21, Maven 3.9+, Node 20+/npm 10+, MySQL 8+ listening on port `3306`.

### Database
```sql
CREATE DATABASE IF NOT EXISTS hirelens
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'hirelens'@'localhost' IDENTIFIED BY 'HireLens#2026';
CREATE USER IF NOT EXISTS 'hirelens'@'127.0.0.1' IDENTIFIED BY 'HireLens#2026';
GRANT ALL PRIVILEGES ON hirelens.* TO 'hirelens'@'localhost';
GRANT ALL PRIVILEGES ON hirelens.* TO 'hirelens'@'127.0.0.1';
FLUSH PRIVILEGES;
```

Flyway then creates all 11 application tables; the `dev` profile also loads the demo seed.

### Backend
```powershell
cd hirelens-ai/backend
mvn package                       # runs 27 tests, builds the fat jar
java -jar target/hirelens-backend-1.0.0.jar --spring.profiles.active=dev
```
Use the jar rather than `mvn spring-boot:run` on paths with non-ASCII characters (Windows
classpath resolution fails). If `mvn clean` reports a locked `target` directory, stop the Java
process first, or delete `target` manually and rerun `mvn package`.

### Frontend
```powershell
cd hirelens-ai/frontend
npm install
npm run dev                       # http://localhost:5173
```

### Production build
```powershell
cd hirelens-ai/frontend ; npm run build ; npm run preview
cd hirelens-ai/backend
java -jar target/hirelens-backend-1.0.0.jar --spring.profiles.active=prod
```

### Tests
```powershell
cd hirelens-ai/backend ; mvn test
cd hirelens-ai/frontend ; npm run test:run
cd hirelens-ai/frontend ; npm run typecheck
```

---

## 14. Tests and verification results

### Last recorded results

| Check | Result |
| --- | --- |
| Backend `mvn package` | **BUILD SUCCESS**, 27 tests, 0 failures/errors |
| Frontend `npm run typecheck` | `tsc --noEmit` — 0 errors |
| Frontend `npm run test:run` | 4 files, **25 tests passed** |
| Frontend `npm run build` | 2281 modules, `dist/` built (857.74 kB JS / 237.49 kB gzip) |
| OpenAPI | 40 paths, 49 operations, title "HireLens AI API v1.0.0" |
| Swagger UI | HTTP 200 |
| Health | `UP` |

### Backend test classes

| Class | Tests | Covers |
| --- | --- | --- |
| `SkillOverlapMatchingEngineTest` | 7 | Formula, full/zero overlap, dedupe/case, empty requirements, null tolerance |
| `SkillCatalogTest` | 5 | Aliases, extraction, token boundaries, catalog completeness |
| `JwtServiceTest` | 4 | Issue/parse, wrong user, expiry/malformed, short-secret rejection |
| `AuthServiceTest` | 5 | Registration (both roles), duplicate email, login, failure propagation |
| `ResumeInsightsParserTest` | 3 | Skills, education, experience, years |
| `PlainTextResumeTextExtractorTest` | 3 | Type support, UTF-8 decode, empty-file rejection |

### Frontend tests
Formatting/score tones, salary/date/metric helpers, API error extraction, session storage,
`JobCard` rendering (applied badge, capped skills, real match display).

### Manual verification (MySQL stack)

- **Database:** `V1` and `V900` applied successfully to `hirelens` on `localhost:3306`;
  11 application tables plus `flyway_schema_history` exist. Seed counts: 5 users, 3 companies,
  45 skills, 8 jobs, 2 resumes, 6 applications, 6 match results.
- **Health and auth:** `GET /actuator/health` → `UP`; login succeeds for candidate, recruiter
  and admin with the demo password.
- **Candidate API:** dashboard returns 3 applications, 16 skills, 1 resume, 100% completion,
  recommended jobs at 83.3/80/66.7/20%, and real status counts.
- **Recruiter API:** dashboard returns 2 jobs, 3 applications, 2 awaiting review, 83.3% average
  score, and a ranked applicant at 100% (6 of 6 skills).
- **Admin API:** dashboard returns 5 users, 8 jobs, 6 applications and 3 companies.
- The React pages were browser-verified before the database switch; routes, API clients and UI
  codes were unchanged. Only React Router v7 future-flag warnings were observed in the console.

---

## 15. Security design

- Stateless JWT with HS256; secret must be replaced in any non-development environment.
- BCrypt(12) password hashing; no password material in logs or responses.
- Layered authorization: URL role rules + method security + service-level ownership checks.
- Admin safeguards: no self-deactivation, no last-admin deactivation.
- Uploads validated by extension **and** declared content type **and** magic bytes; path traversal
  blocked via normalised path containment checks; storage outside the database.
- Authenticated file downloads with correct content types; images fetched as JWT-authenticated blobs.
- CORS allow-list; `spring.jpa.open-in-view=false`; global exception handler hides stack traces.
- Bean Validation on every request DTO; validation errors surfaced as `fieldErrors`.
- No auto-rejection: status changes are explicit recruiter actions.
- Development Swagger/actuator endpoints are public; disable or restrict them in production.

---

## 16. Limitations and future work

**Current limitations**
1. Matching is lexical over a finite curated catalog; synonyms outside it are different skills.
2. Resume parsing is English-oriented and cannot OCR scanned/image-only PDFs.
3. Demo data is fictional and dev-only; production starts empty.
4. Skill additions require a code change in `SkillCatalog`.
5. Local disk file storage is unsuitable for multi-instance deployments without shared storage.
6. Single JWT (24 h), no refresh tokens, revocation list, password reset, or MFA.
7. Swagger UI is public in development.
8. Flyway applies both migrations cleanly on MySQL 8.0.46; no version warning is logged.

**Recommended next steps (not required for this scope)**
OAuth/password reset, refresh tokens, object storage, semantic matching behind
`JobMatchingEngine`, OCR, recruiter bulk actions, CI pipeline (GitHub Actions), rate limiting on
auth endpoints, generated PDF fixtures for seeds.

---

## 17. Where to find every line of source code

1. **Live project folder (editable source of truth):**
   `C:\Users\Shashikala\OneDrive\ドキュメント\Default Project\hirelens-ai\`
   - `backend\src\main\java\...` — 86 Java main files
   - `backend\src\main\resources\db\migration\V1__initial_schema.sql` — schema
   - `backend\src\main\resources\db\seed\V900__seed_dev_data.sql` — demo data
   - `frontend\src\...` — all React/TypeScript source
2. **[SOURCE_CODE.md](SOURCE_CODE.md)** — every one of the 168 files (the original source plus
   this guide) with a path header and a fenced code block, in one searchable Markdown document
   (~937 KB). Open it in any editor, or preview it in the Review pane.
3. **Source ZIP archive:**
   `C:\Users\Shashikala\OneDrive\ドキュメント\Default Project\hirelens-ai-source.zip` —
   complete project with all source files, docs, migrations, tests, and config examples;
   `node_modules/`, `dist/`, `target/`, `uploads/`, `.git/`, and `.env` are excluded.

The git repository at `hirelens-ai/` is initialized but has **no commits yet** (all files are
untracked). To create the initial commit:

```powershell
cd hirelens-ai
git add .
git commit -m "feat: HireLens AI full-stack recruitment platform"
```

---

*End of guide. For literal code, open [SOURCE_CODE.md](SOURCE_CODE.md) or the ZIP archive.*
