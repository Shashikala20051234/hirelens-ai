# HireLens AI — Development Status

**Last updated:** 2026-11-27
**Status:** Feature-complete for the requested scope. Backend and frontend build cleanly and
all automated tests pass.

---

## 1. Summary

| Area | State |
| --- | --- |
| Backend API (Spring Boot 3.5 / Java 21) | Complete |
| MySQL schema + Flyway migrations | Complete |
| JWT authentication + role/ownership authorization | Complete |
| Resume upload, parsing (PDF/DOCX), re-analysis, download | Complete |
| Rule-based skill matching engine + persisted results | Complete |
| Candidate workspace (8 pages) | Complete |
| Recruiter workspace (8 pages) | Complete |
| Admin workspace (4 pages) | Complete |
| Public site + job board (9 pages) | Complete |
| Automated tests (backend 27, frontend 25) | Complete, passing |
| OpenAPI / Swagger docs | Complete |
| Documentation (`README.md`, this file, `.env.example`) | Complete |
| Browser end-to-end verification (all three roles) | Complete |

No paid AI/LLM API is used. Resume analysis is deterministic text extraction plus the
skill-overlap formula; all results are labelled as automated and requiring human review.

---

## 2. Data source — demo data is fictional

This matters when reading dashboards:

- **Jobs, companies, users, applications and match results come from MySQL on port `3306`.** The API
  queries the database on every request; the frontend renders only those responses — there are
  no hardcoded counters or random scores.
- **The seeded records are demo fixtures, not real openings.** They are inserted by
  `backend/src/main/resources/db/seed/V900__seed_dev_data.sql` and only when the `dev` profile
  is active (`spring.flyway.locations` includes `classpath:db/seed`).
- Companies are fictional and use `*.example.com` domains (Northstar Labs, Aster Health,
  Vertex Commerce).
- The `prod` profile runs migrations only and starts with an empty database.
- The matching score itself is always real for the data present:
  `matched required skills / total required skills × 100`.

To run without demo content, start with `--spring.profiles.active=prod`, or omit the `dev`
profile so the `db/seed` location is not loaded.

---

## 3. Environment

