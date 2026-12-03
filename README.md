# HireLens AI

HireLens AI is a full-stack recruitment and skill-intelligence platform for candidates,
recruiters and administrators.

It combines resume parsing (PDF/DOCX), a transparent **rule-based skill-overlap matching
engine**, role-aware dashboards and honest hiring analytics in one application.

> **No AI models are used.** "Analysis" means deterministic resume text extraction plus
> rule-based skill matching. Every score is explainable and must be reviewed by a human.
> The platform never auto-rejects a candidate.

---

## Contents

- [What it does](#what-it-does)
- [Tech stack](#tech-stack)
- [Screens and routes](#screens-and-routes)
- [How matching works](#how-matching-works)
- [Project structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Quick start](#quick-start)
- [Configuration](#configuration)
- [Demo accounts](#demo-accounts)
- [API documentation](#api-documentation)
- [Tests](#tests)
- [Security notes](#security-notes)
- [Known limitations](#known-limitations)
- [Troubleshooting](#troubleshooting)

---

## What it does

### Candidates
- Register, maintain a profile and upload a profile photo.
- Upload resumes (PDF or DOCX), keep multiple versions and set a primary resume.
- Automatic parsing of skills, education, total years of experience and experience summary.
- Browse open jobs with a live match score, matched/missing skills and a written explanation.
- Apply to jobs, track application status, withdraw where allowed.
- Skill-gap report with a curated learning resource per missing skill.

### Recruiters
- Register with a company profile and edit company details later.
- Create, edit, publish, close and delete their own job posts.
- View applicants per job, ranked by the real match score, with filters and sorting.
- Open a candidate detail view with resume download, skill comparison and status updates.
- Company analytics built from real database aggregates.

### Administrators
- Platform dashboard with real user, job, application and company counts.
- Search and filter all users; activate or deactivate accounts.
- Moderate job visibility by changing job status.
- Platform analytics: role split, job status, application funnel, top skills, monthly volume.

### Public
- Marketing pages, a public job board and public job details.
- Real public statistics (`/api/public/stats`) instead of placeholder numbers.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, TypeScript, Vite 5, Tailwind CSS 3, React Router 6, Axios, Lucide React, Recharts |
| Backend | Java 21, Spring Boot 3.5, Spring Web, Spring Data JPA, Spring Security, Bean Validation |
| Auth | Stateless JWT (HS256, `jjwt` 0.12), BCrypt password hashing, role + ownership checks |
| Database | MySQL 8 on port `3306`, Flyway migrations, Hibernate `ddl-auto=validate` |
| Resume parsing | Apache PDFBox 3 (PDF), Apache POI (DOCX) |
| Docs | springdoc-openapi / Swagger UI |
| Tests | JUnit 5, Mockito, AssertJ; Vitest, Testing Library, jsdom |

### UI design language

The frontend keeps the nextjs.org-inspired structure: Geist typography, a `#FAFAFA` canvas,
`#171717` ink, thin `#EAEAEA` borders, small radii and a faint masked grid behind hero and auth
surfaces. A combined palette from the reference images is layered on top: indigo `#2448A8` for
primary actions, links and strong scores; warm orange `#FC5400` for highlights, CTAs and partial
matches; and deep teal `#0C1818` with mint `#6CD890` for dark surfaces and success signals. The
colour pass touched only presentation files — all routes, API clients, authentication, role checks
and backend endpoints are unchanged.

---

## Screens and routes

### Public
| Route | Page |
| --- | --- |
| `/` | Landing page with live platform statistics |
| `/features` | Feature overview |
| `/about` | Product principles and honest-matching statement |
| `/jobs` | Browse open roles |
| `/jobs/:id` | Public job detail |
| `/login` | Sign in |
| `/register/candidate` | Candidate registration |
| `/register/recruiter` | Recruiter + company registration |

### Candidate (`CANDIDATE` only)
| Route | Page |
| --- | --- |
| `/candidate/dashboard` | Applications, resume readiness, skill summary |
| `/candidate/jobs` | Jobs with match scores |
| `/candidate/jobs/:id` | Job detail + apply |
| `/candidate/applications` | Application tracker with withdraw |
| `/candidate/skill-gap` | Missing skills and learning resources |
| `/candidate/resumes` | Resume upload and management |
| `/candidate/resumes/:id` | Parsed resume detail and re-analysis |
| `/candidate/profile` | Profile and photo |

### Recruiter (`RECRUITER` only)
| Route | Page |
| --- | --- |
| `/recruiter/dashboard` | Live hiring overview |
| `/recruiter/jobs` | Owned jobs |
| `/recruiter/jobs/new` | Create a job |
| `/recruiter/jobs/:id/edit` | Edit a job |
| `/recruiter/jobs/:id/applicants` | Applicants for a job |
| `/recruiter/jobs/:id/rankings` | Ranked candidates for a job |
| `/recruiter/applicants/:id` | Candidate detail and status update |
| `/recruiter/analytics` | Company analytics |
| `/recruiter/company` | Company profile |

### Admin (`ADMIN` only)
| Route | Page |
| --- | --- |
| `/admin/dashboard` | Platform overview |
| `/admin/users` | User management |
| `/admin/jobs` | Job moderation |
| `/admin/analytics` | Platform analytics |

Role routes are wrapped in `ProtectedRoute` with an explicit allowed-role array; the backend
enforces the same rules independently, so hiding a route is never the only protection.

---

## How matching works

```
score = (matched required skills / total required skills) × 100
```

- Required job skills are compared with the candidate's extracted skill set.
- Matching is case-insensitive, trimmed and de-duplicated, and uses the canonical skill catalog.
- Every required skill carries equal weight; extra candidate skills never inflate the score.
- A job with no required skills scores `0.0` and says so explicitly.
- Scores are stored per application and recomputed on resume changes, job edits and new applications.
- Each result exposes matched, missing, additional and suggested skills plus a plain-language explanation.

Implementation: `backend/src/main/java/com/hirelens/service/intelligence/SkillOverlapMatchingEngine.java`
(the `JobMatchingEngine` interface is the extension point for a future semantic engine).
The same formula is covered by unit tests in `SkillOverlapMatchingEngineTest`.

---

## Project structure

```
hirelens-ai/
├── backend/
│   ├── pom.xml
│   ├── .env.example
│   └── src/
│       ├── main/java/com/hirelens/
│       │   ├── config/        # Security, OpenAPI, dev seed initializer
│       │   ├── controller/    # Public, auth, candidate, recruiter, admin, skills
│       │   ├── dto/           # Request/response contracts
│       │   ├── entity/        # JPA entities and enums
│       │   ├── exception/     # Domain exceptions + global handler
│       │   ├── mapper/        # Entity → DTO mapping
│       │   ├── repository/    # Spring Data repositories and aggregates
│       │   ├── security/      # JWT filter, principal, current-user service
│       │   ├── service/       # Business logic
│       │   │   └── intelligence # Resume parsing + matching engine
│       │   └── util/          # Skill catalog, time-series helper
│       ├── main/resources/
│       │   ├── db/migration/  # V1 schema
│       │   └── db/seed/       # V900 development seed data
│       └── test/              # JUnit + Mockito tests
└── frontend/
    ├── package.json
    ├── .env.example
    └── src/
        ├── components/        # Layout, UI primitives, charts, guards
        ├── context/           # Auth context
        ├── lib/               # API client, types, formatters, storage
        ├── pages/             # public, candidate, recruiter, admin
        └── test/              # Vitest + Testing Library tests
```

---

## Prerequisites

- Java 21 (JDK)
- Maven 3.9+
- Node.js 20+ and npm 10+
- MySQL 8+ listening on port `3306` (the default JDBC URL points at `localhost:3306/hirelens`)

---

## Quick start

### 1. Create the database

Using an existing MySQL server, run as a privileged user:

```sql
CREATE DATABASE IF NOT EXISTS hirelens
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'hirelens'@'localhost' IDENTIFIED BY 'HireLens#2026';
CREATE USER IF NOT EXISTS 'hirelens'@'127.0.0.1' IDENTIFIED BY 'HireLens#2026';
GRANT ALL PRIVILEGES ON hirelens.* TO 'hirelens'@'localhost';
GRANT ALL PRIVILEGES ON hirelens.* TO 'hirelens'@'127.0.0.1';
FLUSH PRIVILEGES;
```

Flyway creates all 11 application tables plus `flyway_schema_history`, and the `dev` profile also
applies the development seed data, on first start. If your server uses a different port, set
`DB_URL` (see [Configuration](#configuration)).

> Prefer a throwaway database? Point `DB_URL` at any empty MySQL schema — the app only needs
> `CREATE`/`ALTER` rights for Flyway.

### 2. Run the backend

```bash
cd hirelens-ai/backend
mvn clean package -DskipTests
java -jar target/hirelens-backend-1.0.0.jar --spring.profiles.active=dev
```

The API starts on <http://localhost:8080>. The `dev` profile also applies the demo seed data.

> On paths containing non-ASCII characters (for example Japanese folder names), Windows can fail
> to resolve the thin classpath used by `mvn spring-boot:run`. Running the packaged jar avoids it.

### 3. Run the frontend

```bash
cd hirelens-ai/frontend
npm install
npm run dev
```

Open <http://localhost:5173>. Vite proxies `/api` to `http://127.0.0.1:8080`.

### 4. Sign in

Use a demo account from [Demo accounts](#demo-accounts), or register a new candidate/recruiter.

### Production build

```bash
cd hirelens-ai/frontend
npm run build      # type-check + bundle into dist/
npm run preview
```

```bash
cd hirelens-ai/backend
mvn clean package  # runs the test suite and builds the jar
java -jar target/hirelens-backend-1.0.0.jar \
  --spring.profiles.active=prod \
  --spring.flyway.locations=classpath:db/migration
```

Never enable the `dev` profile in production: it loads demo users, jobs and applications.

---

## Configuration

### Backend environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `SERVER_PORT` | `8080` | HTTP port |
| `DB_URL` | `jdbc:mysql://localhost:3306/hirelens?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC&createDatabaseIfNotExist=true` | JDBC URL |
| `DB_USERNAME` | `hirelens` | Database user |
| `DB_PASSWORD` | `HireLens#2026` | Database password |
| `DB_POOL_SIZE` | `10` | Hikari pool size |
| `JWT_SECRET` | development value | HS256 signing secret, **min 32 bytes**; replace in production |
| `JWT_EXPIRATION_MS` | `86400000` | Token lifetime (24 h) |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173` | Comma-separated allowed origins |
| `APP_UPLOAD_DIR` | `./uploads` | Resume/photo storage directory |
| `APP_MAX_RESUME_BYTES` | `5242880` | Max resume size (5 MB) |
| `APP_MAX_IMAGE_BYTES` | `2097152` | Max profile photo size (2 MB) |

Copy `backend/.env.example` to `backend/.env` for local reference (the file is git-ignored;
Spring Boot does not read `.env` automatically — export the variables or use your IDE run config).

### Frontend environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | empty | API base URL; empty uses the Vite `/api` proxy |

---

## Demo accounts

Created only by the `dev` profile (`V900__seed_dev_data.sql` plus a startup seeding component).
All demo passwords are `HireLens@2026`.

| Role | Email | Notes |
| --- | --- | --- |
| Admin | `admin@hirelens.dev` | Platform administration |
| Recruiter | `recruiter@hirelens.dev` | Northstar Labs, owns seeded jobs |
| Recruiter | `meera@hirelens.dev` | Second recruiter |
| Candidate | `candidate@hirelens.dev` | Seeded skills and primary resume |
| Candidate | `rohan@hirelens.dev` | Second candidate |

Demo data includes 3 companies, 8 jobs (7 open), 6 applications and startup-computed match
results. Demo resumes are `.txt` fixtures used only for seeding; uploads through the API are
restricted to real PDF/DOCX files (the text fixtures can still be re-analysed).

> **Important:** these companies, jobs and applications are fictional sample records, not live
> openings. The numbers on every dashboard are real database queries over whatever data exists —
> in the development profile that data is the seed set. Run with the `prod` profile for an empty
> database, and treat any listing shown here as sample content.

See [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md) for the current test results, verification
log, exact commands and known limitations.

---

## API documentation

Swagger UI: <http://localhost:8080/swagger-ui.html>
OpenAPI JSON: <http://localhost:8080/v3/api-docs>
Health: <http://localhost:8080/actuator/health>

### Endpoint map

| Base path | Access | Highlights |
| --- | --- | --- |
| `/api/public` | Public | `GET /stats`, `GET /jobs`, `GET /jobs/{id}` |
| `/api/auth` | Public | `POST /register/candidate`, `POST /register/recruiter`, `POST /login`, `GET /me` |
| `/api/skills` | Authenticated | `GET` curated skill catalog |
| `/api/candidate/profile` | Candidate | `GET`/`PUT`, `POST`/`GET /photo` |
| `/api/candidate/resumes` | Candidate, owner | `GET`, `POST` upload, `GET /{id}`, `POST /{id}/reanalyze`, `PUT /{id}/primary`, `DELETE /{id}`, `GET /{id}/download` |
| `/api/candidate/jobs` | Candidate | `GET` with match scores, `GET /{id}` |
| `/api/candidate/applications` | Candidate, owner | `POST`, `GET`, `GET /{id}`, `PATCH /{id}/withdraw` |
| `/api/candidate/dashboard` | Candidate | `GET` |
| `/api/candidate/skill-gap` | Candidate | `GET` |
| `/api/recruiter/profile` | Recruiter | `GET`/`PUT` company + recruiter profile |
| `/api/recruiter/jobs` | Recruiter, owner | `GET`, `POST`, `GET /{id}`, `PUT /{id}`, `PATCH /{id}/status`, `DELETE /{id}`, `GET /{id}/applicants`, `GET /{id}/rankings` |
| `/api/recruiter/applications/{id}` | Recruiter, owner | `GET`, `PATCH /status` |
| `/api/recruiter/resumes/{id}/download` | Recruiter with access | `GET` |
| `/api/recruiter/candidates/{id}/photo` | Recruiter with access | `GET` |
| `/api/recruiter/dashboard` | Recruiter | `GET` |
| `/api/recruiter/analytics` | Recruiter | `GET` |
| `/api/admin/dashboard` | Admin | `GET` |
| `/api/admin/analytics` | Admin | `GET` |
| `/api/admin/users` | Admin | `GET` search/filter, `PATCH /{id}/status` |
| `/api/admin/jobs` | Admin | `GET`, `PATCH /{id}/status` |

Send the token as `Authorization: Bearer <token>`. Validation failures return `fieldErrors`
keyed by field name; the frontend renders them inline.

---

## Tests

### Backend

```bash
cd hirelens-ai/backend
mvn test
```

Covered areas:
- `SkillOverlapMatchingEngineTest` — exact formula, full/zero overlap, dedupe, case handling, empty requirements.
- `SkillCatalogTest` — alias resolution, extraction, token boundaries, catalog completeness.
- `JwtServiceTest` — issue/parse, wrong-user rejection, expiry, malformed tokens, short-secret refusal.
- `AuthServiceTest` — candidate/recruiter registration, duplicate email, login delegation, failure propagation.
- `ResumeInsightsParserTest` — skills/education/experience extraction and years detection.
- `PlainTextResumeTextExtractorTest` — text fixture support, UTF-8 decoding, empty-file rejection.

Tests use an H2 PostgreSQL-mode profile with Flyway disabled and `ddl-auto=create-drop`
(`src/test/resources/application-test.properties`).

### Frontend

```bash
cd hirelens-ai/frontend
npm run test:run   # CI (single run)
npm run test       # watch mode
```

Covered areas: formatting and score tones, API error extraction, session storage, and the
`JobCard` match/applied rendering.

### Type-check and build

```bash
cd hirelens-ai/frontend
npm run typecheck
npm run build
```

---

## Security notes

- Passwords are hashed with BCrypt; password material is never logged or returned.
- JWT is stateless, signed with HS256 and a secret that must be at least 32 bytes.
- The backend enforces role checks **and** ownership checks on every candidate/recruiter resource
  (resumes, applications, jobs, downloads, photos).
- Admin safeguards: an admin cannot deactivate themselves or the last active admin.
- Uploads are validated by extension, declared content type and magic bytes; size limits apply;
  files are stored outside the database and streamed through authorized endpoints.
- CORS is an explicit allow-list; `spring.jpa.open-in-view` is disabled.
- Validation errors are normalized; the global handler avoids leaking stack traces.
- Candidate decisions stay human: scores are advisory, and nothing rejects an application automatically.

---

## Known limitations

- Matching is lexical skill overlap, not semantic understanding. Synonyms outside the curated
  catalog are treated as different skills. The `JobMatchingEngine` interface is ready for a
  semantic implementation.
- Resume extraction targets English-language PDFs and DOCX files; scanned/image-only PDFs need OCR,
  which is not included.
- Skill catalog is deliberately curated and finite (`SkillCatalog`); new skills require a code change.
- No email delivery, password reset, refresh tokens or multi-factor auth yet.
- File storage is local disk (`APP_UPLOAD_DIR`), not object storage.
- Demo seed resumes are `.txt` fixtures because production uploads only accept PDF/DOCX.

---

## Troubleshooting

**`Cannot reach the HireLens API`** — the backend is not running or the proxy target is wrong.
Check <http://localhost:8080/actuator/health> and the Vite terminal.

**`Connection refused` on startup** — MySQL is not reachable on the configured port. Verify
`DB_URL`, the server is running on `3306`, and the `hirelens` database exists.

**Flyway validation error** — the schema was changed outside Flyway. Use a fresh database or add a
new migration; never edit an applied migration.

**`mvn spring-boot:run` fails with `ClassNotFoundException`** — run the packaged jar instead
(see [Run the backend](#2-run-the-backend)).

**Uploads rejected** — only PDF and DOCX are accepted, up to `APP_MAX_RESUME_BYTES`. Verify the
file is a real document, not a renamed file.