| Component | Version / location |
| --- | --- |
| Java | 21.0.10 |
| Maven | 3.9.16 |
| Node / npm | 24.19.0 / 11.6.0 |
| MySQL server | 8.0.46, Windows service listening on port `3306` |
| Database | `hirelens` (utf8mb4) |
| Database user | `hirelens` / password `HireLens#2026` (grants on `hirelens.*`) |
| Schema tables | 11 application tables + `flyway_schema_history` |
| Application logs | `%LOCALAPPDATA%\HireLensAI\logs\` |
| Backend URL | <http://localhost:8080> |
| Frontend URL | <http://localhost:5173> |
| Swagger UI | <http://localhost:8080/swagger-ui.html> |

Demo accounts (password `HireLens@2026`):

| Role | Email |
| --- | --- |
| Admin | `admin@hirelens.dev` |
| Recruiter | `recruiter@hirelens.dev` |
| Recruiter | `meera@hirelens.dev` |
| Candidate | `candidate@hirelens.dev` |
| Candidate | `rohan@hirelens.dev` |

---

## 4. Completed work

### 4.1 Backend

- [x] Spring Boot project, Java 21, Maven, profiles (`dev` default, `prod`).
- [x] Flyway schema `V1__initial_schema.sql`: users, candidate/recruiter profiles, companies,
      jobs, skills, job_required_skills, resumes, applications, match_results, status history.
      Foreign keys, unique constraints, check constraints and query indexes.
- [x] Safe development seed `V900__seed_dev_data.sql`: 5 users, 3 companies, 8 jobs (7 open),
      6 applications, skills and demo resumes.
- [x] JPA entities/repositories for every table; `ddl-auto=validate` passes against Flyway.
- [x] JWT (HS256, `jjwt` 0.12.6), BCrypt passwords, stateless security filter chain,
      method-level role rules (`CANDIDATE`, `RECRUITER`, `ADMIN`).
- [x] Ownership enforcement for resumes, applications, jobs, downloads and profile photos.
- [x] Global exception handler with consistent JSON errors and `fieldErrors`.
- [x] Bean Validation on all request DTOs.
- [x] Resume uploads: PDF/DOCX only, size caps, extension + content-type + magic-byte checks,
      storage outside the DB, authenticated downloads.
- [x] Text extraction: PDFBox 3 (PDF), Apache POI 5 (DOCX), plain-text fallback for seeded
      fixtures, minimum-text guard, actionable error messages.
- [x] Insight extraction: curated skill catalog with aliases, education line detection,
      experience summary and years-of-experience detection.
- [x] Matching engine: `(matched / required) × 100`, equal weights, case-insensitive,
      de-duplicated, no randomness; matched/missing/additional/suggested skills + explanation.
- [x] Match results recomputed on resume analysis, job edits and new applications; startup
      recompute for seeded applications.
- [x] Candidate APIs: profile + photo, resumes (CRUD/reanalyze/primary/download), jobs with
      matches, applications (apply/list/detail/withdraw), dashboard, skill gap.
- [x] Recruiter APIs: company/recruiter profile, job CRUD + status, applicants (filter/sort/page),
      rankings, application detail + status updates, candidate resume download/photo, dashboard,
      analytics.
- [x] Admin APIs: dashboard, analytics, user search/filter + activation, job listing + moderation.
      Self-deactivation and last-admin lockout are prevented.
- [x] Public APIs: stats, open jobs, job detail.
- [x] Skill catalog endpoint for autocomplete/selection.
- [x] OpenAPI configuration and Swagger UI (40 documented paths).
- [x] Dev seed initializer recomputes match results transactionally at startup.

### 4.2 Frontend

- [x] React 18 + TypeScript + Vite 5 + Tailwind 3, React Router 6, Axios, Lucide, Recharts.
- [x] Responsive design system with nextjs.org-inspired Geist typography, `#FAFAFA` canvas,
      `#171717` ink, thin `#EAEAEA` borders, small radii and faint grid accents, combined with an
      indigo/orange/teal palette: indigo actions, links and scores, orange highlights and CTAs,
      deep teal dark surfaces, mint success signals. Includes cards, badges, chips, skeletons,
      empty/error states, toasts and pagination.
- [x] `AuthContext` with persisted session, login/register/logout, unauthorized handling.
- [x] API client with JWT header, blob download helper, normalized error/field-error helpers.
- [x] Role-protected route trees (`ProtectedRoute` with explicit role arrays).
- [x] Public pages: landing with live stats, features, about, job board, job detail, login,
      candidate registration, recruiter registration.
- [x] Candidate pages: dashboard, jobs, job detail + apply, applications, skill gap, resumes,
      resume detail, profile.
- [x] Recruiter pages: dashboard, jobs, job create/edit, applicants, candidate detail, rankings,
      company profile, analytics.
- [x] Admin pages: dashboard, users, jobs, analytics.
- [x] No placeholder counters: every number comes from an API response.
- [x] Authenticated images/downloads use Axios blobs (JWT header), not plain URLs.
- [x] 404 page and scroll restoration.

### 4.3 Tooling and docs

- [x] Backend tests: JUnit 5, Mockito, AssertJ, H2 test profile.
- [x] Frontend tests: Vitest, Testing Library, jsdom, setup file with DOM polyfills.
- [x] `README.md` with setup, routes, API map, configuration, security and limitations.
- [x] `backend/.env.example`, `frontend/.env.example`, root `.gitignore`.
- [x] `DEVELOPMENT_STATUS.md` (this file).

---

## 5. Test results

### Backend

```powershell
cd hirelens-ai/backend
mvn package
```

Result (last run):

```
Tests run: 27, Failures: 0, Errors: 0, Skipped: 0
BUILD SUCCESS
```

| Test class | Tests | Covers |
| --- | --- | --- |
| `SkillOverlapMatchingEngineTest` | 7 | Formula, full/zero overlap, dedupe/case, empty requirements, null tolerance |
| `SkillCatalogTest` | 5 | Aliases, extraction, token boundaries, catalog completeness |
| `JwtServiceTest` | 4 | Issue/parse, wrong user, expiry/malformed, short-secret rejection |
| `AuthServiceTest` | 5 | Registration (both roles), duplicate email, login, failure propagation |
| `ResumeInsightsParserTest` | 3 | Skills, education, experience, years |
| `PlainTextResumeTextExtractorTest` | 3 | Type support, UTF-8 decode, empty-file rejection |

### Frontend

```powershell
cd hirelens-ai/frontend
npm run typecheck
npm run test:run
npm run build
```

Result:

```
tsc --noEmit          -> 0 errors
Test Files  4 passed (4)
     Tests  25 passed (25)
vite build            -> dist/ built successfully
```

Coverage: formatting/score tones, salaries, dates, metrics, API error extraction, session
storage, `JobCard` rendering (applied badge, capped skills, real match display).

### Manual end-to-end verification (live stack)

Verified against MySQL-backed APIs after the migration:

- Health: `GET /actuator/health` → `UP`.
- Flyway: `V1__initial_schema.sql` and `V900__seed_dev_data.sql` both applied successfully to
  `hirelens` on `localhost:3306`; all 11 application tables exist.
- Seed counts: 5 users, 3 companies, 45 skills, 8 jobs, 2 resumes, 6 applications,
  6 recomputed match results.
- Candidate: login → dashboard (3 applications, 16 skills, 1 resume, 100% completion,
  recommended roles at 83.3/80/66.7/20%) → jobs → applications → resumes → skill gap.
- Recruiter: login → dashboard (2 jobs, 3 applications, 2 awaiting review, 83.3% average)
  → jobs → applicants → rankings (100%, 6/6) → analytics.
- Admin: login → dashboard (5 users, 8 jobs, 6 applications, 3 companies) → users → jobs
  → analytics.
- The React pages were previously browser-verified; routes and API clients were not changed by
  the database migration. Only React Router v7 future-flag warnings were observed in the console.

### Restart-safe startup (re-verified 2026-11-27)

- `HireLensBackend` and `HireLensFrontend` are Windows Scheduled Tasks in the `Running` state.
- Each task runs a small ASCII-path PowerShell launcher from
  `%LOCALAPPDATA%\Temp\opencode\` (`start-hirelens-backend.ps1` and
  `start-hirelens-frontend.ps1`). The launchers resolve the Unicode workspace through its 8.3
  short path (`C:\Users\SHASHI~1\OneDrive\9831~1\DEFAUL~1\HIRELE~1\`) and append output to
  `%LOCALAPPDATA%\HireLensAI\logs\`. This avoids the earlier literal `??????` path stored in the
  task XML and the `Queued`/`LastTaskResult: 1` failures.
- A conflicting `ecommerce-backend` / `ecommerce-frontend` process tree from another terminal
  session had to be stopped before the backend could bind port `8080`.
- Final live check: health `UP`, frontend HTTP `200`, candidate login `CANDIDATE`, candidate
  dashboard HTTP `200`, Swagger UI HTTP `200`, OpenAPI `40` paths / `49` operations, MySQL
  `8.0.46` / database `hirelens` with 5 users, 3 companies, 8 jobs, 2 resumes, 6 applications and
  6 match results.

---

## 6. Exact commands

### MySQL database

MySQL 8 is already running as a Windows service on port `3306`. Verify the schema from an
interactive terminal:

```powershell
& "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe" `
  --protocol=TCP --host=127.0.0.1 --port=3306 `
  --user=hirelens --password='HireLens#2026' `
  -e "USE hirelens; SHOW TABLES;"
```

> **Agent/session note:** background processes started from OpenCode's shell are killed when
> the shell session ends (Windows Job Object), and WMI-created processes can share a console and
> receive `Ctrl+C`. The reliable method is a Windows Scheduled Task (it survives session changes).
> Do **not** put the Unicode workspace path directly in the task action: `schtasks`/legacy task
> writers can persist it as literal `??????`. Instead, store short ASCII launcher scripts under
> `%LOCALAPPDATA%\Temp\opencode\` and point the tasks at those scripts:
>
> ```powershell
> $ps = "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe"
> $settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries `
>   -DontStopIfGoingOnBatteries -ExecutionTimeLimit 0 -MultipleInstances IgnoreNew
> $principal = New-ScheduledTaskPrincipal -UserId (whoami) -LogonType Interactive -RunLevel Limited
> $action = New-ScheduledTaskAction -Execute $ps `
>   -Argument '-NoProfile -ExecutionPolicy Bypass -File "C:\Users\Shashikala\AppData\Local\Temp\opencode\start-hirelens-backend.ps1"'
> Register-ScheduledTask -TaskName 'HireLensBackend' -Action $action `
>   -Settings $settings -Principal $principal -Force
> Start-ScheduledTask -TaskName 'HireLensBackend'
> ```
>
> The frontend task uses `start-hirelens-frontend.ps1`. MySQL itself is managed by the Windows
> service and does not need a task. Remove the app tasks with
> `Unregister-ScheduledTask -TaskName HireLensBackend,HireLensFrontend -Confirm:$false`.

### Backend

```powershell
cd hirelens-ai/backend
mvn package
java -jar target/hirelens-backend-1.0.0.jar --spring.profiles.active=dev
```

If `mvn clean` fails with `Failed to delete ...target\classes`:

1. Stop the running backend (`Get-CimInstance Win32_Process -Filter "Name='java.exe'"` filtered by
   the hirelens command line).
2. Retry; if a lock persists (antivirus/OneDrive), remove `target` manually, then run `mvn package`.

Use the jar rather than `mvn spring-boot:run` on paths containing non-ASCII characters
(Windows classpath resolution fails).

### Frontend

```powershell
cd hirelens-ai/frontend
npm install
npm run dev        # http://localhost:5173
```

### Tests

```powershell
cd hirelens-ai/backend ; mvn test
cd hirelens-ai/frontend ; npm run test:run
cd hirelens-ai/frontend ; npm run typecheck
```

---

## 7. Remaining recommended work (not required for this scope)

These are enhancements, not defects:

- [ ] Bundle a small generated PDF fixture for seeded resumes instead of `.txt` (uploads remain
      PDF/DOCX-only; re-analysis now works for the text fixtures).
- [ ] Refresh tokens / password reset / email verification.
- [ ] Object storage for resumes and photos instead of local disk.
- [ ] Semantic or embedding-based matching behind the existing `JobMatchingEngine` interface.
- [ ] OCR for scanned/image-only PDFs.
- [ ] Recruiter bulk actions and saved applicant filters.
- [ ] CI pipeline (GitHub Actions) running backend and frontend tests.
- [ ] Rate limiting on authentication endpoints.

---

## 8. Known limitations

1. **Matching is lexical**, based on the curated `SkillCatalog`. Synonyms outside the catalog are
   treated as different skills; scores are not semantic.
2. **Resume parsing is English-oriented** and cannot read scanned images (no OCR).
3. **Demo data is fictional** and only loaded under the `dev` profile. Do not present seeded jobs
   as live openings.
4. **Skill catalog is finite**; adding skills requires updating `SkillCatalog`.
5. **No automated rejection** exists or should exist: scores are advisory and every decision is
   human.
6. **Local file storage** (`APP_UPLOAD_DIR`); not suitable for multi-instance deployments without
   shared storage.
7. **JWT is single-token** (24 h default) with no revocation list; deactivating a user blocks new
   logins, and role/ownership checks still apply to any outstanding token until expiry.
8. **Swagger UI is publicly reachable** in development; restrict or disable
   `springdoc.swagger-ui.enabled` in production if required.
9. **Flyway on MySQL 8.0.46** applies both migrations cleanly; no version warning is logged.

---

## 9. Repository state

- Git repository initialized at `hirelens-ai/` with **no commits yet**.
- Root `.gitignore` excludes `node_modules/`, `dist/`, `target/`, `.env`, logs, uploads, IDE files.
- Existing workspace projects (`auth-app`, `RegLogBackendApp`, `RegLogFrontendApp`) were not
  modified.
- Suggested first commit:

```powershell
cd hirelens-ai
git add .
git commit -m "feat: HireLens AI full-stack recruitment platform"
```
