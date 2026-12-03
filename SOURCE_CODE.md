# HireLens AI - Complete Source Code

> Generated from the live project. Every source file in the hirelens-ai folder is reproduced
> below verbatim with its relative path as the heading. Use the table of contents to jump.
> For architecture, schema, API, and configuration details see APPLICATION_GUIDE.md.

**Files:** 168

## Table of contents

001. [.gitignore](#s001)
002. [APPLICATION_GUIDE.md](#s002)
003. [DEVELOPMENT_STATUS.md](#s003)
004. [backend/.env.example](#s004)
005. [backend/.gitignore](#s005)
006. [backend/pom.xml](#s006)
007. [backend/src/main/java/com/hirelens/config/DevSeedInitializer.java](#s007)
008. [backend/src/main/java/com/hirelens/config/OpenApiConfig.java](#s008)
009. [backend/src/main/java/com/hirelens/config/SecurityConfig.java](#s009)
010. [backend/src/main/java/com/hirelens/controller/AdminController.java](#s010)
011. [backend/src/main/java/com/hirelens/controller/AuthController.java](#s011)
012. [backend/src/main/java/com/hirelens/controller/CandidateApplicationController.java](#s012)
013. [backend/src/main/java/com/hirelens/controller/CandidateProfileController.java](#s013)
014. [backend/src/main/java/com/hirelens/controller/PublicController.java](#s014)
015. [backend/src/main/java/com/hirelens/controller/RecruiterController.java](#s015)
016. [backend/src/main/java/com/hirelens/controller/SkillController.java](#s016)
017. [backend/src/main/java/com/hirelens/dto/ApplicationDtos.java](#s017)
018. [backend/src/main/java/com/hirelens/dto/AuthDtos.java](#s018)
019. [backend/src/main/java/com/hirelens/dto/DashboardDtos.java](#s019)
020. [backend/src/main/java/com/hirelens/dto/JobDtos.java](#s020)
021. [backend/src/main/java/com/hirelens/dto/PageResponse.java](#s021)
022. [backend/src/main/java/com/hirelens/dto/ProfileDtos.java](#s022)
023. [backend/src/main/java/com/hirelens/dto/ResumeDtos.java](#s023)
024. [backend/src/main/java/com/hirelens/dto/SkillDtos.java](#s024)
025. [backend/src/main/java/com/hirelens/entity/AnalysisStatus.java](#s025)
026. [backend/src/main/java/com/hirelens/entity/Application.java](#s026)
027. [backend/src/main/java/com/hirelens/entity/ApplicationStatus.java](#s027)
028. [backend/src/main/java/com/hirelens/entity/AuditableEntity.java](#s028)
029. [backend/src/main/java/com/hirelens/entity/CandidateProfile.java](#s029)
030. [backend/src/main/java/com/hirelens/entity/Company.java](#s030)
031. [backend/src/main/java/com/hirelens/entity/EmploymentType.java](#s031)
032. [backend/src/main/java/com/hirelens/entity/Job.java](#s032)
033. [backend/src/main/java/com/hirelens/entity/JobStatus.java](#s033)
034. [backend/src/main/java/com/hirelens/entity/MatchResult.java](#s034)
035. [backend/src/main/java/com/hirelens/entity/RecruiterProfile.java](#s035)
036. [backend/src/main/java/com/hirelens/entity/Resume.java](#s036)
037. [backend/src/main/java/com/hirelens/entity/Role.java](#s037)
038. [backend/src/main/java/com/hirelens/entity/Skill.java](#s038)
039. [backend/src/main/java/com/hirelens/entity/User.java](#s039)
040. [backend/src/main/java/com/hirelens/entity/WorkMode.java](#s040)
041. [backend/src/main/java/com/hirelens/exception/ApiError.java](#s041)
042. [backend/src/main/java/com/hirelens/exception/BadRequestException.java](#s042)
043. [backend/src/main/java/com/hirelens/exception/ConflictException.java](#s043)
044. [backend/src/main/java/com/hirelens/exception/ForbiddenException.java](#s044)
045. [backend/src/main/java/com/hirelens/exception/GlobalExceptionHandler.java](#s045)
046. [backend/src/main/java/com/hirelens/exception/ResourceNotFoundException.java](#s046)
047. [backend/src/main/java/com/hirelens/exception/UnauthorizedException.java](#s047)
048. [backend/src/main/java/com/hirelens/HireLensApplication.java](#s048)
049. [backend/src/main/java/com/hirelens/mapper/ApplicationMapper.java](#s049)
050. [backend/src/main/java/com/hirelens/mapper/JobMapper.java](#s050)
051. [backend/src/main/java/com/hirelens/mapper/ProfileMapper.java](#s051)
052. [backend/src/main/java/com/hirelens/mapper/ResumeMapper.java](#s052)
053. [backend/src/main/java/com/hirelens/mapper/SkillMapper.java](#s053)
054. [backend/src/main/java/com/hirelens/repository/ApplicationRepository.java](#s054)
055. [backend/src/main/java/com/hirelens/repository/CandidateProfileRepository.java](#s055)
056. [backend/src/main/java/com/hirelens/repository/CompanyRepository.java](#s056)
057. [backend/src/main/java/com/hirelens/repository/JobRepository.java](#s057)
058. [backend/src/main/java/com/hirelens/repository/MatchResultRepository.java](#s058)
059. [backend/src/main/java/com/hirelens/repository/RecruiterProfileRepository.java](#s059)
060. [backend/src/main/java/com/hirelens/repository/ResumeRepository.java](#s060)
061. [backend/src/main/java/com/hirelens/repository/SkillRepository.java](#s061)
062. [backend/src/main/java/com/hirelens/repository/UserRepository.java](#s062)
063. [backend/src/main/java/com/hirelens/security/CurrentUserService.java](#s063)
064. [backend/src/main/java/com/hirelens/security/CustomUserDetailsService.java](#s064)
065. [backend/src/main/java/com/hirelens/security/JwtAuthenticationFilter.java](#s065)
066. [backend/src/main/java/com/hirelens/security/JwtService.java](#s066)
067. [backend/src/main/java/com/hirelens/security/RestAccessDeniedHandler.java](#s067)
068. [backend/src/main/java/com/hirelens/security/RestAuthenticationEntryPoint.java](#s068)
069. [backend/src/main/java/com/hirelens/security/UserPrincipal.java](#s069)
070. [backend/src/main/java/com/hirelens/service/AdminService.java](#s070)
071. [backend/src/main/java/com/hirelens/service/AuthService.java](#s071)
072. [backend/src/main/java/com/hirelens/service/CandidateDashboardService.java](#s072)
073. [backend/src/main/java/com/hirelens/service/CandidateJobService.java](#s073)
074. [backend/src/main/java/com/hirelens/service/FileStorageService.java](#s074)
075. [backend/src/main/java/com/hirelens/service/intelligence/DocxResumeTextExtractor.java](#s075)
076. [backend/src/main/java/com/hirelens/service/intelligence/JobMatchingEngine.java](#s076)
077. [backend/src/main/java/com/hirelens/service/intelligence/MatchAnalysis.java](#s077)
078. [backend/src/main/java/com/hirelens/service/intelligence/PdfResumeTextExtractor.java](#s078)
079. [backend/src/main/java/com/hirelens/service/intelligence/PlainTextResumeTextExtractor.java](#s079)
080. [backend/src/main/java/com/hirelens/service/intelligence/ResumeInsights.java](#s080)
081. [backend/src/main/java/com/hirelens/service/intelligence/ResumeInsightsParser.java](#s081)
082. [backend/src/main/java/com/hirelens/service/intelligence/ResumeTextExtractionService.java](#s082)
083. [backend/src/main/java/com/hirelens/service/intelligence/ResumeTextExtractor.java](#s083)
084. [backend/src/main/java/com/hirelens/service/intelligence/SkillOverlapMatchingEngine.java](#s084)
085. [backend/src/main/java/com/hirelens/service/JobService.java](#s085)
086. [backend/src/main/java/com/hirelens/service/MatchService.java](#s086)
087. [backend/src/main/java/com/hirelens/service/ProfileService.java](#s087)
088. [backend/src/main/java/com/hirelens/service/PublicJobService.java](#s088)
089. [backend/src/main/java/com/hirelens/service/RecruiterDashboardService.java](#s089)
090. [backend/src/main/java/com/hirelens/service/ResumeService.java](#s090)
091. [backend/src/main/java/com/hirelens/util/SkillCatalog.java](#s091)
092. [backend/src/main/java/com/hirelens/util/TimeSeriesUtil.java](#s092)
093. [backend/src/main/resources/application.properties](#s093)
094. [backend/src/main/resources/application-dev.properties](#s094)
095. [backend/src/main/resources/db/migration/V1__initial_schema.sql](#s095)
096. [backend/src/main/resources/db/seed/V900__seed_dev_data.sql](#s096)
097. [backend/src/main/resources/seed/ananya-rao-resume.txt](#s097)
098. [backend/src/main/resources/seed/rohan-iyer-resume.txt](#s098)
099. [backend/src/test/java/com/hirelens/security/JwtServiceTest.java](#s099)
100. [backend/src/test/java/com/hirelens/service/AuthServiceTest.java](#s100)
101. [backend/src/test/java/com/hirelens/service/intelligence/PlainTextResumeTextExtractorTest.java](#s101)
102. [backend/src/test/java/com/hirelens/service/intelligence/ResumeInsightsParserTest.java](#s102)
103. [backend/src/test/java/com/hirelens/service/intelligence/SkillOverlapMatchingEngineTest.java](#s103)
104. [backend/src/test/java/com/hirelens/util/SkillCatalogTest.java](#s104)
105. [backend/src/test/resources/application-test.properties](#s105)
106. [frontend/.env.example](#s106)
107. [frontend/index.html](#s107)
108. [frontend/package.json](#s108)
109. [frontend/package-lock.json](#s109)
110. [frontend/postcss.config.js](#s110)
111. [frontend/public/favicon.svg](#s111)
112. [frontend/src/App.tsx](#s112)
113. [frontend/src/components/AuthedImage.tsx](#s113)
114. [frontend/src/components/AuthShell.tsx](#s114)
115. [frontend/src/components/Brand.tsx](#s115)
116. [frontend/src/components/charts.tsx](#s116)
117. [frontend/src/components/DashboardLayout.tsx](#s117)
118. [frontend/src/components/JobCard.tsx](#s118)
119. [frontend/src/components/ProtectedRoute.tsx](#s119)
120. [frontend/src/components/PublicLayout.tsx](#s120)
121. [frontend/src/components/Toast.tsx](#s121)
122. [frontend/src/components/ui.tsx](#s122)
123. [frontend/src/context/AuthContext.tsx](#s123)
124. [frontend/src/index.css](#s124)
125. [frontend/src/lib/api.ts](#s125)
126. [frontend/src/lib/format.ts](#s126)
127. [frontend/src/lib/options.ts](#s127)
128. [frontend/src/lib/storage.ts](#s128)
129. [frontend/src/lib/types.ts](#s129)
130. [frontend/src/main.tsx](#s130)
131. [frontend/src/pages/admin/Analytics.tsx](#s131)
132. [frontend/src/pages/admin/Dashboard.tsx](#s132)
133. [frontend/src/pages/admin/Jobs.tsx](#s133)
134. [frontend/src/pages/admin/Users.tsx](#s134)
135. [frontend/src/pages/candidate/Applications.tsx](#s135)
136. [frontend/src/pages/candidate/Dashboard.tsx](#s136)
137. [frontend/src/pages/candidate/JobDetail.tsx](#s137)
138. [frontend/src/pages/candidate/Jobs.tsx](#s138)
139. [frontend/src/pages/candidate/Profile.tsx](#s139)
140. [frontend/src/pages/candidate/ResumeDetail.tsx](#s140)
141. [frontend/src/pages/candidate/Resumes.tsx](#s141)
142. [frontend/src/pages/candidate/SkillGap.tsx](#s142)
143. [frontend/src/pages/NotFound.tsx](#s143)
144. [frontend/src/pages/public/About.tsx](#s144)
145. [frontend/src/pages/public/Features.tsx](#s145)
146. [frontend/src/pages/public/Landing.tsx](#s146)
147. [frontend/src/pages/public/Login.tsx](#s147)
148. [frontend/src/pages/public/PublicJobDetail.tsx](#s148)
149. [frontend/src/pages/public/PublicJobs.tsx](#s149)
150. [frontend/src/pages/public/RegisterCandidate.tsx](#s150)
151. [frontend/src/pages/public/RegisterRecruiter.tsx](#s151)
152. [frontend/src/pages/recruiter/Analytics.tsx](#s152)
153. [frontend/src/pages/recruiter/Applicants.tsx](#s153)
154. [frontend/src/pages/recruiter/CandidateDetail.tsx](#s154)
155. [frontend/src/pages/recruiter/CompanyProfile.tsx](#s155)
156. [frontend/src/pages/recruiter/Dashboard.tsx](#s156)
157. [frontend/src/pages/recruiter/JobForm.tsx](#s157)
158. [frontend/src/pages/recruiter/Jobs.tsx](#s158)
159. [frontend/src/pages/recruiter/Rankings.tsx](#s159)
160. [frontend/src/test/api.test.ts](#s160)
161. [frontend/src/test/format.test.ts](#s161)
162. [frontend/src/test/JobCard.test.tsx](#s162)
163. [frontend/src/test/setup.ts](#s163)
164. [frontend/src/test/storage.test.ts](#s164)
165. [frontend/tailwind.config.js](#s165)
166. [frontend/tsconfig.json](#s166)
167. [frontend/vite.config.ts](#s167)
168. [README.md](#s168)

---

<a id="s001"></a>
## 001 - `.gitignore`

````gitignore
# Dependencies and build output
node_modules/
dist/
target/

# Local environment and secrets
.env
.env.local
.env.*.local

# Logs
*.log

# Editor and OS files
.idea/
.vscode/
*.iml
.DS_Store
Thumbs.db

# Local uploads (resumes and profile photos)
backend/uploads/
frontend/uploads/

# Test output
coverage/
````

---

<a id="s002"></a>
## 002 - `APPLICATION_GUIDE.md`

````markdown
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
````

---

<a id="s003"></a>
## 003 - `DEVELOPMENT_STATUS.md`

````markdown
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
````

---

<a id="s004"></a>
## 004 - `backend/.env.example`

````dotenv
# ---------------------------------------------------------------------------
# HireLens AI backend environment example.
#
# Spring Boot does not read .env files automatically. Copy these values into
# your shell, IDE run configuration, container environment or deployment
# platform. Never commit real secrets.
# ---------------------------------------------------------------------------

# HTTP
SERVER_PORT=8080

# MySQL 8 on port 3306
DB_URL=jdbc:mysql://localhost:3306/hirelens?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC&createDatabaseIfNotExist=true
DB_USERNAME=hirelens
DB_PASSWORD=HireLens#2026
DB_DRIVER=com.mysql.cj.jdbc.Driver
DB_POOL_SIZE=10

# JWT — MUST be at least 32 bytes. Generate with:
#   openssl rand -base64 48
JWT_SECRET=change-me-to-a-random-secret-at-least-32-bytes-long
JWT_EXPIRATION_MS=86400000

# CORS — comma separated origins of the deployed frontend
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173

# Uploads
APP_UPLOAD_DIR=./uploads
APP_MAX_RESUME_BYTES=5242880
APP_MAX_IMAGE_BYTES=2097152

# Profile: use "prod" in production. The "dev" profile loads demo seed data.
SPRING_PROFILES_ACTIVE=dev
````

---

<a id="s005"></a>
## 005 - `backend/.gitignore`

````gitignore
HELP.md
target/
!.mvn/wrapper/maven-wrapper.jar
!**/src/main/**/target/
!**/src/test/**/target/
uploads/
*.log
.env
.env.local
.idea/
*.iml
.vscode/
.DS_Store
````

---

<a id="s006"></a>
## 006 - `backend/pom.xml`

````xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.5.7</version>
        <relativePath/>
    </parent>

    <groupId>com.hirelens</groupId>
    <artifactId>hirelens-backend</artifactId>
    <version>1.0.0</version>
    <name>hirelens-backend</name>
    <description>HireLens AI - autonomous hiring and skill intelligence platform</description>

    <properties>
        <java.version>21</java.version>
        <jjwt.version>0.12.6</jjwt.version>
        <springdoc.version>2.8.13</springdoc.version>
        <pdfbox.version>3.0.5</pdfbox.version>
        <poi.version>5.4.1</poi.version>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-actuator</artifactId>
        </dependency>

        <dependency>
            <groupId>org.flywaydb</groupId>
            <artifactId>flyway-core</artifactId>
        </dependency>
        <dependency>
            <groupId>org.flywaydb</groupId>
            <artifactId>flyway-mysql</artifactId>
        </dependency>
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
        </dependency>

        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-api</artifactId>
            <version>${jjwt.version}</version>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-impl</artifactId>
            <version>${jjwt.version}</version>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-jackson</artifactId>
            <version>${jjwt.version}</version>
            <scope>runtime</scope>
        </dependency>

        <dependency>
            <groupId>org.apache.pdfbox</groupId>
            <artifactId>pdfbox</artifactId>
            <version>${pdfbox.version}</version>
        </dependency>
        <dependency>
            <groupId>org.apache.poi</groupId>
            <artifactId>poi-ooxml</artifactId>
            <version>${poi.version}</version>
        </dependency>

        <dependency>
            <groupId>org.springdoc</groupId>
            <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
            <version>${springdoc.version}</version>
        </dependency>

        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>

        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.springframework.security</groupId>
            <artifactId>spring-security-test</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>com.h2database</groupId>
            <artifactId>h2</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <configuration>
                    <parameters>true</parameters>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>
````

---

<a id="s007"></a>
## 007 - `backend/src/main/java/com/hirelens/config/DevSeedInitializer.java`

````java
package com.hirelens.config;

import com.hirelens.service.FileStorageService;
import com.hirelens.service.MatchService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.io.InputStream;

/**
 * Development conveniences that keep seeded demo data truthful:
 * 1. materialise the sample resume files so download links work;
 * 2. compute every seeded match result with the real matching engine.
 */
@Slf4j
@Component
@Profile("dev")
@RequiredArgsConstructor
public class DevSeedInitializer implements ApplicationRunner {

    private final FileStorageService fileStorageService;
    private final MatchService matchService;

    @Override
    public void run(ApplicationArguments args) {
        copySeedFile("seed/ananya-rao-resume.txt");
        copySeedFile("seed/rohan-iyer-resume.txt");

        int recomputed = 0;
        try {
            recomputed = matchService.recomputeAllApplications();
        } catch (RuntimeException ex) {
            log.warn("Could not recompute seeded match results: {}", ex.getMessage());
        }
        if (recomputed > 0) {
            log.info("Recomputed {} match result(s) with the rule-based matching engine.", recomputed);
        }
        log.info("HireLens AI ready. Demo accounts use the password HireLens@2026.");
    }

    private void copySeedFile(String storedPath) {
        try {
            if (fileStorageService.exists(storedPath)) {
                return;
            }
            ClassPathResource resource = new ClassPathResource(storedPath);
            try (InputStream inputStream = resource.getInputStream()) {
                fileStorageService.prepareSeedFile(storedPath, inputStream.readAllBytes());
            }
        } catch (IOException | RuntimeException ex) {
            log.warn("Could not materialise seed resume {}: {}", storedPath, ex.getMessage());
        }
    }
}
````

---

<a id="s008"></a>
## 008 - `backend/src/main/java/com/hirelens/config/OpenApiConfig.java`

````java
package com.hirelens.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    private static final String SCHEME_NAME = "bearerAuth";

    @Bean
    public OpenAPI hireLensOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("HireLens AI API")
                        .description("REST API for the HireLens AI hiring and skill intelligence platform. "
                                + "Matching scores are produced by a transparent, rule-based skill-overlap engine.")
                        .version("1.0.0")
                        .license(new License().name("MIT")))
                .addSecurityItem(new SecurityRequirement().addList(SCHEME_NAME))
                .components(new Components().addSecuritySchemes(SCHEME_NAME,
                        new SecurityScheme()
                                .name(SCHEME_NAME)
                                .type(SecurityScheme.Type.HTTP)
                                .scheme("bearer")
                                .bearerFormat("JWT")));
    }
}
````

---

<a id="s009"></a>
## 009 - `backend/src/main/java/com/hirelens/config/SecurityConfig.java`

````java
package com.hirelens.config;

import com.hirelens.security.JwtAuthenticationFilter;
import com.hirelens.security.RestAccessDeniedHandler;
import com.hirelens.security.RestAuthenticationEntryPoint;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final RestAuthenticationEntryPoint authenticationEntryPoint;
    private final RestAccessDeniedHandler accessDeniedHandler;

    @Value("${app.cors.allowed-origins}")
    private String allowedOrigins;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .formLogin(form -> form.disable())
                .httpBasic(basic -> basic.disable())
                .logout(logout -> logout.disable())
                .exceptionHandling(ex -> ex
                        .authenticationEntryPoint(authenticationEntryPoint)
                        .accessDeniedHandler(accessDeniedHandler))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/auth/**", "/api/public/**").permitAll()
                        .requestMatchers("/swagger-ui.html", "/swagger-ui/**", "/v3/api-docs/**").permitAll()
                        .requestMatchers("/actuator/health", "/actuator/info").permitAll()
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                        .requestMatchers("/api/admin/**").hasRole("ADMIN")
                        .requestMatchers("/api/recruiter/**").hasRole("RECRUITER")
                        .requestMatchers("/api/candidate/**").hasRole("CANDIDATE")
                        .anyRequest().authenticated())
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        List<String> origins = Arrays.stream(allowedOrigins.split(","))
                .map(String::trim)
                .filter(s -> !s.isBlank())
                .toList();
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(origins);
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("Authorization", "Content-Type", "Accept", "X-Requested-With"));
        config.setExposedHeaders(List.of("Content-Disposition"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration configuration) throws Exception {
        return configuration.getAuthenticationManager();
    }
}
````

---

<a id="s010"></a>
## 010 - `backend/src/main/java/com/hirelens/controller/AdminController.java`

````java
package com.hirelens.controller;

import com.hirelens.dto.AuthDtos;
import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.dto.ProfileDtos;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.Role;
import com.hirelens.service.AdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@Tag(name = "Administration")
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/dashboard")
    @Operation(summary = "Platform-wide dashboard metrics")
    public DashboardDtos.AdminDashboardResponse dashboard() {
        return adminService.dashboard();
    }

    @GetMapping("/analytics")
    @Operation(summary = "Platform growth, funnel and skill analytics")
    public DashboardDtos.AdminAnalyticsResponse analytics() {
        return adminService.analytics();
    }

    @GetMapping("/users")
    @Operation(summary = "Search and filter all users")
    public PageResponse<AuthDtos.UserSummary> users(
            @RequestParam(required = false) Role role,
            @RequestParam(required = false) Boolean active,
            @RequestParam(required = false) String query,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return adminService.listUsers(role, active, query, page, size);
    }

    @PatchMapping("/users/{id}/status")
    @Operation(summary = "Activate or deactivate a user")
    public AuthDtos.UserSummary updateUserStatus(@PathVariable Long id,
                                                 @Valid @RequestBody ProfileDtos.UserStatusRequest request) {
        return adminService.setUserActive(id, request.active());
    }

    @GetMapping("/jobs")
    @Operation(summary = "Search and filter all jobs")
    public PageResponse<JobDtos.JobSummaryResponse> jobs(
            @RequestParam(required = false) JobStatus status,
            @RequestParam(required = false) String query,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return adminService.listJobs(status, query, page, size);
    }

    @PatchMapping("/jobs/{id}/status")
    @Operation(summary = "Moderate a job's status")
    public JobDtos.JobSummaryResponse updateJobStatus(@PathVariable Long id,
                                                      @Valid @RequestBody JobDtos.JobStatusRequest request) {
        return adminService.setJobStatus(id, request.status());
    }
}
````

---

<a id="s011"></a>
## 011 - `backend/src/main/java/com/hirelens/controller/AuthController.java`

````java
package com.hirelens.controller;

import com.hirelens.dto.AuthDtos;
import com.hirelens.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register/candidate")
    @Operation(summary = "Register a candidate account")
    public ResponseEntity<AuthDtos.AuthResponse> registerCandidate(
            @Valid @RequestBody AuthDtos.CandidateRegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registerCandidate(request));
    }

    @PostMapping("/register/recruiter")
    @Operation(summary = "Register a recruiter account and company")
    public ResponseEntity<AuthDtos.AuthResponse> registerRecruiter(
            @Valid @RequestBody AuthDtos.RecruiterRegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registerRecruiter(request));
    }

    @PostMapping("/login")
    @Operation(summary = "Authenticate and receive a JWT")
    public AuthDtos.AuthResponse login(@Valid @RequestBody AuthDtos.LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    @Operation(summary = "Return the authenticated user")
    public AuthDtos.UserSummary me() {
        return authService.me();
    }
}
````

---

<a id="s012"></a>
## 012 - `backend/src/main/java/com/hirelens/controller/CandidateApplicationController.java`

````java
package com.hirelens.controller;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.service.CandidateJobService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/candidate/applications")
@RequiredArgsConstructor
@Tag(name = "Candidate Applications")
public class CandidateApplicationController {

    private final CandidateJobService candidateJobService;

    @PostMapping
    @Operation(summary = "Apply to an open job with one of the candidate's resumes")
    public ResponseEntity<ApplicationDtos.ApplicationResponse> apply(
            @Valid @RequestBody ApplicationDtos.ApplyRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(candidateJobService.apply(request));
    }

    @GetMapping
    @Operation(summary = "List the signed-in candidate's applications")
    public PageResponse<ApplicationDtos.ApplicationResponse> applications(
            @RequestParam(required = false) ApplicationStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return candidateJobService.myApplications(status, page, size);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get one of the candidate's applications")
    public ApplicationDtos.ApplicationResponse application(@PathVariable Long id) {
        return candidateJobService.getMyApplication(id);
    }

    @PatchMapping("/{id}/withdraw")
    @Operation(summary = "Withdraw an application")
    public ApplicationDtos.ApplicationResponse withdraw(@PathVariable Long id) {
        return candidateJobService.withdraw(id);
    }
}
````

---

<a id="s013"></a>
## 013 - `backend/src/main/java/com/hirelens/controller/CandidateProfileController.java`

````java
package com.hirelens.controller;

import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.dto.ProfileDtos;
import com.hirelens.dto.ResumeDtos;
import com.hirelens.service.CandidateDashboardService;
import com.hirelens.service.CandidateJobService;
import com.hirelens.service.ProfileService;
import com.hirelens.service.ResumeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequestMapping("/api/candidate")
@RequiredArgsConstructor
@Tag(name = "Candidate Profile & Resume")
public class CandidateProfileController {

    private final ProfileService profileService;
    private final ResumeService resumeService;
    private final CandidateDashboardService dashboardService;
    private final CandidateJobService candidateJobService;

    @GetMapping("/profile")
    @Operation(summary = "Get the signed-in candidate profile")
    public ProfileDtos.CandidateProfileResponse profile() {
        return profileService.getCandidateProfile();
    }

    @PutMapping("/profile")
    @Operation(summary = "Update the signed-in candidate profile")
    public ProfileDtos.CandidateProfileResponse updateProfile(
            @Valid @RequestBody ProfileDtos.CandidateProfileRequest request) {
        return profileService.updateCandidateProfile(request);
    }

    @PostMapping(value = "/profile/photo", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Upload a profile photo")
    public ProfileDtos.CandidateProfileResponse uploadPhoto(@RequestPart("file") MultipartFile file) {
        return profileService.uploadPhoto(file);
    }

    @GetMapping("/profile/photo")
    @Operation(summary = "Fetch the signed-in candidate's photo")
    public ResponseEntity<Resource> photo() {
        ProfileService.CandidatePhoto photo = profileService.loadCandidatePhoto();
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(photo.contentType()))
                .body(photo.resource());
    }

    @GetMapping("/resumes")
    @Operation(summary = "List resumes for the signed-in candidate")
    public List<ResumeDtos.ResumeSummaryResponse> resumes() {
        return resumeService.listResumes();
    }

    @PostMapping(value = "/resumes", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Upload and analyse a PDF or DOCX resume")
    public ResponseEntity<ResumeDtos.ResumeUploadResponse> uploadResume(@RequestPart("file") MultipartFile file) {
        return ResponseEntity.status(201).body(resumeService.upload(file));
    }

    @GetMapping("/resumes/{id}")
    @Operation(summary = "Get full resume analysis")
    public ResumeDtos.ResumeDetailResponse resume(@PathVariable Long id) {
        return resumeService.getResume(id);
    }

    @PostMapping("/resumes/{id}/reanalyze")
    @Operation(summary = "Re-run text and skill extraction")
    public ResumeDtos.ResumeDetailResponse reanalyze(@PathVariable Long id) {
        return resumeService.reanalyze(id);
    }

    @PutMapping("/resumes/{id}/primary")
    @Operation(summary = "Make a resume the primary resume for matching")
    public ResumeDtos.ResumeSummaryResponse setPrimary(@PathVariable Long id) {
        return resumeService.setPrimary(id);
    }

    @DeleteMapping("/resumes/{id}")
    @Operation(summary = "Delete a resume that has not been used in an application")
    public ResponseEntity<Void> deleteResume(@PathVariable Long id) {
        resumeService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/resumes/{id}/download")
    @Operation(summary = "Download the signed-in candidate's resume file")
    public ResponseEntity<Resource> download(@PathVariable Long id) {
        ResumeService.ResumeDownload download = resumeService.downloadForCandidate(id);
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(download.contentType()))
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.attachment()
                                .filename(download.filename(), StandardCharsets.UTF_8)
                                .build().toString())
                .body(download.resource());
    }

    @GetMapping("/jobs")
    @Operation(summary = "Browse open jobs with compatibility scores")
    public PageResponse<JobDtos.JobWithMatchResponse> jobs(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) com.hirelens.entity.EmploymentType employmentType,
            @RequestParam(required = false) com.hirelens.entity.WorkMode workMode,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        return candidateJobService.browseJobs(query, location, employmentType, workMode, page, size);
    }

    @GetMapping("/jobs/{id}")
    @Operation(summary = "Get an open job with the current candidate's match analysis")
    public JobDtos.JobDetailResponse job(@PathVariable Long id) {
        return candidateJobService.getJob(id);
    }

    @GetMapping("/dashboard")
    @Operation(summary = "Candidate dashboard metrics from live data")
    public DashboardDtos.CandidateDashboardResponse dashboard() {
        return dashboardService.dashboard();
    }

    @GetMapping("/skill-gap")
    @Operation(summary = "Skill-gap analysis against open jobs")
    public DashboardDtos.SkillGapResponse skillGap() {
        return candidateJobService.skillGap();
    }
}
````

---

<a id="s014"></a>
## 014 - `backend/src/main/java/com/hirelens/controller/PublicController.java`

````java
package com.hirelens.controller;

import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.entity.EmploymentType;
import com.hirelens.entity.WorkMode;
import com.hirelens.service.PublicJobService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
@Tag(name = "Public")
public class PublicController {

    private final PublicJobService publicJobService;

    @GetMapping("/stats")
    @Operation(summary = "Public platform counts for the landing page")
    public DashboardDtos.PublicStatsResponse stats() {
        return publicJobService.stats();
    }

    @GetMapping("/jobs")
    @Operation(summary = "Browse open jobs without authentication")
    public PageResponse<JobDtos.JobSummaryResponse> jobs(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) EmploymentType employmentType,
            @RequestParam(required = false) WorkMode workMode,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        return publicJobService.browseJobs(query, location, employmentType, workMode, page, size);
    }

    @GetMapping("/jobs/{id}")
    @Operation(summary = "Read an open job")
    public JobDtos.JobDetailResponse job(@PathVariable Long id) {
        return publicJobService.getJob(id);
    }
}
````

---

<a id="s015"></a>
## 015 - `backend/src/main/java/com/hirelens/controller/RecruiterController.java`

````java
package com.hirelens.controller;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.dto.ProfileDtos;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.entity.JobStatus;
import com.hirelens.service.JobService;
import com.hirelens.service.ProfileService;
import com.hirelens.service.RecruiterDashboardService;
import com.hirelens.service.ResumeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequestMapping("/api/recruiter")
@RequiredArgsConstructor
@Tag(name = "Recruiter")
public class RecruiterController {

    private final ProfileService profileService;
    private final JobService jobService;
    private final ResumeService resumeService;
    private final RecruiterDashboardService dashboardService;

    @GetMapping("/profile")
    @Operation(summary = "Get recruiter and company profile")
    public ProfileDtos.RecruiterProfileResponse profile() {
        return profileService.getRecruiterProfile();
    }

    @PutMapping("/profile")
    @Operation(summary = "Update recruiter and company profile")
    public ProfileDtos.RecruiterProfileResponse updateProfile(
            @Valid @RequestBody ProfileDtos.RecruiterProfileRequest request) {
        return profileService.updateRecruiterProfile(request);
    }

    @PostMapping("/jobs")
    @Operation(summary = "Create a job owned by the signed-in recruiter")
    public ResponseEntity<JobDtos.JobDetailResponse> createJob(
            @Valid @RequestBody JobDtos.JobRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(jobService.createJob(request));
    }

    @GetMapping("/jobs")
    @Operation(summary = "List the recruiter's jobs")
    public PageResponse<JobDtos.JobSummaryResponse> jobs(
            @RequestParam(required = false) JobStatus status,
            @RequestParam(required = false) String query,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return jobService.listMyJobs(status, query, page, size);
    }

    @GetMapping("/jobs/{id}")
    @Operation(summary = "Get one of the recruiter's jobs")
    public JobDtos.JobDetailResponse job(@PathVariable Long id) {
        return jobService.getMyJob(id);
    }

    @PutMapping("/jobs/{id}")
    @Operation(summary = "Update a job owned by the recruiter")
    public JobDtos.JobDetailResponse updateJob(@PathVariable Long id,
                                               @Valid @RequestBody JobDtos.JobRequest request) {
        return jobService.updateJob(id, request);
    }

    @PatchMapping("/jobs/{id}/status")
    @Operation(summary = "Open or close a job")
    public JobDtos.JobDetailResponse updateJobStatus(@PathVariable Long id,
                                                     @Valid @RequestBody JobDtos.JobStatusRequest request) {
        return jobService.updateStatus(id, request.status());
    }

    @DeleteMapping("/jobs/{id}")
    @Operation(summary = "Delete a job with no applications")
    public ResponseEntity<Void> deleteJob(@PathVariable Long id) {
        jobService.deleteJob(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/jobs/{id}/applicants")
    @Operation(summary = "List, filter and sort applicants for a job")
    public PageResponse<ApplicationDtos.ApplicationResponse> applicants(
            @PathVariable Long id,
            @RequestParam(required = false) ApplicationStatus status,
            @RequestParam(required = false) BigDecimal minScore,
            @RequestParam(defaultValue = "newest") String sort,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return jobService.listApplicants(id, status, minScore, sort, page, size);
    }

    @GetMapping("/jobs/{id}/rankings")
    @Operation(summary = "Rank applicants by the stored matching score")
    public List<ApplicationDtos.ApplicationResponse> rankings(@PathVariable Long id) {
        return jobService.getRankings(id);
    }

    @GetMapping("/applications/{id}")
    @Operation(summary = "Review an applicant for one of the recruiter's jobs")
    public ApplicationDtos.ApplicationResponse application(@PathVariable Long id) {
        return jobService.getApplication(id);
    }

    @PatchMapping("/applications/{id}/status")
    @Operation(summary = "Update an application status and optional recruiter note")
    public ApplicationDtos.ApplicationStatusUpdateResponse updateApplication(
            @PathVariable Long id,
            @Valid @RequestBody ApplicationDtos.StatusUpdateRequest request) {
        return jobService.updateApplicationStatus(id, request);
    }

    @GetMapping("/resumes/{id}/download")
    @Operation(summary = "Download a resume submitted to one of the recruiter's jobs")
    public ResponseEntity<Resource> downloadResume(@PathVariable Long id) {
        ResumeService.ResumeDownload download = resumeService.downloadForRecruiter(id);
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(download.contentType()))
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.attachment()
                                .filename(download.filename(), StandardCharsets.UTF_8)
                                .build().toString())
                .body(download.resource());
    }

    @GetMapping("/candidates/{id}/photo")
    @Operation(summary = "Fetch the photo of a candidate who applied to the recruiter")
    public ResponseEntity<Resource> candidatePhoto(@PathVariable Long id) {
        ProfileService.CandidatePhoto photo = profileService.loadCandidatePhotoForRecruiter(id);
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(photo.contentType()))
                .body(photo.resource());
    }

    @GetMapping("/dashboard")
    @Operation(summary = "Recruiter dashboard metrics from live data")
    public DashboardDtos.RecruiterDashboardResponse dashboard() {
        return dashboardService.dashboard();
    }

    @GetMapping("/analytics")
    @Operation(summary = "Recruiter funnel and skill analytics")
    public DashboardDtos.RecruiterAnalyticsResponse analytics() {
        return dashboardService.analytics();
    }
}
````

---

<a id="s016"></a>
## 016 - `backend/src/main/java/com/hirelens/controller/SkillController.java`

````java
package com.hirelens.controller;

import com.hirelens.dto.SkillDtos;
import com.hirelens.util.SkillCatalog;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
@RequiredArgsConstructor
@Tag(name = "Skills")
public class SkillController {

    private final SkillCatalog skillCatalog;

    @GetMapping
    @Operation(summary = "List the curated skill catalog used for extraction and matching")
    public List<SkillDtos.SkillResponse> catalog() {
        return skillCatalog.all().stream()
                .map(skill -> new SkillDtos.SkillResponse(
                        null, skill.name(), skill.category(), skill.learningResource()))
                .toList();
    }
}
````

---

<a id="s017"></a>
## 017 - `backend/src/main/java/com/hirelens/dto/ApplicationDtos.java`

````java
package com.hirelens.dto;

import com.hirelens.entity.ApplicationStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public final class ApplicationDtos {

    private ApplicationDtos() {
    }

    public record ApplyRequest(
            @NotNull(message = "Select a job to apply for.")
            Long jobId,

            @NotNull(message = "Select a resume for this application.")
            Long resumeId,

            @Size(max = 4000, message = "Cover letter must be 4000 characters or fewer.")
            String coverLetter
    ) {
    }

    public record StatusUpdateRequest(
            @NotNull(message = "Select a new status.")
            ApplicationStatus status,

            @Size(max = 2000, message = "Recruiter note must be 2000 characters or fewer.")
            String recruiterNote
    ) {
    }

    public record CandidateSummary(
            Long id,
            String fullName,
            String email,
            String headline,
            String bio,
            String location,
            String phone,
            BigDecimal experienceYears,
            String educationSummary,
            boolean hasPhoto,
            List<String> skills
    ) {
    }

    public record ApplicationResponse(
            Long id,
            ApplicationStatus status,
            String coverLetter,
            String recruiterNote,
            Instant appliedAt,
            Instant updatedAt,
            JobDtos.JobSummaryResponse job,
            CandidateSummary candidate,
            ResumeDtos.ResumeSummaryResponse resume,
            JobDtos.MatchDtos.MatchResponse match
    ) {
    }

    public record ApplicationStatusUpdateResponse(
            Long id,
            ApplicationStatus status,
            String recruiterNote,
            Instant updatedAt
    ) {
    }
}
````

---

<a id="s018"></a>
## 018 - `backend/src/main/java/com/hirelens/dto/AuthDtos.java`

````java
package com.hirelens.dto;

import com.hirelens.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public final class AuthDtos {

    private AuthDtos() {
    }

    public record LoginRequest(
            @NotBlank(message = "Email is required.")
            @Email(message = "Enter a valid email address.")
            String email,

            @NotBlank(message = "Password is required.")
            String password
    ) {
    }

    public record CandidateRegisterRequest(
            @NotBlank(message = "Full name is required.")
            @Size(max = 120, message = "Full name must be 120 characters or fewer.")
            String fullName,

            @NotBlank(message = "Email is required.")
            @Email(message = "Enter a valid email address.")
            @Size(max = 190, message = "Email must be 190 characters or fewer.")
            String email,

            @NotBlank(message = "Password is required.")
            @Size(min = 8, max = 72, message = "Password must be between 8 and 72 characters.")
            @Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d).+$", message = "Password must include a letter and a number.")
            String password,

            @Size(max = 180, message = "Headline must be 180 characters or fewer.")
            String headline,

            @Size(max = 160, message = "Location must be 160 characters or fewer.")
            String location
    ) {
    }

    public record RecruiterRegisterRequest(
            @NotBlank(message = "Full name is required.")
            @Size(max = 120, message = "Full name must be 120 characters or fewer.")
            String fullName,

            @NotBlank(message = "Email is required.")
            @Email(message = "Enter a valid email address.")
            @Size(max = 190, message = "Email must be 190 characters or fewer.")
            String email,

            @NotBlank(message = "Password is required.")
            @Size(min = 8, max = 72, message = "Password must be between 8 and 72 characters.")
            @Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d).+$", message = "Password must include a letter and a number.")
            String password,

            @NotBlank(message = "Company name is required.")
            @Size(max = 160, message = "Company name must be 160 characters or fewer.")
            String companyName,

            @Size(max = 300, message = "Website must be 300 characters or fewer.")
            String companyWebsite,

            @Size(max = 120, message = "Industry must be 120 characters or fewer.")
            String companyIndustry,

            @Size(max = 160, message = "Location must be 160 characters or fewer.")
            String companyLocation,

            @Size(max = 120, message = "Job title must be 120 characters or fewer.")
            String jobTitle
    ) {
    }

    public record UserSummary(
            Long id,
            String fullName,
            String email,
            Role role,
            boolean active,
            Instant createdAt
    ) {
    }

    public record AuthResponse(
            String token,
            String tokenType,
            long expiresInMs,
            UserSummary user
    ) {
    }
}
````

---

<a id="s019"></a>
## 019 - `backend/src/main/java/com/hirelens/dto/DashboardDtos.java`

````java
package com.hirelens.dto;

import com.hirelens.entity.Role;

import java.util.List;
import java.util.Map;

public final class DashboardDtos {

    private DashboardDtos() {
    }

    public record TimePointResponse(String date, long count) {
    }

    public record CandidateDashboardResponse(
            int profileCompletion,
            long totalApplications,
            long activeApplications,
            long interviews,
            long offers,
            long resumeCount,
            int skillCount,
            ResumeDtos.ResumeSummaryResponse primaryResume,
            List<JobDtos.JobWithMatchResponse> recommendedJobs,
            List<ApplicationDtos.ApplicationResponse> recentApplications,
            Map<String, Long> applicationStatusCounts,
            List<SkillDtos.SkillDemandResponse> topMissingSkills
    ) {
    }

    public record JobPerformanceResponse(
            Long jobId,
            String title,
            String status,
            long applications
    ) {
    }

    public record RecruiterDashboardResponse(
            long totalJobs,
            long openJobs,
            long totalApplications,
            long newApplications,
            long shortlisted,
            long interviews,
            long hires,
            double averageMatchScore,
            Map<String, Long> applicationStatusCounts,
            List<TimePointResponse> applicationTrend,
            List<JobPerformanceResponse> topJobs,
            List<ApplicationDtos.ApplicationResponse> recentApplications,
            List<SkillDtos.SkillDemandResponse> topRequiredSkills
    ) {
    }

    public record RecruiterAnalyticsResponse(
            long totalJobs,
            long openJobs,
            long totalApplications,
            double averageMatchScore,
            double shortlistRate,
            Map<String, Long> applicationStatusCounts,
            List<TimePointResponse> applicationTrend,
            List<JobPerformanceResponse> jobPerformance,
            List<SkillDtos.SkillDemandResponse> topRequiredSkills
    ) {
    }

    public record AdminDashboardResponse(
            long totalUsers,
            long candidates,
            long recruiters,
            long admins,
            long activeUsers,
            long inactiveUsers,
            long totalJobs,
            long openJobs,
            long totalApplications,
            long totalCompanies,
            Map<String, Long> roleCounts,
            Map<String, Long> jobStatusCounts,
            Map<String, Long> applicationStatusCounts,
            List<TimePointResponse> applicationTrend,
            List<AuthDtos.UserSummary> recentUsers,
            List<SkillDtos.SkillDemandResponse> topSkills
    ) {
    }

    public record AdminAnalyticsResponse(
            long totalUsers,
            long newUsersLast30Days,
            long totalJobs,
            long totalApplications,
            double averageMatchScore,
            Map<String, Long> roleCounts,
            Map<String, Long> jobStatusCounts,
            Map<String, Long> applicationStatusCounts,
            List<TimePointResponse> applicationTrend,
            List<TimePointResponse> userGrowthTrend,
            List<SkillDtos.SkillDemandResponse> topSkills
    ) {
    }

    public record SkillGapResponse(
            List<String> candidateSkills,
            long totalOpenJobs,
            long jobsAnalyzed,
            List<SkillDtos.SkillDemandResponse> topMissingSkills,
            List<JobDtos.JobWithMatchResponse> recommendedJobs
    ) {
    }

    public record PublicStatsResponse(
            long openJobs,
            long companies,
            long candidates,
            long applications
    ) {
    }

    public record PlatformRoleStats(
            Role role,
            long count
    ) {
    }
}
````

---

<a id="s020"></a>
## 020 - `backend/src/main/java/com/hirelens/dto/JobDtos.java`

````java
package com.hirelens.dto;

import com.hirelens.entity.EmploymentType;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.WorkMode;
import com.hirelens.service.intelligence.MatchAnalysis;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

public final class JobDtos {

    private JobDtos() {
    }

    public record JobRequest(
            @jakarta.validation.constraints.NotBlank(message = "Job title is required.")
            @jakarta.validation.constraints.Size(max = 180, message = "Title must be 180 characters or fewer.")
            String title,

            @jakarta.validation.constraints.NotBlank(message = "Job description is required.")
            @jakarta.validation.constraints.Size(min = 50, max = 12000, message = "Description must be between 50 and 12000 characters.")
            String description,

            @jakarta.validation.constraints.Size(max = 6000, message = "Responsibilities must be 6000 characters or fewer.")
            String responsibilities,

            @jakarta.validation.constraints.Size(max = 6000, message = "Qualifications must be 6000 characters or fewer.")
            String qualifications,

            @jakarta.validation.constraints.NotBlank(message = "Location is required.")
            @jakarta.validation.constraints.Size(max = 160, message = "Location must be 160 characters or fewer.")
            String location,

            @jakarta.validation.constraints.NotNull(message = "Employment type is required.")
            EmploymentType employmentType,

            @jakarta.validation.constraints.NotNull(message = "Work mode is required.")
            WorkMode workMode,

            @jakarta.validation.constraints.DecimalMin(value = "0.0", message = "Minimum experience cannot be negative.")
            @jakarta.validation.constraints.DecimalMax(value = "60.0", message = "Minimum experience cannot exceed 60 years.")
            BigDecimal minExperience,

            @jakarta.validation.constraints.DecimalMin(value = "0.0", message = "Maximum experience cannot be negative.")
            @jakarta.validation.constraints.DecimalMax(value = "60.0", message = "Maximum experience cannot exceed 60 years.")
            BigDecimal maxExperience,

            @jakarta.validation.constraints.DecimalMin(value = "0.0", message = "Salary cannot be negative.")
            BigDecimal salaryMin,

            @jakarta.validation.constraints.DecimalMin(value = "0.0", message = "Salary cannot be negative.")
            BigDecimal salaryMax,

            @jakarta.validation.constraints.Pattern(regexp = "^[A-Z]{3}$", message = "Currency must be a 3-letter ISO code.")
            String currency,

            @jakarta.validation.constraints.NotNull(message = "Status is required.")
            JobStatus status,

            @jakarta.validation.constraints.FutureOrPresent(message = "Closing date cannot be in the past.")
            LocalDate closingDate,

            @jakarta.validation.constraints.NotEmpty(message = "Add at least one required skill.")
            @jakarta.validation.constraints.Size(max = 20, message = "A job can list at most 20 required skills.")
            List<@jakarta.validation.constraints.NotBlank String> requiredSkills
    ) {
    }

    public record JobStatusRequest(
            @jakarta.validation.constraints.NotNull(message = "Status is required.")
            JobStatus status
    ) {
    }

    public record JobSummaryResponse(
            Long id,
            String title,
            String companyName,
            String companyLogoUrl,
            String location,
            EmploymentType employmentType,
            WorkMode workMode,
            JobStatus status,
            BigDecimal minExperience,
            BigDecimal maxExperience,
            BigDecimal salaryMin,
            BigDecimal salaryMax,
            String currency,
            Instant postedAt,
            Instant createdAt,
            List<String> requiredSkills,
            long applicantCount
    ) {
    }

    public record JobDetailResponse(
            Long id,
            String title,
            String description,
            String responsibilities,
            String qualifications,
            String companyName,
            String companyLogoUrl,
            ProfileDtos.CompanyResponse company,
            String recruiterName,
            String location,
            EmploymentType employmentType,
            WorkMode workMode,
            JobStatus status,
            BigDecimal minExperience,
            BigDecimal maxExperience,
            BigDecimal salaryMin,
            BigDecimal salaryMax,
            String currency,
            LocalDate closingDate,
            Instant postedAt,
            Instant createdAt,
            List<String> requiredSkills,
            long applicantCount,
            MatchDtos.MatchResponse match,
            boolean applied
    ) {
    }

    public record JobWithMatchResponse(
            JobSummaryResponse job,
            MatchDtos.MatchResponse match,
            boolean applied
    ) {
    }

    public static final class MatchDtos {

        private MatchDtos() {
        }

        public record MatchResponse(
                BigDecimal score,
                List<String> requiredSkills,
                List<String> matchedSkills,
                List<String> missingSkills,
                List<String> additionalSkills,
                List<String> suggestedSkills,
                String explanation
        ) {
            public static MatchResponse from(MatchAnalysis analysis) {
                if (analysis == null) {
                    return null;
                }
                return new MatchResponse(
                        analysis.score(),
                        analysis.requiredSkills(),
                        analysis.matchedSkills(),
                        analysis.missingSkills(),
                        analysis.additionalSkills(),
                        analysis.suggestedSkills(),
                        analysis.explanation());
            }
        }
    }
}
````

---

<a id="s021"></a>
## 021 - `backend/src/main/java/com/hirelens/dto/PageResponse.java`

````java
package com.hirelens.dto;

import org.springframework.data.domain.Page;

import java.util.List;
import java.util.function.Function;

public record PageResponse<T>(
        List<T> content,
        int page,
        int size,
        long totalElements,
        int totalPages,
        boolean first,
        boolean last
) {
    public static <E, R> PageResponse<R> from(Page<E> source, Function<E, R> mapper) {
        return new PageResponse<>(
                source.getContent().stream().map(mapper).toList(),
                source.getNumber(),
                source.getSize(),
                source.getTotalElements(),
                source.getTotalPages(),
                source.isFirst(),
                source.isLast());
    }

    public static <T> PageResponse<T> of(Page<T> source) {
        return new PageResponse<>(
                source.getContent(),
                source.getNumber(),
                source.getSize(),
                source.getTotalElements(),
                source.getTotalPages(),
                source.isFirst(),
                source.isLast());
    }
}
````

---

<a id="s022"></a>
## 022 - `backend/src/main/java/com/hirelens/dto/ProfileDtos.java`

````java
package com.hirelens.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.Instant;

public final class ProfileDtos {

    private ProfileDtos() {
    }

    public record CandidateProfileRequest(
            @NotBlank(message = "Full name is required.")
            @Size(max = 120, message = "Full name must be 120 characters or fewer.")
            String fullName,

            @Size(max = 180, message = "Headline must be 180 characters or fewer.")
            String headline,

            @Size(max = 2000, message = "Bio must be 2000 characters or fewer.")
            String bio,

            @Size(max = 160, message = "Location must be 160 characters or fewer.")
            String location,

            @Size(max = 40, message = "Phone must be 40 characters or fewer.")
            String phone,

            @DecimalMin(value = "0.0", message = "Experience cannot be negative.")
            @DecimalMax(value = "60.0", message = "Experience cannot exceed 60 years.")
            BigDecimal experienceYears,

            @Size(max = 2000, message = "Education summary must be 2000 characters or fewer.")
            String educationSummary
    ) {
    }

    public record CandidateProfileResponse(
            Long id,
            String fullName,
            String email,
            String headline,
            String bio,
            String location,
            String phone,
            BigDecimal experienceYears,
            String educationSummary,
            boolean hasPhoto,
            Instant createdAt
    ) {
    }

    public record CompanyResponse(
            Long id,
            String name,
            String website,
            String industry,
            String companySize,
            String location,
            String description,
            String logoUrl
    ) {
    }

    public record RecruiterProfileRequest(
            @NotBlank(message = "Full name is required.")
            @Size(max = 120, message = "Full name must be 120 characters or fewer.")
            String fullName,

            @Size(max = 120, message = "Job title must be 120 characters or fewer.")
            String jobTitle,

            @Size(max = 40, message = "Phone must be 40 characters or fewer.")
            String phone,

            @NotBlank(message = "Company name is required.")
            @Size(max = 160, message = "Company name must be 160 characters or fewer.")
            String companyName,

            @Size(max = 300, message = "Website must be 300 characters or fewer.")
            String website,

            @Size(max = 120, message = "Industry must be 120 characters or fewer.")
            String industry,

            @Size(max = 60, message = "Company size must be 60 characters or fewer.")
            String companySize,

            @Size(max = 160, message = "Company location must be 160 characters or fewer.")
            String location,

            @Size(max = 3000, message = "Description must be 3000 characters or fewer.")
            String description,

            @Size(max = 500, message = "Logo URL must be 500 characters or fewer.")
            String logoUrl
    ) {
    }

    public record RecruiterProfileResponse(
            Long id,
            String fullName,
            String email,
            String jobTitle,
            String phone,
            CompanyResponse company
    ) {
    }

    public record UserStatusRequest(
            @NotNull(message = "Active status is required.")
            Boolean active
    ) {
    }
}
````

---

<a id="s023"></a>
## 023 - `backend/src/main/java/com/hirelens/dto/ResumeDtos.java`

````java
package com.hirelens.dto;

import com.hirelens.entity.AnalysisStatus;

import java.time.Instant;
import java.util.List;

public final class ResumeDtos {

    private ResumeDtos() {
    }

    public record ResumeSummaryResponse(
            Long id,
            String originalFilename,
            String contentType,
            long sizeBytes,
            boolean primary,
            AnalysisStatus analysisStatus,
            List<String> skills,
            String educationSummary,
            String experienceSummary,
            Instant parsedAt,
            Instant createdAt
    ) {
    }

    public record ResumeDetailResponse(
            Long id,
            String originalFilename,
            String contentType,
            long sizeBytes,
            boolean primary,
            AnalysisStatus analysisStatus,
            String errorMessage,
            List<String> skills,
            String educationSummary,
            String experienceSummary,
            String extractedText,
            Instant parsedAt,
            Instant createdAt
    ) {
    }

    public record ResumeUploadResponse(
            ResumeDetailResponse resume,
            String message
    ) {
    }
}
````

---

<a id="s024"></a>
## 024 - `backend/src/main/java/com/hirelens/dto/SkillDtos.java`

````java
package com.hirelens.dto;

public final class SkillDtos {

    private SkillDtos() {
    }

    public record SkillResponse(
            Long id,
            String name,
            String category,
            String learningResource
    ) {
    }

    public record SkillDemandResponse(
            String skill,
            String category,
            long demand,
            String learningResource,
            boolean hasSkill
    ) {
    }
}
````

---

<a id="s025"></a>
## 025 - `backend/src/main/java/com/hirelens/entity/AnalysisStatus.java`

````java
package com.hirelens.entity;

public enum AnalysisStatus {
    PENDING,
    PARSED,
    FAILED
}
````

---

<a id="s026"></a>
## 026 - `backend/src/main/java/com/hirelens/entity/Application.java`

````java
package com.hirelens.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "applications")
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "job_id", nullable = false)
    private Job job;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "candidate_id", nullable = false)
    private CandidateProfile candidate;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "resume_id", nullable = false)
    private Resume resume;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ApplicationStatus status = ApplicationStatus.APPLIED;

    @Column(name = "cover_letter", columnDefinition = "text")
    private String coverLetter;

    @Column(name = "recruiter_note", columnDefinition = "text")
    private String recruiterNote;

    @Column(name = "applied_at", nullable = false, updatable = false)
    private Instant appliedAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @OneToOne(mappedBy = "application", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private MatchResult matchResult;

    @PrePersist
    protected void onCreate() {
        Instant now = Instant.now();
        if (appliedAt == null) {
            appliedAt = now;
        }
        updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = Instant.now();
    }
}
````

---

<a id="s027"></a>
## 027 - `backend/src/main/java/com/hirelens/entity/ApplicationStatus.java`

````java
package com.hirelens.entity;

public enum ApplicationStatus {
    APPLIED,
    REVIEWING,
    SHORTLISTED,
    INTERVIEW,
    OFFERED,
    HIRED,
    REJECTED,
    WITHDRAWN
}
````

---

<a id="s028"></a>
## 028 - `backend/src/main/java/com/hirelens/entity/AuditableEntity.java`

````java
package com.hirelens.entity;

import jakarta.persistence.Column;
import jakarta.persistence.MappedSuperclass;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;

@Getter
@Setter
@MappedSuperclass
public abstract class AuditableEntity {

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    protected void onCreate() {
        Instant now = Instant.now();
        if (createdAt == null) {
            createdAt = now;
        }
        updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = Instant.now();
    }
}
````

---

<a id="s029"></a>
## 029 - `backend/src/main/java/com/hirelens/entity/CandidateProfile.java`

````java
package com.hirelens.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "candidate_profiles")
public class CandidateProfile extends AuditableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(length = 180)
    private String headline;

    @Column(columnDefinition = "text")
    private String bio;

    @Column(length = 160)
    private String location;

    @Column(length = 40)
    private String phone;

    @Column(name = "experience_years", precision = 4, scale = 1)
    private BigDecimal experienceYears;

    @Column(name = "education_summary", columnDefinition = "text")
    private String educationSummary;

    @Column(name = "profile_picture_path", length = 500)
    private String profilePicturePath;
}
````

---

<a id="s030"></a>
## 030 - `backend/src/main/java/com/hirelens/entity/Company.java`

````java
package com.hirelens.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "companies")
public class Company extends AuditableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 160)
    private String name;

    @Column(length = 300)
    private String website;

    @Column(length = 120)
    private String industry;

    @Column(name = "company_size", length = 60)
    private String companySize;

    @Column(length = 160)
    private String location;

    @Column(columnDefinition = "text")
    private String description;

    @Column(name = "logo_url", length = 500)
    private String logoUrl;
}
````

---

<a id="s031"></a>
## 031 - `backend/src/main/java/com/hirelens/entity/EmploymentType.java`

````java
package com.hirelens.entity;

public enum EmploymentType {
    FULL_TIME,
    PART_TIME,
    CONTRACT,
    INTERNSHIP,
    TEMPORARY
}
````

---

<a id="s032"></a>
## 032 - `backend/src/main/java/com/hirelens/entity/Job.java`

````java
package com.hirelens.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.LinkedHashSet;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "jobs")
public class Job extends AuditableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "recruiter_id", nullable = false)
    private RecruiterProfile recruiter;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(nullable = false, columnDefinition = "text")
    private String description;

    @Column(columnDefinition = "text")
    private String responsibilities;

    @Column(columnDefinition = "text")
    private String qualifications;

    @Column(nullable = false, length = 160)
    private String location;

    @Enumerated(EnumType.STRING)
    @Column(name = "employment_type", nullable = false, length = 30)
    private EmploymentType employmentType;

    @Enumerated(EnumType.STRING)
    @Column(name = "work_mode", nullable = false, length = 20)
    private WorkMode workMode;

    @Column(name = "min_experience", nullable = false, precision = 4, scale = 1)
    private BigDecimal minExperience = BigDecimal.ZERO;

    @Column(name = "max_experience", precision = 4, scale = 1)
    private BigDecimal maxExperience;

    @Column(name = "salary_min", precision = 12, scale = 2)
    private BigDecimal salaryMin;

    @Column(name = "salary_max", precision = 12, scale = 2)
    private BigDecimal salaryMax;

    @Column(nullable = false, length = 3)
    private String currency = "USD";

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private JobStatus status = JobStatus.DRAFT;

    @Column(name = "closing_date")
    private LocalDate closingDate;

    @Column(name = "posted_at")
    private Instant postedAt;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(name = "job_required_skills",
            joinColumns = @JoinColumn(name = "job_id"),
            inverseJoinColumns = @JoinColumn(name = "skill_id"))
    private Set<Skill> requiredSkills = new LinkedHashSet<>();

    public void addRequiredSkill(Skill skill) {
        requiredSkills.add(skill);
    }
}
````

---

<a id="s033"></a>
## 033 - `backend/src/main/java/com/hirelens/entity/JobStatus.java`

````java
package com.hirelens.entity;

public enum JobStatus {
    DRAFT,
    OPEN,
    CLOSED
}
````

---

<a id="s034"></a>
## 034 - `backend/src/main/java/com/hirelens/entity/MatchResult.java`

````java
package com.hirelens.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "match_results")
public class MatchResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "application_id", nullable = false, unique = true)
    private Application application;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal score;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "matched_skills", nullable = false)
    private List<String> matchedSkills = new ArrayList<>();

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "missing_skills", nullable = false)
    private List<String> missingSkills = new ArrayList<>();

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "additional_skills", nullable = false)
    private List<String> additionalSkills = new ArrayList<>();

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "suggested_skills", nullable = false)
    private List<String> suggestedSkills = new ArrayList<>();

    @Column(nullable = false, columnDefinition = "text")
    private String explanation;

    @Column(name = "analyzed_at", nullable = false)
    private Instant analyzedAt;

    @PrePersist
    protected void onCreate() {
        if (analyzedAt == null) {
            analyzedAt = Instant.now();
        }
    }
}
````

---

<a id="s035"></a>
## 035 - `backend/src/main/java/com/hirelens/entity/RecruiterProfile.java`

````java
package com.hirelens.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "recruiter_profiles")
public class RecruiterProfile extends AuditableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @Column(name = "job_title", length = 120)
    private String jobTitle;

    @Column(length = 40)
    private String phone;
}
````

---

<a id="s036"></a>
## 036 - `backend/src/main/java/com/hirelens/entity/Resume.java`

````java
package com.hirelens.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;
import java.util.LinkedHashSet;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "resumes")
public class Resume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "candidate_id", nullable = false)
    private CandidateProfile candidate;

    @Column(name = "original_filename", nullable = false, length = 255)
    private String originalFilename;

    @Column(name = "stored_filename", nullable = false, unique = true, length = 500)
    private String storedFilename;

    @Column(name = "content_type", nullable = false, length = 120)
    private String contentType;

    @Column(name = "size_bytes", nullable = false)
    private long sizeBytes;

    @Column(name = "extracted_text", columnDefinition = "text")
    private String extractedText;

    @Column(name = "education_summary", columnDefinition = "text")
    private String educationSummary;

    @Column(name = "experience_summary", columnDefinition = "text")
    private String experienceSummary;

    @Enumerated(EnumType.STRING)
    @Column(name = "analysis_status", nullable = false, length = 20)
    private AnalysisStatus analysisStatus = AnalysisStatus.PENDING;

    @Column(name = "error_message", length = 500)
    private String errorMessage;

    @Column(name = "is_primary", nullable = false)
    private boolean primaryResume;

    @Column(name = "parsed_at")
    private Instant parsedAt;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(name = "resume_skills",
            joinColumns = @JoinColumn(name = "resume_id"),
            inverseJoinColumns = @JoinColumn(name = "skill_id"))
    private Set<Skill> skills = new LinkedHashSet<>();

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = Instant.now();
        }
    }
}
````

---

<a id="s037"></a>
## 037 - `backend/src/main/java/com/hirelens/entity/Role.java`

````java
package com.hirelens.entity;

public enum Role {
    CANDIDATE,
    RECRUITER,
    ADMIN
}
````

---

<a id="s038"></a>
## 038 - `backend/src/main/java/com/hirelens/entity/Skill.java`

````java
package com.hirelens.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "skills")
public class Skill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 80)
    private String name;

    @Column(nullable = false, length = 60)
    private String category;

    public Skill(String name, String category) {
        this.name = name;
        this.category = category;
    }
}
````

---

<a id="s039"></a>
## 039 - `backend/src/main/java/com/hirelens/entity/User.java`

````java
package com.hirelens.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "users")
public class User extends AuditableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 120)
    private String fullName;

    @Column(nullable = false, length = 190)
    private String email;

    @Column(name = "password_hash", nullable = false, length = 100)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role;

    @Column(nullable = false)
    private boolean active = true;

    @OneToOne(mappedBy = "user", fetch = FetchType.LAZY)
    private CandidateProfile candidateProfile;

    @OneToOne(mappedBy = "user", fetch = FetchType.LAZY)
    private RecruiterProfile recruiterProfile;
}
````

---

<a id="s040"></a>
## 040 - `backend/src/main/java/com/hirelens/entity/WorkMode.java`

````java
package com.hirelens.entity;

public enum WorkMode {
    ONSITE,
    HYBRID,
    REMOTE
}
````

---

<a id="s041"></a>
## 041 - `backend/src/main/java/com/hirelens/exception/ApiError.java`

````java
package com.hirelens.exception;

import java.time.Instant;
import java.util.Map;

public record ApiError(
        Instant timestamp,
        int status,
        String error,
        String message,
        String path,
        Map<String, String> fieldErrors
) {
    public static ApiError of(int status, String error, String message, String path) {
        return new ApiError(Instant.now(), status, error, message, path, null);
    }

    public static ApiError validation(String message, String path, Map<String, String> fieldErrors) {
        return new ApiError(Instant.now(), 400, "Bad Request", message, path, fieldErrors);
    }
}
````

---

<a id="s042"></a>
## 042 - `backend/src/main/java/com/hirelens/exception/BadRequestException.java`

````java
package com.hirelens.exception;

public class BadRequestException extends RuntimeException {
    public BadRequestException(String message) {
        super(message);
    }
}
````

---

<a id="s043"></a>
## 043 - `backend/src/main/java/com/hirelens/exception/ConflictException.java`

````java
package com.hirelens.exception;

public class ConflictException extends RuntimeException {
    public ConflictException(String message) {
        super(message);
    }
}
````

---

<a id="s044"></a>
## 044 - `backend/src/main/java/com/hirelens/exception/ForbiddenException.java`

````java
package com.hirelens.exception;

public class ForbiddenException extends RuntimeException {
    public ForbiddenException(String message) {
        super(message);
    }
}
````

---

<a id="s045"></a>
## 045 - `backend/src/main/java/com/hirelens/exception/GlobalExceptionHandler.java`

````java
package com.hirelens.exception;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import org.springframework.web.multipart.support.MissingServletRequestPartException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.util.LinkedHashMap;
import java.util.Map;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiError> handleNotFound(ResourceNotFoundException ex, HttpServletRequest request) {
        return build(HttpStatus.NOT_FOUND, ex.getMessage(), request);
    }

    @ExceptionHandler(BadRequestException.class)
    public ResponseEntity<ApiError> handleBadRequest(BadRequestException ex, HttpServletRequest request) {
        return build(HttpStatus.BAD_REQUEST, ex.getMessage(), request);
    }

    @ExceptionHandler(ConflictException.class)
    public ResponseEntity<ApiError> handleConflict(ConflictException ex, HttpServletRequest request) {
        return build(HttpStatus.CONFLICT, ex.getMessage(), request);
    }

    @ExceptionHandler(ForbiddenException.class)
    public ResponseEntity<ApiError> handleForbidden(ForbiddenException ex, HttpServletRequest request) {
        return build(HttpStatus.FORBIDDEN, ex.getMessage(), request);
    }

    @ExceptionHandler(UnauthorizedException.class)
    public ResponseEntity<ApiError> handleUnauthorized(UnauthorizedException ex, HttpServletRequest request) {
        return build(HttpStatus.UNAUTHORIZED, ex.getMessage(), request);
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ApiError> handleAccessDenied(AccessDeniedException ex, HttpServletRequest request) {
        return build(HttpStatus.FORBIDDEN, "You do not have permission to perform this action.", request);
    }

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<ApiError> handleBadCredentials(BadCredentialsException ex, HttpServletRequest request) {
        return build(HttpStatus.UNAUTHORIZED, "Invalid email or password.", request);
    }

    @ExceptionHandler(DisabledException.class)
    public ResponseEntity<ApiError> handleDisabled(DisabledException ex, HttpServletRequest request) {
        return build(HttpStatus.FORBIDDEN, "This account has been deactivated. Contact a platform administrator.", request);
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<ApiError> handleAuthentication(AuthenticationException ex, HttpServletRequest request) {
        return build(HttpStatus.UNAUTHORIZED, "Authentication is required.", request);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiError> handleValidation(MethodArgumentNotValidException ex, HttpServletRequest request) {
        Map<String, String> errors = new LinkedHashMap<>();
        for (FieldError error : ex.getBindingResult().getFieldErrors()) {
            errors.putIfAbsent(error.getField(), error.getDefaultMessage());
        }
        ApiError body = ApiError.validation("Please correct the highlighted fields.", request.getRequestURI(), errors);
        return ResponseEntity.badRequest().body(body);
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ApiError> handleConstraintViolation(ConstraintViolationException ex, HttpServletRequest request) {
        Map<String, String> errors = new LinkedHashMap<>();
        ex.getConstraintViolations().forEach(v ->
                errors.put(v.getPropertyPath().toString(), v.getMessage()));
        ApiError body = ApiError.validation("Please correct the highlighted fields.", request.getRequestURI(), errors);
        return ResponseEntity.badRequest().body(body);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiError> handleUnreadable(HttpMessageNotReadableException ex, HttpServletRequest request) {
        return build(HttpStatus.BAD_REQUEST, "The request body is missing or malformed.", request);
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<ApiError> handleTypeMismatch(MethodArgumentTypeMismatchException ex, HttpServletRequest request) {
        return build(HttpStatus.BAD_REQUEST, "Invalid value for parameter '" + ex.getName() + "'.", request);
    }

    @ExceptionHandler(MissingServletRequestPartException.class)
    public ResponseEntity<ApiError> handleMissingPart(MissingServletRequestPartException ex, HttpServletRequest request) {
        return build(HttpStatus.BAD_REQUEST, "Required file part '" + ex.getRequestPartName() + "' is missing.", request);
    }

    @ExceptionHandler(MaxUploadSizeExceededException.class)
    public ResponseEntity<ApiError> handleUploadSize(MaxUploadSizeExceededException ex, HttpServletRequest request) {
        return build(HttpStatus.PAYLOAD_TOO_LARGE, "The uploaded file is too large.", request);
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ApiError> handleDataIntegrity(DataIntegrityViolationException ex, HttpServletRequest request) {
        log.warn("Data integrity violation at {}: {}", request.getRequestURI(), ex.getMostSpecificCause().getMessage());
        return build(HttpStatus.CONFLICT, "That operation conflicts with existing data.", request);
    }

    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<ApiError> handleNoResource(NoResourceFoundException ex, HttpServletRequest request) {
        return build(HttpStatus.NOT_FOUND, "Resource not found.", request);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiError> handleUnexpected(Exception ex, HttpServletRequest request) {
        log.error("Unhandled exception at {}", request.getRequestURI(), ex);
        return build(HttpStatus.INTERNAL_SERVER_ERROR, "An unexpected error occurred. Please try again.", request);
    }

    private ResponseEntity<ApiError> build(HttpStatusCode status, String message, HttpServletRequest request) {
        String reason = HttpStatus.valueOf(status.value()).getReasonPhrase();
        return ResponseEntity.status(status).body(ApiError.of(status.value(), reason, message, request.getRequestURI()));
    }
}
````

---

<a id="s046"></a>
## 046 - `backend/src/main/java/com/hirelens/exception/ResourceNotFoundException.java`

````java
package com.hirelens.exception;

public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
````

---

<a id="s047"></a>
## 047 - `backend/src/main/java/com/hirelens/exception/UnauthorizedException.java`

````java
package com.hirelens.exception;

public class UnauthorizedException extends RuntimeException {
    public UnauthorizedException(String message) {
        super(message);
    }
}
````

---

<a id="s048"></a>
## 048 - `backend/src/main/java/com/hirelens/HireLensApplication.java`

````java
package com.hirelens;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class HireLensApplication {

    public static void main(String[] args) {
        SpringApplication.run(HireLensApplication.class, args);
    }
}
````

---

<a id="s049"></a>
## 049 - `backend/src/main/java/com/hirelens/mapper/ApplicationMapper.java`

````java
package com.hirelens.mapper;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.entity.Application;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.MatchResult;
import com.hirelens.entity.Skill;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Comparator;
import java.util.List;

@Component
@RequiredArgsConstructor
public class ApplicationMapper {

    private final JobMapper jobMapper;
    private final ResumeMapper resumeMapper;

    public ApplicationDtos.ApplicationResponse toResponse(Application application) {
        return toResponse(application, null);
    }

    public ApplicationDtos.ApplicationResponse toResponse(Application application,
                                                          JobDtos.MatchDtos.MatchResponse matchOverride) {
        List<String> candidateSkills = application.getResume().getSkills().stream()
                .map(Skill::getName)
                .sorted(Comparator.naturalOrder())
                .toList();
        CandidateProfile candidate = application.getCandidate();
        ApplicationDtos.CandidateSummary candidateSummary = new ApplicationDtos.CandidateSummary(
                candidate.getId(),
                candidate.getUser().getFullName(),
                candidate.getUser().getEmail(),
                candidate.getHeadline(),
                candidate.getBio(),
                candidate.getLocation(),
                candidate.getPhone(),
                candidate.getExperienceYears(),
                candidate.getEducationSummary(),
                candidate.getProfilePicturePath() != null,
                candidateSkills);

        JobDtos.MatchDtos.MatchResponse match = matchOverride != null
                ? matchOverride
                : toMatchResponse(application.getMatchResult(), jobMapper.requiredSkillNames(application.getJob()));

        return new ApplicationDtos.ApplicationResponse(
                application.getId(),
                application.getStatus(),
                application.getCoverLetter(),
                application.getRecruiterNote(),
                application.getAppliedAt(),
                application.getUpdatedAt(),
                jobMapper.toSummary(application.getJob()),
                candidateSummary,
                resumeMapper.toSummary(application.getResume()),
                match);
    }

    public JobDtos.MatchDtos.MatchResponse toMatchResponse(MatchResult result, List<String> requiredSkills) {
        if (result == null) {
            return null;
        }
        return new JobDtos.MatchDtos.MatchResponse(
                result.getScore(),
                requiredSkills,
                result.getMatchedSkills(),
                result.getMissingSkills(),
                result.getAdditionalSkills(),
                result.getSuggestedSkills(),
                result.getExplanation());
    }
}
````

---

<a id="s050"></a>
## 050 - `backend/src/main/java/com/hirelens/mapper/JobMapper.java`

````java
package com.hirelens.mapper;

import com.hirelens.dto.JobDtos;
import com.hirelens.entity.Job;
import com.hirelens.entity.Skill;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Comparator;

@Component
@RequiredArgsConstructor
public class JobMapper {

    private final ProfileMapper profileMapper;

    public JobDtos.JobSummaryResponse toSummary(Job job) {
        return toSummary(job, 0);
    }

    public JobDtos.JobSummaryResponse toSummary(Job job, long applicantCount) {
        return new JobDtos.JobSummaryResponse(
                job.getId(),
                job.getTitle(),
                job.getCompany().getName(),
                job.getCompany().getLogoUrl(),
                job.getLocation(),
                job.getEmploymentType(),
                job.getWorkMode(),
                job.getStatus(),
                job.getMinExperience(),
                job.getMaxExperience(),
                job.getSalaryMin(),
                job.getSalaryMax(),
                job.getCurrency(),
                job.getPostedAt(),
                job.getCreatedAt(),
                requiredSkillNames(job),
                applicantCount);
    }

    public JobDtos.JobDetailResponse toDetail(Job job, JobDtos.MatchDtos.MatchResponse match,
                                               boolean applied, long applicantCount) {
        return new JobDtos.JobDetailResponse(
                job.getId(),
                job.getTitle(),
                job.getDescription(),
                job.getResponsibilities(),
                job.getQualifications(),
                job.getCompany().getName(),
                job.getCompany().getLogoUrl(),
                profileMapper.toCompanyResponse(job.getCompany()),
                job.getRecruiter().getUser().getFullName(),
                job.getLocation(),
                job.getEmploymentType(),
                job.getWorkMode(),
                job.getStatus(),
                job.getMinExperience(),
                job.getMaxExperience(),
                job.getSalaryMin(),
                job.getSalaryMax(),
                job.getCurrency(),
                job.getClosingDate(),
                job.getPostedAt(),
                job.getCreatedAt(),
                requiredSkillNames(job),
                applicantCount,
                match,
                applied);
    }

    public java.util.List<String> requiredSkillNames(Job job) {
        return job.getRequiredSkills().stream()
                .map(Skill::getName)
                .sorted(Comparator.naturalOrder())
                .toList();
    }
}
````

---

<a id="s051"></a>
## 051 - `backend/src/main/java/com/hirelens/mapper/ProfileMapper.java`

````java
package com.hirelens.mapper;

import com.hirelens.dto.AuthDtos;
import com.hirelens.dto.ProfileDtos;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.Company;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.entity.User;
import org.springframework.stereotype.Component;

@Component
public class ProfileMapper {

    public ProfileDtos.CandidateProfileResponse toCandidateResponse(CandidateProfile profile) {
        User user = profile.getUser();
        return new ProfileDtos.CandidateProfileResponse(
                profile.getId(),
                user.getFullName(),
                user.getEmail(),
                profile.getHeadline(),
                profile.getBio(),
                profile.getLocation(),
                profile.getPhone(),
                profile.getExperienceYears(),
                profile.getEducationSummary(),
                profile.getProfilePicturePath() != null,
                profile.getCreatedAt());
    }

    public ProfileDtos.RecruiterProfileResponse toRecruiterResponse(RecruiterProfile profile) {
        User user = profile.getUser();
        return new ProfileDtos.RecruiterProfileResponse(
                profile.getId(),
                user.getFullName(),
                user.getEmail(),
                profile.getJobTitle(),
                profile.getPhone(),
                toCompanyResponse(profile.getCompany()));
    }

    public ProfileDtos.CompanyResponse toCompanyResponse(Company company) {
        if (company == null) {
            return null;
        }
        return new ProfileDtos.CompanyResponse(
                company.getId(),
                company.getName(),
                company.getWebsite(),
                company.getIndustry(),
                company.getCompanySize(),
                company.getLocation(),
                company.getDescription(),
                company.getLogoUrl());
    }

    public AuthDtos.UserSummary toUserSummary(User user) {
        return new AuthDtos.UserSummary(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                user.isActive(),
                user.getCreatedAt());
    }
}
````

---

<a id="s052"></a>
## 052 - `backend/src/main/java/com/hirelens/mapper/ResumeMapper.java`

````java
package com.hirelens.mapper;

import com.hirelens.dto.ResumeDtos;
import com.hirelens.entity.Resume;
import com.hirelens.entity.Skill;
import org.springframework.stereotype.Component;

import java.util.Comparator;
import java.util.List;

@Component
public class ResumeMapper {

    public ResumeDtos.ResumeSummaryResponse toSummary(Resume resume) {
        return new ResumeDtos.ResumeSummaryResponse(
                resume.getId(),
                resume.getOriginalFilename(),
                resume.getContentType(),
                resume.getSizeBytes(),
                resume.isPrimaryResume(),
                resume.getAnalysisStatus(),
                skillNames(resume),
                resume.getEducationSummary(),
                resume.getExperienceSummary(),
                resume.getParsedAt(),
                resume.getCreatedAt());
    }

    public ResumeDtos.ResumeDetailResponse toDetail(Resume resume) {
        return new ResumeDtos.ResumeDetailResponse(
                resume.getId(),
                resume.getOriginalFilename(),
                resume.getContentType(),
                resume.getSizeBytes(),
                resume.isPrimaryResume(),
                resume.getAnalysisStatus(),
                resume.getErrorMessage(),
                skillNames(resume),
                resume.getEducationSummary(),
                resume.getExperienceSummary(),
                resume.getExtractedText(),
                resume.getParsedAt(),
                resume.getCreatedAt());
    }

    public List<String> skillNames(Resume resume) {
        return resume.getSkills().stream()
                .map(Skill::getName)
                .sorted(Comparator.naturalOrder())
                .toList();
    }
}
````

---

<a id="s053"></a>
## 053 - `backend/src/main/java/com/hirelens/mapper/SkillMapper.java`

````java
package com.hirelens.mapper;

import com.hirelens.dto.SkillDtos;
import com.hirelens.entity.Skill;
import com.hirelens.util.SkillCatalog;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class SkillMapper {

    private final SkillCatalog skillCatalog;

    public SkillDtos.SkillResponse toResponse(Skill skill) {
        return new SkillDtos.SkillResponse(
                skill.getId(),
                skill.getName(),
                skill.getCategory(),
                skillCatalog.learningResource(skill.getName()));
    }
}
````

---

<a id="s054"></a>
## 054 - `backend/src/main/java/com/hirelens/repository/ApplicationRepository.java`

````java
package com.hirelens.repository;

import com.hirelens.entity.Application;
import com.hirelens.entity.ApplicationStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    Optional<Application> findByIdAndCandidateId(Long id, Long candidateId);

    boolean existsByJobIdAndCandidateId(Long jobId, Long candidateId);

    boolean existsByCandidateIdAndJobRecruiterId(Long candidateId, Long recruiterId);

    boolean existsByResumeIdAndJobRecruiterId(Long resumeId, Long recruiterId);

    List<Application> findByJobId(Long jobId);

    boolean existsByResumeId(Long resumeId);

    long countByJobId(Long jobId);

    long countByCandidateId(Long candidateId);

    long countByCandidateIdAndStatus(Long candidateId, ApplicationStatus status);

    long countByJobRecruiterId(Long recruiterId);

    long countByJobRecruiterIdAndStatus(Long recruiterId, ApplicationStatus status);

    long countByStatus(ApplicationStatus status);

    @Query("""
            select a from Application a
            where a.candidate.id = :candidateId
              and (:status is null or a.status = :status)
            """)
    Page<Application> findByCandidate(@Param("candidateId") Long candidateId,
                                      @Param("status") ApplicationStatus status,
                                      Pageable pageable);

    @Query("""
            select a from Application a
            where a.id = :id and a.job.recruiter.id = :recruiterId
            """)
    Optional<Application> findForRecruiter(@Param("id") Long id, @Param("recruiterId") Long recruiterId);

    @Query("""
            select a from Application a
            where a.job.id = :jobId and a.job.recruiter.id = :recruiterId
              and (:status is null or a.status = :status)
              and (:minScore is null or a.matchResult.score >= :minScore)
            """)
    Page<Application> findApplicants(@Param("jobId") Long jobId,
                                     @Param("recruiterId") Long recruiterId,
                                     @Param("status") ApplicationStatus status,
                                     @Param("minScore") java.math.BigDecimal minScore,
                                     Pageable pageable);

    @Query("""
            select a from Application a
            where a.job.id = :jobId and a.job.recruiter.id = :recruiterId
            order by a.matchResult.score desc nulls last, a.appliedAt desc
            """)
    List<Application> findRankedApplicants(@Param("jobId") Long jobId,
                                           @Param("recruiterId") Long recruiterId);

    @Query("""
            select a.status, count(a) from Application a
            where a.job.recruiter.id = :recruiterId
            group by a.status
            """)
    List<Object[]> countByStatusForRecruiter(@Param("recruiterId") Long recruiterId);

    @Query("""
            select a.status, count(a) from Application a
            where a.candidate.id = :candidateId
            group by a.status
            """)
    List<Object[]> countByStatusForCandidate(@Param("candidateId") Long candidateId);

    @Query("""
            select a.status, count(a) from Application a
            group by a.status
            """)
    List<Object[]> countByStatusAll();

    @Query("select avg(m.score) from Application a join a.matchResult m where a.job.recruiter.id = :recruiterId")
    Double averageMatchScoreForRecruiter(@Param("recruiterId") Long recruiterId);

    @Query("select avg(m.score) from Application a join a.matchResult m")
    Double averageMatchScoreAll();

    @Query("""
            select a.job.id, a.job.title, a.job.status, count(a)
            from Application a
            where a.job.recruiter.id = :recruiterId
            group by a.job.id, a.job.title, a.job.status
            order by count(a) desc
            """)
    List<Object[]> applicationsPerJob(@Param("recruiterId") Long recruiterId);

    @Query("""
            select a from Application a
            where a.job.recruiter.id = :recruiterId
            order by a.appliedAt desc
            """)
    List<Application> findRecentForRecruiter(@Param("recruiterId") Long recruiterId, Pageable pageable);

    @Query("""
            select a from Application a
            where a.candidate.id = :candidateId
            order by a.appliedAt desc
            """)
    List<Application> findRecentForCandidate(@Param("candidateId") Long candidateId, Pageable pageable);

    @Query(value = """
            SELECT CAST(a.applied_at AS date) AS day, COUNT(*) AS total
            FROM applications a
            JOIN jobs j ON j.id = a.job_id
            WHERE j.recruiter_id = :recruiterId AND a.applied_at >= :since
            GROUP BY CAST(a.applied_at AS date)
            ORDER BY day
            """, nativeQuery = true)
    List<Object[]> applicationsPerDayForRecruiter(@Param("recruiterId") Long recruiterId,
                                                  @Param("since") Instant since);

    @Query(value = """
            SELECT CAST(a.applied_at AS date) AS day, COUNT(*) AS total
            FROM applications a
            WHERE a.candidate_id = :candidateId AND a.applied_at >= :since
            GROUP BY CAST(a.applied_at AS date)
            ORDER BY day
            """, nativeQuery = true)
    List<Object[]> applicationsPerDayForCandidate(@Param("candidateId") Long candidateId,
                                                  @Param("since") Instant since);

    @Query(value = """
            SELECT CAST(a.applied_at AS date) AS day, COUNT(*) AS total
            FROM applications a
            WHERE a.applied_at >= :since
            GROUP BY CAST(a.applied_at AS date)
            ORDER BY day
            """, nativeQuery = true)
    List<Object[]> applicationsPerDay(@Param("since") Instant since);

    @Query("""
            select a from Application a
            where (:status is null or a.status = :status)
            order by a.appliedAt desc
            """)
    Page<Application> searchForAdmin(@Param("status") ApplicationStatus status, Pageable pageable);
}
````

---

<a id="s055"></a>
## 055 - `backend/src/main/java/com/hirelens/repository/CandidateProfileRepository.java`

````java
package com.hirelens.repository;

import com.hirelens.entity.CandidateProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CandidateProfileRepository extends JpaRepository<CandidateProfile, Long> {

    Optional<CandidateProfile> findByUserId(Long userId);

    boolean existsByUserId(Long userId);
}
````

---

<a id="s056"></a>
## 056 - `backend/src/main/java/com/hirelens/repository/CompanyRepository.java`

````java
package com.hirelens.repository;

import com.hirelens.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CompanyRepository extends JpaRepository<Company, Long> {
}
````

---

<a id="s057"></a>
## 057 - `backend/src/main/java/com/hirelens/repository/JobRepository.java`

````java
package com.hirelens.repository;

import com.hirelens.entity.EmploymentType;
import com.hirelens.entity.Job;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.WorkMode;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface JobRepository extends JpaRepository<Job, Long> {

    Optional<Job> findByIdAndRecruiterId(Long id, Long recruiterId);

    List<Job> findByStatusOrderByPostedAtDesc(JobStatus status);

    @Query("""
            select j from Job j
            where j.status = com.hirelens.entity.JobStatus.OPEN
              and (j.closingDate is null or j.closingDate >= current_date)
            order by j.postedAt desc nulls last, j.createdAt desc
            """)
    List<Job> findOpenJobs();

    List<Job> findByRecruiterIdAndStatus(Long recruiterId, JobStatus status);

    long countByStatus(JobStatus status);

    @Query("""
            select count(j) from Job j
            where j.status = com.hirelens.entity.JobStatus.OPEN
              and (j.closingDate is null or j.closingDate >= current_date)
            """)
    long countOpenActive();

    long countByRecruiterId(Long recruiterId);

    long countByRecruiterIdAndStatus(Long recruiterId, JobStatus status);

    long countByCompanyId(Long companyId);

    List<Job> findTop5ByOrderByCreatedAtDesc();

    Job saveAndFlush(Job job);

    @Query("""
            select j from Job j
            where j.status = :status
              and (j.closingDate is null or j.closingDate >= current_date)
              and (:q is null or lower(j.title) like :q or lower(j.description) like :q or lower(j.company.name) like :q)
              and (:location is null or lower(j.location) like :location)
              and (:employmentType is null or j.employmentType = :employmentType)
              and (:workMode is null or j.workMode = :workMode)
            """)
    Page<Job> searchPublic(@Param("status") JobStatus status,
                           @Param("q") String q,
                           @Param("location") String location,
                           @Param("employmentType") EmploymentType employmentType,
                           @Param("workMode") WorkMode workMode,
                           Pageable pageable);

    @Query("""
            select j from Job j
            where j.recruiter.id = :recruiterId
              and (:status is null or j.status = :status)
              and (:q is null or lower(j.title) like :q)
            """)
    Page<Job> searchForRecruiter(@Param("recruiterId") Long recruiterId,
                                 @Param("status") JobStatus status,
                                 @Param("q") String q,
                                 Pageable pageable);

    @Query("""
            select j from Job j
            where (:status is null or j.status = :status)
              and (:q is null or lower(j.title) like :q or lower(j.company.name) like :q)
            """)
    Page<Job> searchForAdmin(@Param("status") JobStatus status,
                             @Param("q") String q,
                             Pageable pageable);
}
````

---

<a id="s058"></a>
## 058 - `backend/src/main/java/com/hirelens/repository/MatchResultRepository.java`

````java
package com.hirelens.repository;

import com.hirelens.entity.MatchResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface MatchResultRepository extends JpaRepository<MatchResult, Long> {

    Optional<MatchResult> findByApplicationId(Long applicationId);
}
````

---

<a id="s059"></a>
## 059 - `backend/src/main/java/com/hirelens/repository/RecruiterProfileRepository.java`

````java
package com.hirelens.repository;

import com.hirelens.entity.RecruiterProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RecruiterProfileRepository extends JpaRepository<RecruiterProfile, Long> {

    Optional<RecruiterProfile> findByUserId(Long userId);
}
````

---

<a id="s060"></a>
## 060 - `backend/src/main/java/com/hirelens/repository/ResumeRepository.java`

````java
package com.hirelens.repository;

import com.hirelens.entity.Resume;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ResumeRepository extends JpaRepository<Resume, Long> {

    List<Resume> findByCandidateIdOrderByCreatedAtDesc(Long candidateId);

    Optional<Resume> findByIdAndCandidateId(Long id, Long candidateId);

    Optional<Resume> findFirstByCandidateIdAndPrimaryResumeTrueOrderByCreatedAtDesc(Long candidateId);

    List<Resume> findByCandidateIdAndPrimaryResumeTrue(Long candidateId);

    long countByCandidateId(Long candidateId);
}
````

---

<a id="s061"></a>
## 061 - `backend/src/main/java/com/hirelens/repository/SkillRepository.java`

````java
package com.hirelens.repository;

import com.hirelens.entity.Skill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface SkillRepository extends JpaRepository<Skill, Long> {

    Optional<Skill> findByNameIgnoreCase(String name);

    List<Skill> findAllByOrderByNameAsc();

    List<Skill> findByNameIn(Collection<String> names);

    @Query("""
            select s.name, count(distinct j.id)
            from Job j join j.requiredSkills s
            where j.status = com.hirelens.entity.JobStatus.OPEN
            group by s.name
            order by count(distinct j.id) desc, s.name asc
            """)
    List<Object[]> findTopSkillsInOpenJobs();

    @Query("""
            select s.name, count(distinct j.id)
            from Job j join j.requiredSkills s
            where j.recruiter.id = :recruiterId
            group by s.name
            order by count(distinct j.id) desc, s.name asc
            """)
    List<Object[]> findTopSkillsForRecruiter(@Param("recruiterId") Long recruiterId);
}
````

---

<a id="s062"></a>
## 062 - `backend/src/main/java/com/hirelens/repository/UserRepository.java`

````java
package com.hirelens.repository;

import com.hirelens.entity.Role;
import com.hirelens.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);

    long countByRole(Role role);

    long countByRoleAndActiveTrue(Role role);

    long countByActiveTrue();

    long countByActiveFalse();

    List<User> findTop8ByOrderByCreatedAtDesc();

    List<User> findByCreatedAtAfterOrderByCreatedAtAsc(Instant since);

    @Query("""
            select u from User u
            where (:role is null or u.role = :role)
              and (:active is null or u.active = :active)
              and (:q is null or lower(u.fullName) like :q or lower(u.email) like :q)
            """)
    Page<User> search(@Param("role") Role role,
                      @Param("active") Boolean active,
                      @Param("q") String q,
                      Pageable pageable);
}
````

---

<a id="s063"></a>
## 063 - `backend/src/main/java/com/hirelens/security/CurrentUserService.java`

````java
package com.hirelens.security;

import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.entity.User;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.exception.UnauthorizedException;
import com.hirelens.repository.CandidateProfileRepository;
import com.hirelens.repository.RecruiterProfileRepository;
import com.hirelens.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CurrentUserService {

    private final UserRepository userRepository;
    private final CandidateProfileRepository candidateProfileRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;

    public UserPrincipal principal() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !(authentication.getPrincipal() instanceof UserPrincipal principal)) {
            throw new UnauthorizedException("Authentication is required.");
        }
        return principal;
    }

    @Transactional(readOnly = true)
    public User user() {
        return userRepository.findById(principal().getId())
                .orElseThrow(() -> new UnauthorizedException("Your account could not be found."));
    }

    @Transactional(readOnly = true)
    public CandidateProfile candidate() {
        return candidateProfileRepository.findByUserId(principal().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Candidate profile not found."));
    }

    @Transactional(readOnly = true)
    public RecruiterProfile recruiter() {
        return recruiterProfileRepository.findByUserId(principal().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Recruiter profile not found."));
    }
}
````

---

<a id="s064"></a>
## 064 - `backend/src/main/java/com/hirelens/security/CustomUserDetailsService.java`

````java
package com.hirelens.security;

import com.hirelens.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return userRepository.findByEmailIgnoreCase(username)
                .map(UserPrincipal::from)
                .orElseThrow(() -> new UsernameNotFoundException("No account found for that email."));
    }
}
````

---

<a id="s065"></a>
## 065 - `backend/src/main/java/com/hirelens/security/JwtAuthenticationFilter.java`

````java
package com.hirelens.security;

import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final CustomUserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        String header = request.getHeader("Authorization");
        if (!StringUtils.hasText(header) || !header.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        String token = header.substring(7).trim();
        try {
            String email = jwtService.extractUsername(token);
            if (StringUtils.hasText(email) && SecurityContextHolder.getContext().getAuthentication() == null) {
                UserDetails userDetails = userDetailsService.loadUserByUsername(email);
                if (userDetails instanceof UserPrincipal principal && principal.isEnabled()
                        && jwtService.isValid(token, principal)) {
                    UsernamePasswordAuthenticationToken authentication =
                            new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities());
                    authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                    SecurityContextHolder.getContext().setAuthentication(authentication);
                }
            }
        } catch (JwtException | IllegalArgumentException | UsernameNotFoundException ignored) {
            SecurityContextHolder.clearContext();
        }

        filterChain.doFilter(request, response);
    }
}
````

---

<a id="s066"></a>
## 066 - `backend/src/main/java/com/hirelens/security/JwtService.java`

````java
package com.hirelens.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;

@Service
public class JwtService {

    private final SecretKey key;
    private final long expirationMs;

    public JwtService(@Value("${app.jwt.secret}") String secret,
                      @Value("${app.jwt.expiration-ms}") long expirationMs) {
        if (secret == null || secret.getBytes(StandardCharsets.UTF_8).length < 32) {
            throw new IllegalStateException("app.jwt.secret must be at least 32 bytes for HS256");
        }
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.expirationMs = expirationMs;
    }

    public String generateToken(UserPrincipal principal) {
        Instant now = Instant.now();
        return Jwts.builder()
                .subject(principal.getEmail())
                .claim("uid", principal.getId())
                .claim("role", principal.getRole().name())
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusMillis(expirationMs)))
                .signWith(key)
                .compact();
    }

    public String extractUsername(String token) {
        return parse(token).getSubject();
    }

    public boolean isValid(String token, UserPrincipal principal) {
        try {
            Claims claims = parse(token);
            return claims.getSubject().equalsIgnoreCase(principal.getEmail())
                    && claims.getExpiration().after(new Date());
        } catch (JwtException | IllegalArgumentException ex) {
            return false;
        }
    }

    public long getExpirationMs() {
        return expirationMs;
    }

    private Claims parse(String token) {
        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}
````

---

<a id="s067"></a>
## 067 - `backend/src/main/java/com/hirelens/security/RestAccessDeniedHandler.java`

````java
package com.hirelens.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hirelens.exception.ApiError;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class RestAccessDeniedHandler implements AccessDeniedHandler {

    private final ObjectMapper objectMapper;

    @Override
    public void handle(HttpServletRequest request, HttpServletResponse response, AccessDeniedException accessDeniedException)
            throws IOException {
        response.setStatus(HttpServletResponse.SC_FORBIDDEN);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        objectMapper.writeValue(response.getOutputStream(),
                ApiError.of(403, "Forbidden", "You do not have permission to access this resource.", request.getRequestURI()));
    }
}
````

---

<a id="s068"></a>
## 068 - `backend/src/main/java/com/hirelens/security/RestAuthenticationEntryPoint.java`

````java
package com.hirelens.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hirelens.exception.ApiError;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class RestAuthenticationEntryPoint implements AuthenticationEntryPoint {

    private final ObjectMapper objectMapper;

    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response, AuthenticationException authException)
            throws IOException {
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        objectMapper.writeValue(response.getOutputStream(),
                ApiError.of(401, "Unauthorized", "Authentication is required to access this resource.", request.getRequestURI()));
    }
}
````

---

<a id="s069"></a>
## 069 - `backend/src/main/java/com/hirelens/security/UserPrincipal.java`

````java
package com.hirelens.security;

import com.hirelens.entity.Role;
import com.hirelens.entity.User;
import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

@Getter
public class UserPrincipal implements UserDetails {

    private final Long id;
    private final String fullName;
    private final String email;
    private final String password;
    private final Role role;
    private final boolean active;

    public UserPrincipal(Long id, String fullName, String email, String password, Role role, boolean active) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.password = password;
        this.role = role;
        this.active = active;
    }

    public static UserPrincipal from(User user) {
        return new UserPrincipal(user.getId(), user.getFullName(), user.getEmail(),
                user.getPasswordHash(), user.getRole(), user.isActive());
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
    }

    @Override
    public String getUsername() {
        return email;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return active;
    }
}
````

---

<a id="s070"></a>
## 070 - `backend/src/main/java/com/hirelens/service/AdminService.java`

````java
package com.hirelens.service;

import com.hirelens.dto.AuthDtos;
import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.dto.SkillDtos;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.entity.Job;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.Role;
import com.hirelens.entity.User;
import com.hirelens.exception.BadRequestException;
import com.hirelens.exception.ConflictException;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.mapper.JobMapper;
import com.hirelens.mapper.ProfileMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.CompanyRepository;
import com.hirelens.repository.JobRepository;
import com.hirelens.repository.SkillRepository;
import com.hirelens.repository.UserRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.util.SkillCatalog;
import com.hirelens.util.TimeSeriesUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;
    private final ApplicationRepository applicationRepository;
    private final SkillRepository skillRepository;
    private final CurrentUserService currentUserService;
    private final ProfileMapper profileMapper;
    private final JobMapper jobMapper;
    private final SkillCatalog skillCatalog;

    @Transactional(readOnly = true)
    public DashboardDtos.AdminDashboardResponse dashboard() {
        long candidates = userRepository.countByRole(Role.CANDIDATE);
        long recruiters = userRepository.countByRole(Role.RECRUITER);
        long admins = userRepository.countByRole(Role.ADMIN);
        Map<String, Long> roleCounts = new LinkedHashMap<>();
        roleCounts.put(Role.CANDIDATE.name(), candidates);
        roleCounts.put(Role.RECRUITER.name(), recruiters);
        roleCounts.put(Role.ADMIN.name(), admins);

        Map<String, Long> jobCounts = jobStatusCounts();
        Map<String, Long> applicationCounts = applicationStatusCounts();

        List<AuthDtos.UserSummary> recentUsers = userRepository.findTop8ByOrderByCreatedAtDesc().stream()
                .map(profileMapper::toUserSummary).toList();

        return new DashboardDtos.AdminDashboardResponse(
                userRepository.count(),
                candidates,
                recruiters,
                admins,
                userRepository.countByActiveTrue(),
                userRepository.countByActiveFalse(),
                jobRepository.count(),
                jobRepository.countByStatus(JobStatus.OPEN),
                applicationRepository.count(),
                companyRepository.count(),
                roleCounts,
                jobCounts,
                applicationCounts,
                TimeSeriesUtil.fillDaily(applicationRepository.applicationsPerDay(TimeSeriesUtil.sinceDays(30)), 30),
                recentUsers,
                topSkills(5));
    }

    @Transactional(readOnly = true)
    public DashboardDtos.AdminAnalyticsResponse analytics() {
        Instant since = TimeSeriesUtil.sinceDays(30);
        List<User> newUsers = userRepository.findByCreatedAtAfterOrderByCreatedAtAsc(since);
        Map<LocalDate, Long> userDays = new LinkedHashMap<>();
        for (User user : newUsers) {
            LocalDate day = user.getCreatedAt().atZone(ZoneOffset.UTC).toLocalDate();
            userDays.merge(day, 1L, Long::sum);
        }
        List<DashboardDtos.TimePointResponse> userTrend = new ArrayList<>();
        LocalDate today = LocalDate.now(ZoneOffset.UTC);
        for (int i = 29; i >= 0; i--) {
            LocalDate day = today.minusDays(i);
            userTrend.add(new DashboardDtos.TimePointResponse(day.toString(), userDays.getOrDefault(day, 0L)));
        }

        Double avg = applicationRepository.averageMatchScoreAll();
        return new DashboardDtos.AdminAnalyticsResponse(
                userRepository.count(),
                newUsers.size(),
                jobRepository.count(),
                applicationRepository.count(),
                avg == null ? 0.0 : Math.round(avg * 10.0) / 10.0,
                roleCounts(),
                jobStatusCounts(),
                applicationStatusCounts(),
                TimeSeriesUtil.fillDaily(applicationRepository.applicationsPerDay(TimeSeriesUtil.sinceDays(30)), 30),
                userTrend,
                topSkills(8));
    }

    @Transactional(readOnly = true)
    public PageResponse<AuthDtos.UserSummary> listUsers(Role role, Boolean active, String query,
                                                        int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size),
                Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<User> users = userRepository.search(role, active, like(query), pageable);
        return PageResponse.from(users, profileMapper::toUserSummary);
    }

    @Transactional
    public AuthDtos.UserSummary setUserActive(Long userId, boolean active) {
        User admin = currentUserService.user();
        User target = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));
        if (target.getId().equals(admin.getId()) && !active) {
            throw new BadRequestException("You cannot deactivate your own administrator account.");
        }
        if (target.getRole() == Role.ADMIN && target.isActive() && !active
                && userRepository.countByRoleAndActiveTrue(Role.ADMIN) <= 1) {
            throw new ConflictException("At least one active administrator must remain.");
        }
        target.setActive(active);
        return profileMapper.toUserSummary(userRepository.save(target));
    }

    @Transactional(readOnly = true)
    public PageResponse<JobDtos.JobSummaryResponse> listJobs(JobStatus status, String query, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size),
                Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Job> jobs = jobRepository.searchForAdmin(status, like(query), pageable);
        return PageResponse.from(jobs, job -> jobMapper.toSummary(job, applicationRepository.countByJobId(job.getId())));
    }

    @Transactional
    public JobDtos.JobSummaryResponse setJobStatus(Long jobId, JobStatus status) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found."));
        job.setStatus(status);
        if (status == JobStatus.OPEN && job.getPostedAt() == null) {
            job.setPostedAt(Instant.now());
        }
        job = jobRepository.save(job);
        return jobMapper.toSummary(job, applicationRepository.countByJobId(jobId));
    }

    private Map<String, Long> roleCounts() {
        Map<String, Long> counts = new LinkedHashMap<>();
        for (Role role : Role.values()) {
            counts.put(role.name(), userRepository.countByRole(role));
        }
        return counts;
    }

    private Map<String, Long> jobStatusCounts() {
        Map<String, Long> counts = new LinkedHashMap<>();
        for (JobStatus status : JobStatus.values()) {
            counts.put(status.name(), jobRepository.countByStatus(status));
        }
        return counts;
    }

    private Map<String, Long> applicationStatusCounts() {
        Map<String, Long> counts = new LinkedHashMap<>();
        for (ApplicationStatus status : ApplicationStatus.values()) {
            counts.put(status.name(), 0L);
        }
        for (Object[] row : applicationRepository.countByStatusAll()) {
            counts.put(((ApplicationStatus) row[0]).name(), ((Number) row[1]).longValue());
        }
        return counts;
    }

    private List<SkillDtos.SkillDemandResponse> topSkills(int limit) {
        return skillRepository.findTopSkillsInOpenJobs().stream()
                .limit(limit)
                .map(row -> new SkillDtos.SkillDemandResponse(
                        (String) row[0],
                        skillCatalog.categoryOf((String) row[0]),
                        ((Number) row[1]).longValue(),
                        skillCatalog.learningResource((String) row[0]),
                        false))
                .toList();
    }

    private int clampSize(int size) {
        return Math.min(50, Math.max(1, size));
    }

    private String like(String value) {
        return value == null || value.isBlank() ? null : "%" + value.trim().toLowerCase(Locale.ROOT) + "%";
    }
}
````

---

<a id="s071"></a>
## 071 - `backend/src/main/java/com/hirelens/service/AuthService.java`

````java
package com.hirelens.service;

import com.hirelens.dto.AuthDtos;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.Company;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.entity.Role;
import com.hirelens.entity.User;
import com.hirelens.exception.ConflictException;
import com.hirelens.mapper.ProfileMapper;
import com.hirelens.repository.CandidateProfileRepository;
import com.hirelens.repository.CompanyRepository;
import com.hirelens.repository.RecruiterProfileRepository;
import com.hirelens.repository.UserRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.security.JwtService;
import com.hirelens.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final CandidateProfileRepository candidateProfileRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final CompanyRepository companyRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final ProfileMapper profileMapper;
    private final CurrentUserService currentUserService;

    @Transactional
    public AuthDtos.AuthResponse registerCandidate(AuthDtos.CandidateRegisterRequest request) {
        String email = normalizeEmail(request.email());
        ensureEmailAvailable(email);

        User user = new User();
        user.setFullName(request.fullName().trim());
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(Role.CANDIDATE);
        user = userRepository.save(user);

        CandidateProfile profile = new CandidateProfile();
        profile.setUser(user);
        profile.setHeadline(trimToNull(request.headline()));
        profile.setLocation(trimToNull(request.location()));
        candidateProfileRepository.save(profile);

        return authResponse(user);
    }

    @Transactional
    public AuthDtos.AuthResponse registerRecruiter(AuthDtos.RecruiterRegisterRequest request) {
        String email = normalizeEmail(request.email());
        ensureEmailAvailable(email);

        Company company = new Company();
        company.setName(request.companyName().trim());
        company.setWebsite(trimToNull(request.companyWebsite()));
        company.setIndustry(trimToNull(request.companyIndustry()));
        company.setLocation(trimToNull(request.companyLocation()));
        company = companyRepository.save(company);

        User user = new User();
        user.setFullName(request.fullName().trim());
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(Role.RECRUITER);
        user = userRepository.save(user);

        RecruiterProfile profile = new RecruiterProfile();
        profile.setUser(user);
        profile.setCompany(company);
        profile.setJobTitle(trimToNull(request.jobTitle()));
        recruiterProfileRepository.save(profile);

        return authResponse(user);
    }

    @Transactional(readOnly = true)
    public AuthDtos.AuthResponse login(AuthDtos.LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(normalizeEmail(request.email()), request.password()));
        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        return authResponse(principal);
    }

    @Transactional(readOnly = true)
    public AuthDtos.UserSummary me() {
        return profileMapper.toUserSummary(currentUserService.user());
    }

    private AuthDtos.AuthResponse authResponse(User user) {
        return authResponse(UserPrincipal.from(user));
    }

    private AuthDtos.AuthResponse authResponse(UserPrincipal principal) {
        String token = jwtService.generateToken(principal);
        AuthDtos.UserSummary summary = new AuthDtos.UserSummary(
                principal.getId(), principal.getFullName(), principal.getEmail(),
                principal.getRole(), principal.isActive(), null);
        return new AuthDtos.AuthResponse(token, "Bearer", jwtService.getExpirationMs(), summary);
    }

    private void ensureEmailAvailable(String email) {
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ConflictException("An account with that email already exists.");
        }
    }

    private String normalizeEmail(String email) {
        return email == null ? "" : email.trim().toLowerCase(Locale.ROOT);
    }

    private String trimToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
````

---

<a id="s072"></a>
## 072 - `backend/src/main/java/com/hirelens/service/CandidateDashboardService.java`

````java
package com.hirelens.service;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.ResumeDtos;
import com.hirelens.entity.Application;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.Resume;
import com.hirelens.mapper.ApplicationMapper;
import com.hirelens.mapper.ResumeMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.ResumeRepository;
import com.hirelens.security.CurrentUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CandidateDashboardService {

    private final CurrentUserService currentUserService;
    private final ApplicationRepository applicationRepository;
    private final ResumeRepository resumeRepository;
    private final CandidateJobService candidateJobService;
    private final ApplicationMapper applicationMapper;
    private final ResumeMapper resumeMapper;

    @Transactional(readOnly = true)
    public DashboardDtos.CandidateDashboardResponse dashboard() {
        CandidateProfile candidate = currentUserService.candidate();
        Long candidateId = candidate.getId();
        Resume primary = resumeRepository
                .findFirstByCandidateIdAndPrimaryResumeTrueOrderByCreatedAtDesc(candidateId).orElse(null);

        Map<String, Long> statusCounts = emptyStatusCounts();
        for (Object[] row : applicationRepository.countByStatusForCandidate(candidateId)) {
            statusCounts.put(((ApplicationStatus) row[0]).name(), ((Number) row[1]).longValue());
        }
        long total = statusCounts.values().stream().mapToLong(Long::longValue).sum();
        long active = statusCounts.get(ApplicationStatus.APPLIED.name())
                + statusCounts.get(ApplicationStatus.REVIEWING.name())
                + statusCounts.get(ApplicationStatus.SHORTLISTED.name())
                + statusCounts.get(ApplicationStatus.INTERVIEW.name())
                + statusCounts.get(ApplicationStatus.OFFERED.name());
        long offers = statusCounts.get(ApplicationStatus.OFFERED.name()) + statusCounts.get(ApplicationStatus.HIRED.name());

        List<Application> recent = applicationRepository.findRecentForCandidate(candidateId, PageRequest.of(0, 5));
        List<ApplicationDtos.ApplicationResponse> recentResponses = recent.stream()
                .map(applicationMapper::toResponse).toList();

        DashboardDtos.SkillGapResponse gap = candidateJobService.skillGap();
        int skillCount = primary == null ? 0 : primary.getSkills().size();
        ResumeDtos.ResumeSummaryResponse primaryResponse = primary == null ? null : resumeMapper.toSummary(primary);

        return new DashboardDtos.CandidateDashboardResponse(
                profileCompletion(candidate, primary),
                total,
                active,
                statusCounts.get(ApplicationStatus.INTERVIEW.name()),
                offers,
                resumeRepository.countByCandidateId(candidateId),
                skillCount,
                primaryResponse,
                gap.recommendedJobs().stream().limit(4).toList(),
                recentResponses,
                statusCounts,
                gap.topMissingSkills().stream().limit(4).toList());
    }

    private Map<String, Long> emptyStatusCounts() {
        Map<String, Long> counts = new LinkedHashMap<>();
        for (ApplicationStatus status : ApplicationStatus.values()) {
            counts.put(status.name(), 0L);
        }
        return counts;
    }

    private int profileCompletion(CandidateProfile candidate, Resume primary) {
        int score = 0;
        if (hasText(candidate.getHeadline())) score += 10;
        if (hasText(candidate.getBio())) score += 10;
        if (hasText(candidate.getLocation())) score += 10;
        if (hasText(candidate.getPhone())) score += 5;
        if (candidate.getExperienceYears() != null) score += 10;
        if (hasText(candidate.getEducationSummary())) score += 10;
        if (primary != null) score += 25;
        if (primary != null && primary.getSkills().size() >= 3) score += 20;
        return Math.min(100, score);
    }

    private boolean hasText(String value) {
        return value != null && !value.isBlank();
    }
}
````

---

<a id="s073"></a>
## 073 - `backend/src/main/java/com/hirelens/service/CandidateJobService.java`

````java
package com.hirelens.service;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.dto.SkillDtos;
import com.hirelens.entity.AnalysisStatus;
import com.hirelens.entity.Application;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.EmploymentType;
import com.hirelens.entity.Job;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.Resume;
import com.hirelens.entity.Skill;
import com.hirelens.entity.WorkMode;
import com.hirelens.exception.BadRequestException;
import com.hirelens.exception.ConflictException;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.mapper.ApplicationMapper;
import com.hirelens.mapper.JobMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.JobRepository;
import com.hirelens.repository.ResumeRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.service.intelligence.MatchAnalysis;
import com.hirelens.util.SkillCatalog;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class CandidateJobService {

    private final CurrentUserService currentUserService;
    private final JobRepository jobRepository;
    private final ResumeRepository resumeRepository;
    private final ApplicationRepository applicationRepository;
    private final JobMapper jobMapper;
    private final ApplicationMapper applicationMapper;
    private final MatchService matchService;
    private final SkillCatalog skillCatalog;

    @Transactional(readOnly = true)
    public PageResponse<JobDtos.JobWithMatchResponse> browseJobs(String query, String location,
                                                                 EmploymentType employmentType,
                                                                 WorkMode workMode, int page, int size) {
        CandidateProfile candidate = currentUserService.candidate();
        Resume primary = primaryResume(candidate.getId());
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size),
                Sort.by(Sort.Order.desc("postedAt"), Sort.Order.desc("createdAt")));
        Page<Job> jobs = jobRepository.searchPublic(JobStatus.OPEN, like(query), like(location),
                employmentType, workMode, pageable);
        return PageResponse.from(jobs, job -> toJobWithMatch(job, primary, candidate.getId()));
    }

    @Transactional(readOnly = true)
    public JobDtos.JobDetailResponse getJob(Long jobId) {
        CandidateProfile candidate = currentUserService.candidate();
        Job job = jobRepository.findById(jobId)
                .filter(found -> found.getStatus() == JobStatus.OPEN)
                .orElseThrow(() -> new ResourceNotFoundException("This job is not open or no longer exists."));
        if (job.getClosingDate() != null && job.getClosingDate().isBefore(LocalDate.now())) {
            throw new ResourceNotFoundException("This job is no longer accepting applications.");
        }
        Resume primary = primaryResume(candidate.getId());
        return jobMapper.toDetail(
                job,
                matchService.analyseForResponse(primary, job),
                applicationRepository.existsByJobIdAndCandidateId(jobId, candidate.getId()),
                0);
    }

    @Transactional
    public ApplicationDtos.ApplicationResponse apply(ApplicationDtos.ApplyRequest request) {
        CandidateProfile candidate = currentUserService.candidate();
        Job job = jobRepository.findById(request.jobId())
                .orElseThrow(() -> new ResourceNotFoundException("Job not found."));
        if (job.getStatus() != JobStatus.OPEN) {
            throw new BadRequestException("This job is not currently open for applications.");
        }
        if (job.getClosingDate() != null && job.getClosingDate().isBefore(LocalDate.now())) {
            throw new BadRequestException("The application deadline for this job has passed.");
        }
        if (applicationRepository.existsByJobIdAndCandidateId(job.getId(), candidate.getId())) {
            throw new ConflictException("You have already applied to this job.");
        }
        Resume resume = resumeRepository.findByIdAndCandidateId(request.resumeId(), candidate.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Select one of your own resumes."));
        if (resume.getAnalysisStatus() != AnalysisStatus.PARSED) {
            throw new BadRequestException("This resume has not been analysed successfully. Upload a readable resume first.");
        }

        Application application = new Application();
        application.setJob(job);
        application.setCandidate(candidate);
        application.setResume(resume);
        application.setStatus(ApplicationStatus.APPLIED);
        application.setCoverLetter(trimToNull(request.coverLetter()));
        application = applicationRepository.saveAndFlush(application);

        MatchAnalysis analysis = matchService.analyse(resume, job);
        matchService.storeMatch(application, analysis);
        return applicationMapper.toResponse(application);
    }

    @Transactional(readOnly = true)
    public PageResponse<ApplicationDtos.ApplicationResponse> myApplications(ApplicationStatus status,
                                                                           int page, int size) {
        CandidateProfile candidate = currentUserService.candidate();
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size),
                Sort.by(Sort.Direction.DESC, "appliedAt"));
        Page<Application> applications = applicationRepository.findByCandidate(candidate.getId(), status, pageable);
        return PageResponse.from(applications, applicationMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public ApplicationDtos.ApplicationResponse getMyApplication(Long applicationId) {
        CandidateProfile candidate = currentUserService.candidate();
        Application application = applicationRepository.findByIdAndCandidateId(applicationId, candidate.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Application not found."));
        return applicationMapper.toResponse(application);
    }

    @Transactional
    public ApplicationDtos.ApplicationResponse withdraw(Long applicationId) {
        CandidateProfile candidate = currentUserService.candidate();
        Application application = applicationRepository.findByIdAndCandidateId(applicationId, candidate.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Application not found."));
        if (application.getStatus() == ApplicationStatus.WITHDRAWN) {
            throw new BadRequestException("This application is already withdrawn.");
        }
        if (application.getStatus() == ApplicationStatus.HIRED) {
            throw new BadRequestException("A completed hire cannot be withdrawn.");
        }
        application.setStatus(ApplicationStatus.WITHDRAWN);
        application = applicationRepository.save(application);
        return applicationMapper.toResponse(application);
    }

    @Transactional(readOnly = true)
    public DashboardDtos.SkillGapResponse skillGap() {
        CandidateProfile candidate = currentUserService.candidate();
        Resume primary = primaryResume(candidate.getId());
        List<String> candidateSkills = primary == null ? List.of() : primary.getSkills().stream()
                .map(Skill::getName).sorted().toList();
        Set<String> skillSet = new HashSet<>(candidateSkills);
        List<Job> openJobs = jobRepository.findOpenJobs();

        Map<String, Long> demand = new HashMap<>();
        for (Job job : openJobs) {
            for (Skill skill : job.getRequiredSkills()) {
                if (!skillSet.contains(skill.getName())) {
                    demand.merge(skill.getName(), 1L, Long::sum);
                }
            }
        }
        List<SkillDtos.SkillDemandResponse> topMissing = demand.entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed()
                        .thenComparing(Map.Entry.comparingByKey()))
                .limit(10)
                .map(entry -> new SkillDtos.SkillDemandResponse(
                        entry.getKey(),
                        skillCatalog.categoryOf(entry.getKey()),
                        entry.getValue(),
                        skillCatalog.learningResource(entry.getKey()),
                        false))
                .toList();

        List<JobDtos.JobWithMatchResponse> recommended = recommendedJobs(primary, candidate.getId(), 6);
        return new DashboardDtos.SkillGapResponse(
                candidateSkills,
                openJobs.size(),
                openJobs.size(),
                topMissing,
                recommended);
    }

    public List<JobDtos.JobWithMatchResponse> recommendedJobs(Resume resume, Long candidateId, int limit) {
        if (resume == null) {
            return List.of();
        }
        List<JobDtos.JobWithMatchResponse> scored = new ArrayList<>();
        for (Job job : jobRepository.findOpenJobs()) {
            JobDtos.JobWithMatchResponse item = toJobWithMatch(job, resume, candidateId);
            scored.add(item);
        }
        return scored.stream()
                .sorted(Comparator.comparing(
                        (JobDtos.JobWithMatchResponse item) -> item.match() == null
                                ? BigDecimal.ZERO : item.match().score()).reversed())
                .limit(limit)
                .toList();
    }

    private JobDtos.JobWithMatchResponse toJobWithMatch(Job job, Resume resume, Long candidateId) {
        return new JobDtos.JobWithMatchResponse(
                jobMapper.toSummary(job),
                matchService.analyseForResponse(resume, job),
                applicationRepository.existsByJobIdAndCandidateId(job.getId(), candidateId));
    }

    private Resume primaryResume(Long candidateId) {
        return resumeRepository.findFirstByCandidateIdAndPrimaryResumeTrueOrderByCreatedAtDesc(candidateId)
                .orElse(null);
    }

    private int clampSize(int size) {
        return Math.min(50, Math.max(1, size));
    }

    private String like(String value) {
        return value == null || value.isBlank() ? null : "%" + value.trim().toLowerCase(Locale.ROOT) + "%";
    }

    private String trimToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
````

---

<a id="s074"></a>
## 074 - `backend/src/main/java/com/hirelens/service/FileStorageService.java`

````java
package com.hirelens.service;

import com.hirelens.exception.BadRequestException;
import com.hirelens.exception.ResourceNotFoundException;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardOpenOption;
import java.time.Instant;
import java.util.Locale;
import java.util.UUID;

@Service
public class FileStorageService {

    public record StoredFile(String originalFilename, String storedFilename, String contentType, long sizeBytes) {
    }

    private final Path root;
    private final long maxResumeBytes;
    private final long maxImageBytes;

    public FileStorageService(@Value("${app.upload.dir}") String uploadDir,
                              @Value("${app.upload.max-resume-bytes}") long maxResumeBytes,
                              @Value("${app.upload.max-image-bytes}") long maxImageBytes) {
        this.root = Paths.get(uploadDir).toAbsolutePath().normalize();
        this.maxResumeBytes = maxResumeBytes;
        this.maxImageBytes = maxImageBytes;
    }

    @PostConstruct
    void init() {
        try {
            Files.createDirectories(root);
        } catch (IOException ex) {
            throw new IllegalStateException("Could not create upload directory: " + root, ex);
        }
    }

    public StoredFile storeResume(MultipartFile file, Long candidateId) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Choose a resume file to upload.");
        }
        if (file.getSize() > maxResumeBytes) {
            throw new BadRequestException("Resume files must be " + (maxResumeBytes / (1024 * 1024)) + " MB or smaller.");
        }
        String original = sanitizeFilename(file.getOriginalFilename());
        String extension = extensionOf(original);
        if (!extension.equals("pdf") && !extension.equals("docx")) {
            throw new BadRequestException("Only PDF and DOCX resumes are supported.");
        }
        byte[] bytes = readBytes(file);
        verifyMagic(bytes, extension, false);

        String stored = "candidate-" + candidateId + "/resumes/" + UUID.randomUUID() + "." + extension;
        Path target = safeResolve(stored);
        write(target, bytes);
        return new StoredFile(original, stored, contentTypeFor(extension), bytes.length);
    }

    public StoredFile storeAvatar(MultipartFile file, Long candidateId) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Choose an image to upload.");
        }
        if (file.getSize() > maxImageBytes) {
            throw new BadRequestException("Profile images must be " + (maxImageBytes / (1024 * 1024)) + " MB or smaller.");
        }
        String original = sanitizeFilename(file.getOriginalFilename());
        String extension = extensionOf(original);
        if (!extension.equals("png") && !extension.equals("jpg") && !extension.equals("jpeg")
                && !extension.equals("webp")) {
            throw new BadRequestException("Profile images must be PNG, JPG or WEBP.");
        }
        byte[] bytes = readBytes(file);
        verifyMagic(bytes, extension, true);

        String stored = "candidate-" + candidateId + "/avatar/" + UUID.randomUUID() + "." + extension;
        Path target = safeResolve(stored);
        write(target, bytes);
        return new StoredFile(original, stored, contentTypeFor(extension), bytes.length);
    }

    public Resource load(String storedFilename) {
        Path path = safeResolve(storedFilename);
        try {
            Resource resource = new UrlResource(path.toUri());
            if (!resource.exists() || !resource.isReadable()) {
                throw new ResourceNotFoundException("The stored file is no longer available.");
            }
            return resource;
        } catch (IOException ex) {
            throw new ResourceNotFoundException("The stored file is no longer available.");
        }
    }

    public boolean exists(String storedFilename) {
        try {
            return storedFilename != null && Files.isRegularFile(safeResolve(storedFilename));
        } catch (RuntimeException ex) {
            return false;
        }
    }

    public Path prepareSeedFile(String storedFilename, byte[] content) {
        Path target = safeResolve(storedFilename);
        if (!Files.exists(target)) {
            write(target, content);
        }
        return target;
    }

    public void deleteQuietly(String storedFilename) {
        if (storedFilename == null || storedFilename.isBlank()) {
            return;
        }
        try {
            Files.deleteIfExists(safeResolve(storedFilename));
        } catch (IOException | RuntimeException ignored) {
            // A missing file should never break a database operation.
        }
    }

    public String contentTypeFor(String extension) {
        return switch (extension.toLowerCase(Locale.ROOT)) {
            case "pdf" -> "application/pdf";
            case "docx" -> "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
            case "png" -> "image/png";
            case "jpg", "jpeg" -> "image/jpeg";
            case "webp" -> "image/webp";
            default -> "application/octet-stream";
        };
    }

    public String extensionOf(String filename) {
        int dot = filename.lastIndexOf('.');
        return dot < 0 ? "" : filename.substring(dot + 1).toLowerCase(Locale.ROOT);
    }

    private byte[] readBytes(MultipartFile file) {
        try {
            return file.getBytes();
        } catch (IOException ex) {
            throw new BadRequestException("The uploaded file could not be read.");
        }
    }

    private void verifyMagic(byte[] bytes, String extension, boolean image) {
        boolean valid;
        if (extension.equals("pdf")) {
            valid = bytes.length >= 4 && bytes[0] == '%' && bytes[1] == 'P' && bytes[2] == 'D' && bytes[3] == 'F';
        } else if (extension.equals("docx")) {
            valid = bytes.length >= 4 && bytes[0] == 0x50 && bytes[1] == 0x4B;
        } else if (extension.equals("png")) {
            valid = bytes.length >= 8 && (bytes[0] & 0xFF) == 0x89 && bytes[1] == 0x50 && bytes[2] == 0x4E && bytes[3] == 0x47;
        } else if (extension.equals("jpg") || extension.equals("jpeg")) {
            valid = bytes.length >= 3 && (bytes[0] & 0xFF) == 0xFF && (bytes[1] & 0xFF) == 0xD8 && (bytes[2] & 0xFF) == 0xFF;
        } else if (extension.equals("webp")) {
            valid = bytes.length >= 12 && bytes[0] == 'R' && bytes[1] == 'I' && bytes[2] == 'F' && bytes[3] == 'F'
                    && bytes[8] == 'W' && bytes[9] == 'E' && bytes[10] == 'B' && bytes[11] == 'P';
        } else {
            valid = false;
        }
        if (!valid) {
            throw new BadRequestException("The file content does not match its " + (image ? "image" : "document") + " type.");
        }
    }

    private void write(Path target, byte[] bytes) {
        try {
            Files.createDirectories(target.getParent());
            Files.write(target, bytes, StandardOpenOption.CREATE_NEW, StandardOpenOption.WRITE);
        } catch (IOException ex) {
            throw new IllegalStateException("The file could not be stored securely.", ex);
        }
    }

    private Path safeResolve(String storedFilename) {
        if (storedFilename == null || storedFilename.isBlank()) {
            throw new BadRequestException("Invalid file reference.");
        }
        Path resolved = root.resolve(storedFilename.replace('\\', '/')).normalize();
        if (!resolved.startsWith(root) || resolved.equals(root)) {
            throw new BadRequestException("Invalid file path.");
        }
        return resolved;
    }

    private String sanitizeFilename(String filename) {
        if (filename == null || filename.isBlank()) {
            return "resume-" + Instant.now().toEpochMilli();
        }
        String cleaned = filename.replace('\\', '/');
        int slash = cleaned.lastIndexOf('/');
        if (slash >= 0) {
            cleaned = cleaned.substring(slash + 1);
        }
        cleaned = cleaned.replaceAll("[\\p{Cntrl}]", "").trim();
        if (cleaned.length() > 180) {
            cleaned = cleaned.substring(cleaned.length() - 180);
        }
        return cleaned.isBlank() ? "resume-" + Instant.now().toEpochMilli() : cleaned;
    }
}
````

---

<a id="s075"></a>
## 075 - `backend/src/main/java/com/hirelens/service/intelligence/DocxResumeTextExtractor.java`

````java
package com.hirelens.service.intelligence;

import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.usermodel.XWPFParagraph;
import org.apache.poi.xwpf.usermodel.XWPFTable;
import org.apache.poi.xwpf.usermodel.XWPFTableCell;
import org.apache.poi.xwpf.usermodel.XWPFTableRow;
import org.springframework.stereotype.Component;

import java.io.ByteArrayInputStream;
import java.io.IOException;

@Component
public class DocxResumeTextExtractor implements ResumeTextExtractor {

    @Override
    public boolean supports(String filename, String contentType) {
        return filename != null && filename.toLowerCase().endsWith(".docx");
    }

    @Override
    public String extract(byte[] content) {
        try (XWPFDocument document = new XWPFDocument(new ByteArrayInputStream(content))) {
            StringBuilder text = new StringBuilder();
            for (XWPFParagraph paragraph : document.getParagraphs()) {
                if (!paragraph.getText().isBlank()) {
                    text.append(paragraph.getText().trim()).append('\n');
                }
            }
            for (XWPFTable table : document.getTables()) {
                for (XWPFTableRow row : table.getRows()) {
                    for (XWPFTableCell cell : row.getTableCells()) {
                        String cellText = cell.getText();
                        if (cellText != null && !cellText.isBlank()) {
                            text.append(cellText.trim()).append('\n');
                        }
                    }
                }
            }
            return text.toString();
        } catch (IOException ex) {
            throw new IllegalStateException("The DOCX file could not be read. It may be corrupted.", ex);
        }
    }
}
````

---

<a id="s076"></a>
## 076 - `backend/src/main/java/com/hirelens/service/intelligence/JobMatchingEngine.java`

````java
package com.hirelens.service.intelligence;

import java.util.Collection;

/**
 * Extension point for matching strategies. A future semantic or vector-based
 * implementation can replace the overlap implementation without changing callers.
 */
public interface JobMatchingEngine {

    MatchAnalysis analyse(Collection<String> candidateSkills, Collection<String> requiredSkills);
}
````

---

<a id="s077"></a>
## 077 - `backend/src/main/java/com/hirelens/service/intelligence/MatchAnalysis.java`

````java
package com.hirelens.service.intelligence;

import java.math.BigDecimal;
import java.util.List;

public record MatchAnalysis(
        BigDecimal score,
        List<String> requiredSkills,
        List<String> matchedSkills,
        List<String> missingSkills,
        List<String> additionalSkills,
        List<String> suggestedSkills,
        String explanation
) {
}
````

---

<a id="s078"></a>
## 078 - `backend/src/main/java/com/hirelens/service/intelligence/PdfResumeTextExtractor.java`

````java
package com.hirelens.service.intelligence;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class PdfResumeTextExtractor implements ResumeTextExtractor {

    @Override
    public boolean supports(String filename, String contentType) {
        return filename != null && filename.toLowerCase().endsWith(".pdf");
    }

    @Override
    public String extract(byte[] content) {
        try (PDDocument document = Loader.loadPDF(content)) {
            if (document.isEncrypted()) {
                throw new IllegalStateException("Password-protected PDFs cannot be analysed.");
            }
            PDFTextStripper stripper = new PDFTextStripper();
            stripper.setSortByPosition(true);
            return stripper.getText(document);
        } catch (IOException ex) {
            throw new IllegalStateException("The PDF could not be read. It may be corrupted.", ex);
        }
    }
}
````

---

<a id="s079"></a>
## 079 - `backend/src/main/java/com/hirelens/service/intelligence/PlainTextResumeTextExtractor.java`

````java
package com.hirelens.service.intelligence;

import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.util.Locale;

/**
 * Fallback extractor for plain-text resumes.
 *
 * <p>New uploads are restricted to PDF and DOCX by
 * {@code FileStorageService}. This extractor exists so seeded demo resumes and
 * previously stored text fixtures can still be re-analysed deterministically.</p>
 */
@Component
public class PlainTextResumeTextExtractor implements ResumeTextExtractor {

    private static final int MAX_CHARS = 2_000_000;

    @Override
    public boolean supports(String filename, String contentType) {
        String type = contentType == null ? "" : contentType.toLowerCase(Locale.ROOT);
        String name = filename == null ? "" : filename.toLowerCase(Locale.ROOT);
        return type.startsWith("text/plain") || name.endsWith(".txt");
    }

    @Override
    public String extract(byte[] content) {
        if (content == null || content.length == 0) {
            throw new IllegalStateException("The resume file is empty.");
        }
        String text = new String(content, StandardCharsets.UTF_8);
        return text.length() > MAX_CHARS ? text.substring(0, MAX_CHARS) : text;
    }
}
````

---

<a id="s080"></a>
## 080 - `backend/src/main/java/com/hirelens/service/intelligence/ResumeInsights.java`

````java
package com.hirelens.service.intelligence;

import java.math.BigDecimal;
import java.util.Set;

public record ResumeInsights(
        Set<String> skills,
        String educationSummary,
        String experienceSummary,
        BigDecimal experienceYears
) {
}
````

---

<a id="s081"></a>
## 081 - `backend/src/main/java/com/hirelens/service/intelligence/ResumeInsightsParser.java`

````java
package com.hirelens.service.intelligence;

import com.hirelens.util.SkillCatalog;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Deterministic resume insight extraction. Skills come from {@link SkillCatalog};
 * education and experience are detected with transparent regular expressions.
 * Results are intentionally labelled as automated and requiring human verification.
 */
@Component
@RequiredArgsConstructor
public class ResumeInsightsParser {

    private final SkillCatalog skillCatalog;

    private static final Pattern DEGREE = Pattern.compile(
            "(?i)\\b(b\\.?\\s?tech|bachelor(?:'?s)?(?:\\s+of\\s+[a-z ]{2,30})?|master(?:'?s)?(?:\\s+of\\s+[a-z ]{2,30})?|"
                    + "m\\.?\\s?tech|mba|b\\.?\\s?e\\.?|b\\.?\\s?sc|m\\.?\\s?sc|ph\\.?\\s?d|doctorate|diploma|"
                    + "associate(?:'?s)?\\s+degree)\\b");

    private static final Pattern YEARS_EXPERIENCE = Pattern.compile(
            "(?i)\\b(\\d{1,2}(?:\\.\\d)?)\\s*\\+?\\s*(?:years?|yrs?)(?:\\s+of)?"
                    + "(?:\\s+(?:professional|relevant|industry|hands-on|total))?\\s+(?:experience|exp)\\b");

    private static final Pattern EXPERIENCE_REVERSED = Pattern.compile(
            "(?i)\\b(?:experience|exp)(?:\\s+of)?\\s*(\\d{1,2}(?:\\.\\d)?)\\s*\\+?\\s*(?:years?|yrs?)\\b");

    private static final Pattern DATE_RANGE = Pattern.compile(
            "(?i)(?:19|20)\\d{2}\\s*(?:-|–|—|to)\\s*((?:19|20)\\d{2}|present|current)");

    private static final Pattern ROLE_LINE = Pattern.compile(
            "(?i)\\b(engineer|developer|analyst|designer|manager|consultant|architect|intern|scientist|"
                    + "specialist|lead|administrator|programmer|researcher)\\b");

    public ResumeInsights parse(String text) {
        Set<String> skills = skillCatalog.extract(text);
        return new ResumeInsights(
                skills,
                extractEducation(text),
                extractExperienceSummary(text),
                extractYears(text));
    }

    private String extractEducation(String text) {
        if (text == null || text.isBlank()) {
            return null;
        }
        List<String> matches = new ArrayList<>();
        for (String rawLine : text.split("\\R")) {
            String line = rawLine.trim();
            if (line.isEmpty() || line.length() > 400) {
                continue;
            }
            Matcher matcher = DEGREE.matcher(line);
            if (matcher.find()) {
                String value = line.replaceAll("\\s+", " ").trim();
                if (!matches.contains(value)) {
                    matches.add(value);
                }
            }
            if (matches.size() >= 4) {
                break;
            }
        }
        if (matches.isEmpty()) {
            String section = sectionAfterHeading(text, "education", 4);
            if (section != null) {
                return section;
            }
            return null;
        }
        return String.join(" • ", matches);
    }

    private String extractExperienceSummary(String text) {
        if (text == null || text.isBlank()) {
            return null;
        }
        List<String> lines = new ArrayList<>();
        for (String rawLine : text.split("\\R")) {
            String line = rawLine.replaceAll("\\s+", " ").trim();
            if (line.isEmpty() || line.length() > 240) {
                continue;
            }
            if (DATE_RANGE.matcher(line).find() || ROLE_LINE.matcher(line).find()) {
                if (!lines.contains(line)) {
                    lines.add(line);
                }
            }
            if (lines.size() >= 6) {
                break;
            }
        }
        return lines.isEmpty() ? null : String.join(" • ", lines);
    }

    public BigDecimal extractYears(String text) {
        if (text == null) {
            return null;
        }
        BigDecimal max = null;
        for (Pattern pattern : List.of(YEARS_EXPERIENCE, EXPERIENCE_REVERSED)) {
            Matcher matcher = pattern.matcher(text);
            while (matcher.find()) {
                try {
                    BigDecimal value = new BigDecimal(matcher.group(1));
                    if (value.compareTo(BigDecimal.valueOf(60)) <= 0 && (max == null || value.compareTo(max) > 0)) {
                        max = value;
                    }
                } catch (NumberFormatException ignored) {
                    // Ignore malformed numeric fragments.
                }
            }
        }
        return max;
    }

    private String sectionAfterHeading(String text, String heading, int maxLines) {
        String[] lines = text.split("\\R");
        int start = -1;
        for (int i = 0; i < lines.length; i++) {
            String normalized = lines[i].trim().toLowerCase().replaceAll("[:\\s]+$", "");
            if (normalized.equals(heading) || normalized.equals(heading + " details")) {
                start = i + 1;
                break;
            }
        }
        if (start < 0) {
            return null;
        }
        LinkedHashSet<String> values = new LinkedHashSet<>();
        for (int i = start; i < lines.length && values.size() < maxLines; i++) {
            String line = lines[i].trim();
            if (line.isEmpty()) {
                if (!values.isEmpty()) {
                    break;
                }
                continue;
            }
            values.add(line);
        }
        return values.isEmpty() ? null : String.join(" • ", values);
    }
}
````

---

<a id="s082"></a>
## 082 - `backend/src/main/java/com/hirelens/service/intelligence/ResumeTextExtractionService.java`

````java
package com.hirelens.service.intelligence;

import com.hirelens.exception.BadRequestException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ResumeTextExtractionService {

    private final List<ResumeTextExtractor> extractors;

    public String extract(String filename, String contentType, byte[] content) {
        ResumeTextExtractor extractor = extractors.stream()
                .filter(candidate -> candidate.supports(filename, contentType))
                .findFirst()
                .orElseThrow(() -> new BadRequestException("Only PDF and DOCX resumes are supported."));
        String text;
        try {
            text = extractor.extract(content);
        } catch (IllegalStateException ex) {
            throw new BadRequestException(ex.getMessage());
        }
        if (text == null || text.trim().length() < 20) {
            throw new BadRequestException("No readable text was found in this document. "
                    + "If it is a scanned image, upload a text-based PDF or DOCX.");
        }
        return text.trim();
    }
}
````

---

<a id="s083"></a>
## 083 - `backend/src/main/java/com/hirelens/service/intelligence/ResumeTextExtractor.java`

````java
package com.hirelens.service.intelligence;

public interface ResumeTextExtractor {

    boolean supports(String filename, String contentType);

    String extract(byte[] content);
}
````

---

<a id="s084"></a>
## 084 - `backend/src/main/java/com/hirelens/service/intelligence/SkillOverlapMatchingEngine.java`

````java
package com.hirelens.service.intelligence;

import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Collection;
import java.util.List;
import java.util.Set;
import java.util.TreeSet;

/**
 * Transparent skill-overlap matching.
 *
 * Matching score = (matched required skills / total required skills) x 100.
 * All required skills carry equal weight. No randomness and no hidden model.
 */
@Component
public class SkillOverlapMatchingEngine implements JobMatchingEngine {

    @Override
    public MatchAnalysis analyse(Collection<String> candidateSkills, Collection<String> requiredSkills) {
        TreeSet<String> required = normalise(requiredSkills);
        TreeSet<String> candidate = normalise(candidateSkills);

        TreeSet<String> matched = new TreeSet<>(required);
        matched.retainAll(candidate);

        TreeSet<String> missing = new TreeSet<>(required);
        missing.removeAll(candidate);

        TreeSet<String> additional = new TreeSet<>(candidate);
        additional.removeAll(required);

        BigDecimal score = required.isEmpty()
                ? BigDecimal.ZERO.setScale(1, RoundingMode.HALF_UP)
                : BigDecimal.valueOf(matched.size() * 100.0 / required.size())
                        .setScale(1, RoundingMode.HALF_UP);

        String explanation = buildExplanation(required.size(), matched.size(), missing.size(), score);

        return new MatchAnalysis(
                score,
                List.copyOf(required),
                List.copyOf(matched),
                List.copyOf(missing),
                List.copyOf(additional),
                List.copyOf(missing),
                explanation);
    }

    private String buildExplanation(int requiredCount, int matchedCount, int missingCount, BigDecimal score) {
        if (requiredCount == 0) {
            return "This job has no required skills defined, so a compatibility score cannot be calculated.";
        }
        String base = "%d of %d required skills matched (%s%%). "
                .formatted(matchedCount, requiredCount, score.stripTrailingZeros().toPlainString());
        if (missingCount == 0) {
            return base + "Every listed requirement appears in the resume. Scores are automated and should be verified by a human reviewer.";
        }
        return base + missingCount + " required skill" + (missingCount == 1 ? " is" : "s are")
                + " missing from the resume. This is a rule-based signal, not a hiring decision; review the full profile before acting.";
    }

    private TreeSet<String> normalise(Collection<String> values) {
        TreeSet<String> result = new TreeSet<>(String.CASE_INSENSITIVE_ORDER);
        if (values == null) {
            return result;
        }
        for (String value : values) {
            if (value != null && !value.isBlank()) {
                result.add(value.trim());
            }
        }
        return result;
    }
}
````

---

<a id="s085"></a>
## 085 - `backend/src/main/java/com/hirelens/service/JobService.java`

````java
package com.hirelens.service;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.entity.Application;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.entity.Job;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.entity.Skill;
import com.hirelens.exception.BadRequestException;
import com.hirelens.exception.ConflictException;
import com.hirelens.exception.ForbiddenException;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.mapper.ApplicationMapper;
import com.hirelens.mapper.JobMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.JobRepository;
import com.hirelens.repository.SkillRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.util.SkillCatalog;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository jobRepository;
    private final SkillRepository skillRepository;
    private final ApplicationRepository applicationRepository;
    private final CurrentUserService currentUserService;
    private final SkillCatalog skillCatalog;
    private final JobMapper jobMapper;
    private final ApplicationMapper applicationMapper;
    private final MatchService matchService;

    @Transactional(readOnly = true)
    public PageResponse<JobDtos.JobSummaryResponse> listMyJobs(JobStatus status, String query, int page, int size) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size),
                Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Job> jobs = jobRepository.searchForRecruiter(recruiter.getId(), status, like(query), pageable);
        return PageResponse.from(jobs, job -> jobMapper.toSummary(job, applicationRepository.countByJobId(job.getId())));
    }

    @Transactional(readOnly = true)
    public JobDtos.JobDetailResponse getMyJob(Long jobId) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Job job = requireOwnedJob(jobId, recruiter.getId());
        return jobMapper.toDetail(job, null, false, applicationRepository.countByJobId(job.getId()));
    }

    @Transactional
    public JobDtos.JobDetailResponse createJob(JobDtos.JobRequest request) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        validateRanges(request);
        Job job = new Job();
        job.setRecruiter(recruiter);
        job.setCompany(recruiter.getCompany());
        applyFields(job, request);
        if (job.getStatus() == JobStatus.OPEN) {
            job.setPostedAt(Instant.now());
        }
        job = jobRepository.save(job);
        return jobMapper.toDetail(job, null, false, 0);
    }

    @Transactional
    public JobDtos.JobDetailResponse updateJob(Long jobId, JobDtos.JobRequest request) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Job job = requireOwnedJob(jobId, recruiter.getId());
        validateRanges(request);

        Set<String> previousSkills = new HashSet<>(jobMapper.requiredSkillNames(job));
        applyFields(job, request);
        if (job.getStatus() == JobStatus.OPEN && job.getPostedAt() == null) {
            job.setPostedAt(Instant.now());
        }
        job = jobRepository.save(job);
        jobRepository.flush();

        Set<String> updatedSkills = new HashSet<>(jobMapper.requiredSkillNames(job));
        if (!previousSkills.equals(updatedSkills)) {
            matchService.recomputeForJob(job);
        }
        return jobMapper.toDetail(job, null, false, applicationRepository.countByJobId(job.getId()));
    }

    @Transactional
    public JobDtos.JobDetailResponse updateStatus(Long jobId, JobStatus status) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Job job = requireOwnedJob(jobId, recruiter.getId());
        job.setStatus(status);
        if (status == JobStatus.OPEN && job.getPostedAt() == null) {
            job.setPostedAt(Instant.now());
        }
        job = jobRepository.save(job);
        return jobMapper.toDetail(job, null, false, applicationRepository.countByJobId(job.getId()));
    }

    @Transactional
    public void deleteJob(Long jobId) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Job job = requireOwnedJob(jobId, recruiter.getId());
        long applications = applicationRepository.countByJobId(jobId);
        if (applications > 0) {
            throw new ConflictException("This job has " + applications + " application"
                    + (applications == 1 ? "" : "s") + ". Close the job instead of deleting it so candidate history is preserved.");
        }
        jobRepository.delete(job);
    }

    @Transactional(readOnly = true)
    public PageResponse<ApplicationDtos.ApplicationResponse> listApplicants(
            Long jobId, ApplicationStatus status, BigDecimal minScore, String sort, int page, int size) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        requireOwnedJob(jobId, recruiter.getId());

        Sort sorting = switch (sort == null ? "newest" : sort.toLowerCase(Locale.ROOT)) {
            case "oldest" -> Sort.by(Sort.Direction.ASC, "appliedAt");
            case "score" -> Sort.by(Sort.Order.desc("matchResult.score"), Sort.Order.desc("appliedAt"));
            case "name" -> Sort.by(Sort.Direction.ASC, "candidate.user.fullName");
            default -> Sort.by(Sort.Direction.DESC, "appliedAt");
        };
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size), sorting);
        Page<Application> applications = applicationRepository.findApplicants(
                jobId, recruiter.getId(), status, minScore, pageable);
        return PageResponse.from(applications, applicationMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public ApplicationDtos.ApplicationResponse getApplication(Long applicationId) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Application application = applicationRepository.findForRecruiter(applicationId, recruiter.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Application not found."));
        return applicationMapper.toResponse(application);
    }

    @Transactional
    public ApplicationDtos.ApplicationStatusUpdateResponse updateApplicationStatus(
            Long applicationId, ApplicationDtos.StatusUpdateRequest request) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Application application = applicationRepository.findForRecruiter(applicationId, recruiter.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Application not found."));
        if (request.status() == ApplicationStatus.WITHDRAWN) {
            throw new BadRequestException("Candidates withdraw their own applications. Choose another status.");
        }
        application.setStatus(request.status());
        if (request.recruiterNote() != null) {
            application.setRecruiterNote(request.recruiterNote().isBlank() ? null : request.recruiterNote().trim());
        }
        application = applicationRepository.save(application);
        return new ApplicationDtos.ApplicationStatusUpdateResponse(
                application.getId(), application.getStatus(), application.getRecruiterNote(), application.getUpdatedAt());
    }

    @Transactional(readOnly = true)
    public List<ApplicationDtos.ApplicationResponse> getRankings(Long jobId) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        requireOwnedJob(jobId, recruiter.getId());
        return applicationRepository.findRankedApplicants(jobId, recruiter.getId())
                .stream().map(applicationMapper::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public JobDtos.JobSummaryResponse getJobOptions(Long jobId) {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Job job = requireOwnedJob(jobId, recruiter.getId());
        return jobMapper.toSummary(job, applicationRepository.countByJobId(jobId));
    }

    @Transactional(readOnly = true)
    public Map<String, Long> jobStatusCounts() {
        long recruiterId = currentUserService.recruiter().getId();
        Map<String, Long> counts = new LinkedHashMap<>();
        for (JobStatus status : JobStatus.values()) {
            counts.put(status.name(), jobRepository.countByRecruiterIdAndStatus(recruiterId, status));
        }
        return counts;
    }

    private void applyFields(Job job, JobDtos.JobRequest request) {
        job.setTitle(request.title().trim());
        job.setDescription(request.description().trim());
        job.setResponsibilities(trimToNull(request.responsibilities()));
        job.setQualifications(trimToNull(request.qualifications()));
        job.setLocation(request.location().trim());
        job.setEmploymentType(request.employmentType());
        job.setWorkMode(request.workMode());
        job.setMinExperience(request.minExperience() == null ? BigDecimal.ZERO : request.minExperience());
        job.setMaxExperience(request.maxExperience());
        job.setSalaryMin(request.salaryMin());
        job.setSalaryMax(request.salaryMax());
        job.setCurrency(request.currency() == null || request.currency().isBlank()
                ? "USD" : request.currency().toUpperCase(Locale.ROOT));
        job.setStatus(request.status());
        job.setClosingDate(request.closingDate());
        job.setRequiredSkills(resolveSkills(request.requiredSkills()));
        if (job.getStatus() == JobStatus.DRAFT && job.getPostedAt() != null && job.getId() == null) {
            job.setPostedAt(null);
        }
    }

    private Set<Skill> resolveSkills(List<String> requested) {
        List<String> cleaned = requested.stream()
                .filter(value -> value != null && !value.isBlank())
                .map(String::trim)
                .distinct()
                .toList();
        List<String> canonicalNames = new java.util.ArrayList<>();
        for (String value : cleaned) {
            String canonical = skillCatalog.canonicalName(value);
            if (canonical == null) {
                throw new BadRequestException("'" + value + "' is not in the skill catalog. Choose a listed skill.");
            }
            if (!canonicalNames.contains(canonical)) {
                canonicalNames.add(canonical);
            }
        }
        if (canonicalNames.isEmpty()) {
            throw new BadRequestException("Add at least one required skill.");
        }
        Map<String, Skill> existing = new LinkedHashMap<>();
        for (Skill skill : skillRepository.findByNameIn(canonicalNames)) {
            existing.put(skill.getName().toLowerCase(Locale.ROOT), skill);
        }
        Set<Skill> result = new LinkedHashSet<>();
        canonicalNames.stream()
                .sorted(Comparator.naturalOrder())
                .forEach(name -> {
                    Skill skill = existing.get(name.toLowerCase(Locale.ROOT));
                    if (skill == null) {
                        skill = skillRepository.save(new Skill(name, skillCatalog.categoryOf(name)));
                        existing.put(name.toLowerCase(Locale.ROOT), skill);
                    }
                    result.add(skill);
                });
        return result;
    }

    private void validateRanges(JobDtos.JobRequest request) {
        if (request.maxExperience() != null && request.minExperience() != null
                && request.maxExperience().compareTo(request.minExperience()) < 0) {
            throw new BadRequestException("Maximum experience cannot be less than minimum experience.");
        }
        if (request.salaryMin() != null && request.salaryMax() != null
                && request.salaryMax().compareTo(request.salaryMin()) < 0) {
            throw new BadRequestException("Maximum salary cannot be less than minimum salary.");
        }
        if (request.closingDate() != null && request.closingDate().isBefore(LocalDate.now())
                && request.status() == JobStatus.OPEN) {
            throw new BadRequestException("An open job needs a closing date in the future (or no closing date).");
        }
    }

    private Job requireOwnedJob(Long jobId, Long recruiterId) {
        return jobRepository.findByIdAndRecruiterId(jobId, recruiterId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found."));
    }

    private int clampSize(int size) {
        return Math.min(50, Math.max(1, size));
    }

    private String like(String value) {
        return value == null || value.isBlank() ? null : "%" + value.trim().toLowerCase(Locale.ROOT) + "%";
    }

    private String trimToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
````

---

<a id="s086"></a>
## 086 - `backend/src/main/java/com/hirelens/service/MatchService.java`

````java
package com.hirelens.service;

import com.hirelens.dto.JobDtos;
import com.hirelens.entity.Application;
import com.hirelens.entity.Job;
import com.hirelens.entity.MatchResult;
import com.hirelens.entity.Resume;
import com.hirelens.entity.Skill;
import com.hirelens.mapper.JobMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.service.intelligence.JobMatchingEngine;
import com.hirelens.service.intelligence.MatchAnalysis;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MatchService {

    private final JobMatchingEngine matchingEngine;
    private final ApplicationRepository applicationRepository;
    private final JobMapper jobMapper;

    @Transactional(readOnly = true)
    public MatchAnalysis analyse(Resume resume, Job job) {
        List<String> candidateSkills = resume == null ? List.of() : resume.getSkills().stream()
                .map(Skill::getName).toList();
        return analyse(candidateSkills, job);
    }

    @Transactional(readOnly = true)
    public MatchAnalysis analyse(List<String> candidateSkills, Job job) {
        List<String> required = job.getRequiredSkills().stream().map(Skill::getName).toList();
        return matchingEngine.analyse(candidateSkills, required);
    }

    public JobDtos.MatchDtos.MatchResponse analyseForResponse(Resume resume, Job job) {
        if (resume == null) {
            return null;
        }
        return JobDtos.MatchDtos.MatchResponse.from(analyse(resume, job));
    }

    @Transactional
    public MatchResult storeMatch(Application application, MatchAnalysis analysis) {
        MatchResult result = application.getMatchResult();
        if (result == null) {
            result = new MatchResult();
            result.setApplication(application);
            application.setMatchResult(result);
        }
        result.setScore(analysis.score());
        result.setMatchedSkills(analysis.matchedSkills());
        result.setMissingSkills(analysis.missingSkills());
        result.setAdditionalSkills(analysis.additionalSkills());
        result.setSuggestedSkills(analysis.suggestedSkills());
        result.setExplanation(analysis.explanation());
        result.setAnalyzedAt(Instant.now());
        applicationRepository.save(application);
        return result;
    }

    @Transactional
    public void recomputeForApplication(Application application) {
        storeMatch(application, analyse(application.getResume(), application.getJob()));
    }

    @Transactional
    public void recomputeForJob(Job job) {
        for (Application application : applicationRepository.findByJobId(job.getId())) {
            storeMatch(application, analyse(application.getResume(), job));
        }
    }

    /**
     * Recomputes every stored match result with the current engine. Used by the
     * development seed initializer and after any engine change.
     */
    @Transactional
    public int recomputeAllApplications() {
        int count = 0;
        for (Application application : applicationRepository.findAll()) {
            storeMatch(application, analyse(application.getResume(), application.getJob()));
            count++;
        }
        return count;
    }
}
````

---

<a id="s087"></a>
## 087 - `backend/src/main/java/com/hirelens/service/ProfileService.java`

````java
package com.hirelens.service;

import com.hirelens.dto.ProfileDtos;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.Company;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.entity.User;
import com.hirelens.exception.ForbiddenException;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.mapper.ProfileMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.CandidateProfileRepository;
import com.hirelens.repository.RecruiterProfileRepository;
import com.hirelens.security.CurrentUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.Locale;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final CurrentUserService currentUserService;
    private final CandidateProfileRepository candidateProfileRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final ApplicationRepository applicationRepository;
    private final FileStorageService fileStorageService;
    private final ProfileMapper profileMapper;

    @Transactional(readOnly = true)
    public ProfileDtos.CandidateProfileResponse getCandidateProfile() {
        return profileMapper.toCandidateResponse(currentUserService.candidate());
    }

    @Transactional
    public ProfileDtos.CandidateProfileResponse updateCandidateProfile(ProfileDtos.CandidateProfileRequest request) {
        CandidateProfile profile = currentUserService.candidate();
        User user = profile.getUser();
        user.setFullName(request.fullName().trim());
        profile.setHeadline(trimToNull(request.headline()));
        profile.setBio(trimToNull(request.bio()));
        profile.setLocation(trimToNull(request.location()));
        profile.setPhone(trimToNull(request.phone()));
        profile.setExperienceYears(request.experienceYears());
        profile.setEducationSummary(trimToNull(request.educationSummary()));
        candidateProfileRepository.save(profile);
        return profileMapper.toCandidateResponse(profile);
    }

    @Transactional
    public ProfileDtos.CandidateProfileResponse uploadPhoto(MultipartFile file) {
        CandidateProfile profile = currentUserService.candidate();
        FileStorageService.StoredFile stored = fileStorageService.storeAvatar(file, profile.getId());
        String previous = profile.getProfilePicturePath();
        profile.setProfilePicturePath(stored.storedFilename());
        candidateProfileRepository.save(profile);
        fileStorageService.deleteQuietly(previous);
        return profileMapper.toCandidateResponse(profile);
    }

    @Transactional(readOnly = true)
    public CandidatePhoto loadCandidatePhoto() {
        CandidateProfile profile = currentUserService.candidate();
        return buildPhoto(profile);
    }

    @Transactional(readOnly = true)
    public CandidatePhoto loadCandidatePhotoForRecruiter(Long candidateId) {
        Long recruiterId = currentUserService.recruiter().getId();
        if (!applicationRepository.existsByCandidateIdAndJobRecruiterId(candidateId, recruiterId)) {
            throw new ForbiddenException("You can only view candidates who applied to your jobs.");
        }
        CandidateProfile profile = candidateProfileRepository.findById(candidateId)
                .orElseThrow(() -> new ResourceNotFoundException("Candidate not found."));
        return buildPhoto(profile);
    }

    @Transactional(readOnly = true)
    public ProfileDtos.RecruiterProfileResponse getRecruiterProfile() {
        return profileMapper.toRecruiterResponse(currentUserService.recruiter());
    }

    @Transactional
    public ProfileDtos.RecruiterProfileResponse updateRecruiterProfile(ProfileDtos.RecruiterProfileRequest request) {
        RecruiterProfile profile = currentUserService.recruiter();
        profile.getUser().setFullName(request.fullName().trim());
        profile.setJobTitle(trimToNull(request.jobTitle()));
        profile.setPhone(trimToNull(request.phone()));

        Company company = profile.getCompany();
        company.setName(request.companyName().trim());
        company.setWebsite(trimToNull(request.website()));
        company.setIndustry(trimToNull(request.industry()));
        company.setCompanySize(trimToNull(request.companySize()));
        company.setLocation(trimToNull(request.location()));
        company.setDescription(trimToNull(request.description()));
        company.setLogoUrl(trimToNull(request.logoUrl()));
        recruiterProfileRepository.save(profile);
        return profileMapper.toRecruiterResponse(profile);
    }

    public record CandidatePhoto(Resource resource, String contentType) {
    }

    private CandidatePhoto buildPhoto(CandidateProfile profile) {
        if (profile.getProfilePicturePath() == null || profile.getProfilePicturePath().isBlank()) {
            throw new ResourceNotFoundException("This candidate has not uploaded a profile photo.");
        }
        Resource resource = fileStorageService.load(profile.getProfilePicturePath());
        String contentType = fileStorageService.contentTypeFor(
                fileStorageService.extensionOf(profile.getProfilePicturePath().toLowerCase(Locale.ROOT)));
        return new CandidatePhoto(resource, contentType);
    }

    private String trimToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
````

---

<a id="s088"></a>
## 088 - `backend/src/main/java/com/hirelens/service/PublicJobService.java`

````java
package com.hirelens.service;

import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.JobDtos;
import com.hirelens.dto.PageResponse;
import com.hirelens.entity.EmploymentType;
import com.hirelens.entity.Job;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.Role;
import com.hirelens.entity.WorkMode;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.mapper.JobMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.CompanyRepository;
import com.hirelens.repository.JobRepository;
import com.hirelens.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class PublicJobService {

    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;
    private final JobMapper jobMapper;

    @Transactional(readOnly = true)
    public DashboardDtos.PublicStatsResponse stats() {
        return new DashboardDtos.PublicStatsResponse(
                jobRepository.countOpenActive(),
                companyRepository.count(),
                userRepository.countByRoleAndActiveTrue(Role.CANDIDATE),
                applicationRepository.count());
    }

    @Transactional(readOnly = true)
    public PageResponse<JobDtos.JobSummaryResponse> browseJobs(String query, String location,
                                                               EmploymentType employmentType,
                                                               WorkMode workMode, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.min(50, Math.max(1, size)),
                Sort.by(Sort.Order.desc("postedAt"), Sort.Order.desc("createdAt")));
        Page<Job> jobs = jobRepository.searchPublic(JobStatus.OPEN, like(query), like(location),
                employmentType, workMode, pageable);
        return PageResponse.from(jobs, jobMapper::toSummary);
    }

    @Transactional(readOnly = true)
    public JobDtos.JobDetailResponse getJob(Long jobId) {
        Job job = jobRepository.findById(jobId)
                .filter(found -> found.getStatus() == JobStatus.OPEN)
                .orElseThrow(() -> new ResourceNotFoundException("This job is not open or no longer exists."));
        if (job.getClosingDate() != null && job.getClosingDate().isBefore(LocalDate.now())) {
            throw new ResourceNotFoundException("This job is no longer accepting applications.");
        }
        return jobMapper.toDetail(job, null, false, 0);
    }

    private String like(String value) {
        return value == null || value.isBlank() ? null : "%" + value.trim().toLowerCase(Locale.ROOT) + "%";
    }
}
````

---

<a id="s089"></a>
## 089 - `backend/src/main/java/com/hirelens/service/RecruiterDashboardService.java`

````java
package com.hirelens.service;

import com.hirelens.dto.ApplicationDtos;
import com.hirelens.dto.DashboardDtos;
import com.hirelens.dto.SkillDtos;
import com.hirelens.entity.Application;
import com.hirelens.entity.ApplicationStatus;
import com.hirelens.entity.JobStatus;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.mapper.ApplicationMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.JobRepository;
import com.hirelens.repository.SkillRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.util.SkillCatalog;
import com.hirelens.util.TimeSeriesUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class RecruiterDashboardService {

    private final CurrentUserService currentUserService;
    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final SkillRepository skillRepository;
    private final ApplicationMapper applicationMapper;
    private final SkillCatalog skillCatalog;

    @Transactional(readOnly = true)
    public DashboardDtos.RecruiterDashboardResponse dashboard() {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Long recruiterId = recruiter.getId();

        Map<String, Long> statusCounts = statusCounts(recruiterId);
        long totalApplications = statusCounts.values().stream().mapToLong(Long::longValue).sum();
        double average = roundOne(applicationRepository.averageMatchScoreForRecruiter(recruiterId));
        List<DashboardDtos.TimePointResponse> trend = TimeSeriesUtil.fillDaily(
                applicationRepository.applicationsPerDayForRecruiter(recruiterId,
                        TimeSeriesUtil.sinceDays(30)), 30);
        List<Application> recent = applicationRepository.findRecentForRecruiter(recruiterId, PageRequest.of(0, 6));
        List<ApplicationDtos.ApplicationResponse> recentResponses = recent.stream()
                .map(applicationMapper::toResponse).toList();
        List<DashboardDtos.JobPerformanceResponse> topJobs = jobPerformance(recruiterId, 5);

        return new DashboardDtos.RecruiterDashboardResponse(
                jobRepository.countByRecruiterId(recruiterId),
                jobRepository.countByRecruiterIdAndStatus(recruiterId, JobStatus.OPEN),
                totalApplications,
                statusCounts.get(ApplicationStatus.APPLIED.name()),
                statusCounts.get(ApplicationStatus.SHORTLISTED.name()),
                statusCounts.get(ApplicationStatus.INTERVIEW.name()),
                statusCounts.get(ApplicationStatus.HIRED.name()),
                average,
                statusCounts,
                trend,
                topJobs,
                recentResponses,
                topSkills(recruiterId, 6));
    }

    @Transactional(readOnly = true)
    public DashboardDtos.RecruiterAnalyticsResponse analytics() {
        RecruiterProfile recruiter = currentUserService.recruiter();
        Long recruiterId = recruiter.getId();
        Map<String, Long> statusCounts = statusCounts(recruiterId);
        long totalApplications = statusCounts.values().stream().mapToLong(Long::longValue).sum();
        long advanced = statusCounts.get(ApplicationStatus.SHORTLISTED.name())
                + statusCounts.get(ApplicationStatus.INTERVIEW.name())
                + statusCounts.get(ApplicationStatus.OFFERED.name())
                + statusCounts.get(ApplicationStatus.HIRED.name());
        double shortlistRate = totalApplications == 0 ? 0.0
                : roundOne(advanced * 100.0 / totalApplications);

        return new DashboardDtos.RecruiterAnalyticsResponse(
                jobRepository.countByRecruiterId(recruiterId),
                jobRepository.countByRecruiterIdAndStatus(recruiterId, JobStatus.OPEN),
                totalApplications,
                roundOne(applicationRepository.averageMatchScoreForRecruiter(recruiterId)),
                shortlistRate,
                statusCounts,
                TimeSeriesUtil.fillDaily(applicationRepository.applicationsPerDayForRecruiter(
                        recruiterId, TimeSeriesUtil.sinceDays(30)), 30),
                jobPerformance(recruiterId, 8),
                topSkills(recruiterId, 8));
    }

    private Map<String, Long> statusCounts(Long recruiterId) {
        Map<String, Long> counts = new LinkedHashMap<>();
        for (ApplicationStatus status : ApplicationStatus.values()) {
            counts.put(status.name(), 0L);
        }
        for (Object[] row : applicationRepository.countByStatusForRecruiter(recruiterId)) {
            counts.put(((ApplicationStatus) row[0]).name(), ((Number) row[1]).longValue());
        }
        return counts;
    }

    private List<DashboardDtos.JobPerformanceResponse> jobPerformance(Long recruiterId, int limit) {
        List<DashboardDtos.JobPerformanceResponse> result = new ArrayList<>();
        for (Object[] row : applicationRepository.applicationsPerJob(recruiterId)) {
            if (result.size() >= limit) {
                break;
            }
            result.add(new DashboardDtos.JobPerformanceResponse(
                    ((Number) row[0]).longValue(),
                    (String) row[1],
                    ((JobStatus) row[2]).name(),
                    ((Number) row[3]).longValue()));
        }
        return result;
    }

    private List<SkillDtos.SkillDemandResponse> topSkills(Long recruiterId, int limit) {
        return skillRepository.findTopSkillsForRecruiter(recruiterId).stream()
                .limit(limit)
                .map(row -> new SkillDtos.SkillDemandResponse(
                        (String) row[0],
                        skillCatalog.categoryOf((String) row[0]),
                        ((Number) row[1]).longValue(),
                        skillCatalog.learningResource((String) row[0]),
                        false))
                .toList();
    }

    private double roundOne(Double value) {
        if (value == null) {
            return 0.0;
        }
        return Math.round(value * 10.0) / 10.0;
    }
}
````

---

<a id="s090"></a>
## 090 - `backend/src/main/java/com/hirelens/service/ResumeService.java`

````java
package com.hirelens.service;

import com.hirelens.dto.ResumeDtos;
import com.hirelens.entity.AnalysisStatus;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.Resume;
import com.hirelens.entity.Skill;
import com.hirelens.exception.BadRequestException;
import com.hirelens.exception.ConflictException;
import com.hirelens.exception.ForbiddenException;
import com.hirelens.exception.ResourceNotFoundException;
import com.hirelens.mapper.ResumeMapper;
import com.hirelens.repository.ApplicationRepository;
import com.hirelens.repository.CandidateProfileRepository;
import com.hirelens.repository.ResumeRepository;
import com.hirelens.repository.SkillRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.service.intelligence.ResumeInsights;
import com.hirelens.service.intelligence.ResumeInsightsParser;
import com.hirelens.service.intelligence.ResumeTextExtractionService;
import com.hirelens.util.SkillCatalog;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.Instant;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class ResumeService {

    private final CurrentUserService currentUserService;
    private final ResumeRepository resumeRepository;
    private final CandidateProfileRepository candidateProfileRepository;
    private final ApplicationRepository applicationRepository;
    private final SkillRepository skillRepository;
    private final FileStorageService fileStorageService;
    private final ResumeTextExtractionService textExtractionService;
    private final ResumeInsightsParser insightsParser;
    private final SkillCatalog skillCatalog;
    private final ResumeMapper resumeMapper;

    @Transactional(readOnly = true)
    public List<ResumeDtos.ResumeSummaryResponse> listResumes() {
        Long candidateId = currentUserService.candidate().getId();
        return resumeRepository.findByCandidateIdOrderByCreatedAtDesc(candidateId)
                .stream().map(resumeMapper::toSummary).toList();
    }

    @Transactional(readOnly = true)
    public ResumeDtos.ResumeDetailResponse getResume(Long resumeId) {
        Long candidateId = currentUserService.candidate().getId();
        return resumeMapper.toDetail(requireOwnedResume(resumeId, candidateId));
    }

    @Transactional
    public ResumeDtos.ResumeUploadResponse upload(MultipartFile file) {
        CandidateProfile candidate = currentUserService.candidate();
        FileStorageService.StoredFile stored = fileStorageService.storeResume(file, candidate.getId());

        boolean firstResume = resumeRepository.countByCandidateId(candidate.getId()) == 0;
        Resume resume = new Resume();
        resume.setCandidate(candidate);
        resume.setOriginalFilename(stored.originalFilename());
        resume.setStoredFilename(stored.storedFilename());
        resume.setContentType(stored.contentType());
        resume.setSizeBytes(stored.sizeBytes());
        resume.setPrimaryResume(firstResume);
        resume.setAnalysisStatus(AnalysisStatus.PENDING);
        resume = resumeRepository.save(resume);

        String parsingError = analyseResume(resume, candidate);
        resumeRepository.save(resume);
        candidateProfileRepository.save(candidate);

        if (parsingError != null) {
            return new ResumeDtos.ResumeUploadResponse(resumeMapper.toDetail(resume),
                    "The file was stored, but automated analysis failed: " + parsingError);
        }
        int skillCount = resume.getSkills().size();
        String message = skillCount == 0
                ? "Resume stored. No catalogued technical skills were detected — add details to the document or update your profile."
                : "Resume analysed. " + skillCount + " skill" + (skillCount == 1 ? "" : "s")
                        + " detected. Review the automated results for accuracy.";
        return new ResumeDtos.ResumeUploadResponse(resumeMapper.toDetail(resume), message);
    }

    @Transactional
    public ResumeDtos.ResumeDetailResponse reanalyze(Long resumeId) {
        CandidateProfile candidate = currentUserService.candidate();
        Resume resume = requireOwnedResume(resumeId, candidate.getId());
        resume.setAnalysisStatus(AnalysisStatus.PENDING);
        resume.setErrorMessage(null);
        analyseResume(resume, candidate);
        resumeRepository.save(resume);
        candidateProfileRepository.save(candidate);
        return resumeMapper.toDetail(resume);
    }

    @Transactional
    public ResumeDtos.ResumeSummaryResponse setPrimary(Long resumeId) {
        Long candidateId = currentUserService.candidate().getId();
        Resume resume = requireOwnedResume(resumeId, candidateId);
        for (Resume other : resumeRepository.findByCandidateIdAndPrimaryResumeTrue(candidateId)) {
            other.setPrimaryResume(false);
            resumeRepository.save(other);
        }
        resumeRepository.flush();
        resume.setPrimaryResume(true);
        return resumeMapper.toSummary(resumeRepository.save(resume));
    }

    @Transactional
    public void delete(Long resumeId) {
        Long candidateId = currentUserService.candidate().getId();
        Resume resume = requireOwnedResume(resumeId, candidateId);
        if (applicationRepository.existsByResumeId(resumeId)) {
            throw new ConflictException("This resume was submitted with an application and must be retained. "
                    + "Set another resume as primary instead.");
        }
        boolean wasPrimary = resume.isPrimaryResume();
        String storedFilename = resume.getStoredFilename();
        List<Resume> remaining = resumeRepository.findByCandidateIdOrderByCreatedAtDesc(candidateId)
                .stream().filter(item -> !item.getId().equals(resumeId)).toList();
        resumeRepository.delete(resume);
        resumeRepository.flush();
        if (wasPrimary && !remaining.isEmpty()) {
            Resume next = remaining.get(0);
            next.setPrimaryResume(true);
            resumeRepository.save(next);
        }
        fileStorageService.deleteQuietly(storedFilename);
    }

    @Transactional(readOnly = true)
    public ResumeDownload downloadForCandidate(Long resumeId) {
        Long candidateId = currentUserService.candidate().getId();
        Resume resume = requireOwnedResume(resumeId, candidateId);
        return buildDownload(resume);
    }

    @Transactional(readOnly = true)
    public ResumeDownload downloadForRecruiter(Long resumeId) {
        Long recruiterId = currentUserService.recruiter().getId();
        if (!applicationRepository.existsByResumeIdAndJobRecruiterId(resumeId, recruiterId)) {
            throw new ForbiddenException("You can only download resumes submitted to your own jobs.");
        }
        Resume resume = resumeRepository.findById(resumeId)
                .orElseThrow(() -> new ResourceNotFoundException("Resume not found."));
        return buildDownload(resume);
    }

    public record ResumeDownload(Resource resource, String filename, String contentType) {
    }

    private ResumeDownload buildDownload(Resume resume) {
        return new ResumeDownload(
                fileStorageService.load(resume.getStoredFilename()),
                resume.getOriginalFilename(),
                resume.getContentType());
    }

    /**
     * Returns an error message when analysis fails, otherwise null. The resume row is
     * retained either way so candidates can see and delete a failed upload.
     */
    private String analyseResume(Resume resume, CandidateProfile candidate) {
        try {
            byte[] content;
            Resource resource = fileStorageService.load(resume.getStoredFilename());
            try (var inputStream = resource.getInputStream()) {
                content = inputStream.readAllBytes();
            } catch (IOException ex) {
                throw new BadRequestException("The stored resume could not be read.");
            }
            String text = textExtractionService.extract(
                    resume.getOriginalFilename(), resume.getContentType(), content);
            ResumeInsights insights = insightsParser.parse(text);

            resume.setExtractedText(text.length() > 60000 ? text.substring(0, 60000) : text);
            resume.setEducationSummary(limit(insights.educationSummary(), 2000));
            resume.setExperienceSummary(limit(insights.experienceSummary(), 3000));
            resume.setSkills(resolveSkills(insights.skills()));
            resume.setAnalysisStatus(AnalysisStatus.PARSED);
            resume.setErrorMessage(null);
            resume.setParsedAt(Instant.now());

            boolean changed = false;
            if (candidate.getExperienceYears() == null && insights.experienceYears() != null) {
                candidate.setExperienceYears(insights.experienceYears());
                changed = true;
            }
            if (candidate.getEducationSummary() == null && insights.educationSummary() != null) {
                candidate.setEducationSummary(limit(insights.educationSummary(), 2000));
                changed = true;
            }
            if (changed) {
                candidateProfileRepository.save(candidate);
            }
            return null;
        } catch (RuntimeException ex) {
            resume.setAnalysisStatus(AnalysisStatus.FAILED);
            resume.setErrorMessage(limit(ex.getMessage(), 480));
            resume.setParsedAt(Instant.now());
            return ex.getMessage() == null ? "Unknown extraction error." : ex.getMessage();
        }
    }

    private Set<Skill> resolveSkills(Set<String> names) {
        Set<String> canonicalNames = new LinkedHashSet<>();
        for (String name : names) {
            String canonical = skillCatalog.canonicalName(name);
            if (canonical != null) {
                canonicalNames.add(canonical);
            }
        }
        if (canonicalNames.isEmpty()) {
            return new LinkedHashSet<>();
        }
        Map<String, Skill> existing = new HashMap<>();
        for (Skill skill : skillRepository.findByNameIn(canonicalNames)) {
            existing.put(skill.getName().toLowerCase(Locale.ROOT), skill);
        }
        Set<Skill> resolved = new LinkedHashSet<>();
        for (String name : canonicalNames) {
            Skill skill = existing.get(name.toLowerCase(Locale.ROOT));
            if (skill == null) {
                skill = skillRepository.save(new Skill(name, skillCatalog.categoryOf(name)));
                existing.put(name.toLowerCase(Locale.ROOT), skill);
            }
            resolved.add(skill);
        }
        return resolved;
    }

    private Resume requireOwnedResume(Long resumeId, Long candidateId) {
        return resumeRepository.findByIdAndCandidateId(resumeId, candidateId)
                .orElseThrow(() -> new ResourceNotFoundException("Resume not found."));
    }

    private String limit(String value, int max) {
        if (value == null) {
            return null;
        }
        return value.length() <= max ? value : value.substring(0, max);
    }
}
````

---

<a id="s091"></a>
## 091 - `backend/src/main/java/com/hirelens/util/SkillCatalog.java`

````java
package com.hirelens.util;

import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * A curated, deterministic catalog of technical skills.
 *
 * <p>The catalog is intentionally explicit so extraction and matching are explainable.
 * It can be replaced or augmented by a semantic classifier later without changing
 * the public matching contract.</p>
 */
@Component
public class SkillCatalog {

    public record SkillDefinition(String name, String category, List<String> aliases, String learningResource) {
    }

    private static final List<SkillDefinition> DEFINITIONS = List.of(
            // Programming languages
            skill("Java", "Programming Language", "Oracle Java tutorials and build a small REST service", "java"),
            skill("Python", "Programming Language", "Python official tutorial and automate a data task", "python"),
            skill("JavaScript", "Programming Language", "MDN JavaScript guide and build an interactive page", "javascript", "js"),
            skill("TypeScript", "Programming Language", "TypeScript handbook and convert a JavaScript project", "typescript"),
            skill("C++", "Programming Language", "Learn C++ fundamentals and complete a data-structures exercise", "c++", "cpp"),
            skill("C#", "Programming Language", "Microsoft C# learning path and build a console application", "c#", "csharp"),
            skill("Go", "Programming Language", "Tour of Go and build a small HTTP service", "golang"),
            skill("Rust", "Programming Language", "The Rust Book and build a command-line tool", "rust"),
            skill("Kotlin", "Programming Language", "Kotlin documentation and build an Android or JVM sample", "kotlin"),
            skill("Swift", "Programming Language", "Swift tutorials and build a small iOS interface", "swift"),
            skill("PHP", "Programming Language", "PHP manual and build a simple CRUD application", "php"),
            skill("Ruby", "Programming Language", "Ruby learning resources and build a scripting exercise", "ruby"),
            skill("Scala", "Programming Language", "Scala documentation and functional programming exercises", "scala"),
            skill("MATLAB", "Programming Language", "MATLAB Onramp and complete a numerical analysis task", "matlab"),
            skill("SQL", "Database", "PostgreSQL exercises covering joins, aggregation and window functions", "sql"),
            skill("HTML", "Frontend", "MDN HTML basics and build an accessible page", "html", "html5"),
            skill("CSS", "Frontend", "MDN CSS layout guide and practise Flexbox and Grid", "css", "css3"),
            skill("Bash", "Cloud & DevOps", "Shell scripting guide and automate a local workflow", "bash", "shell scripting"),

            // Backend and APIs
            skill("Spring Boot", "Backend", "Spring Boot guides: build a REST API with JPA and validation", "spring boot", "springboot"),
            skill("Spring MVC", "Backend", "Spring MVC reference and build controller-based endpoints", "spring mvc"),
            skill("Spring Security", "Backend", "Spring Security reference and add JWT authentication", "spring security"),
            skill("Hibernate", "Backend", "Hibernate user guide and practise entity mappings", "hibernate"),
            skill("JPA", "Backend", "Jakarta Persistence specification and repository exercises", "jpa", "java persistence api"),
            skill("REST API", "Backend", "REST API design guide and document an API with OpenAPI", "rest api", "rest apis", "restful api", "restful apis", "restful services"),
            skill("Microservices", "Backend", "Microservices patterns guide and design a bounded service", "microservices", "micro services"),
            skill("GraphQL", "Backend", "GraphQL official tutorial and build a schema and resolver", "graphql"),
            skill("Node.js", "Backend", "Node.js learn path and build an Express service", "node.js", "nodejs"),
            skill("Express.js", "Backend", "Express.js guide and build a small REST API", "express.js", "expressjs"),
            skill("Django", "Backend", "Django tutorial and build a database-backed web app", "django"),
            skill("Flask", "Backend", "Flask quickstart and build a JSON API", "flask"),
            skill("FastAPI", "Backend", "FastAPI tutorial and build a typed API", "fastapi"),
            skill("ASP.NET Core", "Backend", "ASP.NET Core tutorials and build a Web API", "asp.net core", "aspnet core"),
            skill("gRPC", "Backend", "gRPC basics and build a service with Protocol Buffers", "grpc"),
            skill("Kafka", "Backend", "Apache Kafka quickstart and build a producer-consumer demo", "kafka", "apache kafka"),
            skill("RabbitMQ", "Backend", "RabbitMQ tutorials and implement a work queue", "rabbitmq"),
            skill("WebSocket", "Backend", "WebSocket API guide and build a live update demo", "websocket", "websockets"),

            // Frontend
            skill("React", "Frontend", "React documentation: components, hooks and data fetching", "react", "react.js", "reactjs"),
            skill("Angular", "Frontend", "Angular tutorial and build a routed application", "angular", "angularjs"),
            skill("Vue.js", "Frontend", "Vue.js guide and build a reactive interface", "vue.js", "vuejs", "vue"),
            skill("Next.js", "Frontend", "Next.js learn course and build a server-rendered page", "next.js", "nextjs"),
            skill("Redux", "Frontend", "Redux essentials and manage shared application state", "redux"),
            skill("Tailwind CSS", "Frontend", "Tailwind CSS docs and build a responsive component library", "tailwind css", "tailwindcss"),
            skill("Bootstrap", "Frontend", "Bootstrap documentation and build a responsive layout", "bootstrap"),
            skill("React Native", "Frontend", "React Native tutorial and build a mobile screen", "react native"),
            skill("Flutter", "Frontend", "Flutter codelab and build a cross-platform screen", "flutter"),

            // Databases
            skill("PostgreSQL", "Database", "PostgreSQL tutorial and practise indexing and query plans", "postgresql", "postgres", "psql"),
            skill("MySQL", "Database", "MySQL tutorial and practise schema design", "mysql"),
            skill("Oracle Database", "Database", "Oracle Database learning path and SQL practice", "oracle database", "oracle db"),
            skill("Microsoft SQL Server", "Database", "SQL Server tutorials and T-SQL exercises", "sql server", "mssql", "microsoft sql server"),
            skill("MongoDB", "Database", "MongoDB university basics and model a document schema", "mongodb", "mongo"),
            skill("Redis", "Database", "Redis university basics and implement caching", "redis"),
            skill("Cassandra", "Database", "Cassandra fundamentals and design a partition key", "cassandra"),
            skill("Elasticsearch", "Database", "Elasticsearch guide and build a search index", "elasticsearch", "elastic search"),
            skill("DynamoDB", "Database", "DynamoDB developer guide and model access patterns", "dynamodb"),
            skill("SQLite", "Database", "SQLite documentation and build a local database", "sqlite"),
            skill("MariaDB", "Database", "MariaDB knowledge base and SQL exercises", "mariadb"),

            // Cloud and DevOps
            skill("AWS", "Cloud & DevOps", "AWS Skill Builder fundamentals and deploy a small service", "aws", "amazon web services"),
            skill("Azure", "Cloud & DevOps", "Microsoft Learn Azure fundamentals", "azure", "microsoft azure"),
            skill("Google Cloud", "Cloud & DevOps", "Google Cloud learning path and deploy a sample app", "google cloud", "gcp", "google cloud platform"),
            skill("Docker", "Cloud & DevOps", "Docker get-started guide and containerise an application", "docker"),
            skill("Kubernetes", "Cloud & DevOps", "Kubernetes tutorials and deploy a container locally", "kubernetes", "k8s"),
            skill("Jenkins", "Cloud & DevOps", "Jenkins handbook and build a simple pipeline", "jenkins"),
            skill("GitHub Actions", "Cloud & DevOps", "GitHub Actions documentation and create a CI workflow", "github actions"),
            skill("GitLab CI", "Cloud & DevOps", "GitLab CI/CD documentation and create a pipeline", "gitlab ci", "gitlab ci/cd"),
            skill("Terraform", "Cloud & DevOps", "Terraform tutorials and provision a local resource", "terraform"),
            skill("Ansible", "Cloud & DevOps", "Ansible basics and automate configuration", "ansible"),
            skill("Linux", "Cloud & DevOps", "Linux command-line fundamentals and shell practice", "linux", "unix"),
            skill("Nginx", "Cloud & DevOps", "Nginx beginner guide and configure a reverse proxy", "nginx"),
            skill("Prometheus", "Cloud & DevOps", "Prometheus getting started and instrument a service", "prometheus"),
            skill("Grafana", "Cloud & DevOps", "Grafana tutorials and build an operational dashboard", "grafana"),
            skill("CI/CD", "Cloud & DevOps", "Continuous delivery guide and automate build and deploy", "ci/cd", "cicd", "continuous integration"),

            // Data and machine learning
            skill("Machine Learning", "Data & ML", "Machine Learning Crash Course and train an evaluation-first model", "machine learning"),
            skill("Deep Learning", "Data & ML", "Deep Learning specialisation fundamentals", "deep learning"),
            skill("TensorFlow", "Data & ML", "TensorFlow tutorials and train an image classifier", "tensorflow"),
            skill("PyTorch", "Data & ML", "PyTorch tutorials and train a small neural network", "pytorch"),
            skill("scikit-learn", "Data & ML", "scikit-learn user guide and build a classification pipeline", "scikit-learn", "sklearn"),
            skill("Pandas", "Data & ML", "Pandas documentation and clean a real dataset", "pandas"),
            skill("NumPy", "Data & ML", "NumPy quickstart and practise array operations", "numpy"),
            skill("Data Analysis", "Data & ML", "Google Data Analytics foundations and analyse a public dataset", "data analysis", "data analytics"),
            skill("Data Visualization", "Data & ML", "Data visualisation guide and build a clear chart set", "data visualization", "data visualisation"),
            skill("Power BI", "Data & ML", "Microsoft Power BI learning path and build a report", "power bi", "powerbi"),
            skill("Tableau", "Data & ML", "Tableau free training videos and build a dashboard", "tableau"),
            skill("Apache Spark", "Data & ML", "Spark quickstart and process a dataset", "apache spark"),
            skill("Hadoop", "Data & ML", "Hadoop fundamentals and run a MapReduce example", "hadoop"),
            skill("Airflow", "Data & ML", "Apache Airflow tutorials and create a data pipeline", "airflow", "apache airflow"),
            skill("NLP", "Data & ML", "Natural language processing fundamentals and text classification", "nlp", "natural language processing"),
            skill("Computer Vision", "Data & ML", "Computer vision fundamentals and image classification", "computer vision"),
            skill("Statistics", "Data & ML", "Practical statistics for data science", "statistics"),

            // Testing
            skill("JUnit", "Testing", "JUnit 5 user guide and write parameterised tests", "junit", "junit5"),
            skill("Mockito", "Testing", "Mockito documentation and test service collaborators", "mockito"),
            skill("Jest", "Testing", "Jest documentation and test React components", "jest"),
            skill("Cypress", "Testing", "Cypress real-world testing and cover a user flow", "cypress"),
            skill("Selenium", "Testing", "Selenium documentation and automate a browser flow", "selenium"),
            skill("Playwright", "Testing", "Playwright documentation and write an end-to-end test", "playwright"),
            skill("Unit Testing", "Testing", "Testing pyramid guide and add unit tests to a project", "unit testing", "unit tests"),
            skill("TDD", "Testing", "Test-driven development by example", "tdd", "test driven development"),

            // Tools and practices
            skill("Git", "Tools & Practice", "Pro Git book and practise branching workflows", "git"),
            skill("GitHub", "Tools & Practice", "GitHub Skills and collaborate through pull requests", "github"),
            skill("Jira", "Tools & Practice", "Jira essentials and manage an agile backlog", "jira"),
            skill("Postman", "Tools & Practice", "Postman learning centre and build an API collection", "postman"),
            skill("Maven", "Tools & Practice", "Maven getting-started guide and manage a Java build", "maven"),
            skill("Gradle", "Tools & Practice", "Gradle guides and configure a Java build", "gradle"),
            skill("npm", "Tools & Practice", "npm documentation and manage project dependencies", "npm"),
            skill("Webpack", "Tools & Practice", "Webpack concepts and configure a bundle", "webpack"),
            skill("Vite", "Tools & Practice", "Vite guide and scaffold a frontend project", "vite"),
            skill("Figma", "Tools & Practice", "Figma learn and prototype a product flow", "figma"),
            skill("Agile", "Tools & Practice", "Agile fundamentals and work in short iterations", "agile"),
            skill("Scrum", "Tools & Practice", "Scrum guide and practise ceremony facilitation", "scrum"),
            skill("System Design", "Tools & Practice", "System design primer and document a scalable design", "system design", "software design"),
            skill("Object-Oriented Programming", "Tools & Practice", "OOP principles and refactor a small codebase", "object-oriented programming", "object oriented programming", "oop"),
            skill("Data Structures", "Tools & Practice", "Data structures course and solve practice problems", "data structures"),
            skill("Algorithms", "Tools & Practice", "Algorithm design practice and complexity analysis", "algorithms"),
            skill("Networking", "Tools & Practice", "Computer networking fundamentals", "networking", "computer networks"),
            skill("Cybersecurity", "Tools & Practice", "OWASP Top 10 and practise secure coding", "cybersecurity", "cyber security"),
            skill("Problem Solving", "Tools & Practice", "Structured problem-solving practice", "problem solving"),
            skill("Communication", "Tools & Practice", "Technical communication and presentation practice", "communication"),
            skill("Leadership", "Tools & Practice", "Team leadership and mentoring practice", "leadership")
    );

    private static final Map<String, SkillDefinition> BY_NAME = new LinkedHashMap<>();
    private static final Map<String, SkillDefinition> BY_ALIAS = new LinkedHashMap<>();
    private static final List<SkillPattern> PATTERNS = new ArrayList<>();

    static {
        for (SkillDefinition definition : DEFINITIONS) {
            BY_NAME.put(normalizeKey(definition.name()), definition);
            for (String alias : definition.aliases()) {
                BY_ALIAS.put(normalizeKey(alias), definition);
            }
            for (String alias : allAliases(definition)) {
                PATTERNS.add(new SkillPattern(definition.name(), compile(alias)));
            }
        }
    }

    public List<SkillDefinition> all() {
        return DEFINITIONS;
    }

    public Optional<SkillDefinition> resolve(String input) {
        if (input == null || input.isBlank()) {
            return Optional.empty();
        }
        String key = normalizeKey(input);
        SkillDefinition match = BY_NAME.get(key);
        if (match == null) {
            match = BY_ALIAS.get(key);
        }
        return Optional.ofNullable(match);
    }

    public String canonicalName(String input) {
        return resolve(input).map(SkillDefinition::name).orElse(null);
    }

    public String categoryOf(String canonicalName) {
        return resolve(canonicalName).map(SkillDefinition::category).orElse("Other");
    }

    public String learningResource(String canonicalName) {
        return resolve(canonicalName)
                .map(SkillDefinition::learningResource)
                .orElse("Find a focused course and build a small portfolio project using this skill.");
    }

    /**
     * Extract canonical skill names using curated aliases and token boundaries.
     * This is rule-based keyword extraction, not a language model.
     */
    public Set<String> extract(String text) {
        Set<String> found = new LinkedHashSet<>();
        if (text == null || text.isBlank()) {
            return found;
        }
        String haystack = text.replace('\u0000', ' ');
        for (SkillPattern skillPattern : PATTERNS) {
            Matcher matcher = skillPattern.pattern().matcher(haystack);
            if (matcher.find()) {
                found.add(skillPattern.canonicalName());
            }
        }
        return found;
    }

    private static SkillDefinition skill(String name, String category, String resource, String... aliases) {
        return new SkillDefinition(name, category, List.of(aliases), resource);
    }

    private static List<String> allAliases(SkillDefinition definition) {
        Set<String> values = new LinkedHashSet<>(definition.aliases());
        values.add(definition.name());
        return List.copyOf(values);
    }

    private static String normalizeKey(String value) {
        return value.toLowerCase().trim().replaceAll("\\s+", " ");
    }

    private static Pattern compile(String alias) {
        String[] tokens = alias.trim().split("\\s+");
        StringBuilder regex = new StringBuilder("(?<![\\p{L}\\p{N}])");
        for (int i = 0; i < tokens.length; i++) {
            if (i > 0) {
                regex.append("\\s+");
            }
            regex.append(Pattern.quote(tokens[i]));
        }
        regex.append("(?![\\p{L}\\p{N}])");
        return Pattern.compile(regex.toString(), Pattern.CASE_INSENSITIVE | Pattern.UNICODE_CASE);
    }

    private record SkillPattern(String canonicalName, Pattern pattern) {
    }
}
````

---

<a id="s092"></a>
## 092 - `backend/src/main/java/com/hirelens/util/TimeSeriesUtil.java`

````java
package com.hirelens.util;

import com.hirelens.dto.DashboardDtos;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public final class TimeSeriesUtil {

    private TimeSeriesUtil() {
    }

    public static List<DashboardDtos.TimePointResponse> fillDaily(List<Object[]> rows, int days) {
        Map<LocalDate, Long> values = new HashMap<>();
        if (rows != null) {
            for (Object[] row : rows) {
                if (row == null || row.length < 2) {
                    continue;
                }
                LocalDate day = toLocalDate(row[0]);
                if (day == null) {
                    continue;
                }
                long count = row[1] instanceof Number number ? number.longValue() : 0L;
                values.put(day, count);
            }
        }
        LocalDate today = LocalDate.now(ZoneOffset.UTC);
        List<DashboardDtos.TimePointResponse> result = new ArrayList<>();
        for (int i = days - 1; i >= 0; i--) {
            LocalDate day = today.minusDays(i);
            result.add(new DashboardDtos.TimePointResponse(day.toString(), values.getOrDefault(day, 0L)));
        }
        return result;
    }

    public static Instant sinceDays(int days) {
        return Instant.now().minusSeconds(days * 86400L);
    }

    private static LocalDate toLocalDate(Object value) {
        if (value instanceof LocalDate localDate) {
            return localDate;
        }
        if (value instanceof java.sql.Date sqlDate) {
            return sqlDate.toLocalDate();
        }
        if (value instanceof java.util.Date date) {
            return date.toInstant().atZone(ZoneOffset.UTC).toLocalDate();
        }
        if (value instanceof java.time.OffsetDateTime odt) {
            return odt.toLocalDate();
        }
        if (value instanceof java.time.LocalDateTime ldt) {
            return ldt.toLocalDate();
        }
        if (value instanceof String text && text.length() >= 10) {
            try {
                return LocalDate.parse(text.substring(0, 10));
            } catch (RuntimeException ignored) {
                return null;
            }
        }
        return null;
    }
}
````

---

<a id="s093"></a>
## 093 - `backend/src/main/resources/application.properties`

````properties
spring.application.name=hirelens-api
server.port=${SERVER_PORT:8080}

spring.profiles.default=dev

# ---------------------------------------------------------------------------
# MySQL 8 on port 3306. All values can be overridden with environment variables.
# ---------------------------------------------------------------------------
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/hirelens?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC&createDatabaseIfNotExist=true}
spring.datasource.username=${DB_USERNAME:hirelens}
spring.datasource.password=${DB_PASSWORD:HireLens#2026}
spring.datasource.driver-class-name=${DB_DRIVER:com.mysql.cj.jdbc.Driver}
spring.datasource.hikari.maximum-pool-size=${DB_POOL_SIZE:10}

spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
spring.jpa.properties.hibernate.jdbc.time_zone=UTC
spring.jpa.properties.hibernate.default_batch_fetch_size=50

spring.flyway.enabled=true
spring.flyway.locations=classpath:db/migration
spring.flyway.baseline-on-migrate=true

# ---------------------------------------------------------------------------
# JWT. Replace JWT_SECRET in every non-development environment.
# ---------------------------------------------------------------------------
app.jwt.secret=${JWT_SECRET:hirelens-local-development-secret-change-me-9f3a2b7c8d1e4f60}
app.jwt.expiration-ms=${JWT_EXPIRATION_MS:86400000}

app.cors.allowed-origins=${CORS_ALLOWED_ORIGINS:http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173}
app.upload.dir=${APP_UPLOAD_DIR:./uploads}
app.upload.max-resume-bytes=${APP_MAX_RESUME_BYTES:5242880}
app.upload.max-image-bytes=${APP_MAX_IMAGE_BYTES:2097152}

spring.servlet.multipart.max-file-size=6MB
spring.servlet.multipart.max-request-size=8MB

springdoc.swagger-ui.path=/swagger-ui.html
springdoc.api-docs.path=/v3/api-docs

management.endpoints.web.exposure.include=health,info
management.endpoint.health.show-details=never

logging.level.com.hirelens=INFO
logging.level.org.hibernate.SQL=WARN
````

---

<a id="s094"></a>
## 094 - `backend/src/main/resources/application-dev.properties`

````properties
# Development profile: applies both the schema and safe demo seed data.
spring.flyway.locations=classpath:db/migration,classpath:db/seed
spring.jpa.show-sql=false
logging.level.com.hirelens=DEBUG
````

---

<a id="s095"></a>
## 095 - `backend/src/main/resources/db/migration/V1__initial_schema.sql`

````sql
-- HireLens AI - initial relational schema
-- MySQL 8.0 (validated on MySQL 8.0.46, port 3306)

CREATE TABLE users (
    id              BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    full_name       VARCHAR(120) NOT NULL,
    email           VARCHAR(190) NOT NULL,
    password_hash   VARCHAR(100) NOT NULL,
    role            ENUM('ADMIN', 'CANDIDATE', 'RECRUITER') NOT NULL,
    active          BIT(1) NOT NULL DEFAULT b'1',
    created_at      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
);
CREATE UNIQUE INDEX ux_users_email ON users (email);
CREATE INDEX ix_users_role ON users (role);
CREATE INDEX ix_users_active ON users (active);

CREATE TABLE companies (
    id              BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(160) NOT NULL,
    website         VARCHAR(300),
    industry        VARCHAR(120),
    company_size    VARCHAR(60),
    location        VARCHAR(160),
    description     TEXT,
    logo_url        VARCHAR(500),
    created_at      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
);
CREATE INDEX ix_companies_name ON companies (name);

CREATE TABLE candidate_profiles (
    id                  BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    user_id             BIGINT NOT NULL,
    headline            VARCHAR(180),
    bio                 TEXT,
    location            VARCHAR(160),
    phone               VARCHAR(40),
    experience_years    DECIMAL(4, 1),
    education_summary   TEXT,
    profile_picture_path VARCHAR(500),
    created_at          DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at          DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT ux_candidate_profiles_user UNIQUE (user_id),
    CONSTRAINT ck_candidate_profiles_experience CHECK (experience_years IS NULL OR (experience_years >= 0 AND experience_years <= 60)),
    CONSTRAINT fk_candidate_profiles_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE recruiter_profiles (
    id              BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    user_id         BIGINT NOT NULL,
    company_id      BIGINT NOT NULL,
    job_title       VARCHAR(120),
    phone           VARCHAR(40),
    created_at      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT ux_recruiter_profiles_user UNIQUE (user_id),
    CONSTRAINT fk_recruiter_profiles_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT fk_recruiter_profiles_company FOREIGN KEY (company_id) REFERENCES companies (id) ON DELETE RESTRICT
);
CREATE INDEX ix_recruiter_profiles_company ON recruiter_profiles (company_id);

CREATE TABLE skills (
    id          BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(80) NOT NULL,
    category    VARCHAR(60) NOT NULL,
    CONSTRAINT ux_skills_name UNIQUE (name)
);

CREATE TABLE jobs (
    id                  BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    recruiter_id        BIGINT NOT NULL,
    company_id          BIGINT NOT NULL,
    title               VARCHAR(180) NOT NULL,
    description         TEXT NOT NULL,
    responsibilities    TEXT,
    qualifications      TEXT,
    location            VARCHAR(160) NOT NULL,
    employment_type     ENUM('CONTRACT', 'FULL_TIME', 'INTERNSHIP', 'PART_TIME', 'TEMPORARY') NOT NULL,
    work_mode           ENUM('HYBRID', 'ONSITE', 'REMOTE') NOT NULL,
    min_experience      DECIMAL(4, 1) NOT NULL DEFAULT 0,
    max_experience      DECIMAL(4, 1),
    salary_min          DECIMAL(12, 2),
    salary_max          DECIMAL(12, 2),
    currency            VARCHAR(3) NOT NULL DEFAULT 'USD',
    status              ENUM('CLOSED', 'DRAFT', 'OPEN') NOT NULL,
    closing_date        DATE,
    posted_at           DATETIME(6),
    created_at          DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at          DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT ck_jobs_experience CHECK (max_experience IS NULL OR max_experience >= min_experience),
    CONSTRAINT ck_jobs_salary CHECK (salary_max IS NULL OR salary_min IS NULL OR salary_max >= salary_min),
    CONSTRAINT fk_jobs_recruiter FOREIGN KEY (recruiter_id) REFERENCES recruiter_profiles (id) ON DELETE CASCADE,
    CONSTRAINT fk_jobs_company FOREIGN KEY (company_id) REFERENCES companies (id) ON DELETE RESTRICT
);
CREATE INDEX ix_jobs_status_posted ON jobs (status, posted_at);
CREATE INDEX ix_jobs_recruiter ON jobs (recruiter_id);
CREATE INDEX ix_jobs_company ON jobs (company_id);
CREATE INDEX ix_jobs_location ON jobs (location);

CREATE TABLE job_required_skills (
    job_id      BIGINT NOT NULL,
    skill_id    BIGINT NOT NULL,
    PRIMARY KEY (job_id, skill_id),
    CONSTRAINT fk_job_required_skills_job FOREIGN KEY (job_id) REFERENCES jobs (id) ON DELETE CASCADE,
    CONSTRAINT fk_job_required_skills_skill FOREIGN KEY (skill_id) REFERENCES skills (id) ON DELETE RESTRICT
);
CREATE INDEX ix_job_required_skills_skill ON job_required_skills (skill_id);

CREATE TABLE resumes (
    id                  BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    candidate_id        BIGINT NOT NULL,
    original_filename   VARCHAR(255) NOT NULL,
    stored_filename     VARCHAR(500) NOT NULL,
    content_type        VARCHAR(120) NOT NULL,
    size_bytes          BIGINT NOT NULL,
    extracted_text      TEXT,
    education_summary   TEXT,
    experience_summary  TEXT,
    analysis_status     ENUM('FAILED', 'PARSED', 'PENDING') NOT NULL,
    error_message       VARCHAR(500),
    is_primary          BIT(1) NOT NULL DEFAULT b'0',
    is_primary_guard    TINYINT GENERATED ALWAYS AS (CASE WHEN is_primary = 1 THEN 1 ELSE NULL END) STORED,
    parsed_at           DATETIME(6),
    created_at          DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT ux_resumes_stored_filename UNIQUE (stored_filename),
    CONSTRAINT ux_resumes_one_primary UNIQUE (candidate_id, is_primary_guard),
    CONSTRAINT fk_resumes_candidate FOREIGN KEY (candidate_id) REFERENCES candidate_profiles (id) ON DELETE CASCADE
);
CREATE INDEX ix_resumes_candidate ON resumes (candidate_id, created_at);

CREATE TABLE resume_skills (
    resume_id   BIGINT NOT NULL,
    skill_id    BIGINT NOT NULL,
    PRIMARY KEY (resume_id, skill_id),
    CONSTRAINT fk_resume_skills_resume FOREIGN KEY (resume_id) REFERENCES resumes (id) ON DELETE CASCADE,
    CONSTRAINT fk_resume_skills_skill FOREIGN KEY (skill_id) REFERENCES skills (id) ON DELETE RESTRICT
);
CREATE INDEX ix_resume_skills_skill ON resume_skills (skill_id);

CREATE TABLE applications (
    id              BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    job_id          BIGINT NOT NULL,
    candidate_id    BIGINT NOT NULL,
    resume_id       BIGINT NOT NULL,
    status          ENUM('APPLIED', 'HIRED', 'INTERVIEW', 'OFFERED', 'REJECTED', 'REVIEWING', 'SHORTLISTED', 'WITHDRAWN') NOT NULL,
    cover_letter    TEXT,
    recruiter_note  TEXT,
    applied_at      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT ux_applications_job_candidate UNIQUE (job_id, candidate_id),
    CONSTRAINT fk_applications_job FOREIGN KEY (job_id) REFERENCES jobs (id) ON DELETE CASCADE,
    CONSTRAINT fk_applications_candidate FOREIGN KEY (candidate_id) REFERENCES candidate_profiles (id) ON DELETE CASCADE,
    CONSTRAINT fk_applications_resume FOREIGN KEY (resume_id) REFERENCES resumes (id) ON DELETE RESTRICT
);
CREATE INDEX ix_applications_job ON applications (job_id, applied_at);
CREATE INDEX ix_applications_candidate ON applications (candidate_id, applied_at);
CREATE INDEX ix_applications_status ON applications (status);

CREATE TABLE match_results (
    id                  BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    application_id      BIGINT NOT NULL,
    score               DECIMAL(5, 2) NOT NULL,
    matched_skills      JSON NOT NULL,
    missing_skills      JSON NOT NULL,
    additional_skills   JSON NOT NULL,
    suggested_skills    JSON NOT NULL,
    explanation         TEXT NOT NULL,
    analyzed_at         DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT ux_match_results_application UNIQUE (application_id),
    CONSTRAINT ck_match_results_score CHECK (score >= 0 AND score <= 100),
    CONSTRAINT fk_match_results_application FOREIGN KEY (application_id) REFERENCES applications (id) ON DELETE CASCADE
);
CREATE INDEX ix_match_results_score ON match_results (score);
````

---

<a id="s096"></a>
## 096 - `backend/src/main/resources/db/seed/V900__seed_dev_data.sql`

````sql
-- Development-only sample data. Never applied in production because the dev
-- profile is the only profile that includes classpath:db/seed.
-- Demo password for every seeded account: HireLens@2026
-- Target: MySQL 8 on port 3306, database hirelens.

INSERT IGNORE INTO skills (name, category) VALUES
  ('Java', 'Programming Language'),
  ('Python', 'Programming Language'),
  ('JavaScript', 'Programming Language'),
  ('TypeScript', 'Programming Language'),
  ('SQL', 'Database'),
  ('HTML', 'Frontend'),
  ('CSS', 'Frontend'),
  ('Spring Boot', 'Backend'),
  ('Spring Security', 'Backend'),
  ('Hibernate', 'Backend'),
  ('JPA', 'Backend'),
  ('REST API', 'Backend'),
  ('Microservices', 'Backend'),
  ('Node.js', 'Backend'),
  ('React', 'Frontend'),
  ('Angular', 'Frontend'),
  ('Tailwind CSS', 'Frontend'),
  ('Redux', 'Frontend'),
  ('PostgreSQL', 'Database'),
  ('MySQL', 'Database'),
  ('MongoDB', 'Database'),
  ('Redis', 'Database'),
  ('AWS', 'Cloud & DevOps'),
  ('Docker', 'Cloud & DevOps'),
  ('Kubernetes', 'Cloud & DevOps'),
  ('Terraform', 'Cloud & DevOps'),
  ('Linux', 'Cloud & DevOps'),
  ('CI/CD', 'Cloud & DevOps'),
  ('Machine Learning', 'Data & ML'),
  ('PyTorch', 'Data & ML'),
  ('Pandas', 'Data & ML'),
  ('NumPy', 'Data & ML'),
  ('Data Visualization', 'Data & ML'),
  ('Power BI', 'Data & ML'),
  ('NLP', 'Data & ML'),
  ('JUnit', 'Testing'),
  ('Mockito', 'Testing'),
  ('Jest', 'Testing'),
  ('Git', 'Tools & Practice'),
  ('Jira', 'Tools & Practice'),
  ('Agile', 'Tools & Practice'),
  ('System Design', 'Tools & Practice'),
  ('Figma', 'Tools & Practice'),
  ('Communication', 'Tools & Practice'),
  ('Problem Solving', 'Tools & Practice');

INSERT INTO companies (name, website, industry, company_size, location, description, logo_url) VALUES
  ('Northstar Labs', 'https://northstarlabs.example.com', 'Software Product', '201-500', 'Bengaluru, India',
   'Northstar Labs builds workflow tools for modern operations teams. We care about thoughtful engineering, clear writing and measurable outcomes.', NULL),
  ('Aster Health', 'https://asterhealth.example.com', 'Health Technology', '51-200', 'Hyderabad, India',
   'Aster Health connects care teams with practical analytics. Our platform helps hospitals make better operational decisions.', NULL),
  ('Vertex Commerce', 'https://vertexcommerce.example.com', 'E-commerce', '501-1000', 'Pune, India',
   'Vertex Commerce powers direct-to-consumer storefronts with a focus on performance, accessibility and reliable delivery.', NULL);

INSERT IGNORE INTO users (full_name, email, password_hash, role, active) VALUES
  ('Platform Admin', 'admin@hirelens.dev', '$2b$10$s5ghjOrxgO9zyXyN8EQe2OVPv2qE5c0axzMRGEuaIylsWus3GxCji', 'ADMIN', 1),
  ('Aarav Mehta', 'recruiter@hirelens.dev', '$2b$10$s5ghjOrxgO9zyXyN8EQe2OVPv2qE5c0axzMRGEuaIylsWus3GxCji', 'RECRUITER', 1),
  ('Meera Kapoor', 'meera@hirelens.dev', '$2b$10$s5ghjOrxgO9zyXyN8EQe2OVPv2qE5c0axzMRGEuaIylsWus3GxCji', 'RECRUITER', 1),
  ('Ananya Rao', 'candidate@hirelens.dev', '$2b$10$s5ghjOrxgO9zyXyN8EQe2OVPv2qE5c0axzMRGEuaIylsWus3GxCji', 'CANDIDATE', 1),
  ('Rohan Iyer', 'rohan@hirelens.dev', '$2b$10$s5ghjOrxgO9zyXyN8EQe2OVPv2qE5c0axzMRGEuaIylsWus3GxCji', 'CANDIDATE', 1);

INSERT INTO recruiter_profiles (user_id, company_id, job_title, phone)
SELECT u.id, c.id, 'Talent Lead', '+91 90000 11001'
FROM users u JOIN companies c ON c.name = 'Northstar Labs'
WHERE u.email = 'recruiter@hirelens.dev';

INSERT INTO recruiter_profiles (user_id, company_id, job_title, phone)
SELECT u.id, c.id, 'People Partner', '+91 90000 22002'
FROM users u JOIN companies c ON c.name = 'Aster Health'
WHERE u.email = 'meera@hirelens.dev';

INSERT INTO candidate_profiles (user_id, headline, bio, location, phone, experience_years, education_summary) VALUES
  ((SELECT id FROM users WHERE email = 'candidate@hirelens.dev'),
   'Full-stack engineer focused on Java, React and reliable APIs',
   'I build production web applications end to end, from Spring Boot services and MySQL schemas to accessible React interfaces. I enjoy turning ambiguous product problems into small, measurable improvements.',
   'Bengaluru, India', '+91 90000 33003', 4.5,
   'B.Tech in Computer Science, National Institute of Technology Trichy'),
  ((SELECT id FROM users WHERE email = 'rohan@hirelens.dev'),
   'Backend developer • Spring Boot and MySQL',
   'Backend-focused developer with hands-on experience building REST services, relational schemas and automated tests.',
   'Pune, India', '+91 90000 44004', 2.0,
   'B.E. in Information Technology, Savitribai Phule Pune University');

INSERT INTO jobs (recruiter_id, company_id, title, description, responsibilities, qualifications, location,
                  employment_type, work_mode, min_experience, max_experience, salary_min, salary_max, currency,
                  status, closing_date, posted_at, created_at, updated_at)
SELECT rp.id, c.id, 'Senior Java Engineer',
       'We are looking for a senior Java engineer to design and operate the services behind our workflow platform. You will own features from API design through production monitoring and work closely with product and design.',
       'Design REST APIs and domain models; improve reliability and observability; review code; mentor engineers; partner with frontend and product teams.',
       'Strong Java and Spring Boot experience; relational database design; production debugging; clear written communication.',
       'Bengaluru, India', 'FULL_TIME', 'HYBRID', 3.0, 6.0, 1800000, 2800000, 'INR', 'OPEN',
       DATE_ADD(UTC_DATE(), INTERVAL 24 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 2 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 2 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 2 DAY)
FROM recruiter_profiles rp JOIN users u ON u.id = rp.user_id JOIN companies c ON c.id = rp.company_id
WHERE u.email = 'recruiter@hirelens.dev';

INSERT INTO jobs (recruiter_id, company_id, title, description, responsibilities, qualifications, location,
                  employment_type, work_mode, min_experience, max_experience, salary_min, salary_max, currency,
                  status, closing_date, posted_at, created_at, updated_at)
SELECT rp.id, c.id, 'Full Stack Engineer',
       'Join a small product team building customer-facing workflow tools. You will ship React interfaces backed by typed APIs and contribute to the service layer when needed.',
       'Build accessible React screens; design typed API contracts; write tests; improve performance; participate in on-call reviews.',
       'React and TypeScript experience; API integration; SQL fundamentals; an eye for product detail.',
       'Remote, India', 'FULL_TIME', 'REMOTE', 2.0, 5.0, 1500000, 2400000, 'INR', 'OPEN',
       DATE_ADD(UTC_DATE(), INTERVAL 30 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 5 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 5 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 5 DAY)
FROM recruiter_profiles rp JOIN users u ON u.id = rp.user_id JOIN companies c ON c.id = rp.company_id
WHERE u.email = 'recruiter@hirelens.dev';

INSERT INTO jobs (recruiter_id, company_id, title, description, responsibilities, qualifications, location,
                  employment_type, work_mode, min_experience, max_experience, salary_min, salary_max, currency,
                  status, closing_date, posted_at, created_at, updated_at)
SELECT rp.id, c.id, 'Data Analyst',
       'Aster Health is hiring a data analyst to turn operational data into clear decisions for care teams. You will own reporting, investigate anomalies and partner with clinical operations.',
       'Write SQL analyses; build dashboards; validate data quality; present findings to non-technical stakeholders.',
       'SQL fluency; Python or spreadsheet analysis; dashboard experience; strong communication.',
       'Hyderabad, India', 'FULL_TIME', 'ONSITE', 1.0, 3.0, 900000, 1400000, 'INR', 'OPEN',
       DATE_ADD(UTC_DATE(), INTERVAL 18 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 8 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 8 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 8 DAY)
FROM recruiter_profiles rp JOIN users u ON u.id = rp.user_id JOIN companies c ON c.id = rp.company_id
WHERE u.email = 'meera@hirelens.dev';

INSERT INTO jobs (recruiter_id, company_id, title, description, responsibilities, qualifications, location,
                  employment_type, work_mode, min_experience, max_experience, salary_min, salary_max, currency,
                  status, closing_date, posted_at, created_at, updated_at)
SELECT rp.id, c.id, 'DevOps Engineer',
       'Own the delivery pipeline and production platform for a growing commerce team. You will make deployments boring, observable and secure.',
       'Maintain CI/CD; manage container workloads; improve infrastructure as code; participate in incident response.',
       'AWS, Docker and Kubernetes experience; Linux fundamentals; Terraform or equivalent IaC.',
       'Pune, India', 'FULL_TIME', 'HYBRID', 2.0, 5.0, 1400000, 2200000, 'INR', 'OPEN',
       DATE_ADD(UTC_DATE(), INTERVAL 21 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 11 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 11 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 11 DAY)
FROM recruiter_profiles rp JOIN users u ON u.id = rp.user_id JOIN companies c ON c.id = rp.company_id
WHERE u.email = 'meera@hirelens.dev';

INSERT INTO jobs (recruiter_id, company_id, title, description, responsibilities, qualifications, location,
                  employment_type, work_mode, min_experience, max_experience, salary_min, salary_max, currency,
                  status, closing_date, posted_at, created_at, updated_at)
SELECT rp.id, c.id, 'Product Designer',
       'Design clear, confident commerce experiences. You will work from discovery through high-fidelity design and partner closely with engineering on delivery.',
       'Run discovery; create flows and prototypes; maintain the design system; test with users.',
       'A strong product design portfolio; Figma proficiency; systems thinking; clear communication.',
       'Remote, India', 'CONTRACT', 'REMOTE', 2.0, 6.0, 1000000, 1600000, 'INR', 'OPEN',
       DATE_ADD(UTC_DATE(), INTERVAL 15 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 13 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 13 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 13 DAY)
FROM recruiter_profiles rp JOIN users u ON u.id = rp.user_id JOIN companies c ON c.id = rp.company_id
WHERE u.email = 'meera@hirelens.dev';

INSERT INTO jobs (recruiter_id, company_id, title, description, responsibilities, qualifications, location,
                  employment_type, work_mode, min_experience, max_experience, salary_min, salary_max, currency,
                  status, closing_date, posted_at, created_at, updated_at)
SELECT rp.id, c.id, 'Backend Engineering Intern',
       'A six-month internship for a student who wants to learn production backend engineering. You will pair with senior engineers and ship small, well-tested improvements.',
       'Build small Spring Boot endpoints; write tests; learn database fundamentals; participate in reviews.',
       'Java coursework; curiosity; basic SQL; good communication.',
       'Hyderabad, India', 'INTERNSHIP', 'ONSITE', 0.0, 1.0, 30000, 45000, 'INR', 'DRAFT',
       DATE_ADD(UTC_DATE(), INTERVAL 45 DAY), NULL, DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 1 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 1 DAY)
FROM recruiter_profiles rp JOIN users u ON u.id = rp.user_id JOIN companies c ON c.id = rp.company_id
WHERE u.email = 'meera@hirelens.dev';

INSERT INTO jobs (recruiter_id, company_id, title, description, responsibilities, qualifications, location,
                  employment_type, work_mode, min_experience, max_experience, salary_min, salary_max, currency,
                  status, closing_date, posted_at, created_at, updated_at)
SELECT rp.id, c.id, 'Machine Learning Engineer',
       'Work on practical clinical NLP models that support care teams. The role balances model quality with deployment reliability and careful evaluation.',
       'Build and evaluate NLP models; prepare datasets; deploy inference services; document limitations and monitoring.',
       'Python and PyTorch; machine learning fundamentals; SQL; thoughtful evaluation practice.',
       'Hyderabad, India', 'FULL_TIME', 'HYBRID', 2.0, 5.0, 1600000, 2600000, 'INR', 'OPEN',
       DATE_ADD(UTC_DATE(), INTERVAL 27 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 6 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 6 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 6 DAY)
FROM recruiter_profiles rp JOIN users u ON u.id = rp.user_id JOIN companies c ON c.id = rp.company_id
WHERE u.email = 'meera@hirelens.dev';

INSERT INTO jobs (recruiter_id, company_id, title, description, responsibilities, qualifications, location,
                  employment_type, work_mode, min_experience, max_experience, salary_min, salary_max, currency,
                  status, closing_date, posted_at, created_at, updated_at)
SELECT rp.id, c.id, 'Frontend Engineer',
       'Build fast, accessible storefront experiences used by millions of shoppers. You will own components end to end and care about the details that make interfaces feel trustworthy.',
       'Build React and TypeScript interfaces; maintain the component library; write tests; improve Core Web Vitals.',
       'React and TypeScript; CSS and responsive design; testing discipline; accessibility awareness.',
       'Pune, India', 'FULL_TIME', 'HYBRID', 2.0, 4.0, 1200000, 1900000, 'INR', 'OPEN',
       DATE_ADD(UTC_DATE(), INTERVAL 20 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 4 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 4 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 4 DAY)
FROM recruiter_profiles rp JOIN users u ON u.id = rp.user_id JOIN companies c ON c.id = rp.company_id
WHERE u.email = 'meera@hirelens.dev';

INSERT IGNORE INTO job_required_skills (job_id, skill_id)
SELECT j.id, s.id FROM jobs j CROSS JOIN skills s
WHERE j.title = 'Senior Java Engineer'
  AND s.name IN ('Java', 'Spring Boot', 'SQL', 'REST API', 'PostgreSQL', 'Docker');

INSERT IGNORE INTO job_required_skills (job_id, skill_id)
SELECT j.id, s.id FROM jobs j CROSS JOIN skills s
WHERE j.title = 'Full Stack Engineer'
  AND s.name IN ('React', 'TypeScript', 'Node.js', 'REST API', 'PostgreSQL', 'Git');

INSERT IGNORE INTO job_required_skills (job_id, skill_id)
SELECT j.id, s.id FROM jobs j CROSS JOIN skills s
WHERE j.title = 'Data Analyst'
  AND s.name IN ('SQL', 'Python', 'Pandas', 'Data Visualization', 'Power BI');

INSERT IGNORE INTO job_required_skills (job_id, skill_id)
SELECT j.id, s.id FROM jobs j CROSS JOIN skills s
WHERE j.title = 'DevOps Engineer'
  AND s.name IN ('AWS', 'Docker', 'Kubernetes', 'Terraform', 'Linux', 'CI/CD');

INSERT IGNORE INTO job_required_skills (job_id, skill_id)
SELECT j.id, s.id FROM jobs j CROSS JOIN skills s
WHERE j.title = 'Product Designer'
  AND s.name IN ('Figma', 'Communication', 'Problem Solving');

INSERT IGNORE INTO job_required_skills (job_id, skill_id)
SELECT j.id, s.id FROM jobs j CROSS JOIN skills s
WHERE j.title = 'Backend Engineering Intern'
  AND s.name IN ('Java', 'Spring Boot', 'SQL');

INSERT IGNORE INTO job_required_skills (job_id, skill_id)
SELECT j.id, s.id FROM jobs j CROSS JOIN skills s
WHERE j.title = 'Machine Learning Engineer'
  AND s.name IN ('Python', 'Machine Learning', 'PyTorch', 'NLP', 'SQL');

INSERT IGNORE INTO job_required_skills (job_id, skill_id)
SELECT j.id, s.id FROM jobs j CROSS JOIN skills s
WHERE j.title = 'Frontend Engineer'
  AND s.name IN ('React', 'TypeScript', 'Tailwind CSS', 'REST API', 'Jest');

INSERT INTO resumes (candidate_id, original_filename, stored_filename, content_type, size_bytes, extracted_text,
                     education_summary, experience_summary, analysis_status, is_primary, parsed_at, created_at)
VALUES
  ((SELECT cp.id FROM candidate_profiles cp JOIN users u ON u.id = cp.user_id WHERE u.email = 'candidate@hirelens.dev'),
   'ananya-rao-resume.txt', 'seed/ananya-rao-resume.txt', 'text/plain', 1430,
   'Ananya Rao — Full-stack engineer. Bengaluru, India. 4.5 years of experience building production web applications. Skills: Java, Spring Boot, Spring Security, Hibernate, JPA, REST API, SQL, MySQL, React, TypeScript, Tailwind CSS, Docker, Git, JUnit, Mockito, System Design. Experience: Software Engineer at Meridian Systems (2022 - present) building Spring Boot services and React dashboards; Software Developer at CloudKite (2020 - 2022) maintaining MySQL-backed APIs. Education: B.Tech in Computer Science, National Institute of Technology Trichy, 2020.',
   'B.Tech in Computer Science, National Institute of Technology Trichy • 2020',
   'Software Engineer at Meridian Systems (2022 - present) • Software Developer at CloudKite (2020 - 2022)',
   'PARSED', 1, DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 3 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 3 DAY)),
  ((SELECT cp.id FROM candidate_profiles cp JOIN users u ON u.id = cp.user_id WHERE u.email = 'rohan@hirelens.dev'),
   'rohan-iyer-resume.txt', 'seed/rohan-iyer-resume.txt', 'text/plain', 1260,
   'Rohan Iyer — Backend developer. Pune, India. 2 years of experience. Skills: Java, Spring Boot, Hibernate, JPA, REST API, SQL, PostgreSQL, MySQL, Docker, Git, JUnit, Mockito, Agile. Experience: Backend Developer at Sable Retail (2024 - present) building order APIs; Software Engineering Intern at Sable Retail (2023 - 2024). Education: B.E. in Information Technology, Savitribai Phule Pune University, 2023.',
   'B.E. in Information Technology, Savitribai Phule Pune University • 2023',
   'Backend Developer at Sable Retail (2024 - present) • Software Engineering Intern at Sable Retail (2023 - 2024)',
   'PARSED', 1, DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 4 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 4 DAY));

INSERT IGNORE INTO resume_skills (resume_id, skill_id)
SELECT r.id, s.id FROM resumes r CROSS JOIN skills s
JOIN candidate_profiles cp ON cp.id = r.candidate_id JOIN users u ON u.id = cp.user_id
WHERE u.email = 'candidate@hirelens.dev'
  AND s.name IN ('Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'JPA', 'REST API', 'SQL',
                 'MySQL', 'React', 'TypeScript', 'Tailwind CSS', 'Docker', 'Git', 'JUnit', 'Mockito', 'System Design');

INSERT IGNORE INTO resume_skills (resume_id, skill_id)
SELECT r.id, s.id FROM resumes r CROSS JOIN skills s
JOIN candidate_profiles cp ON cp.id = r.candidate_id JOIN users u ON u.id = cp.user_id
WHERE u.email = 'rohan@hirelens.dev'
  AND s.name IN ('Java', 'Spring Boot', 'Hibernate', 'JPA', 'REST API', 'SQL', 'PostgreSQL',
                 'MySQL', 'Docker', 'Git', 'JUnit', 'Mockito', 'Agile');

INSERT INTO applications (job_id, candidate_id, resume_id, status, cover_letter, applied_at, updated_at)
VALUES
  ((SELECT id FROM jobs WHERE title = 'Senior Java Engineer'),
   (SELECT cp.id FROM candidate_profiles cp JOIN users u ON u.id = cp.user_id WHERE u.email = 'candidate@hirelens.dev'),
   (SELECT r.id FROM resumes r JOIN candidate_profiles cp ON cp.id = r.candidate_id JOIN users u ON u.id = cp.user_id WHERE u.email = 'candidate@hirelens.dev' AND r.is_primary = 1),
   'SHORTLISTED',
   'I have spent the last four years building Spring Boot services and React dashboards. I would love to bring that product-minded engineering experience to Northstar.',
   DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 2 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 1 DAY)),

  ((SELECT id FROM jobs WHERE title = 'Full Stack Engineer'),
   (SELECT cp.id FROM candidate_profiles cp JOIN users u ON u.id = cp.user_id WHERE u.email = 'candidate@hirelens.dev'),
   (SELECT r.id FROM resumes r JOIN candidate_profiles cp ON cp.id = r.candidate_id JOIN users u ON u.id = cp.user_id WHERE u.email = 'candidate@hirelens.dev' AND r.is_primary = 1),
   'APPLIED',
   'The full-stack role matches how I like to work: close to users, with ownership across the API and interface.',
   DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 1 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 1 DAY)),

  ((SELECT id FROM jobs WHERE title = 'Data Analyst'),
   (SELECT cp.id FROM candidate_profiles cp JOIN users u ON u.id = cp.user_id WHERE u.email = 'candidate@hirelens.dev'),
   (SELECT r.id FROM resumes r JOIN candidate_profiles cp ON cp.id = r.candidate_id JOIN users u ON u.id = cp.user_id WHERE u.email = 'candidate@hirelens.dev' AND r.is_primary = 1),
   'REVIEWING',
   NULL,
   DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 6 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 5 DAY)),

  ((SELECT id FROM jobs WHERE title = 'Senior Java Engineer'),
   (SELECT cp.id FROM candidate_profiles cp JOIN users u ON u.id = cp.user_id WHERE u.email = 'rohan@hirelens.dev'),
   (SELECT r.id FROM resumes r JOIN candidate_profiles cp ON cp.id = r.candidate_id JOIN users u ON u.id = cp.user_id WHERE u.email = 'rohan@hirelens.dev' AND r.is_primary = 1),
   'APPLIED',
   'I am early in my career but have shipped production Java services and care deeply about clean APIs and tests.',
   DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 3 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 3 DAY)),

  ((SELECT id FROM jobs WHERE title = 'DevOps Engineer'),
   (SELECT cp.id FROM candidate_profiles cp JOIN users u ON u.id = cp.user_id WHERE u.email = 'rohan@hirelens.dev'),
   (SELECT r.id FROM resumes r JOIN candidate_profiles cp ON cp.id = r.candidate_id JOIN users u ON u.id = cp.user_id WHERE u.email = 'rohan@hirelens.dev' AND r.is_primary = 1),
   'REJECTED',
   'I am interested in moving toward platform engineering and have container experience.',
   DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 9 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 7 DAY)),

  ((SELECT id FROM jobs WHERE title = 'Frontend Engineer'),
   (SELECT cp.id FROM candidate_profiles cp JOIN users u ON u.id = cp.user_id WHERE u.email = 'rohan@hirelens.dev'),
   (SELECT r.id FROM resumes r JOIN candidate_profiles cp ON cp.id = r.candidate_id JOIN users u ON u.id = cp.user_id WHERE u.email = 'rohan@hirelens.dev' AND r.is_primary = 1),
   'INTERVIEW',
   'I have been building interfaces alongside backend services and would like to deepen my frontend craft.',
   DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 5 DAY), DATE_SUB(UTC_TIMESTAMP(6), INTERVAL 2 DAY));
````

---

<a id="s097"></a>
## 097 - `backend/src/main/resources/seed/ananya-rao-resume.txt`

````text
Ananya Rao
Full-stack engineer — Bengaluru, India
Email: candidate@hirelens.dev

SUMMARY
Full-stack engineer with 4.5 years of experience building production web applications.
Comfortable owning a feature from PostgreSQL schema and Spring Boot API through a React interface.

SKILLS
Java, Spring Boot, Spring Security, Hibernate, JPA, REST API, SQL, PostgreSQL,
React, TypeScript, Tailwind CSS, Docker, Git, JUnit, Mockito, System Design

EXPERIENCE
Software Engineer — Meridian Systems (2022 - Present)
- Built and operated Spring Boot services backed by PostgreSQL.
- Led the migration of a reporting dashboard to React and TypeScript.
- Added integration tests with JUnit, Mockito and Testcontainers-style fixtures.

Software Developer — CloudKite (2020 - 2022)
- Maintained REST APIs and improved query performance on PostgreSQL.
- Worked with product and design in two-week iterations.

EDUCATION
B.Tech in Computer Science
National Institute of Technology Trichy, 2020

Automated extraction note: this sample document is provided for local development.
````

---

<a id="s098"></a>
## 098 - `backend/src/main/resources/seed/rohan-iyer-resume.txt`

````text
Rohan Iyer
Backend developer — Pune, India
Email: rohan@hirelens.dev

SUMMARY
Backend-focused developer with 2 years of experience building REST services and relational schemas.

SKILLS
Java, Spring Boot, Hibernate, JPA, REST API, SQL, PostgreSQL, MySQL,
Docker, Git, JUnit, Mockito, Agile

EXPERIENCE
Backend Developer — Sable Retail (2024 - Present)
- Built order and inventory APIs with Spring Boot and PostgreSQL.
- Added unit and integration tests and participated in code review.

Software Engineering Intern — Sable Retail (2023 - 2024)
- Implemented small API endpoints and fixed data validation issues.

EDUCATION
B.E. in Information Technology
Savitribai Phule Pune University, 2023

Automated extraction note: this sample document is provided for local development.
````

---

<a id="s099"></a>
## 099 - `backend/src/test/java/com/hirelens/security/JwtServiceTest.java`

````java
package com.hirelens.security;

import com.hirelens.entity.Role;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class JwtServiceTest {

    private static final String SECRET = "test-secret-that-is-long-enough-for-hs256-signing-0123456789";

    private final UserPrincipal candidate = new UserPrincipal(
            7L, "Ananya Rao", "ananya@example.com", "hash", Role.CANDIDATE, true);

    @Test
    @DisplayName("issued tokens carry the subject, user id and role")
    void generatesAndReadsToken() {
        JwtService service = new JwtService(SECRET, 3_600_000);
        String token = service.generateToken(candidate);

        assertThat(token).isNotBlank();
        assertThat(service.extractUsername(token)).isEqualTo("ananya@example.com");
        assertThat(service.isValid(token, candidate)).isTrue();
        assertThat(service.getExpirationMs()).isEqualTo(3_600_000);
    }

    @Test
    @DisplayName("a token for another user is rejected")
    void rejectsTokenForDifferentUser() {
        JwtService service = new JwtService(SECRET, 3_600_000);
        String token = service.generateToken(candidate);
        UserPrincipal other = new UserPrincipal(8L, "Rohan", "rohan@example.com", "hash", Role.RECRUITER, true);

        assertThat(service.isValid(token, other)).isFalse();
    }

    @Test
    @DisplayName("expired and malformed tokens are rejected without throwing")
    void rejectsExpiredAndMalformedTokens() {
        JwtService expired = new JwtService(SECRET, -1_000);
        String token = expired.generateToken(candidate);
        assertThat(expired.isValid(token, candidate)).isFalse();

        JwtService service = new JwtService(SECRET, 3_600_000);
        assertThat(service.isValid("not-a-jwt", candidate)).isFalse();
        assertThat(service.isValid("", candidate)).isFalse();
    }

    @Test
    @DisplayName("short secrets are refused so HS256 keys stay strong")
    void rejectsShortSecret() {
        assertThatThrownBy(() -> new JwtService("too-short", 1_000))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("at least 32 bytes");
    }
}
````

---

<a id="s100"></a>
## 100 - `backend/src/test/java/com/hirelens/service/AuthServiceTest.java`

````java
package com.hirelens.service;

import com.hirelens.dto.AuthDtos;
import com.hirelens.entity.CandidateProfile;
import com.hirelens.entity.Company;
import com.hirelens.entity.RecruiterProfile;
import com.hirelens.entity.Role;
import com.hirelens.entity.User;
import com.hirelens.exception.ConflictException;
import com.hirelens.mapper.ProfileMapper;
import com.hirelens.repository.CandidateProfileRepository;
import com.hirelens.repository.CompanyRepository;
import com.hirelens.repository.RecruiterProfileRepository;
import com.hirelens.repository.UserRepository;
import com.hirelens.security.CurrentUserService;
import com.hirelens.security.JwtService;
import com.hirelens.security.UserPrincipal;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private CandidateProfileRepository candidateProfileRepository;
    @Mock private RecruiterProfileRepository recruiterProfileRepository;
    @Mock private CompanyRepository companyRepository;
    @Mock private PasswordEncoder passwordEncoder;
    @Mock private JwtService jwtService;
    @Mock private AuthenticationManager authenticationManager;
    @Mock private ProfileMapper profileMapper;
    @Mock private CurrentUserService currentUserService;

    @InjectMocks private AuthService authService;

    @Captor private ArgumentCaptor<User> userCaptor;
    @Captor private ArgumentCaptor<CandidateProfile> candidateProfileCaptor;
    @Captor private ArgumentCaptor<RecruiterProfile> recruiterProfileCaptor;

    @BeforeEach
    void stubTokenCreation() {
        lenient().when(passwordEncoder.encode(any())).thenReturn("bcrypt-hash");
        lenient().when(jwtService.generateToken(any(UserPrincipal.class))).thenReturn("signed.jwt.token");
        lenient().when(jwtService.getExpirationMs()).thenReturn(3_600_000L);
        lenient().when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        lenient().when(companyRepository.save(any(Company.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));
    }

    @Test
    @DisplayName("candidate registration normalises email, hashes the password and creates a profile")
    void registersCandidate() {
        when(userRepository.existsByEmailIgnoreCase("ananya@example.com")).thenReturn(false);

        AuthDtos.AuthResponse response = authService.registerCandidate(new AuthDtos.CandidateRegisterRequest(
                "  Ananya Rao ", " Ananya@Example.com ", "sup3rsecret", "Backend engineer", "Bengaluru"));

        assertThat(response.token()).isEqualTo("signed.jwt.token");
        assertThat(response.tokenType()).isEqualTo("Bearer");
        assertThat(response.user().role()).isEqualTo(Role.CANDIDATE);
        assertThat(response.user().email()).isEqualTo("ananya@example.com");

        verify(userRepository).save(userCaptor.capture());
        User saved = userCaptor.getValue();
        assertThat(saved.getFullName()).isEqualTo("Ananya Rao");
        assertThat(saved.getEmail()).isEqualTo("ananya@example.com");
        assertThat(saved.getPasswordHash()).isEqualTo("bcrypt-hash");
        assertThat(saved.getRole()).isEqualTo(Role.CANDIDATE);

        verify(candidateProfileRepository).save(candidateProfileCaptor.capture());
        CandidateProfile profile = candidateProfileCaptor.getValue();
        assertThat(profile.getUser()).isSameAs(saved);
        assertThat(profile.getHeadline()).isEqualTo("Backend engineer");
        assertThat(profile.getLocation()).isEqualTo("Bengaluru");
    }

    @Test
    @DisplayName("duplicate email registration is refused before any record is written")
    void rejectsDuplicateEmail() {
        when(userRepository.existsByEmailIgnoreCase("ananya@example.com")).thenReturn(true);

        assertThatThrownBy(() -> authService.registerCandidate(new AuthDtos.CandidateRegisterRequest(
                "Ananya Rao", "ananya@example.com", "sup3rsecret", null, null)))
                .isInstanceOf(ConflictException.class)
                .hasMessageContaining("already exists");

        verify(userRepository, never()).save(any());
        verify(candidateProfileRepository, never()).save(any());
    }

    @Test
    @DisplayName("recruiter registration creates an owned company and recruiter profile")
    void registersRecruiter() {
        when(userRepository.existsByEmailIgnoreCase("meera@example.com")).thenReturn(false);

        AuthDtos.AuthResponse response = authService.registerRecruiter(new AuthDtos.RecruiterRegisterRequest(
                "Meera Sharma", "Meera@Example.com", "sup3rsecret", "Acme Systems",
                "https://acme.example", "Software", "Pune", "Talent Partner"));

        assertThat(response.user().role()).isEqualTo(Role.RECRUITER);
        verify(companyRepository).save(any(Company.class));
        verify(recruiterProfileRepository).save(recruiterProfileCaptor.capture());
        assertThat(recruiterProfileCaptor.getValue().getJobTitle()).isEqualTo("Talent Partner");
        assertThat(recruiterProfileCaptor.getValue().getCompany()).isNotNull();
    }

    @Test
    @DisplayName("login delegates to the authentication manager and issues a token for the principal")
    void logsInThroughAuthenticationManager() {
        UserPrincipal principal = new UserPrincipal(
                5L, "Ananya Rao", "ananya@example.com", "bcrypt-hash", Role.CANDIDATE, true);
        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class)))
                .thenReturn(new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities()));

        AuthDtos.AuthResponse response = authService.login(
                new AuthDtos.LoginRequest(" Ananya@Example.com ", "sup3rsecret"));

        assertThat(response.token()).isEqualTo("signed.jwt.token");
        assertThat(response.user().id()).isEqualTo(5L);
        assertThat(response.user().role()).isEqualTo(Role.CANDIDATE);
        assertThat(response.user().email()).isEqualTo("ananya@example.com");
    }

    @Test
    @DisplayName("failed authentication propagates instead of issuing a token")
    void propagatesAuthenticationFailure() {
        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class)))
                .thenThrow(new org.springframework.security.authentication.BadCredentialsException("Bad credentials"));

        assertThatThrownBy(() -> authService.login(new AuthDtos.LoginRequest("ananya@example.com", "wrong")))
                .isInstanceOf(org.springframework.security.authentication.BadCredentialsException.class);
        verify(jwtService, never()).generateToken(any(UserPrincipal.class));
    }
}
````

---

<a id="s101"></a>
## 101 - `backend/src/test/java/com/hirelens/service/intelligence/PlainTextResumeTextExtractorTest.java`

````java
package com.hirelens.service.intelligence;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.nio.charset.StandardCharsets;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class PlainTextResumeTextExtractorTest {

    private final PlainTextResumeTextExtractor extractor = new PlainTextResumeTextExtractor();

    @Test
    @DisplayName("supports text/plain content types and .txt filenames")
    void supportsPlainText() {
        assertThat(extractor.supports("resume.txt", "text/plain;charset=UTF-8")).isTrue();
        assertThat(extractor.supports("RESUME.TXT", null)).isTrue();
        assertThat(extractor.supports("resume.pdf", "application/pdf")).isFalse();
        assertThat(extractor.supports(null, null)).isFalse();
    }

    @Test
    @DisplayName("decodes UTF-8 text as-is")
    void readsUtf8Content() {
        String text = "Java, Spring Boot, PostgreSQL and React.\nB.Tech in Computer Science.";
        assertThat(extractor.extract(text.getBytes(StandardCharsets.UTF_8))).isEqualTo(text);
    }

    @Test
    @DisplayName("rejects empty files with an actionable message")
    void rejectsEmptyFile() {
        assertThatThrownBy(() -> extractor.extract(new byte[0]))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("empty");
        assertThatThrownBy(() -> extractor.extract(null))
                .isInstanceOf(IllegalStateException.class);
    }
}
````

---

<a id="s102"></a>
## 102 - `backend/src/test/java/com/hirelens/service/intelligence/ResumeInsightsParserTest.java`

````java
package com.hirelens.service.intelligence;

import com.hirelens.util.SkillCatalog;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

class ResumeInsightsParserTest {

    private final ResumeInsightsParser parser = new ResumeInsightsParser(new SkillCatalog());

    @Test
    @DisplayName("parses skills, education, experience lines and years of experience")
    void parsesRealisticResume() {
        String resume = """
                Ananya Rao
                Senior Backend Engineer

                Summary
                6 years of experience building distributed systems with Java and Spring Boot.

                Experience
                Senior Backend Engineer, Northstar — 2021 - Present
                Built services with PostgreSQL, Kafka and Docker.

                Education
                B.Tech in Computer Science, IIT Bombay, 2018
                """;

        ResumeInsights insights = parser.parse(resume);

        assertThat(insights.skills()).contains("Java", "Spring Boot", "PostgreSQL", "Kafka", "Docker");
        assertThat(insights.experienceYears()).isEqualByComparingTo(new BigDecimal("6"));
        assertThat(insights.educationSummary()).containsIgnoringCase("B.Tech");
        assertThat(insights.experienceSummary()).containsIgnoringCase("Engineer");
    }

    @Test
    @DisplayName("extractYears reads the larger of forward and reversed phrasings")
    void readsYearsOfExperience() {
        assertThat(parser.extractYears("3 years of experience in testing"))
                .isEqualByComparingTo(new BigDecimal("3"));
        assertThat(parser.extractYears("Experience of 8 years in backend engineering"))
                .isEqualByComparingTo(new BigDecimal("8"));
        assertThat(parser.extractYears("6 years experience, previously 2 years"))
                .isEqualByComparingTo(new BigDecimal("6"));
        assertThat(parser.extractYears("No experience mentioned")).isNull();
        assertThat(parser.extractYears(null)).isNull();
    }

    @Test
    @DisplayName("blank resumes yield empty insights rather than failing")
    void handlesBlankResume() {
        ResumeInsights insights = parser.parse("   ");

        assertThat(insights.skills()).isEmpty();
        assertThat(insights.educationSummary()).isNull();
        assertThat(insights.experienceSummary()).isNull();
        assertThat(insights.experienceYears()).isNull();
    }
}
````

---

<a id="s103"></a>
## 103 - `backend/src/test/java/com/hirelens/service/intelligence/SkillOverlapMatchingEngineTest.java`

````java
package com.hirelens.service.intelligence;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class SkillOverlapMatchingEngineTest {

    private final SkillOverlapMatchingEngine engine = new SkillOverlapMatchingEngine();

    @Test
    @DisplayName("score is matched required skills / total required skills x 100")
    void calculatesExactOverlapPercentage() {
        MatchAnalysis analysis = engine.analyse(
                List.of("Java", "Spring Boot", "PostgreSQL", "React"),
                List.of("Java", "Spring Boot", "Kafka", "Docker", "PostgreSQL", "Kubernetes"));

        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("50.0"));
        assertThat(analysis.matchedSkills()).containsExactly("Java", "PostgreSQL", "Spring Boot");
        assertThat(analysis.missingSkills()).containsExactly("Docker", "Kafka", "Kubernetes");
        assertThat(analysis.requiredSkills()).hasSize(6);
        assertThat(analysis.suggestedSkills()).containsExactly("Docker", "Kafka", "Kubernetes");
    }

    @Test
    @DisplayName("a full overlap scores 100.0 with no missing skills")
    void scoresFullOverlapAsHundred() {
        MatchAnalysis analysis = engine.analyse(
                List.of("Java", "Spring Boot", "AWS", "SQL"),
                List.of("java", "spring boot", "aws"));

        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("100.0"));
        assertThat(analysis.missingSkills()).isEmpty();
        assertThat(analysis.explanation()).contains("Every listed requirement");
    }

    @Test
    @DisplayName("no overlap scores 0.0 and keeps every requirement missing")
    void scoresZeroWithoutOverlap() {
        MatchAnalysis analysis = engine.analyse(
                List.of("Figma", "Sketch"),
                List.of("Java", "Kotlin"));

        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("0.0"));
        assertThat(analysis.matchedSkills()).isEmpty();
        assertThat(analysis.missingSkills()).containsExactly("Java", "Kotlin");
    }

    @Test
    @DisplayName("additional skills are reported but never inflate the score")
    void additionalSkillsDoNotChangeScore() {
        MatchAnalysis analysis = engine.analyse(
                List.of("Java", "Rust", "Go", "Kubernetes", "Terraform"),
                List.of("Java", "Spring Boot"));

        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("50.0"));
        assertThat(analysis.additionalSkills())
                .containsExactly("Go", "Kubernetes", "Rust", "Terraform");
    }

    @Test
    @DisplayName("duplicate skills are de-duplicated and compared case-insensitively")
    void normalisesDuplicatesAndCase() {
        MatchAnalysis analysis = engine.analyse(
                List.of("JAVA", "java ", "spring boot"),
                List.of("Java", "JAVA", "Spring Boot"));

        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("100.0"));
        assertThat(analysis.requiredSkills()).hasSize(2);
        assertThat(analysis.matchedSkills()).hasSize(2);
    }

    @Test
    @DisplayName("a job without required skills scores zero and explains why")
    void handlesNoRequiredSkills() {
        MatchAnalysis analysis = engine.analyse(List.of("Java"), List.of());

        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("0.0"));
        assertThat(analysis.explanation()).contains("no required skills");
        assertThat(analysis.requiredSkills()).isEmpty();
    }

    @Test
    @DisplayName("null and blank skill inputs are tolerated")
    void toleratesNullInputs() {
        MatchAnalysis analysis = engine.analyse(null, java.util.Arrays.asList("Java", " ", null));

        assertThat(analysis.requiredSkills()).containsExactly("Java");
        assertThat(analysis.score()).isEqualByComparingTo(new BigDecimal("0.0"));
    }
}
````

---

<a id="s104"></a>
## 104 - `backend/src/test/java/com/hirelens/util/SkillCatalogTest.java`

````java
package com.hirelens.util;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class SkillCatalogTest {

    private final SkillCatalog catalog = new SkillCatalog();

    @Test
    @DisplayName("aliases resolve to their canonical skill name")
    void resolvesAliases() {
        assertThat(catalog.canonicalName("postgres")).isEqualTo("PostgreSQL");
        assertThat(catalog.canonicalName("nodejs")).isEqualTo("Node.js");
        assertThat(catalog.canonicalName("springboot")).isEqualTo("Spring Boot");
        assertThat(catalog.canonicalName("  ReactJS ")).isEqualTo("React");
        assertThat(catalog.canonicalName("not-a-real-skill")).isNull();
    }

    @Test
    @DisplayName("extraction finds canonical skills in resume text")
    void extractsSkillsFromText() {
        String resume = """
                Senior Software Engineer
                Built REST services with Java, Spring Boot and PostgreSQL.
                Front end delivered with React and TypeScript.
                Deployed with Docker and Kubernetes on AWS.
                """;

        Set<String> skills = catalog.extract(resume);

        assertThat(skills).contains("Java", "Spring Boot", "PostgreSQL", "React", "TypeScript", "Docker", "Kubernetes", "AWS");
    }

    @Test
    @DisplayName("token boundaries prevent Java matching inside JavaScript")
    void respectsTokenBoundaries() {
        Set<String> skills = catalog.extract("Built a JavaScript frontend with Node.js.");

        assertThat(skills).contains("JavaScript", "Node.js");
        assertThat(skills).doesNotContain("Java");
    }

    @Test
    @DisplayName("blank text produces no skills instead of throwing")
    void handlesBlankText() {
        assertThat(catalog.extract(null)).isEmpty();
        assertThat(catalog.extract("   ")).isEmpty();
    }

    @Test
    @DisplayName("every catalog skill exposes a category and a learning resource")
    void catalogEntriesAreComplete() {
        assertThat(catalog.all()).isNotEmpty();
        assertThat(catalog.all()).allSatisfy(definition -> {
            assertThat(definition.name()).isNotBlank();
            assertThat(definition.category()).isNotBlank();
            assertThat(definition.learningResource()).isNotBlank();
        });
        assertThat(catalog.categoryOf("Java")).isEqualTo("Programming Language");
        assertThat(catalog.learningResource("Java")).isNotBlank();
    }
}
````

---

<a id="s105"></a>
## 105 - `backend/src/test/resources/application-test.properties`

````properties
spring.datasource.url=jdbc:h2:mem:hirelens_test;MODE=PostgreSQL;DATABASE_TO_LOWER=TRUE;DEFAULT_NULL_ORDERING=HIGH
spring.datasource.driver-class-name=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.H2Dialect
spring.flyway.enabled=false
app.jwt.secret=test-secret-that-is-long-enough-for-hs256-signing-0123456789
app.upload.dir=./target/test-uploads
logging.level.com.hirelens=WARN
````

---

<a id="s106"></a>
## 106 - `frontend/.env.example`

````dotenv
# URL of the Spring Boot API. Leave empty to use the Vite dev proxy (recommended for local development).
VITE_API_BASE_URL=
````

---

<a id="s107"></a>
## 107 - `frontend/index.html`

````html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#fafafa" />
    <meta
      name="description"
      content="HireLens AI connects recruiters and candidates with transparent resume analysis, skill matching and honest hiring analytics."
    />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap"
      rel="stylesheet"
    />
    <title>HireLens AI — Hiring with clarity</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
````

---

<a id="s108"></a>
## 108 - `frontend/package.json`

````json
{
  "name": "hirelens-ai-frontend",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit",
    "test": "vitest",
    "test:run": "vitest run"
  },
  "dependencies": {
    "axios": "^1.7.9",
    "lucide-react": "^0.468.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.28.1",
    "recharts": "^2.15.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@testing-library/user-event": "^14.5.2",
    "@types/react": "^18.3.17",
    "@types/react-dom": "^18.3.5",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "jsdom": "^25.0.1",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "typescript": "~5.6.3",
    "vite": "^5.4.11",
    "vitest": "^2.1.8"
  }
}
````

---

<a id="s109"></a>
## 109 - `frontend/package-lock.json`

````json
{
  "name": "hirelens-ai-frontend",
  "version": "1.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "hirelens-ai-frontend",
      "version": "1.0.0",
      "dependencies": {
        "axios": "^1.7.9",
        "lucide-react": "^0.468.0",
        "react": "^18.3.1",
        "react-dom": "^18.3.1",
        "react-router-dom": "^6.28.1",
        "recharts": "^2.15.0"
      },
      "devDependencies": {
        "@testing-library/jest-dom": "^6.6.3",
        "@testing-library/react": "^16.1.0",
        "@testing-library/user-event": "^14.5.2",
        "@types/react": "^18.3.17",
        "@types/react-dom": "^18.3.5",
        "@vitejs/plugin-react": "^4.3.4",
        "autoprefixer": "^10.4.20",
        "jsdom": "^25.0.1",
        "postcss": "^8.4.49",
        "tailwindcss": "^3.4.17",
        "typescript": "~5.6.3",
        "vite": "^5.4.11",
        "vitest": "^2.1.8"
      }
    },
    "node_modules/@adobe/css-tools": {
      "version": "4.5.0",
      "resolved": "https://registry.npmjs.org/@adobe/css-tools/-/css-tools-4.5.0.tgz",
      "integrity": "sha512-6OzddxPio9UiWTCemp4N8cYLV2ZN1ncRnV1cVGtve7dhPOtRkleRyx32GQCYSwDYgaHU3USMm84tNsvKzRCa1Q==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@alloc/quick-lru": {
      "version": "5.3.0",
      "resolved": "https://registry.npmjs.org/@alloc/quick-lru/-/quick-lru-5.3.0.tgz",
      "integrity": "sha512-U4+70Pc5ZS9osnCBCE5Jha/ciHM+Yp+CNMNC/7HvYbNRk1Ldd+f7qO65W5qfhu/TCv+/ozljlXXe9Nj8419DMA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/@babel/core": {
      "version": "7.29.13",
      "resolved": "https://registry.npmjs.org/@babel/core/-/core-7.29.13.tgz",
      "integrity": "sha512-j1nvOQCZYSgp7HLmisnCXFTpVvFODiijQ9QHkORfGKWH6YDtskTEeCJS7eV545GZ9UBzrq0e2xsOd5QQ5PjIqw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.7",
        "@babel/generator": "^7.29.13",
        "@babel/helper-compilation-targets": "^7.29.13",
        "@babel/helper-module-transforms": "^7.29.13",
        "@babel/helpers": "^7.29.13",
        "@babel/parser": "^7.29.13",
        "@babel/template": "^7.29.7",
        "@babel/traverse": "^7.29.13",
        "@babel/types": "^7.29.11",
        "@jridgewell/remapping": "^2.3.5",
        "convert-source-map": "^2.0.0",
        "debug": "^4.1.0",
        "gensync": "^1.0.0-beta.2",
        "json5": "^2.2.3",
        "semver": "^6.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "funding": {
        "type": "opencollective",
        "url": "https://opencollective.com/babel"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/code-frame": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/code-frame/-/code-frame-7.29.7.tgz",
      "integrity": "sha512-Aup7aUOfpbAUg2ROOJN6Iw5f9DMBlzu0mIkm/malLQFN/YQgO48wCj0Kxa3sEHJvPVFg7siR+qRInwXd2qhQKw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-validator-identifier": "^7.29.7",
        "js-tokens": "^4.0.0",
        "picocolors": "^1.1.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/compat-data": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/compat-data/-/compat-data-7.29.7.tgz",
      "integrity": "sha512-locTkQyKvwIEgBzVrn8693ebc97F2U8ZHjbXwDXJ5Fn2TCpNwTlKcaKLkdHop5c/icOFE7qt7Q9JC5hnKNa6Gg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/generator": {
      "version": "7.29.14",
      "resolved": "https://registry.npmjs.org/@babel/generator/-/generator-7.29.14.tgz",
      "integrity": "sha512-qSY56jgW5JnSXzuekLVil6zaOQxOCtOHidr65KkaMBw772IuAY28Qx4ZykAcDn8+FRF15qk80XzKwgSc/RYW6g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.29.14",
        "@babel/types": "^7.29.14",
        "@jridgewell/gen-mapping": "^0.3.12",
        "@jridgewell/trace-mapping": "^0.3.28",
        "jsesc": "^3.0.2"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/helper-compilation-targets": {
      "version": "7.29.13",
      "resolved": "https://registry.npmjs.org/@babel/helper-compilation-targets/-/helper-compilation-targets-7.29.13.tgz",
      "integrity": "sha512-8WxJ4/Vmes3ghacj8VOJy3NW8eyHiFY/4thU/LSBuBE470+igjR/j1ZTNn8fV5VdNrLx6iXUwig526UdOvfP0w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/compat-data": "^7.29.7",
        "@babel/helper-validator-option": "^7.29.7",
        "browserslist": "^4.24.0",
        "lru-cache": "^5.1.1",
        "semver": "^6.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/helper-globals": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/helper-globals/-/helper-globals-7.29.7.tgz",
      "integrity": "sha512-3nQVUAtvkKH9zahfWgw96Jc/uFOmjACE1kQz82E2lqWmHBgjzbNlsC22nuQTfahmWeQtTq5nQ/4Nnd2A1wj4zA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/helper-module-imports": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/helper-module-imports/-/helper-module-imports-7.29.7.tgz",
      "integrity": "sha512-ejHwrQQYcm9xnTivShn2IDOlIzInN34AXskvq9QicvCtEzq1Vzclu/tKF8Jq1Cg8JG2GL6/EmjgsCT7lXepE3g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/traverse": "^7.29.7",
        "@babel/types": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/helper-module-transforms": {
      "version": "7.29.14",
      "resolved": "https://registry.npmjs.org/@babel/helper-module-transforms/-/helper-module-transforms-7.29.14.tgz",
      "integrity": "sha512-2XDvQVd9JESaOgGc4jT2/jquTAO7ppA5noTZQqH+MmZ89yjCzScLwtCPbWtkPZylL+TLWR49IwWmk+QkRR4GsA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-module-imports": "^7.29.7",
        "@babel/helper-validator-identifier": "^7.29.7",
        "@babel/traverse": "^7.29.14"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/helper-string-parser": {
      "version": "7.29.14",
      "resolved": "https://registry.npmjs.org/@babel/helper-string-parser/-/helper-string-parser-7.29.14.tgz",
      "integrity": "sha512-CXvKMFvM80ihI7Vox9jb+kQjnyjESQNPM+vB7U0Zz6TWuZA+Z/FL0QPMH300h33qJtIx+REeBhXqWOPW48TcAQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/helper-validator-identifier": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/helper-validator-identifier/-/helper-validator-identifier-7.29.7.tgz",
      "integrity": "sha512-qehxGkRj55h/ff8EMaJ+cYhyaKlHIxqYDn682wQD7RNp9UujOQsHog2uS0r2vzr4pW+sXf90NeeayjcNaX3fFg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/helper-validator-option": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/helper-validator-option/-/helper-validator-option-7.29.7.tgz",
      "integrity": "sha512-N9ZErrD+yW5geCDtBqnOoxmR8+tNKiGuxKlDpuJxfsqpa2dFcexaziGAE/qoHLiDDreVNMupxGmSoNlyvsA3gw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/helpers": {
      "version": "7.29.14",
      "resolved": "https://registry.npmjs.org/@babel/helpers/-/helpers-7.29.14.tgz",
      "integrity": "sha512-6E3Mi1r0B0umq6vmZa4/78q+64fqO2YY0THUdjDPKUCKhNb0yQy5NQIaPHCSD3ryTgiTss//P4JsWS80AsZ6LQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/template": "^7.29.7",
        "@babel/types": "^7.29.14"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/parser": {
      "version": "7.29.14",
      "resolved": "https://registry.npmjs.org/@babel/parser/-/parser-7.29.14.tgz",
      "integrity": "sha512-VL220vXuyO2z3rNIQwY7ftj9UwpqOt+33sH+sBWkOekbsSR2g7EEMnOx24ZlCH0xOA3DM/33SifVFGbnJD8r/w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.29.14"
      },
      "bin": {
        "parser": "bin/babel-parser.js"
      },
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/template": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/template/-/template-7.29.7.tgz",
      "integrity": "sha512-puq+Gf35oI24FeN11LkoUQFqv9uwNeWpxXZi/Ji3rRIoKAzKnxRaZ+Gkj0vKS9ZCiTESfng1N9LyOyXvo+m+Gg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.7",
        "@babel/parser": "^7.29.7",
        "@babel/types": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/traverse": {
      "version": "7.29.14",
      "resolved": "https://registry.npmjs.org/@babel/traverse/-/traverse-7.29.14.tgz",
      "integrity": "sha512-RAdQJrBgmIH1FWvN0X+1hoDxzMzlP4cv/1Zi4dn4tG1H0cTb+rw7CzUxQJhp1f4ANd8j5vH3fy8BAWFGkBDEsA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/code-frame": "^7.29.7",
        "@babel/generator": "^7.29.14",
        "@babel/helper-globals": "^7.29.7",
        "@babel/parser": "^7.29.14",
        "@babel/template": "^7.29.7",
        "@babel/types": "^7.29.14",
        "debug": "^4.3.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@babel/types": {
      "version": "7.29.14",
      "resolved": "https://registry.npmjs.org/@babel/types/-/types-7.29.14.tgz",
      "integrity": "sha512-UjI/dKmwJwT9pOszJitq2G6EObZPnsZUfdCr92z2TlF3EZK9J3EdfOKUrCzHl6wFthbzwhzl1Soc/UIwxRiq6w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-string-parser": "^7.29.14",
        "@babel/helper-validator-identifier": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/@jridgewell/gen-mapping": {
      "version": "0.3.13",
      "resolved": "https://registry.npmjs.org/@jridgewell/gen-mapping/-/gen-mapping-0.3.13.tgz",
      "integrity": "sha512-2kkt/7niJ6MgEPxF0bYdQ6etZaA+fQvDcLKckhy1yIQOzaoKjBBjSj63/aLVjYE3qhRt5dvM+uUyfCg6UKCBbA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.5.0",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@babel/core/node_modules/@jridgewell/remapping": {
      "version": "2.3.5",
      "resolved": "https://registry.npmjs.org/@jridgewell/remapping/-/remapping-2.3.5.tgz",
      "integrity": "sha512-LI9u/+laYG4Ds1TDKSJW2YPrIlcVYOwi2fUC6xB43lueCjgxV4lffOCZCtYFiH6TNOX+tQKXx97T4IKHbhyHEQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/gen-mapping": "^0.3.5",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/@babel/core/node_modules/@jridgewell/resolve-uri": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/@jridgewell/resolve-uri/-/resolve-uri-3.1.3.tgz",
      "integrity": "sha512-lhTtjtoEArWBjismtfS761S9Hlyn+nIZqOZVYoZ1Xn82PMNMVnk+jj/NhC4fAXGTs7ydONcJiR5vyQBTMDu27g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@babel/core/node_modules/@jridgewell/sourcemap-codec": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@jridgewell/sourcemap-codec/-/sourcemap-codec-1.6.0.tgz",
      "integrity": "sha512-T7jf+5zgsZHwNJ4lvQ7/aezbyk0nNX+zJVWpmHA7VYsEx7a7qr5Rg5IbtJFqkgze5Y2sruq1RUY8Q837Od7iFw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@babel/core/node_modules/@jridgewell/trace-mapping": {
      "version": "0.3.31",
      "resolved": "https://registry.npmjs.org/@jridgewell/trace-mapping/-/trace-mapping-0.3.31.tgz",
      "integrity": "sha512-zzNR+SdQSDJzc8joaeP8QQoCQr8NuYx2dIIytl1QeBEZHJ9uW6hebsrYgbz8hJwUQao3TWCMtmfV8Nu1twOLAw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/resolve-uri": "^3.1.0",
        "@jridgewell/sourcemap-codec": "^1.4.14"
      }
    },
    "node_modules/@babel/core/node_modules/convert-source-map": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/convert-source-map/-/convert-source-map-2.0.0.tgz",
      "integrity": "sha512-Kvp459HrV2FEJ1CAsi1Ku+MY3kasH19TFykTz2xWmMeq6bk2NU3XXvfJ+Q61m0xktWwt+1HSYf3JZsTms3aRJg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@babel/core/node_modules/gensync": {
      "version": "1.0.0-beta.2",
      "resolved": "https://registry.npmjs.org/gensync/-/gensync-1.0.0-beta.2.tgz",
      "integrity": "sha512-3hN7NaskYvMDLQY55gnW3NQ+mesEAepTqlg+VEbj7zzqEMBVNhzcGYYeqFo/TlYz6eQiFcp1HcsCZO+nGgS8zg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/core/node_modules/js-tokens": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/js-tokens/-/js-tokens-4.0.0.tgz",
      "integrity": "sha512-RdJUflcE3cUzKiMqQgsCu06FPu9UdIJO0beYbPhHN4k6apgJtifcoCtT9bcxOpYBtpD2kCM6Sbzg4CausW/PKQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@babel/core/node_modules/jsesc": {
      "version": "3.1.0",
      "resolved": "https://registry.npmjs.org/jsesc/-/jsesc-3.1.0.tgz",
      "integrity": "sha512-/sM3dO2FOzXjKQhJuo0Q173wf2KOo8t4I8vHy6lF9poUp7bKT0/NHE8fPX23PwfhnykfqnC2xRxOnVw5XuGIaA==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "jsesc": "bin/jsesc"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/@babel/core/node_modules/json5": {
      "version": "2.2.3",
      "resolved": "https://registry.npmjs.org/json5/-/json5-2.2.3.tgz",
      "integrity": "sha512-XmOWe7eyHYH14cLdVPoyg+GOH3rYX++KpzrylJwSW98t3Nk+U8XOl8FWKOgwtzdb8lXGf6zYwDUzeHMWfxasyg==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "json5": "lib/cli.js"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/@babel/core/node_modules/lru-cache": {
      "version": "5.1.1",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-5.1.1.tgz",
      "integrity": "sha512-KpNARQA3Iwv+jTA0utUVVbrh+Jlrr1Fv0e56GGzAFOXN7dk/FviaDW8LHmK52DlcH4WP2n6gI8vN1aesBFgo9w==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "yallist": "^3.0.2"
      }
    },
    "node_modules/@babel/core/node_modules/semver": {
      "version": "6.3.2",
      "resolved": "https://registry.npmjs.org/semver/-/semver-6.3.2.tgz",
      "integrity": "sha512-GYrCADwpu6yV5OAvchkQ27Z5wwMxWAEMg5NNWjyHh/5DboFFqbdbvYNIvZouQpxXyeMPoTOh0vdPYKlf0ZswdQ==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      }
    },
    "node_modules/@babel/core/node_modules/yallist": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/yallist/-/yallist-3.1.1.tgz",
      "integrity": "sha512-a4UGQaWPH59mOXUYnAG2ewncQS4i4F43Tv3JoAM+s2VDAmS9NsK8GpDMLrCHPksFT7h3K6TOoUNn2pb7RoXx4g==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/@babel/plugin-transform-react-jsx-self": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-react-jsx-self/-/plugin-transform-react-jsx-self-7.29.7.tgz",
      "integrity": "sha512-TL0hMc9xzy86VD31nUiwzd5otRAcyEPcsegCxolO0PvcXuH1v0kECe/UIznYFihpkvU5wg/jk4v0TTEFfm53fw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-react-jsx-self/node_modules/@babel/helper-plugin-utils": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/helper-plugin-utils/-/helper-plugin-utils-7.29.7.tgz",
      "integrity": "sha512-G7sHYigPY17oO5SYWnfD/0MTBwVR781S/JI643e/JhUYgVgWE/61SoW3NH9KWUKyKq5LVh3npif99Wkt6j86Jw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/plugin-transform-react-jsx-source": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/plugin-transform-react-jsx-source/-/plugin-transform-react-jsx-source-7.29.7.tgz",
      "integrity": "sha512-06IyK09H3wi4cGbhDBwp5gUGo0IKtnYa8tyTiephirPCK6fbobVGiXMMI5zLQ4aKEYP3wZ3ArU44o+8KMrSG/Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-plugin-utils": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      },
      "peerDependencies": {
        "@babel/core": "^7.0.0-0"
      }
    },
    "node_modules/@babel/plugin-transform-react-jsx-source/node_modules/@babel/helper-plugin-utils": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/helper-plugin-utils/-/helper-plugin-utils-7.29.7.tgz",
      "integrity": "sha512-G7sHYigPY17oO5SYWnfD/0MTBwVR781S/JI643e/JhUYgVgWE/61SoW3NH9KWUKyKq5LVh3npif99Wkt6j86Jw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@babel/runtime": {
      "version": "7.29.14",
      "resolved": "https://registry.npmjs.org/@babel/runtime/-/runtime-7.29.14.tgz",
      "integrity": "sha512-Y5tqevQaUAZhhj82BpYMNC1ssvLQTVAfwKdm8iy8qwmhvC2/CpcAu8OC+QEtjM7pMk7knx83u1Qj8gzkicyelw==",
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@remix-run/router": {
      "version": "1.23.4",
      "resolved": "https://registry.npmjs.org/@remix-run/router/-/router-1.23.4.tgz",
      "integrity": "sha512-q7j5geK7xs3UJSdm9/iytUNclBnLmYx1EnSeCFXHPeutdqgIMeFeHtUZgS3EhlKxdBEAu8OwtJCwmLrEzpSs7Q==",
      "license": "MIT",
      "engines": {
        "node": ">=14.0.0"
      }
    },
    "node_modules/@rolldown/pluginutils": {
      "version": "1.0.0-beta.27",
      "resolved": "https://registry.npmjs.org/@rolldown/pluginutils/-/pluginutils-1.0.0-beta.27.tgz",
      "integrity": "sha512-+d0F4MKMCbeVUJwG96uQ4SgAznZNSq93I3V+9NHA4OpvqG8mRCpGdKmK8l/dl02h2CCDHwW2FqilnTyDcAnqjA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@testing-library/dom": {
      "version": "10.4.2",
      "resolved": "https://registry.npmjs.org/@testing-library/dom/-/dom-10.4.2.tgz",
      "integrity": "sha512-yzr2S9HyAIdhz2/6qHgbs665Q7PKVcDF05vsOlHPxG1mo36gKVesdYVeDLnXgfjJ03CrKRk08knc6+E/9m8v2Q==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/code-frame": "^7.10.4",
        "@babel/runtime": "^7.12.5",
        "@types/aria-query": "^5.0.1",
        "aria-query": "5.3.0",
        "dom-accessibility-api": "^0.5.9",
        "lz-string": "^1.5.0",
        "picocolors": "1.1.1",
        "pretty-format": "^27.0.2"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/@testing-library/dom/node_modules/@babel/code-frame": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/code-frame/-/code-frame-7.29.7.tgz",
      "integrity": "sha512-Aup7aUOfpbAUg2ROOJN6Iw5f9DMBlzu0mIkm/malLQFN/YQgO48wCj0Kxa3sEHJvPVFg7siR+qRInwXd2qhQKw==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "@babel/helper-validator-identifier": "^7.29.7",
        "js-tokens": "^4.0.0",
        "picocolors": "^1.1.1"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@testing-library/dom/node_modules/@babel/helper-validator-identifier": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/helper-validator-identifier/-/helper-validator-identifier-7.29.7.tgz",
      "integrity": "sha512-qehxGkRj55h/ff8EMaJ+cYhyaKlHIxqYDn682wQD7RNp9UujOQsHog2uS0r2vzr4pW+sXf90NeeayjcNaX3fFg==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@testing-library/dom/node_modules/@types/aria-query": {
      "version": "5.0.4",
      "resolved": "https://registry.npmjs.org/@types/aria-query/-/aria-query-5.0.4.tgz",
      "integrity": "sha512-rfT93uj5s0PRL7EzccGMs3brplhcrghnDoV26NqKhCAS1hVo+WdNsPvE/yb6ilfr5hi2MEk6d5EWJTKdxg8jVw==",
      "dev": true,
      "license": "MIT",
      "peer": true
    },
    "node_modules/@testing-library/dom/node_modules/ansi-regex": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/ansi-regex/-/ansi-regex-5.0.1.tgz",
      "integrity": "sha512-quJQXlTSUGL2LH9SUXo8VwsY4soanhgo6LNSm84E1LBcE8s3O0wpdiRzyR9z/ZZJMlMWv37qOOb9pdJlMUEKFQ==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/@testing-library/dom/node_modules/ansi-styles": {
      "version": "5.2.0",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-5.2.0.tgz",
      "integrity": "sha512-Cxwpt2SfTzTtXcfOlzGEee8O+c+MmUgGrNiBcXnuWxuFJHe6a5Hz7qwhwe5OgaSYI0IJvkLqWX1ASG+cJOkEiA==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-styles?sponsor=1"
      }
    },
    "node_modules/@testing-library/dom/node_modules/dom-accessibility-api": {
      "version": "0.5.16",
      "resolved": "https://registry.npmjs.org/dom-accessibility-api/-/dom-accessibility-api-0.5.16.tgz",
      "integrity": "sha512-X7BJ2yElsnOJ30pZF4uIIDfBEVgF4XEBxL9Bxhy6dnrm5hkzqmsWHGTiHqRiITNhMyFLyAiWndIJP7Z1NTteDg==",
      "dev": true,
      "license": "MIT",
      "peer": true
    },
    "node_modules/@testing-library/dom/node_modules/js-tokens": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/js-tokens/-/js-tokens-4.0.0.tgz",
      "integrity": "sha512-RdJUflcE3cUzKiMqQgsCu06FPu9UdIJO0beYbPhHN4k6apgJtifcoCtT9bcxOpYBtpD2kCM6Sbzg4CausW/PKQ==",
      "dev": true,
      "license": "MIT",
      "peer": true
    },
    "node_modules/@testing-library/dom/node_modules/lz-string": {
      "version": "1.5.0",
      "resolved": "https://registry.npmjs.org/lz-string/-/lz-string-1.5.0.tgz",
      "integrity": "sha512-h5bgJWpxJNswbU7qCrV0tIKQCaS3blPDrqKWx+QxzuzL1zGUzij9XCWLrSLsJPu5t+eWA/ycetzYAO5IOMcWAQ==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "bin": {
        "lz-string": "bin/bin.js"
      }
    },
    "node_modules/@testing-library/dom/node_modules/pretty-format": {
      "version": "27.5.1",
      "resolved": "https://registry.npmjs.org/pretty-format/-/pretty-format-27.5.1.tgz",
      "integrity": "sha512-Qb1gy5OrP5+zDf2Bvnzdl3jsTf1qXVMazbvCoKhtKqVs4/YK4ozX4gKQJJVyNe+cajNPn0KoC0MC3FUmaHWEmQ==",
      "dev": true,
      "license": "MIT",
      "peer": true,
      "dependencies": {
        "ansi-regex": "^5.0.1",
        "ansi-styles": "^5.0.0",
        "react-is": "^17.0.1"
      },
      "engines": {
        "node": "^10.13.0 || ^12.13.0 || ^14.15.0 || >=15.0.0"
      }
    },
    "node_modules/@testing-library/dom/node_modules/react-is": {
      "version": "17.0.2",
      "resolved": "https://registry.npmjs.org/react-is/-/react-is-17.0.2.tgz",
      "integrity": "sha512-w2GsyukL62IJnlaff/nRegPQR94C/XXamvMWmSHRJ4y7Ts/4ocGRmTHvOs8PSE6pB3dWOrD/nueuU5sduBsQ4w==",
      "dev": true,
      "license": "MIT",
      "peer": true
    },
    "node_modules/@testing-library/jest-dom": {
      "version": "6.9.1",
      "resolved": "https://registry.npmjs.org/@testing-library/jest-dom/-/jest-dom-6.9.1.tgz",
      "integrity": "sha512-zIcONa+hVtVSSep9UT3jZ5rizo2BsxgyDYU7WFD5eICBE7no3881HGeb/QkGfsJs6JTkY1aQhT7rIPC7e+0nnA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@adobe/css-tools": "^4.4.0",
        "aria-query": "^5.0.0",
        "css.escape": "^1.5.1",
        "dom-accessibility-api": "^0.6.3",
        "picocolors": "^1.1.1",
        "redent": "^3.0.0"
      },
      "engines": {
        "node": ">=14",
        "npm": ">=6",
        "yarn": ">=1"
      }
    },
    "node_modules/@testing-library/jest-dom/node_modules/dom-accessibility-api": {
      "version": "0.6.3",
      "resolved": "https://registry.npmjs.org/dom-accessibility-api/-/dom-accessibility-api-0.6.3.tgz",
      "integrity": "sha512-7ZgogeTnjuHbo+ct10G9Ffp0mif17idi0IyWNVA/wcwcm7NPOD/WEHVP3n7n3MhXqxoIYm8d6MuZohYWIZ4T3w==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@testing-library/react": {
      "version": "16.3.3",
      "resolved": "https://registry.npmjs.org/@testing-library/react/-/react-16.3.3.tgz",
      "integrity": "sha512-Uo193NgQbPMz6lrrhtRQQFcMC6Re/ELLFbbuVL30WDlZxlpZf9/lMHTAVxPRLw1q1iu9OJmR1c2BLiENRstdBg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/runtime": "^7.12.5"
      },
      "engines": {
        "node": ">=18"
      },
      "peerDependencies": {
        "@testing-library/dom": "^10.0.0",
        "@types/react": "^18.0.0 || ^19.0.0",
        "@types/react-dom": "^18.0.0 || ^19.0.0",
        "react": "^18.0.0 || ^19.0.0",
        "react-dom": "^18.0.0 || ^19.0.0"
      },
      "peerDependenciesMeta": {
        "@types/react": {
          "optional": true
        },
        "@types/react-dom": {
          "optional": true
        }
      }
    },
    "node_modules/@testing-library/user-event": {
      "version": "14.6.10",
      "resolved": "https://registry.npmjs.org/@testing-library/user-event/-/user-event-14.6.10.tgz",
      "integrity": "sha512-tA4stGNp3mLGOGO+lh87UA56Tz4c8NVGBSkyIF58O+W/bs2Re9BCI9xihnL70+DsThncFznE0skS88SM1D2hyg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12",
        "npm": ">=6"
      },
      "peerDependencies": {
        "@testing-library/dom": ">=7.21.4"
      }
    },
    "node_modules/@types/babel__core": {
      "version": "7.20.5",
      "resolved": "https://registry.npmjs.org/@types/babel__core/-/babel__core-7.20.5.tgz",
      "integrity": "sha512-qoQprZvz5wQFJwMDqeseRXWv3rqMvhgpbXFfVyWhbx9X47POIA6i/+dXefEmZKoAgOaTdaIgNSMqMIU61yRyzA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/parser": "^7.20.7",
        "@babel/types": "^7.20.7",
        "@types/babel__generator": "*",
        "@types/babel__template": "*",
        "@types/babel__traverse": "*"
      }
    },
    "node_modules/@types/babel__core/node_modules/@babel/helper-string-parser": {
      "version": "7.29.14",
      "resolved": "https://registry.npmjs.org/@babel/helper-string-parser/-/helper-string-parser-7.29.14.tgz",
      "integrity": "sha512-CXvKMFvM80ihI7Vox9jb+kQjnyjESQNPM+vB7U0Zz6TWuZA+Z/FL0QPMH300h33qJtIx+REeBhXqWOPW48TcAQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@types/babel__core/node_modules/@babel/helper-validator-identifier": {
      "version": "7.29.7",
      "resolved": "https://registry.npmjs.org/@babel/helper-validator-identifier/-/helper-validator-identifier-7.29.7.tgz",
      "integrity": "sha512-qehxGkRj55h/ff8EMaJ+cYhyaKlHIxqYDn682wQD7RNp9UujOQsHog2uS0r2vzr4pW+sXf90NeeayjcNaX3fFg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@types/babel__core/node_modules/@babel/parser": {
      "version": "7.29.14",
      "resolved": "https://registry.npmjs.org/@babel/parser/-/parser-7.29.14.tgz",
      "integrity": "sha512-VL220vXuyO2z3rNIQwY7ftj9UwpqOt+33sH+sBWkOekbsSR2g7EEMnOx24ZlCH0xOA3DM/33SifVFGbnJD8r/w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/types": "^7.29.14"
      },
      "bin": {
        "parser": "bin/babel-parser.js"
      },
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/@types/babel__core/node_modules/@babel/types": {
      "version": "7.29.14",
      "resolved": "https://registry.npmjs.org/@babel/types/-/types-7.29.14.tgz",
      "integrity": "sha512-UjI/dKmwJwT9pOszJitq2G6EObZPnsZUfdCr92z2TlF3EZK9J3EdfOKUrCzHl6wFthbzwhzl1Soc/UIwxRiq6w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/helper-string-parser": "^7.29.14",
        "@babel/helper-validator-identifier": "^7.29.7"
      },
      "engines": {
        "node": ">=6.9.0"
      }
    },
    "node_modules/@types/babel__generator": {
      "dev": true
    },
    "node_modules/@types/babel__template": {
      "dev": true
    },
    "node_modules/@types/babel__traverse": {
      "dev": true
    },
    "node_modules/@types/d3-color": {},
    "node_modules/@types/d3-path": {},
    "node_modules/@types/prop-types": {
      "dev": true
    },
    "node_modules/@types/react": {
      "version": "18.3.31",
      "resolved": "https://registry.npmjs.org/@types/react/-/react-18.3.31.tgz",
      "integrity": "sha512-vfEqpXTvwT91yhmwdfouStN2hSKwTvyRs8qpLfADyrq/kxDw0hZM7Wk9Ug1FELj8hIby+S/+kQCSRFF32nv2Qw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/prop-types": "*",
        "csstype": "^3.2.2"
      }
    },
    "node_modules/@types/react-dom": {
      "version": "18.3.7",
      "resolved": "https://registry.npmjs.org/@types/react-dom/-/react-dom-18.3.7.tgz",
      "integrity": "sha512-MEe3UeoENYVFXzoXEWsvcpg6ZvlrFNlOQ7EOsvhI3CfAXwzPfO8Qwuxd40nepsYKqyyVQnTdEfv68q91yLcKrQ==",
      "dev": true,
      "license": "MIT",
      "peerDependencies": {
        "@types/react": "^18.0.0"
      }
    },
    "node_modules/@types/react/node_modules/csstype": {
      "version": "3.2.3",
      "resolved": "https://registry.npmjs.org/csstype/-/csstype-3.2.3.tgz",
      "integrity": "sha512-z1HGKcYy2xA8AGQfwrn0PAy+PB7X/GSj3UVJW9qKyn43xWa+gl5nXmU4qqLMRzWVLFC8KusUX8T/0kCiOYpAIQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@vitejs/plugin-react": {
      "version": "4.7.0",
      "resolved": "https://registry.npmjs.org/@vitejs/plugin-react/-/plugin-react-4.7.0.tgz",
      "integrity": "sha512-gUu9hwfWvvEDBBmgtAowQCojwZmJ5mcLn3aufeCsitijs3+f2NsrPtlAWIR6OPiqljl96GVCUbLe0HyqIpVaoA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@babel/core": "^7.28.0",
        "@babel/plugin-transform-react-jsx-self": "^7.27.1",
        "@babel/plugin-transform-react-jsx-source": "^7.27.1",
        "@rolldown/pluginutils": "1.0.0-beta.27",
        "@types/babel__core": "^7.20.5",
        "react-refresh": "^0.17.0"
      },
      "engines": {
        "node": "^14.18.0 || >=16.0.0"
      },
      "peerDependencies": {
        "vite": "^4.2.0 || ^5.0.0 || ^6.0.0 || ^7.0.0"
      }
    },
    "node_modules/@vitest/expect": {
      "version": "2.1.9",
      "resolved": "https://registry.npmjs.org/@vitest/expect/-/expect-2.1.9.tgz",
      "integrity": "sha512-UJCIkTBenHeKT1TTlKMJWy1laZewsRIzYighyYiJKZreqtdxSos/S1t+ktRMQWu2CKqaarrkeszJx1cgC5tGZw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@vitest/spy": "2.1.9",
        "@vitest/utils": "2.1.9",
        "chai": "^5.1.2",
        "tinyrainbow": "^1.2.0"
      },
      "funding": {
        "url": "https://opencollective.com/vitest"
      }
    },
    "node_modules/@vitest/mocker": {
      "version": "2.1.9",
      "resolved": "https://registry.npmjs.org/@vitest/mocker/-/mocker-2.1.9.tgz",
      "integrity": "sha512-tVL6uJgoUdi6icpxmdrn5YNo3g3Dxv+IHJBr0GXHaEdTcw3F+cPKnsXFhli6nO+f/6SDKPHEK1UN+k+TQv0Ehg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@vitest/spy": "2.1.9",
        "estree-walker": "^3.0.3",
        "magic-string": "^0.30.12"
      },
      "funding": {
        "url": "https://opencollective.com/vitest"
      },
      "peerDependencies": {
        "msw": "^2.4.9",
        "vite": "^5.0.0"
      },
      "peerDependenciesMeta": {
        "msw": {
          "optional": true
        },
        "vite": {
          "optional": true
        }
      }
    },
    "node_modules/@vitest/mocker/node_modules/@types/estree": {
      "version": "1.0.10",
      "resolved": "https://registry.npmjs.org/@types/estree/-/estree-1.0.10.tgz",
      "integrity": "sha512-lTyOMnOcmRBzdCv6/4zUZCrEhV0xrqQiUZBZtVcbmLHBXKLnN8q89v/wKRF/Q0HbwVsqbIG3o5HDoFl9sduM+g==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@vitest/mocker/node_modules/estree-walker": {
      "version": "3.0.3",
      "resolved": "https://registry.npmjs.org/estree-walker/-/estree-walker-3.0.3.tgz",
      "integrity": "sha512-7RUKfXgSMMkzt6ZuXmqapOurLGPPfgj6l9uRZ7lRGolvk0y2yocc35LdcxKC5PQZdn2DMqioAQ2NoWcrTKmm6g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/estree": "^1.0.0"
      }
    },
    "node_modules/@vitest/pretty-format": {
      "version": "2.1.9",
      "resolved": "https://registry.npmjs.org/@vitest/pretty-format/-/pretty-format-2.1.9.tgz",
      "integrity": "sha512-KhRIdGV2U9HOUzxfiHmY8IFHTdqtOhIzCpd8WRdJiE7D/HUcZVD0EgQCVjm+Q9gkUXWgBvMmTtZgIG48wq7sOQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "tinyrainbow": "^1.2.0"
      },
      "funding": {
        "url": "https://opencollective.com/vitest"
      }
    },
    "node_modules/@vitest/runner": {
      "version": "2.1.9",
      "resolved": "https://registry.npmjs.org/@vitest/runner/-/runner-2.1.9.tgz",
      "integrity": "sha512-ZXSSqTFIrzduD63btIfEyOmNcBmQvgOVsPNPe0jYtESiXkhd8u2erDLnMxmGrDCwHCCHE7hxwRDCT3pt0esT4g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@vitest/utils": "2.1.9",
        "pathe": "^1.1.2"
      },
      "funding": {
        "url": "https://opencollective.com/vitest"
      }
    },
    "node_modules/@vitest/snapshot": {
      "version": "2.1.9",
      "resolved": "https://registry.npmjs.org/@vitest/snapshot/-/snapshot-2.1.9.tgz",
      "integrity": "sha512-oBO82rEjsxLNJincVhLhaxxZdEtV0EFHMK5Kmx5sJ6H9L183dHECjiefOAdnqpIgT5eZwT04PoggUnW88vOBNQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@vitest/pretty-format": "2.1.9",
        "magic-string": "^0.30.12",
        "pathe": "^1.1.2"
      },
      "funding": {
        "url": "https://opencollective.com/vitest"
      }
    },
    "node_modules/@vitest/spy": {
      "version": "2.1.9",
      "resolved": "https://registry.npmjs.org/@vitest/spy/-/spy-2.1.9.tgz",
      "integrity": "sha512-E1B35FwzXXTs9FHNK6bDszs7mtydNi5MIfUWpceJ8Xbfb1gBMscAnwLbEu+B44ed6W3XjL9/ehLPHR1fkf1KLQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "tinyspy": "^3.0.2"
      },
      "funding": {
        "url": "https://opencollective.com/vitest"
      }
    },
    "node_modules/@vitest/spy/node_modules/tinyspy": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/tinyspy/-/tinyspy-3.0.2.tgz",
      "integrity": "sha512-n1cw8k1k0x4pgA2+9XrOkFydTerNcJ1zWCO5Nn9scWHTD+5tp8dghT2x1uduQePZTZgd3Tupf+x9BxJjeJi77Q==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=14.0.0"
      }
    },
    "node_modules/@vitest/utils": {
      "version": "2.1.9",
      "resolved": "https://registry.npmjs.org/@vitest/utils/-/utils-2.1.9.tgz",
      "integrity": "sha512-v0psaMSkNJ3A2NMrUEHFRzJtDPFn+/VWZ5WxImB21T9fjucJRmS7xCS3ppEnARb9y11OAzaD+P2Ps+b+BGX5iQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@vitest/pretty-format": "2.1.9",
        "loupe": "^3.1.2",
        "tinyrainbow": "^1.2.0"
      },
      "funding": {
        "url": "https://opencollective.com/vitest"
      }
    },
    "node_modules/@vitest/utils/node_modules/loupe": {
      "version": "3.2.1",
      "resolved": "https://registry.npmjs.org/loupe/-/loupe-3.2.1.tgz",
      "integrity": "sha512-CdzqowRJCeLU72bHvWqwRBBlLcMEtIvGrlvef74kMnV2AolS9Y8xUv1I0U/MNAWMhBlKIoyuEgoJ0t/bbwHbLQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/arg": {
      "version": "5.0.2",
      "resolved": "https://registry.npmjs.org/arg/-/arg-5.0.2.tgz",
      "integrity": "sha512-PYjyFOLKQ9y57JvQ6QLo8dAgNqswh8M1RMJYdQduT6xbWSgK36P/Z/v+p888pM69jMMfS8Xd8F6I1kQ/I9HUGg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/aria-query": {
      "version": "5.3.0",
      "resolved": "https://registry.npmjs.org/aria-query/-/aria-query-5.3.0.tgz",
      "integrity": "sha512-b0P0sZPKtyu8HkeRAfCq0IfURZK+SuwMjY1UXGBU27wpAiTwQAIlq56IbIO+ytk/JjS1fMR14ee5WBBfKi5J6A==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "dequal": "^2.0.3"
      }
    },
    "node_modules/aria-query/node_modules/dequal": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/dequal/-/dequal-2.0.3.tgz",
      "integrity": "sha512-0je+qPKHEMohvfRTCEo3CrPG6cAzAYgmzKyxRiYSSDkS6eGJdyVJm7WaYA5ECaAD9wLB2T4EEeymA5aFVcYXCA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/autoprefixer": {
      "version": "10.6.2",
      "resolved": "https://registry.npmjs.org/autoprefixer/-/autoprefixer-10.6.2.tgz",
      "integrity": "sha512-VOw9/yGTGwPPgzFcODtcv6zhEPIeIWkRSe10L2ri2f5vZ7ID7lCt6jZzRF5/ubgOZ+szYydmEF5AYsA5jxX1tA==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/autoprefixer"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "browserslist": "^4.28.9",
        "caniuse-lite": "^1.0.30001810",
        "fraction.js": "^5.3.4",
        "picocolors": "^1.1.1",
        "postcss-value-parser": "^4.2.0"
      },
      "bin": {
        "autoprefixer": "bin/autoprefixer"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      },
      "peerDependencies": {
        "postcss": "^8.1.0"
      }
    },
    "node_modules/axios": {
      "version": "1.21.1",
      "resolved": "https://registry.npmjs.org/axios/-/axios-1.21.1.tgz",
      "integrity": "sha512-6eI5Q/Y4u/Um9dDlsRoq5pY2rxnUTv+L4PpLitnbk/i4jb3MxLZ5CsN5Ih3IysbeRYK4pR+P7qfMsOQl9fwwFQ==",
      "license": "MIT",
      "dependencies": {
        "follow-redirects": "^1.16.2",
        "form-data": "^4.0.6",
        "https-proxy-agent": "^5.0.1",
        "proxy-from-env": "^2.1.0"
      }
    },
    "node_modules/browserslist": {
      "version": "4.29.5",
      "resolved": "https://registry.npmjs.org/browserslist/-/browserslist-4.29.5.tgz",
      "integrity": "sha512-khTmKu5NGYTotqcYo8Bew2k4RAE9PuXRSFRXG2lQBrCEQHyeQ/vX6gKMxfokwywBsLiXZMnHsmWMG1pnO8J7uQ==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/browserslist"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "baseline-browser-mapping": "^2.11.33",
        "caniuse-lite": "^1.0.30001819",
        "electron-to-chromium": "^1.5.464",
        "node-releases": "^2.0.60",
        "update-browserslist-db": "^1.3.4"
      },
      "bin": {
        "browserslist": "cli.js"
      },
      "engines": {
        "node": "^6 || ^7 || ^8 || ^9 || ^10 || ^11 || ^12 || >=13.7"
      }
    },
    "node_modules/browserslist/node_modules/baseline-browser-mapping": {
      "version": "2.11.37",
      "resolved": "https://registry.npmjs.org/baseline-browser-mapping/-/baseline-browser-mapping-2.11.37.tgz",
      "integrity": "sha512-QYph+vfurmaxhNwi9FprfmtkT5cx2Keg8FzZ0vnjO8ukscIybVyZGMFwdllKGlTI6qyU8ck43OM9UXh+IFJihQ==",
      "dev": true,
      "license": "Apache-2.0",
      "bin": {
        "baseline-browser-mapping": "dist/cli.cjs"
      },
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/browserslist/node_modules/electron-to-chromium": {
      "version": "1.5.486",
      "resolved": "https://registry.npmjs.org/electron-to-chromium/-/electron-to-chromium-1.5.486.tgz",
      "integrity": "sha512-rpybw4Ac4ak/An6G1Me2+61xzwobowDGyuJe71QHHOVpkZv4fPVobsLl7WH6zHSKusAMpaHxGKTpOvpy7+r3dQ==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/browserslist/node_modules/escalade": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/escalade/-/escalade-3.2.0.tgz",
      "integrity": "sha512-WUj2qlxaQtO4g6Pq5c29GTcWGDyd8itL8zTlipgECz3JesAiiOKotd8JU6otB3PACgG6xkJUyVhboMS+bje/jA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/browserslist/node_modules/node-releases": {
      "version": "2.0.64",
      "resolved": "https://registry.npmjs.org/node-releases/-/node-releases-2.0.64.tgz",
      "integrity": "sha512-zAPCKqMcnqs2nGy6nlkm7JduFseiBJy3EXHGLh+8pFR+TxGCBxxiEN21+UROU5CKwX/f4TlUcYjiM+vs/tsyxw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/browserslist/node_modules/update-browserslist-db": {
      "version": "1.3.4",
      "resolved": "https://registry.npmjs.org/update-browserslist-db/-/update-browserslist-db-1.3.4.tgz",
      "integrity": "sha512-t8wonIOdQyOjtPd2VktlBu6QjTVTks6v8bSi7kd0r2Vll8TK1JYDZtRRdbmCHOAMphkZgrzK+L+vXK4pyZ8t4A==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/browserslist"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "escalade": "^3.2.0",
        "picocolors": "^1.1.1"
      },
      "bin": {
        "update-browserslist-db": "cli.js"
      },
      "peerDependencies": {
        "browserslist": ">= 4.21.0"
      }
    },
    "node_modules/caniuse-lite": {
      "version": "1.0.30001826",
      "resolved": "https://registry.npmjs.org/caniuse-lite/-/caniuse-lite-1.0.30001826.tgz",
      "integrity": "sha512-wTB+9tIbLro/BCXwLuNV1meHE4L9dS6dArMDwgYfNBPMYScqClHyGunhkCSDtHhe/69Xl0sHlKgBVZ+fNsYtWA==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/browserslist"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/caniuse-lite"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "CC-BY-4.0"
    },
    "node_modules/chai": {
      "version": "5.3.3",
      "resolved": "https://registry.npmjs.org/chai/-/chai-5.3.3.tgz",
      "integrity": "sha512-4zNhdJD/iOjSH0A05ea+Ke6MU5mmpQcbQsSOkgdaUMJ9zTlDTD/GYlwohmIE2u0gaxHYiVHEn1Fw9mZ/ktJWgw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "assertion-error": "^2.0.1",
        "check-error": "^2.1.1",
        "deep-eql": "^5.0.1",
        "loupe": "^3.1.0",
        "pathval": "^2.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/chai/node_modules/assertion-error": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/assertion-error/-/assertion-error-2.0.1.tgz",
      "integrity": "sha512-Izi8RQcffqCeNVgFigKli1ssklIbpHnCYc6AknXGYoB6grJqyeby7jv12JUQgmTAnIDnbck1uxksT4dzN3PWBA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/chai/node_modules/check-error": {
      "version": "2.1.3",
      "resolved": "https://registry.npmjs.org/check-error/-/check-error-2.1.3.tgz",
      "integrity": "sha512-PAJdDJusoxnwm1VwW07VWwUN1sl7smmC3OKggvndJFadxxDRyFJBX/ggnu/KE4kQAB7a3Dp8f/YXC1FlUprWmA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 16"
      }
    },
    "node_modules/chai/node_modules/deep-eql": {
      "version": "5.0.2",
      "resolved": "https://registry.npmjs.org/deep-eql/-/deep-eql-5.0.2.tgz",
      "integrity": "sha512-h5k/5U50IJJFpzfL6nO9jaaumfjO/f2NjK/oYB2Djzm4p9L+3T9qWpZqZ2hAbLPuuYq9wrU08WQyBTL5GbPk5Q==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/chai/node_modules/loupe": {
      "version": "3.2.1",
      "resolved": "https://registry.npmjs.org/loupe/-/loupe-3.2.1.tgz",
      "integrity": "sha512-CdzqowRJCeLU72bHvWqwRBBlLcMEtIvGrlvef74kMnV2AolS9Y8xUv1I0U/MNAWMhBlKIoyuEgoJ0t/bbwHbLQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/chai/node_modules/pathval": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/pathval/-/pathval-2.0.1.tgz",
      "integrity": "sha512-//nshmD55c46FuFw26xV/xFAaB5HF9Xdap7HJBBnrKdAd6/GxDBaNA1870O79+9ueg61cZLSVc+OaFlfmObYVQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 14.16"
      }
    },
    "node_modules/chokidar": {
      "version": "3.6.0",
      "resolved": "https://registry.npmjs.org/chokidar/-/chokidar-3.6.0.tgz",
      "integrity": "sha512-7VT13fmjotKpGipCW9JEQAusEPE+Ei8nl6/g4FBAmIm0GOOLMua9NDDo/DWp0ZAxCr3cPq5ZpBqmPAQgDda2Pw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "anymatch": "~3.1.2",
        "braces": "~3.0.2",
        "glob-parent": "~5.1.2",
        "is-binary-path": "~2.1.0",
        "is-glob": "~4.0.1",
        "normalize-path": "~3.0.0",
        "readdirp": "~3.6.0"
      },
      "engines": {
        "node": ">= 8.10.0"
      },
      "funding": {
        "url": "https://paulmillr.com/funding/"
      },
      "optionalDependencies": {
        "fsevents": "~2.3.2"
      }
    },
    "node_modules/chokidar/node_modules/anymatch": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/anymatch/-/anymatch-3.1.3.tgz",
      "integrity": "sha512-KMReFUr0B4t+D+OBkjR3KYqvocp2XaSzO55UcB6mgQMd3KbcE+mWTyvVV7D/zsdEbNnV6acZUutkiHQXvTr1Rw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "normalize-path": "^3.0.0",
        "picomatch": "^2.0.4"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/chokidar/node_modules/binary-extensions": {
      "version": "2.3.0",
      "resolved": "https://registry.npmjs.org/binary-extensions/-/binary-extensions-2.3.0.tgz",
      "integrity": "sha512-Ceh+7ox5qe7LJuLHoY0feh3pHuUDHAcRUeyL2VYghZwfpkNIy/+8Ocg0a3UuSoYzavmylwuLWQOf3hl0jjMMIw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/chokidar/node_modules/braces": {
      "version": "3.0.3",
      "resolved": "https://registry.npmjs.org/braces/-/braces-3.0.3.tgz",
      "integrity": "sha512-yQbXgO/OSZVD2IsiLlro+7Hf6Q18EJrKSEsdoMzKePKXct3gvD8oLcOQdIzGupr5Fj+EDe8gO/lxc1BzfMpxvA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fill-range": "^7.1.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/chokidar/node_modules/fill-range": {
      "version": "7.1.1",
      "resolved": "https://registry.npmjs.org/fill-range/-/fill-range-7.1.1.tgz",
      "integrity": "sha512-YsGpe3WHLK8ZYi4tWDg2Jy3ebRz2rXowDxnld4bkQB00cc/1Zw9AWnC0i9ztDJitivtQvaI9KaLyKrc+hBW0yg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "to-regex-range": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/chokidar/node_modules/fsevents": {
      "version": "2.3.3",
      "resolved": "https://registry.npmjs.org/fsevents/-/fsevents-2.3.3.tgz",
      "integrity": "sha512-5xoDfX+fL7faATnagmWPpbFtwh/R77WmMMqqHGS65C3vvB0YHrgF+B1YmZ3441tMj5n63k0212XNoJwzlhffQw==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^8.16.0 || ^10.6.0 || >=11.0.0"
      }
    },
    "node_modules/chokidar/node_modules/glob-parent": {
      "version": "5.1.2",
      "resolved": "https://registry.npmjs.org/glob-parent/-/glob-parent-5.1.2.tgz",
      "integrity": "sha512-AOIgSQCepiJYwP3ARnGx+5VnTu2HBYdzbGP45eLw1vr3zB3vZLeyed1sC9hnbcOc9/SrMyM5RPQrkGz4aS9Zow==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "is-glob": "^4.0.1"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/chokidar/node_modules/is-binary-path": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/is-binary-path/-/is-binary-path-2.1.0.tgz",
      "integrity": "sha512-ZMERYes6pDydyuGidse7OsHxtbI7WVeUEozgR/g7rd0xUimYNlvZRE/K2MgZTjWy725IfelLeVcEM97mmtRGXw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "binary-extensions": "^2.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/chokidar/node_modules/is-number": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/is-number/-/is-number-7.0.0.tgz",
      "integrity": "sha512-41Cifkg6e8TylSpdtTpeLVMqvSBEVzTttHvERD741+pnZ8ANv0004MRL43QKPDlK9cGvNp6NZWZUBlbGXYxxng==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.12.0"
      }
    },
    "node_modules/chokidar/node_modules/picomatch": {
      "version": "2.3.2",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-2.3.2.tgz",
      "integrity": "sha512-V7+vQEJ06Z+c5tSye8S+nHUfI51xoXIXjHQ99cQtKUkQqqO1kO/KCJUfZXuB47h/YBlDhah2H3hdUGXn8ie0oA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/chokidar/node_modules/readdirp": {
      "version": "3.6.0",
      "resolved": "https://registry.npmjs.org/readdirp/-/readdirp-3.6.0.tgz",
      "integrity": "sha512-hOS089on8RduqdbhvQ5Z37A0ESjsqz6qnRcffsMU3495FuTdqSm+7bhJ29JvIOsBDEEnan5DPu9t3To9VRlMzA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "picomatch": "^2.2.1"
      },
      "engines": {
        "node": ">=8.10.0"
      }
    },
    "node_modules/chokidar/node_modules/to-regex-range": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/to-regex-range/-/to-regex-range-5.0.1.tgz",
      "integrity": "sha512-65P7iz6X5yEr1cwcgvQxbbIw7Uk3gOy5dIdtZ4rDveLqhrdJP+Li/Hx6tyK0NEb+2GCyneCMJiGqrADCSNk8sQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-number": "^7.0.0"
      },
      "engines": {
        "node": ">=8.0"
      }
    },
    "node_modules/clsx": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/clsx/-/clsx-2.1.1.tgz",
      "integrity": "sha512-eYm0QWBtUrBWZWG0d386OGAw16Z995PiOVo2B7bjWSbHedGl5e0ZWaq65kOGgUSNesEIDkB9ISbTg/JK9dhCZA==",
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/css.escape": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/css.escape/-/css.escape-1.5.1.tgz",
      "integrity": "sha512-YUifsXXuknHlUsmlgyY0PKzgPOr7/FjCePfHNt0jxm83wHZi44VDMQ7/fGNkjY3/jV1MC+1CmZbaHzugyeRtpg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/cssstyle": {
      "version": "4.6.0",
      "resolved": "https://registry.npmjs.org/cssstyle/-/cssstyle-4.6.0.tgz",
      "integrity": "sha512-2z+rWdzbbSZv6/rhtvzvqeZQHrBaqgogqt85sqFNbabZOuFbCVFb8kPeEtZjiKkbrm395irpNKiYeFeLiQnFPg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@asamuzakjp/css-color": "^3.2.0",
        "rrweb-cssom": "^0.8.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/cssstyle/node_modules/@asamuzakjp/css-color": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/@asamuzakjp/css-color/-/css-color-3.2.0.tgz",
      "integrity": "sha512-K1A6z8tS3XsmCMM86xoWdn7Fkdn9m6RSVtocUrJYIwZnFVkng/PvkEoWtOWmP+Scc6saYWHWZYbndEEXxl24jw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@csstools/css-calc": "^2.1.3",
        "@csstools/css-color-parser": "^3.0.9",
        "@csstools/css-parser-algorithms": "^3.0.4",
        "@csstools/css-tokenizer": "^3.0.3",
        "lru-cache": "^10.4.3"
      }
    },
    "node_modules/cssstyle/node_modules/@csstools/color-helpers": {
      "version": "5.1.0",
      "resolved": "https://registry.npmjs.org/@csstools/color-helpers/-/color-helpers-5.1.0.tgz",
      "integrity": "sha512-S11EXWJyy0Mz5SYvRmY8nJYTFFd1LCNV+7cXyAgQtOOuzb4EsgfqDufL+9esx72/eLhsRdGZwaldu/h+E4t4BA==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/csstools"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/csstools"
        }
      ],
      "license": "MIT-0",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/cssstyle/node_modules/@csstools/css-calc": {
      "version": "2.1.4",
      "resolved": "https://registry.npmjs.org/@csstools/css-calc/-/css-calc-2.1.4.tgz",
      "integrity": "sha512-3N8oaj+0juUw/1H3YwmDDJXCgTB1gKU6Hc/bB502u9zR0q2vd786XJH9QfrKIEgFlZmhZiq6epXl4rHqhzsIgQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/csstools"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/csstools"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "peerDependencies": {
        "@csstools/css-parser-algorithms": "^3.0.5",
        "@csstools/css-tokenizer": "^3.0.4"
      }
    },
    "node_modules/cssstyle/node_modules/@csstools/css-color-parser": {
      "version": "3.1.0",
      "resolved": "https://registry.npmjs.org/@csstools/css-color-parser/-/css-color-parser-3.1.0.tgz",
      "integrity": "sha512-nbtKwh3a6xNVIp/VRuXV64yTKnb1IjTAEEh3irzS+HkKjAOYLTGNb9pmVNntZ8iVBHcWDA2Dof0QtPgFI1BaTA==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/csstools"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/csstools"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "@csstools/color-helpers": "^5.1.0",
        "@csstools/css-calc": "^2.1.4"
      },
      "engines": {
        "node": ">=18"
      },
      "peerDependencies": {
        "@csstools/css-parser-algorithms": "^3.0.5",
        "@csstools/css-tokenizer": "^3.0.4"
      }
    },
    "node_modules/cssstyle/node_modules/@csstools/css-parser-algorithms": {
      "version": "3.0.5",
      "resolved": "https://registry.npmjs.org/@csstools/css-parser-algorithms/-/css-parser-algorithms-3.0.5.tgz",
      "integrity": "sha512-DaDeUkXZKjdGhgYaHNJTV9pV7Y9B3b644jCLs9Upc3VeNGg6LWARAT6O+Q+/COo+2gg/bM5rhpMAtf70WqfBdQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/csstools"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/csstools"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=18"
      },
      "peerDependencies": {
        "@csstools/css-tokenizer": "^3.0.4"
      }
    },
    "node_modules/cssstyle/node_modules/@csstools/css-tokenizer": {
      "version": "3.0.4",
      "resolved": "https://registry.npmjs.org/@csstools/css-tokenizer/-/css-tokenizer-3.0.4.tgz",
      "integrity": "sha512-Vd/9EVDiu6PPJt9yAh6roZP6El1xHrdvIVGjyBsHR0RYwNHgL7FJPyIIW4fANJNG6FtyZfvlRPpFI4ZM/lubvw==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/csstools"
        },
        {
          "type": "opencollective",
          "url": "https://opencollective.com/csstools"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/cssstyle/node_modules/lru-cache": {
      "version": "10.4.3",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-10.4.3.tgz",
      "integrity": "sha512-JNAzZcXrCt42VGLuYz0zfAzDfAvJWW6AfYlDBQyDV5DClI2m5sAmK+OIO7s59XfsRsWHp02jAJrRadPRGTt6SQ==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/cssstyle/node_modules/rrweb-cssom": {
      "version": "0.8.0",
      "resolved": "https://registry.npmjs.org/rrweb-cssom/-/rrweb-cssom-0.8.0.tgz",
      "integrity": "sha512-guoltQEx+9aMf2gDZ0s62EcV8lsXR+0w8915TC3ITdn2YueuNjdAYh/levpU9nFaoChh9RUS5ZdQMrKfVEN9tw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/data-urls": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/data-urls/-/data-urls-5.0.0.tgz",
      "integrity": "sha512-ZYP5VBHshaDAiVZxjbRVcFJpc+4xGgT0bK3vzy1HLN8jTO975HEbuYzZJcHoQEY5K1a0z8YayJkyVETa08eNTg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "whatwg-mimetype": "^4.0.0",
        "whatwg-url": "^14.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/debug": {
      "version": "4.4.3",
      "resolved": "https://registry.npmjs.org/debug/-/debug-4.4.3.tgz",
      "integrity": "sha512-RGwwWnwQvkVfavKVt22FGLw+xYSdzARwm0ru6DhTVA3umU5hZc28V3kO4stgYryrTlLpuvgI9GiijltAjNbcqA==",
      "license": "MIT",
      "dependencies": {
        "ms": "^2.1.3"
      },
      "engines": {
        "node": ">=6.0"
      },
      "peerDependenciesMeta": {
        "supports-color": {
          "optional": true
        }
      }
    },
    "node_modules/debug/node_modules/ms": {
      "version": "2.1.3",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.1.3.tgz",
      "integrity": "sha512-6FlzubTLZG3J2a/NVCAleEhjzq5oxgHyaCU9yYXvcLsvoVaHJq/s5xXI6/XXP6tz7R9xAOtHnSO/tXtF3WRTlA==",
      "license": "MIT"
    },
    "node_modules/decimal.js": {
      "version": "10.6.0",
      "resolved": "https://registry.npmjs.org/decimal.js/-/decimal.js-10.6.0.tgz",
      "integrity": "sha512-YpgQiITW3JXGntzdUmyUR1V812Hn8T1YVXhCu+wO3OpS4eU9l4YdD3qjyiKdV6mvV29zapkMeD390UVEf2lkUg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/didyoumean": {
      "version": "1.2.2",
      "resolved": "https://registry.npmjs.org/didyoumean/-/didyoumean-1.2.2.tgz",
      "integrity": "sha512-gxtyfqMg7GKyhQmb056K7M3xszy/myH8w+B4RT+QXBQsvAOdc3XymqDDPHx1BgPgsdAA5SIifona89YtRATDzw==",
      "dev": true,
      "license": "Apache-2.0"
    },
    "node_modules/dlv": {
      "version": "1.1.3",
      "resolved": "https://registry.npmjs.org/dlv/-/dlv-1.1.3.tgz",
      "integrity": "sha512-+HlytyjlPKnIG8XuRG8WvmBP8xs8P71y+SKKS6ZXWoEgLuePxtDoUEiH7WkdePWrQ5JBpE6aoVqfZfJUQkjXwA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/eventemitter3": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/eventemitter3/-/eventemitter3-4.0.7.tgz",
      "integrity": "sha512-8guHBZCwKnFhYdHr2ysuRWErTwhoN2X8XELRlrRwpmfeY2jjuUN4taQMsULKUVo1K4DvZl+0pgfyoysHxvmvEw==",
      "license": "MIT"
    },
    "node_modules/expect-type": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/expect-type/-/expect-type-1.4.0.tgz",
      "integrity": "sha512-KfYbmpRm0VbLjEvVa9yGwCi9GI34xvi7A/HXYWQO65CSD2u3MczUJSuwXKFIxlGsgBQizV9q5J9NHj4VG0n+pA==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=12.0.0"
      }
    },
    "node_modules/fast-glob": {
      "version": "3.3.3",
      "resolved": "https://registry.npmjs.org/fast-glob/-/fast-glob-3.3.3.tgz",
      "integrity": "sha512-7MptL8U0cqcFdzIzwOTHoilX9x5BrNqye7Z/LuC7kCMRio1EMSyqRK3BEAUD7sXRq4iT4AzTVuZdhgQ2TCvYLg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@nodelib/fs.stat": "^2.0.2",
        "@nodelib/fs.walk": "^1.2.3",
        "glob-parent": "^5.1.2",
        "merge2": "^1.3.0",
        "micromatch": "^4.0.8"
      },
      "engines": {
        "node": ">=8.6.0"
      }
    },
    "node_modules/fast-glob/node_modules/@nodelib/fs.scandir": {
      "version": "2.1.5",
      "resolved": "https://registry.npmjs.org/@nodelib/fs.scandir/-/fs.scandir-2.1.5.tgz",
      "integrity": "sha512-vq24Bq3ym5HEQm2NKCr3yXDwjc7vTsEThRDnkp2DK9p1uqLR+DHurm/NOTo0KG7HYHU7eppKZj3MyqYuMBf62g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@nodelib/fs.stat": "2.0.5",
        "run-parallel": "^1.1.9"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/fast-glob/node_modules/@nodelib/fs.stat": {
      "version": "2.0.5",
      "resolved": "https://registry.npmjs.org/@nodelib/fs.stat/-/fs.stat-2.0.5.tgz",
      "integrity": "sha512-RkhPPp2zrqDAQA/2jNhnztcPAlv64XdhIp7a7454A5ovI7Bukxgt7MX7udwAu3zg1DcpPU0rz3VV1SeaqvY4+A==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/fast-glob/node_modules/@nodelib/fs.walk": {
      "version": "1.2.8",
      "resolved": "https://registry.npmjs.org/@nodelib/fs.walk/-/fs.walk-1.2.8.tgz",
      "integrity": "sha512-oGB+UxlgWcgQkgwo8GcEGwemoTFt3FIO9ababBmaGwXIoBKZ+GTy0pP185beGg7Llih/NSHSV2XAs1lnznocSg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@nodelib/fs.scandir": "2.1.5",
        "fastq": "^1.6.0"
      },
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/fast-glob/node_modules/fastq": {
      "version": "1.20.3",
      "resolved": "https://registry.npmjs.org/fastq/-/fastq-1.20.3.tgz",
      "integrity": "sha512-XKv5nnLs6nLF71NgiKJLIZFLkPyIEuOselLG7ujZnGrRfQK8HpvY+WqKhAJUAdLomwVHErVS4LfxFlPq0/FTAw==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "reusify": "^1.0.4"
      }
    },
    "node_modules/fast-glob/node_modules/glob-parent": {
      "version": "5.1.2",
      "resolved": "https://registry.npmjs.org/glob-parent/-/glob-parent-5.1.2.tgz",
      "integrity": "sha512-AOIgSQCepiJYwP3ARnGx+5VnTu2HBYdzbGP45eLw1vr3zB3vZLeyed1sC9hnbcOc9/SrMyM5RPQrkGz4aS9Zow==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "is-glob": "^4.0.1"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/fast-glob/node_modules/merge2": {
      "version": "1.4.1",
      "resolved": "https://registry.npmjs.org/merge2/-/merge2-1.4.1.tgz",
      "integrity": "sha512-8q7VEgMJW4J8tcfVPy8g09NcQwZdbwFEqhe/WZkoIzjn/3TGDwtOCYtXGxA3O8tPzpczCCDgv+P2P5y00ZJOOg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 8"
      }
    },
    "node_modules/fast-glob/node_modules/queue-microtask": {
      "version": "1.2.3",
      "resolved": "https://registry.npmjs.org/queue-microtask/-/queue-microtask-1.2.3.tgz",
      "integrity": "sha512-NuaNSa6flKT5JaSYQzJok04JzTL1CA6aGhv5rfLW3PgqA+M2ChpZQnAC8h8i4ZFkBS8X5RqkDBHA7r4hej3K9A==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
    },
    "node_modules/fast-glob/node_modules/reusify": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/reusify/-/reusify-1.1.0.tgz",
      "integrity": "sha512-g6QUff04oZpHs0eG5p83rFLhHeV00ug/Yf9nZM6fLeUrPguBTkTQOdpAWWspMh55TZfVQDPaN3NQJfbVRAxdIw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "iojs": ">=1.0.0",
        "node": ">=0.10.0"
      }
    },
    "node_modules/fast-glob/node_modules/run-parallel": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/run-parallel/-/run-parallel-1.2.0.tgz",
      "integrity": "sha512-5l4VyZR86LZ/lDxZTR6jqL8AFE2S0IFLMP26AbjsLVADxHdhB/c0GUsH+y39UfCi3dzz8OlQuPmnaJOMoDHQBA==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "queue-microtask": "^1.2.2"
      }
    },
    "node_modules/follow-redirects": {
      "version": "1.16.3",
      "resolved": "https://registry.npmjs.org/follow-redirects/-/follow-redirects-1.16.3.tgz",
      "integrity": "sha512-toOSoqN6d51Wjf1aOFJYcoVv1aND9rj/CwjLU0Vz40oDuSpWDayCeKe4JpL5NL0WdFvoOOCI3BRo69HahjbR1A==",
      "funding": [
        {
          "type": "individual",
          "url": "https://github.com/sponsors/RubenVerborgh"
        }
      ],
      "license": "MIT",
      "engines": {
        "node": ">=4.0"
      },
      "peerDependenciesMeta": {
        "debug": {
          "optional": true
        }
      }
    },
    "node_modules/form-data": {
      "version": "4.0.6",
      "resolved": "https://registry.npmjs.org/form-data/-/form-data-4.0.6.tgz",
      "integrity": "sha512-vKatAh4SlVfgbv+YtmhiRjhEMJsYpsG1Y2rMQtR+SVSbytsSD1YGzDIcrAJmdFec88u/+VoGmxnl+80gL1tRCQ==",
      "license": "MIT",
      "dependencies": {
        "asynckit": "^0.4.0",
        "combined-stream": "^1.0.8",
        "es-set-tostringtag": "^2.1.0",
        "hasown": "^2.0.4",
        "mime-types": "^2.1.35"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/form-data/node_modules/asynckit": {
      "version": "0.4.0",
      "resolved": "https://registry.npmjs.org/asynckit/-/asynckit-0.4.0.tgz",
      "integrity": "sha512-Oei9OH4tRh0YqU3GxhX79dM/mwVgvbZJaSNaRk+bshkj0S5cfHcgYakreBjrHwatXKbz+IoIdYLxrKim2MjW0Q==",
      "license": "MIT"
    },
    "node_modules/form-data/node_modules/call-bind-apply-helpers": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/call-bind-apply-helpers/-/call-bind-apply-helpers-1.0.2.tgz",
      "integrity": "sha512-Sp1ablJ0ivDkSzjcaJdxEunN5/XvksFJ2sMBFfq6x0ryhQV/2b/KwFe21cMpmHtPOSij8K99/wSfoEuTObmuMQ==",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/form-data/node_modules/combined-stream": {
      "version": "1.0.8",
      "resolved": "https://registry.npmjs.org/combined-stream/-/combined-stream-1.0.8.tgz",
      "integrity": "sha512-FQN4MRfuJeHf7cBbBMJFXhKSDq+2kAArBlmRBvcvFE5BB1HZKXtSFASDhdlz9zOYwxh8lDdnvmMOe/+5cdoEdg==",
      "license": "MIT",
      "dependencies": {
        "delayed-stream": "~1.0.0"
      },
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/form-data/node_modules/delayed-stream": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/delayed-stream/-/delayed-stream-1.0.0.tgz",
      "integrity": "sha512-ZySD7Nf91aLB0RxL4KGrKHBXl7Eds1DAmEdcoVawXnLD7SDhpNgtuII2aAkg7a7QS41jxPSZ17p4VdGnMHk3MQ==",
      "license": "MIT",
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/form-data/node_modules/dunder-proto": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/dunder-proto/-/dunder-proto-1.0.1.tgz",
      "integrity": "sha512-KIN/nDJBQRcXw0MLVhZE9iQHmG68qAVIBg9CqmUYjmQIhgij9U5MFvrqkUL5FbtyyzZuOeOt0zdeRe4UY7ct+A==",
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.1",
        "es-errors": "^1.3.0",
        "gopd": "^1.2.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/form-data/node_modules/es-define-property": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/es-define-property/-/es-define-property-1.0.1.tgz",
      "integrity": "sha512-e3nRfgfUZ4rNGL232gUgX06QNyyez04KdjFrF+LTRoOXmrOgFKDg4BCdsjW8EnT69eqdYGmRpJwiPVYNrCaW3g==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/form-data/node_modules/es-errors": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/es-errors/-/es-errors-1.3.0.tgz",
      "integrity": "sha512-Zf5H2Kxt2xjTvbJvP2ZWLEICxA6j+hAmMzIlypy4xcBg1vKVnx89Wy0GbS+kf5cwCVFFzdCFh2XSCFNULS6csw==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/form-data/node_modules/es-object-atoms": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/es-object-atoms/-/es-object-atoms-1.1.2.tgz",
      "integrity": "sha512-HWcBoN6NileqtSydK2FqHbS/LoDd2pqrnQHLyJzBj4kOp/ky2MWMN694xOfkK8/SnUsW2DH7EfyVlydKCsm1Zw==",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/form-data/node_modules/es-set-tostringtag": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/es-set-tostringtag/-/es-set-tostringtag-2.1.0.tgz",
      "integrity": "sha512-j6vWzfrGVfyXxge+O0x5sh6cvxAog0a/4Rdd2K36zCMV5eJ+/+tOAngRO8cODMNWbVRdVlmGZQL2YS3yR8bIUA==",
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "get-intrinsic": "^1.2.6",
        "has-tostringtag": "^1.0.2",
        "hasown": "^2.0.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/form-data/node_modules/function-bind": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/function-bind/-/function-bind-1.1.2.tgz",
      "integrity": "sha512-7XHNxH7qX9xG5mIwxkhumTox/MIRNcOgDrxWsMt2pAr23WHp6MrRlN7FBSFpCpr+oVO0F744iUgR82nJMfG2SA==",
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/form-data/node_modules/get-intrinsic": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/get-intrinsic/-/get-intrinsic-1.3.0.tgz",
      "integrity": "sha512-9fSjSaos/fRIVIp+xSJlE6lfwhES7LNtKaCBIamHsjr2na1BiABJPo0mOjjz8GJDURarmCPGqaiVg5mfjb98CQ==",
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.2",
        "es-define-property": "^1.0.1",
        "es-errors": "^1.3.0",
        "es-object-atoms": "^1.1.1",
        "function-bind": "^1.1.2",
        "get-proto": "^1.0.1",
        "gopd": "^1.2.0",
        "has-symbols": "^1.1.0",
        "hasown": "^2.0.2",
        "math-intrinsics": "^1.1.0"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/form-data/node_modules/get-proto": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/get-proto/-/get-proto-1.0.1.tgz",
      "integrity": "sha512-sTSfBjoXBp89JvIKIefqw7U2CCebsc74kiY6awiGogKtoSGbgjYE/G/+l9sF3MWFPNc9IcoOC4ODfKHfxFmp0g==",
      "license": "MIT",
      "dependencies": {
        "dunder-proto": "^1.0.1",
        "es-object-atoms": "^1.0.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/form-data/node_modules/gopd": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/gopd/-/gopd-1.2.0.tgz",
      "integrity": "sha512-ZUKRh6/kUFoAiTAtTYPZJ3hw9wNxx+BIBOijnlG9PnrJsCcSjs1wyyD6vJpaYtgnzDrKYRSqf3OO6Rfa93xsRg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/form-data/node_modules/has-symbols": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/has-symbols/-/has-symbols-1.1.0.tgz",
      "integrity": "sha512-1cDNdwJ2Jaohmb3sg4OmKaMBwuC48sYni5HUw2DvsC8LjGTLK9h+eb1X6RyuOHe4hT0ULCW68iomhjUoKUqlPQ==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/form-data/node_modules/has-tostringtag": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/has-tostringtag/-/has-tostringtag-1.0.2.tgz",
      "integrity": "sha512-NqADB8VjPFLM2V0VvHUewwwsw0ZWBaIdgo+ieHtK3hasLz4qeCRjYcqfB6AQrBggRKppKF8L52/VqdVsO47Dlw==",
      "license": "MIT",
      "dependencies": {
        "has-symbols": "^1.0.3"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/form-data/node_modules/hasown": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/hasown/-/hasown-2.0.4.tgz",
      "integrity": "sha512-T2UbfbBEF32wiepXIsMlTW9+dDYC6wMh/t/vYA4tuOMKqWz/n3vr1NFSxQiyP+zk2mXsoMA/i/7qV6LKut1t1A==",
      "license": "MIT",
      "dependencies": {
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/form-data/node_modules/math-intrinsics": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/math-intrinsics/-/math-intrinsics-1.1.0.tgz",
      "integrity": "sha512-/IXtbwEk5HTPyEwyKX6hGkYXxM9nbj64B+ilVJnC/R6B0pH5G4V3b0pVbL7DBj4tkhBAppbQUlf6F6Xl9LHu1g==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/form-data/node_modules/mime-db": {
      "version": "1.52.0",
      "resolved": "https://registry.npmjs.org/mime-db/-/mime-db-1.52.0.tgz",
      "integrity": "sha512-sPU4uV7dYlvtWJxwwxHD0PuihVNiE7TyAbQ5SWxDCB9mUYvOgroQOwYQQOKPJ8CIbE+1ETVlOoK1UC2nU3gYvg==",
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/form-data/node_modules/mime-types": {
      "version": "2.1.35",
      "resolved": "https://registry.npmjs.org/mime-types/-/mime-types-2.1.35.tgz",
      "integrity": "sha512-ZDY+bPm5zTTF+YpCrAU9nK0UgICYPT0QtT1NZWFv4s++TNkcgVaT0g6+4R2uI4MjQjzysHB1zxuWL50hzaeXiw==",
      "license": "MIT",
      "dependencies": {
        "mime-db": "1.52.0"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/fraction.js": {
      "version": "5.3.4",
      "resolved": "https://registry.npmjs.org/fraction.js/-/fraction.js-5.3.4.tgz",
      "integrity": "sha512-1X1NTtiJphryn/uLQz3whtY6jK3fTqoE3ohKs0tT+Ujr1W59oopxmoEh7Lu5p6vBaPbgoM0bzveAW4Qi5RyWDQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "*"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/rawify"
      }
    },
    "node_modules/glob-parent": {
      "version": "6.0.2",
      "resolved": "https://registry.npmjs.org/glob-parent/-/glob-parent-6.0.2.tgz",
      "integrity": "sha512-XxwI8EOhVQgWp6iDL+3b0r86f4d6AX6zSU55HfB4ydCEuXLXc5FcYeOu+nnGftS4TEju/11rt4KJPTMgbfmv4A==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "is-glob": "^4.0.3"
      },
      "engines": {
        "node": ">=10.13.0"
      }
    },
    "node_modules/html-encoding-sniffer": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/html-encoding-sniffer/-/html-encoding-sniffer-4.0.0.tgz",
      "integrity": "sha512-Y22oTqIU4uuPgEemfz7NDJz6OeKf12Lsu+QC+s3BVpda64lTiMYCyGwg5ki4vFxkMwQdeZDl2adZoqUgdFuTgQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "whatwg-encoding": "^3.1.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/http-proxy-agent": {
      "version": "7.0.2",
      "resolved": "https://registry.npmjs.org/http-proxy-agent/-/http-proxy-agent-7.0.2.tgz",
      "integrity": "sha512-T1gkAiYYDWYx3V5Bmyu7HcfcvL7mUrTWiM6yOfa3PIphViJ/gFPbvidQ+veqSOHci/PxBcDabeUNCzpOODJZig==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "agent-base": "^7.1.0",
        "debug": "^4.3.4"
      },
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/http-proxy-agent/node_modules/agent-base": {
      "version": "7.1.4",
      "resolved": "https://registry.npmjs.org/agent-base/-/agent-base-7.1.4.tgz",
      "integrity": "sha512-MnA+YT8fwfJPgBx3m60MNqakm30XOkyIoH1y6huTQvC0PwZG7ki8NacLBcrPbNoo8vEZy7Jpuk7+jMO+CUovTQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/https-proxy-agent": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/https-proxy-agent/-/https-proxy-agent-5.0.1.tgz",
      "integrity": "sha512-dFcAjpTQFgoLMzC2VwU+C/CbS7uRL0lWmxDITmqm7C+7F0Odmj6s9l6alZc6AELXhrnggM2CeWSXHGOdX2YtwA==",
      "license": "MIT",
      "dependencies": {
        "agent-base": "6",
        "debug": "4"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/https-proxy-agent/node_modules/agent-base": {
      "version": "6.0.2",
      "resolved": "https://registry.npmjs.org/agent-base/-/agent-base-6.0.2.tgz",
      "integrity": "sha512-RZNwNclF7+MS/8bDg70amg32dyeZGZxiDuQmZxKLAlQjr3jGyLx+4Kkk58UO7D2QdgFIQCovuSuZESne6RG6XQ==",
      "license": "MIT",
      "dependencies": {
        "debug": "4"
      },
      "engines": {
        "node": ">= 6.0.0"
      }
    },
    "node_modules/is-glob": {
      "version": "4.0.3",
      "resolved": "https://registry.npmjs.org/is-glob/-/is-glob-4.0.3.tgz",
      "integrity": "sha512-xelSayHH36ZgE7ZWhli7pW34hNbNl8Ojv5KVmkJD4hBdD3th8Tfk9vYasLM+mXWOZhFkgZfxhLSnrwRr4elSSg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-extglob": "^2.1.1"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-glob/node_modules/is-extglob": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/is-extglob/-/is-extglob-2.1.1.tgz",
      "integrity": "sha512-SbKbANkN603Vi4jEZv49LeVJMn4yGwsbzZworEoyEiutsN3nJYdbO36zfhGJ6QEDpOZIFkDtnq5JRxmvl3jsoQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-potential-custom-element-name": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/is-potential-custom-element-name/-/is-potential-custom-element-name-1.0.1.tgz",
      "integrity": "sha512-bCYeRA2rVibKZd+s2625gGnGF/t7DSqDs4dP7CrLA1m7jKWz6pps0LpYLJN8Q64HtmPKJ1hrN3nzPNKFEKOUiQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jiti": {
      "version": "1.21.7",
      "resolved": "https://registry.npmjs.org/jiti/-/jiti-1.21.7.tgz",
      "integrity": "sha512-/imKNG4EbWNrVjoNC/1H5/9GFy+tqjGBHCaSsN+P2RnPqjsLmv6UD3Ej+Kj8nBWaRAwyk7kK5ZUc+OEatnTR3A==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "jiti": "bin/jiti.js"
      }
    },
    "node_modules/jsdom": {
      "version": "25.0.1",
      "resolved": "https://registry.npmjs.org/jsdom/-/jsdom-25.0.1.tgz",
      "integrity": "sha512-8i7LzZj7BF8uplX+ZyOlIz86V6TAsSs+np6m1kpW9u0JWi4z/1t+FzcK1aek+ybTnAC4KhBL4uXCNT0wcUIeCw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "cssstyle": "^4.1.0",
        "data-urls": "^5.0.0",
        "decimal.js": "^10.4.3",
        "form-data": "^4.0.0",
        "html-encoding-sniffer": "^4.0.0",
        "http-proxy-agent": "^7.0.2",
        "https-proxy-agent": "^7.0.5",
        "is-potential-custom-element-name": "^1.0.1",
        "nwsapi": "^2.2.12",
        "parse5": "^7.1.2",
        "rrweb-cssom": "^0.7.1",
        "saxes": "^6.0.0",
        "symbol-tree": "^3.2.4",
        "tough-cookie": "^5.0.0",
        "w3c-xmlserializer": "^5.0.0",
        "webidl-conversions": "^7.0.0",
        "whatwg-encoding": "^3.1.1",
        "whatwg-mimetype": "^4.0.0",
        "whatwg-url": "^14.0.0",
        "ws": "^8.18.0",
        "xml-name-validator": "^5.0.0"
      },
      "engines": {
        "node": ">=18"
      },
      "peerDependencies": {
        "canvas": "^2.11.2"
      },
      "peerDependenciesMeta": {
        "canvas": {
          "optional": true
        }
      }
    },
    "node_modules/jsdom/node_modules/agent-base": {
      "version": "7.1.4",
      "resolved": "https://registry.npmjs.org/agent-base/-/agent-base-7.1.4.tgz",
      "integrity": "sha512-MnA+YT8fwfJPgBx3m60MNqakm30XOkyIoH1y6huTQvC0PwZG7ki8NacLBcrPbNoo8vEZy7Jpuk7+jMO+CUovTQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/jsdom/node_modules/https-proxy-agent": {
      "version": "7.0.6",
      "resolved": "https://registry.npmjs.org/https-proxy-agent/-/https-proxy-agent-7.0.6.tgz",
      "integrity": "sha512-vK9P5/iUfdl95AI+JVyUuIcVtd4ofvtrOr3HNtM2yxC9bnMbEdp3x01OhQNnjb8IJYi38VlTE3mBXwcfvywuSw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "agent-base": "^7.1.2",
        "debug": "4"
      },
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/lilconfig": {
      "version": "3.1.5",
      "resolved": "https://registry.npmjs.org/lilconfig/-/lilconfig-3.1.5.tgz",
      "integrity": "sha512-aRAOI9Ia43ygL4o1EOmC/sc/0OFxrm7qcQngiIyWaqVnSnz932ybJ07zyCcgMNGSDP8Yxaf88Xj1zHEXmvQ4SA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=14"
      },
      "funding": {
        "url": "https://github.com/sponsors/antonk52"
      }
    },
    "node_modules/lodash": {
      "version": "4.18.1",
      "resolved": "https://registry.npmjs.org/lodash/-/lodash-4.18.1.tgz",
      "integrity": "sha512-dMInicTPVE8d1e5otfwmmjlxkZoUpiVLwyeTdUsi/Caj/gfzzblBcCE5sRHV/AsjuCmxWrte2TNGSYuCeCq+0Q==",
      "license": "MIT"
    },
    "node_modules/lucide-react": {
      "version": "0.468.0",
      "resolved": "https://registry.npmjs.org/lucide-react/-/lucide-react-0.468.0.tgz",
      "integrity": "sha512-6koYRhnM2N0GGZIdXzSeiNwguv1gt/FAjZOiPl76roBi3xKEXa4WmfpxgQwTTL4KipXjefrnf3oV4IsYhi4JFA==",
      "license": "ISC",
      "peerDependencies": {
        "react": "^16.5.1 || ^17.0.0 || ^18.0.0 || ^19.0.0-rc"
      }
    },
    "node_modules/magic-string": {
      "version": "0.30.21",
      "resolved": "https://registry.npmjs.org/magic-string/-/magic-string-0.30.21.tgz",
      "integrity": "sha512-vd2F4YUyEXKGcLHoq+TEyCjxueSeHnFxyyjNp80yg0XV4vUhnDer/lvvlqM/arB5bXQN5K2/3oinyCRyx8T2CQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.5.5"
      }
    },
    "node_modules/magic-string/node_modules/@jridgewell/sourcemap-codec": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@jridgewell/sourcemap-codec/-/sourcemap-codec-1.6.0.tgz",
      "integrity": "sha512-T7jf+5zgsZHwNJ4lvQ7/aezbyk0nNX+zJVWpmHA7VYsEx7a7qr5Rg5IbtJFqkgze5Y2sruq1RUY8Q837Od7iFw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/micromatch": {
      "version": "4.0.8",
      "resolved": "https://registry.npmjs.org/micromatch/-/micromatch-4.0.8.tgz",
      "integrity": "sha512-PXwfBhYu0hBCPw8Dn0E+WDYb7af3dSLVWKi3HGv84IdF4TyFoC0ysxFd0Goxw7nSv4T/PzEJQxsYsEiFCKo2BA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "braces": "^3.0.3",
        "picomatch": "^2.3.1"
      },
      "engines": {
        "node": ">=8.6"
      }
    },
    "node_modules/micromatch/node_modules/braces": {
      "version": "3.0.3",
      "resolved": "https://registry.npmjs.org/braces/-/braces-3.0.3.tgz",
      "integrity": "sha512-yQbXgO/OSZVD2IsiLlro+7Hf6Q18EJrKSEsdoMzKePKXct3gvD8oLcOQdIzGupr5Fj+EDe8gO/lxc1BzfMpxvA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fill-range": "^7.1.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/micromatch/node_modules/fill-range": {
      "version": "7.1.1",
      "resolved": "https://registry.npmjs.org/fill-range/-/fill-range-7.1.1.tgz",
      "integrity": "sha512-YsGpe3WHLK8ZYi4tWDg2Jy3ebRz2rXowDxnld4bkQB00cc/1Zw9AWnC0i9ztDJitivtQvaI9KaLyKrc+hBW0yg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "to-regex-range": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/micromatch/node_modules/is-number": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/is-number/-/is-number-7.0.0.tgz",
      "integrity": "sha512-41Cifkg6e8TylSpdtTpeLVMqvSBEVzTttHvERD741+pnZ8ANv0004MRL43QKPDlK9cGvNp6NZWZUBlbGXYxxng==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.12.0"
      }
    },
    "node_modules/micromatch/node_modules/picomatch": {
      "version": "2.3.2",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-2.3.2.tgz",
      "integrity": "sha512-V7+vQEJ06Z+c5tSye8S+nHUfI51xoXIXjHQ99cQtKUkQqqO1kO/KCJUfZXuB47h/YBlDhah2H3hdUGXn8ie0oA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/micromatch/node_modules/to-regex-range": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/to-regex-range/-/to-regex-range-5.0.1.tgz",
      "integrity": "sha512-65P7iz6X5yEr1cwcgvQxbbIw7Uk3gOy5dIdtZ4rDveLqhrdJP+Li/Hx6tyK0NEb+2GCyneCMJiGqrADCSNk8sQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-number": "^7.0.0"
      },
      "engines": {
        "node": ">=8.0"
      }
    },
    "node_modules/normalize-path": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/normalize-path/-/normalize-path-3.0.0.tgz",
      "integrity": "sha512-6eZs5Ls3WtCisHWp9S2GUy8dqkpGi4BVSz3GaqiE6ezub0512ESztXUwUB6C6IKbQkY2Pnb/mD4WYojCRwcwLA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/nwsapi": {
      "version": "2.2.28",
      "resolved": "https://registry.npmjs.org/nwsapi/-/nwsapi-2.2.28.tgz",
      "integrity": "sha512-IlVB7OS7qrOsVYlpnFIkETjMwT9jwvmocJmmM+GZU/PAB3uGi9Ezd7vcWhWBUnSc0ya4ppmQITOyP1ez9gg8cg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/object-hash": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/object-hash/-/object-hash-3.0.0.tgz",
      "integrity": "sha512-RSn9F68PjH9HqtltsSnqYC1XXoWe9Bju5+213R98cNGttag9q9yAOTzdbsqvIa7aNm5WffBZFpWYr2aWrklWAw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/parse5": {
      "version": "7.3.0",
      "resolved": "https://registry.npmjs.org/parse5/-/parse5-7.3.0.tgz",
      "integrity": "sha512-IInvU7fabl34qmi9gY8XOVxhYyMyuH2xUNpb2q8/Y+7552KlejkRvqvD19nMoUW/uQGGbqNpA6Tufu5FL5BZgw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "entities": "^6.0.0"
      },
      "funding": {
        "url": "https://github.com/inikulin/parse5?sponsor=1"
      }
    },
    "node_modules/parse5/node_modules/entities": {
      "version": "6.0.1",
      "resolved": "https://registry.npmjs.org/entities/-/entities-6.0.1.tgz",
      "integrity": "sha512-aN97NXWF6AWBTahfVOIrB/NShkzi5H7F9r1s9mD3cDj4Ko5f2qhhVoYMibXF7GlLveb/D2ioWay8lxI97Ven3g==",
      "dev": true,
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">=0.12"
      },
      "funding": {
        "url": "https://github.com/fb55/entities?sponsor=1"
      }
    },
    "node_modules/pathe": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/pathe/-/pathe-1.1.2.tgz",
      "integrity": "sha512-whLdWMYL2TwI08hn8/ZqAbrVemu0LNaNNJZX73O6qaIdCTfXutsLhMkjdENX0qhsQ9uIimo4/aQOmXkoon2nDQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/picocolors": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/picocolors/-/picocolors-1.1.1.tgz",
      "integrity": "sha512-xceH2snhtb5M9liqDsmEw56le376mTZkEX/jEb/RxNFyegNul7eNslCXP9FDj/Lcu0X8KEyMceP2ntpaHrDEVA==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/postcss": {
      "version": "8.5.33",
      "resolved": "https://registry.npmjs.org/postcss/-/postcss-8.5.33.tgz",
      "integrity": "sha512-RVHEU9/Pp1Fnjr/MpAJsZoADukCKhfIi15OunEYiGktIkYLkPVvC1sioWolGDS7XByMTx9m/IGbro0Js13zhnQ==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "tidelift",
          "url": "https://tidelift.com/funding/github/npm/postcss"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "nanoid": "^3.3.20",
        "picocolors": "^1.1.1",
        "source-map-js": "^1.2.2"
      },
      "engines": {
        "node": "^10 || ^12 || >=14"
      }
    },
    "node_modules/postcss-import": {
      "version": "15.1.0",
      "resolved": "https://registry.npmjs.org/postcss-import/-/postcss-import-15.1.0.tgz",
      "integrity": "sha512-hpr+J05B2FVYUAXHeK1YyI267J/dDDhMU6B6civm8hSY1jYJnBXxzKDKDswzJmtLHryrjhnDjqqp/49t8FALew==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "postcss-value-parser": "^4.0.0",
        "read-cache": "^1.0.0",
        "resolve": "^1.1.7"
      },
      "engines": {
        "node": ">=14.0.0"
      },
      "peerDependencies": {
        "postcss": "^8.0.0"
      }
    },
    "node_modules/postcss-import/node_modules/read-cache": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/read-cache/-/read-cache-1.0.2.tgz",
      "integrity": "sha512-/peqiBB/n07gQGLsWaHho3WfvUyRscw0gYTsEFMhrIe/nWLkYaf5SbKYjGYqtRV3aPwykJgF2VEMo1ac4bnsGA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/postcss-js": {
      "version": "4.1.0",
      "resolved": "https://registry.npmjs.org/postcss-js/-/postcss-js-4.1.0.tgz",
      "integrity": "sha512-oIAOTqgIo7q2EOwbhb8UalYePMvYoIeRY2YKntdpFQXNosSu3vLrniGgmH9OKs/qAkfoj5oB3le/7mINW1LCfw==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "camelcase-css": "^2.0.1"
      },
      "engines": {
        "node": "^12 || ^14 || >= 16"
      },
      "peerDependencies": {
        "postcss": "^8.4.21"
      }
    },
    "node_modules/postcss-js/node_modules/camelcase-css": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/camelcase-css/-/camelcase-css-2.0.1.tgz",
      "integrity": "sha512-QOSvevhslijgYwRx6Rv7zKdMF8lbRmx+uQGx2+vDc+KI/eBnsy9kit5aj23AgGu3pa4t9AgwbnXWqS+iOY+2aA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/postcss-load-config": {
      "version": "6.0.1",
      "resolved": "https://registry.npmjs.org/postcss-load-config/-/postcss-load-config-6.0.1.tgz",
      "integrity": "sha512-oPtTM4oerL+UXmx+93ytZVN82RrlY/wPUV8IeDxFrzIjXOLF1pN+EmKPLbubvKHT2HC20xXsCAH2Z+CKV6Oz/g==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "lilconfig": "^3.1.1"
      },
      "engines": {
        "node": ">= 18"
      },
      "peerDependencies": {
        "jiti": ">=1.21.0",
        "postcss": ">=8.0.9",
        "tsx": "^4.8.1",
        "yaml": "^2.4.2"
      },
      "peerDependenciesMeta": {
        "jiti": {
          "optional": true
        },
        "postcss": {
          "optional": true
        },
        "tsx": {
          "optional": true
        },
        "yaml": {
          "optional": true
        }
      }
    },
    "node_modules/postcss-nested": {
      "version": "6.2.0",
      "resolved": "https://registry.npmjs.org/postcss-nested/-/postcss-nested-6.2.0.tgz",
      "integrity": "sha512-HQbt28KulC5AJzG+cZtj9kvKB93CFCdLvog1WFLf1D+xmMvPGlBstkpTEZfK5+AN9hfJocyBFCNiqyS48bpgzQ==",
      "dev": true,
      "funding": [
        {
          "type": "opencollective",
          "url": "https://opencollective.com/postcss/"
        },
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "dependencies": {
        "postcss-selector-parser": "^6.1.1"
      },
      "engines": {
        "node": ">=12.0"
      },
      "peerDependencies": {
        "postcss": "^8.2.14"
      }
    },
    "node_modules/postcss-selector-parser": {
      "version": "6.1.6",
      "resolved": "https://registry.npmjs.org/postcss-selector-parser/-/postcss-selector-parser-6.1.6.tgz",
      "integrity": "sha512-BK87/Qgti3DIcgS2PaCVoteFIkjIFvCJBizZDIVSjdlFNg4Jv+SRqbN2JONb/qQUH4ZFqfXYF+izg15W2HVRvA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "util-deprecate": "^1.0.2"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/postcss-selector-parser/node_modules/util-deprecate": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/util-deprecate/-/util-deprecate-1.0.2.tgz",
      "integrity": "sha512-EPD5q1uXyFxJpCrLnCc1nHnq3gOa6DZBocAIiI2TaSCA7VCJ1UJDMagCzIkXNsUYfD1daK//LTEQ8xiIbrHtcw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/postcss-value-parser": {
      "version": "4.2.0",
      "resolved": "https://registry.npmjs.org/postcss-value-parser/-/postcss-value-parser-4.2.0.tgz",
      "integrity": "sha512-1NNCs6uurfkVbeXG4S8JFT9t19m45ICnif8zWLd5oPSZ50QnwMfK+H3jv408d4jw/7Bttv5axS5IiHoLaVNHeQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/postcss/node_modules/nanoid": {
      "version": "3.3.20",
      "resolved": "https://registry.npmjs.org/nanoid/-/nanoid-3.3.20.tgz",
      "integrity": "sha512-uKdg2G3GNCKQn9byYOpxbGqrT2fGO5KRt5J/8b3pok8rT6qxGWF6hxMyJiEYtAf+FVyYuD9hRaDqX5uPFYJ4ZQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/ai"
        }
      ],
      "license": "MIT",
      "bin": {
        "nanoid": "bin/nanoid.cjs"
      },
      "engines": {
        "node": "^10 || ^12 || ^13.7 || ^14 || >=15.0.1"
      }
    },
    "node_modules/postcss/node_modules/source-map-js": {
      "version": "1.2.2",
      "resolved": "https://registry.npmjs.org/source-map-js/-/source-map-js-1.2.2.tgz",
      "integrity": "sha512-KGj/8Y43x35aZVDtt+J4mK1hoLGHULMYfSkODJNQjNDC3oW1PqPoxMwo0pLUsWM/UEGzON/NxeHywEfNXNP3Vw==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/proxy-from-env": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/proxy-from-env/-/proxy-from-env-2.1.0.tgz",
      "integrity": "sha512-cJ+oHTW1VAEa8cJslgmUZrc+sjRKgAKl3Zyse6+PV38hZe/V6Z14TbCuXcan9F9ghlz4QrFr2c92TNF82UkYHA==",
      "license": "MIT",
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/react": {
      "version": "18.3.1",
      "resolved": "https://registry.npmjs.org/react/-/react-18.3.1.tgz",
      "integrity": "sha512-wS+hAgJShR0KhEvPJArfuPVN1+Hz1t0Y6n5jLrGQbkb4urgPE/0Rve+1kMB1v/oWgHgm4WIcV+i7F2pTVj+2iQ==",
      "license": "MIT",
      "dependencies": {
        "loose-envify": "^1.1.0"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-dom": {
      "version": "18.3.1",
      "resolved": "https://registry.npmjs.org/react-dom/-/react-dom-18.3.1.tgz",
      "integrity": "sha512-5m4nQKp+rZRb09LNH59GM4BxTh9251/ylbKIbpe7TpGxfJ+9kv6BLkLBXIjjspbgbnIBNqlI23tRnTWT0snUIw==",
      "license": "MIT",
      "dependencies": {
        "loose-envify": "^1.1.0",
        "scheduler": "^0.23.2"
      },
      "peerDependencies": {
        "react": "^18.3.1"
      }
    },
    "node_modules/react-dom/node_modules/js-tokens": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/js-tokens/-/js-tokens-4.0.0.tgz",
      "integrity": "sha512-RdJUflcE3cUzKiMqQgsCu06FPu9UdIJO0beYbPhHN4k6apgJtifcoCtT9bcxOpYBtpD2kCM6Sbzg4CausW/PKQ==",
      "license": "MIT"
    },
    "node_modules/react-dom/node_modules/loose-envify": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/loose-envify/-/loose-envify-1.4.0.tgz",
      "integrity": "sha512-lyuxPGr/Wfhrlem2CL/UcnUc1zcqKAImBDzukY7Y5F/yQiNdko6+fRLevlw1HgMySw7f611UIY408EtxRSoK3Q==",
      "license": "MIT",
      "dependencies": {
        "js-tokens": "^3.0.0 || ^4.0.0"
      },
      "bin": {
        "loose-envify": "cli.js"
      }
    },
    "node_modules/react-dom/node_modules/scheduler": {
      "version": "0.23.2",
      "resolved": "https://registry.npmjs.org/scheduler/-/scheduler-0.23.2.tgz",
      "integrity": "sha512-UOShsPwz7NrMUqhR6t0hWjFduvOzbtv7toDH1/hIrfRNIDBnnBWd0CwJTGvTpngVlmwGCdP9/Zl/tVrDqcuYzQ==",
      "license": "MIT",
      "dependencies": {
        "loose-envify": "^1.1.0"
      }
    },
    "node_modules/react-refresh": {
      "version": "0.17.0",
      "resolved": "https://registry.npmjs.org/react-refresh/-/react-refresh-0.17.0.tgz",
      "integrity": "sha512-z6F7K9bV85EfseRCp2bzrpyQ0Gkw1uLoCel9XBVWPg/TjRj94SkJzUTGfOa4bs7iJvBWtQG0Wq7wnI0syw3EBQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-router": {
      "version": "6.30.6",
      "resolved": "https://registry.npmjs.org/react-router/-/react-router-6.30.6.tgz",
      "integrity": "sha512-5HfK7k5im7LTOB0EqCQmfvy4C13G92Ssj1VTmouTK3AJvyjKTnFuCV0vcMAD/JS+JC4DvDIBRrlAeJIFjh5VWg==",
      "license": "MIT",
      "dependencies": {
        "@remix-run/router": "1.23.4"
      },
      "engines": {
        "node": ">=14.0.0"
      },
      "peerDependencies": {
        "react": ">=16.8"
      }
    },
    "node_modules/react-router-dom": {
      "version": "6.30.6",
      "resolved": "https://registry.npmjs.org/react-router-dom/-/react-router-dom-6.30.6.tgz",
      "integrity": "sha512-0RHKZz7wwffvkU+2MFVT2NnjK44ssLEV+m0CAJaS2Ksmorrwj7WxH00jO0SOCW26/tINUnJHToXblDs33I38YQ==",
      "license": "MIT",
      "dependencies": {
        "@remix-run/router": "1.23.4",
        "react-router": "6.30.6"
      },
      "engines": {
        "node": ">=14.0.0"
      },
      "peerDependencies": {
        "react": ">=16.8",
        "react-dom": ">=16.8"
      }
    },
    "node_modules/react-smooth": {
      "version": "4.0.4",
      "resolved": "https://registry.npmjs.org/react-smooth/-/react-smooth-4.0.4.tgz",
      "integrity": "sha512-gnGKTpYwqL0Iii09gHobNolvX4Kiq4PKx6eWBCYYix+8cdw+cGo3do906l1NBPKkSWx1DghC1dlWG9L2uGd61Q==",
      "license": "MIT",
      "dependencies": {
        "fast-equals": "^5.0.1",
        "prop-types": "^15.8.1",
        "react-transition-group": "^4.4.5"
      },
      "peerDependencies": {
        "react": "^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0",
        "react-dom": "^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0"
      }
    },
    "node_modules/react-smooth/node_modules/csstype": {
      "version": "3.2.3",
      "resolved": "https://registry.npmjs.org/csstype/-/csstype-3.2.3.tgz",
      "integrity": "sha512-z1HGKcYy2xA8AGQfwrn0PAy+PB7X/GSj3UVJW9qKyn43xWa+gl5nXmU4qqLMRzWVLFC8KusUX8T/0kCiOYpAIQ==",
      "license": "MIT"
    },
    "node_modules/react-smooth/node_modules/dom-helpers": {
      "version": "5.2.1",
      "resolved": "https://registry.npmjs.org/dom-helpers/-/dom-helpers-5.2.1.tgz",
      "integrity": "sha512-nRCa7CK3VTrM2NmGkIy4cbK7IZlgBE/PYMn55rrXefr5xXDP0LdtfPnblFDoVdcAfslJ7or6iqAUnx0CCGIWQA==",
      "license": "MIT",
      "dependencies": {
        "@babel/runtime": "^7.8.7",
        "csstype": "^3.0.2"
      }
    },
    "node_modules/react-smooth/node_modules/fast-equals": {
      "version": "5.4.5",
      "resolved": "https://registry.npmjs.org/fast-equals/-/fast-equals-5.4.5.tgz",
      "integrity": "sha512-yKEpcFuRPu/pTQL2VB8YKE2yFldrLlIsoWtJeBnAdqEhvu21OgkFT0C8njf/xYc2LSZGEr3K9JGjthHJxnVLvQ==",
      "license": "MIT",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/react-smooth/node_modules/js-tokens": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/js-tokens/-/js-tokens-4.0.0.tgz",
      "integrity": "sha512-RdJUflcE3cUzKiMqQgsCu06FPu9UdIJO0beYbPhHN4k6apgJtifcoCtT9bcxOpYBtpD2kCM6Sbzg4CausW/PKQ==",
      "license": "MIT"
    },
    "node_modules/react-smooth/node_modules/loose-envify": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/loose-envify/-/loose-envify-1.4.0.tgz",
      "integrity": "sha512-lyuxPGr/Wfhrlem2CL/UcnUc1zcqKAImBDzukY7Y5F/yQiNdko6+fRLevlw1HgMySw7f611UIY408EtxRSoK3Q==",
      "license": "MIT",
      "dependencies": {
        "js-tokens": "^3.0.0 || ^4.0.0"
      },
      "bin": {
        "loose-envify": "cli.js"
      }
    },
    "node_modules/react-smooth/node_modules/object-assign": {
      "version": "4.1.1",
      "resolved": "https://registry.npmjs.org/object-assign/-/object-assign-4.1.1.tgz",
      "integrity": "sha512-rJgTQnkUnH1sFw8yT6VSU3zD3sWmu6sZhIseY8VX+GRu3P6F7Fu+JNDoXfklElbLJSnc3FUQHVe4cU5hj+BcUg==",
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/react-smooth/node_modules/prop-types": {
      "version": "15.8.1",
      "resolved": "https://registry.npmjs.org/prop-types/-/prop-types-15.8.1.tgz",
      "integrity": "sha512-oj87CgZICdulUohogVAR7AjlC0327U4el4L6eAvOqCeudMDVU0NThNaV+b9Df4dXgSP1gXMTnPdhfe/2qDH5cg==",
      "license": "MIT",
      "dependencies": {
        "loose-envify": "^1.4.0",
        "object-assign": "^4.1.1",
        "react-is": "^16.13.1"
      }
    },
    "node_modules/react-smooth/node_modules/react-is": {
      "version": "16.13.1",
      "resolved": "https://registry.npmjs.org/react-is/-/react-is-16.13.1.tgz",
      "integrity": "sha512-24e6ynE2H+OKt4kqsOvNd8kBpV65zoxbA4BVsEOB3ARVWQki/DHzaUoC5KuON/BiccDaCCTZBuOcfZs70kR8bQ==",
      "license": "MIT"
    },
    "node_modules/react-smooth/node_modules/react-transition-group": {
      "version": "4.4.5",
      "resolved": "https://registry.npmjs.org/react-transition-group/-/react-transition-group-4.4.5.tgz",
      "integrity": "sha512-pZcd1MCJoiKiBR2NRxeCRg13uCXbydPnmB4EOeRrY7480qNWO8IIgQG6zlDkm6uRMsURXPuKq0GWtiM59a5Q6g==",
      "license": "BSD-3-Clause",
      "dependencies": {
        "@babel/runtime": "^7.5.5",
        "dom-helpers": "^5.0.1",
        "loose-envify": "^1.4.0",
        "prop-types": "^15.6.2"
      },
      "peerDependencies": {
        "react": ">=16.6.0",
        "react-dom": ">=16.6.0"
      }
    },
    "node_modules/react/node_modules/js-tokens": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/js-tokens/-/js-tokens-4.0.0.tgz",
      "integrity": "sha512-RdJUflcE3cUzKiMqQgsCu06FPu9UdIJO0beYbPhHN4k6apgJtifcoCtT9bcxOpYBtpD2kCM6Sbzg4CausW/PKQ==",
      "license": "MIT"
    },
    "node_modules/react/node_modules/loose-envify": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/loose-envify/-/loose-envify-1.4.0.tgz",
      "integrity": "sha512-lyuxPGr/Wfhrlem2CL/UcnUc1zcqKAImBDzukY7Y5F/yQiNdko6+fRLevlw1HgMySw7f611UIY408EtxRSoK3Q==",
      "license": "MIT",
      "dependencies": {
        "js-tokens": "^3.0.0 || ^4.0.0"
      },
      "bin": {
        "loose-envify": "cli.js"
      }
    },
    "node_modules/recharts": {
      "version": "2.15.4",
      "resolved": "https://registry.npmjs.org/recharts/-/recharts-2.15.4.tgz",
      "integrity": "sha512-UT/q6fwS3c1dHbXv2uFgYJ9BMFHu3fwnd7AYZaEQhXuYQ4hgsxLvsUXzGdKeZrW5xopzDCvuA2N41WJ88I7zIw==",
      "deprecated": "1.x and 2.x branches are no longer active. Bump to Recharts v3 to receive latest features and bugfixes. See https://github.com/recharts/recharts/wiki/3.0-migration-guide",
      "license": "MIT",
      "dependencies": {
        "clsx": "^2.0.0",
        "eventemitter3": "^4.0.1",
        "lodash": "^4.17.21",
        "react-is": "^18.3.1",
        "react-smooth": "^4.0.4",
        "recharts-scale": "^0.4.4",
        "tiny-invariant": "^1.3.1",
        "victory-vendor": "^36.6.8"
      },
      "engines": {
        "node": ">=14"
      },
      "peerDependencies": {
        "react": "^16.0.0 || ^17.0.0 || ^18.0.0 || ^19.0.0",
        "react-dom": "^16.0.0 || ^17.0.0 || ^18.0.0 || ^19.0.0"
      }
    },
    "node_modules/recharts-scale": {
      "version": "0.4.5",
      "resolved": "https://registry.npmjs.org/recharts-scale/-/recharts-scale-0.4.5.tgz",
      "integrity": "sha512-kivNFO+0OcUNu7jQquLXAxz1FIwZj8nrj+YkOKc5694NbjCvcT6aSZiIzNzd2Kul4o4rTto8QVR9lMNtxD4G1w==",
      "license": "MIT",
      "dependencies": {
        "decimal.js-light": "^2.4.1"
      }
    },
    "node_modules/recharts-scale/node_modules/decimal.js-light": {
      "version": "2.5.1",
      "resolved": "https://registry.npmjs.org/decimal.js-light/-/decimal.js-light-2.5.1.tgz",
      "integrity": "sha512-qIMFpTMZmny+MMIitAB6D7iVPEorVw6YQRWkvarTkT4tBeSLLiHzcwj6q0MmYSFCiVpiqPJTJEYIrpcPzVEIvg==",
      "license": "MIT"
    },
    "node_modules/recharts/node_modules/react-is": {
      "version": "18.3.1",
      "resolved": "https://registry.npmjs.org/react-is/-/react-is-18.3.1.tgz",
      "integrity": "sha512-/LLMVyas0ljjAtoYiPqYiL8VWXzUUdThrmU5+n20DZv+a+ClRoevUzw5JxU+Ieh5/c87ytoTBV9G1FiKfNJdmg==",
      "license": "MIT"
    },
    "node_modules/redent": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/redent/-/redent-3.0.0.tgz",
      "integrity": "sha512-6tDA8g98We0zd0GvVeMT9arEOnTw9qM03L9cJXaCjrip1OO764RDBLBfrB4cwzNGDj5OA5ioymC9GkizgWJDUg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "indent-string": "^4.0.0",
        "strip-indent": "^3.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/redent/node_modules/indent-string": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/indent-string/-/indent-string-4.0.0.tgz",
      "integrity": "sha512-EdDDZu4A2OyIK7Lr/2zG+w5jmbuk1DVBnEwREQvBzspBJkCEbRa8GxU1lghYcaGJCnRWibjDXlq779X1/y5xwg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/redent/node_modules/min-indent": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/min-indent/-/min-indent-1.0.1.tgz",
      "integrity": "sha512-I9jwMn07Sy/IwOj3zVkVik2JTvgpaykDZEigL6Rx6N9LbMywwUSMtxET+7lVoDLLd3O3IXwJwvuuns8UB/HeAg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/redent/node_modules/strip-indent": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/strip-indent/-/strip-indent-3.0.0.tgz",
      "integrity": "sha512-laJTa3Jb+VQpaC6DseHhF7dXVqHTfJPCRDaEbid/drOhgitgYku/letMUqOXFoWV0zIIUbjpdH2t+tYj4bQMRQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "min-indent": "^1.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/resolve": {
      "version": "1.22.14",
      "resolved": "https://registry.npmjs.org/resolve/-/resolve-1.22.14.tgz",
      "integrity": "sha512-1ZjYvR9sbkiwC5+9QHetqW5HmA2pHRMaoupD01t2HlYnV/vydC2zPwLixhsMieSWVZt0JJRg5LVIk0Ow1D/TrA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "is-core-module": "^2.18.0",
        "path-parse": "^1.0.7",
        "supports-preserve-symlinks-flag": "^1.0.0"
      },
      "bin": {
        "resolve": "bin/resolve"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/resolve/node_modules/es-errors": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/es-errors/-/es-errors-1.3.0.tgz",
      "integrity": "sha512-Zf5H2Kxt2xjTvbJvP2ZWLEICxA6j+hAmMzIlypy4xcBg1vKVnx89Wy0GbS+kf5cwCVFFzdCFh2XSCFNULS6csw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/resolve/node_modules/function-bind": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/function-bind/-/function-bind-1.1.2.tgz",
      "integrity": "sha512-7XHNxH7qX9xG5mIwxkhumTox/MIRNcOgDrxWsMt2pAr23WHp6MrRlN7FBSFpCpr+oVO0F744iUgR82nJMfG2SA==",
      "dev": true,
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/resolve/node_modules/hasown": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/hasown/-/hasown-2.0.4.tgz",
      "integrity": "sha512-T2UbfbBEF32wiepXIsMlTW9+dDYC6wMh/t/vYA4tuOMKqWz/n3vr1NFSxQiyP+zk2mXsoMA/i/7qV6LKut1t1A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/resolve/node_modules/is-core-module": {
      "version": "2.18.0",
      "resolved": "https://registry.npmjs.org/is-core-module/-/is-core-module-2.18.0.tgz",
      "integrity": "sha512-qyax9fgaKOEC4qK8WZn7Q4IcoZC9RC1O1fFxRcRTq/oMMkWT/uXpqpXa12kzWR409zAt1drYN9N9BO26UmBCmw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "hasown": "^2.0.4"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/resolve/node_modules/path-parse": {
      "version": "1.0.7",
      "resolved": "https://registry.npmjs.org/path-parse/-/path-parse-1.0.7.tgz",
      "integrity": "sha512-LDJzPVEEEPR+y48z93A0Ed0yXb8pAByGWo/k5YYdYgpY2/2EsOsksJrq7lOHxryrVOn1ejG6oAp8ahvOIQD8sw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/resolve/node_modules/supports-preserve-symlinks-flag": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/supports-preserve-symlinks-flag/-/supports-preserve-symlinks-flag-1.0.0.tgz",
      "integrity": "sha512-ot0WnXS9fgdkgIcePe6RHNk1WA8+muPa6cSjeR3V8K27q9BB1rTE3R1p7Hv0z1ZyAc8s6Vvv8DIyWf681MAt0w==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/rrweb-cssom": {
      "version": "0.7.1",
      "resolved": "https://registry.npmjs.org/rrweb-cssom/-/rrweb-cssom-0.7.1.tgz",
      "integrity": "sha512-TrEMa7JGdVm0UThDJSx7ddw5nVm3UJS9o9CCIZ72B1vSyEZoziDqBYP3XIoi/12lKrJR8rE3jeFHMok2F/Mnsg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/saxes": {
      "version": "6.0.0",
      "resolved": "https://registry.npmjs.org/saxes/-/saxes-6.0.0.tgz",
      "integrity": "sha512-xAg7SOnEhrm5zI3puOOKyy1OMcMlIJZYNJY7xLBwSze0UjhPLnWfj2GF2EpT0jmzaJKIWKHLsaSSajf35bcYnA==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "xmlchars": "^2.2.0"
      },
      "engines": {
        "node": ">=v12.22.7"
      }
    },
    "node_modules/saxes/node_modules/xmlchars": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/xmlchars/-/xmlchars-2.2.0.tgz",
      "integrity": "sha512-JZnDKK8B0RCDw84FNdDAIpZK+JuJw+s7Lz8nksI7SIuU3UXJJslUthsi+uWBUYOwPFwW7W7PRLRfUKpxjtjFCw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/std-env": {
      "version": "3.10.0",
      "resolved": "https://registry.npmjs.org/std-env/-/std-env-3.10.0.tgz",
      "integrity": "sha512-5GS12FdOZNliM5mAOxFRg7Ir0pWz8MdpYm6AY6VPkGpbA7ZzmbzNcBJQ0GPvvyWgcY7QAhCgf9Uy89I03faLkg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/sucrase": {
      "version": "3.35.1",
      "resolved": "https://registry.npmjs.org/sucrase/-/sucrase-3.35.1.tgz",
      "integrity": "sha512-DhuTmvZWux4H1UOnWMB3sk0sbaCVOoQZjv8u1rDoTV0HTdGem9hkAZtl4JZy8P2z4Bg0nT+YMeOFyVr4zcG5Tw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/gen-mapping": "^0.3.2",
        "commander": "^4.0.0",
        "lines-and-columns": "^1.1.6",
        "mz": "^2.7.0",
        "pirates": "^4.0.1",
        "tinyglobby": "^0.2.11",
        "ts-interface-checker": "^0.1.9"
      },
      "bin": {
        "sucrase": "bin/sucrase",
        "sucrase-node": "bin/sucrase-node"
      },
      "engines": {
        "node": ">=16 || 14 >=14.17"
      }
    },
    "node_modules/sucrase/node_modules/@jridgewell/gen-mapping": {
      "version": "0.3.13",
      "resolved": "https://registry.npmjs.org/@jridgewell/gen-mapping/-/gen-mapping-0.3.13.tgz",
      "integrity": "sha512-2kkt/7niJ6MgEPxF0bYdQ6etZaA+fQvDcLKckhy1yIQOzaoKjBBjSj63/aLVjYE3qhRt5dvM+uUyfCg6UKCBbA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/sourcemap-codec": "^1.5.0",
        "@jridgewell/trace-mapping": "^0.3.24"
      }
    },
    "node_modules/sucrase/node_modules/@jridgewell/resolve-uri": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/@jridgewell/resolve-uri/-/resolve-uri-3.1.3.tgz",
      "integrity": "sha512-lhTtjtoEArWBjismtfS761S9Hlyn+nIZqOZVYoZ1Xn82PMNMVnk+jj/NhC4fAXGTs7ydONcJiR5vyQBTMDu27g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6.0.0"
      }
    },
    "node_modules/sucrase/node_modules/@jridgewell/sourcemap-codec": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/@jridgewell/sourcemap-codec/-/sourcemap-codec-1.6.0.tgz",
      "integrity": "sha512-T7jf+5zgsZHwNJ4lvQ7/aezbyk0nNX+zJVWpmHA7VYsEx7a7qr5Rg5IbtJFqkgze5Y2sruq1RUY8Q837Od7iFw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/sucrase/node_modules/@jridgewell/trace-mapping": {
      "version": "0.3.31",
      "resolved": "https://registry.npmjs.org/@jridgewell/trace-mapping/-/trace-mapping-0.3.31.tgz",
      "integrity": "sha512-zzNR+SdQSDJzc8joaeP8QQoCQr8NuYx2dIIytl1QeBEZHJ9uW6hebsrYgbz8hJwUQao3TWCMtmfV8Nu1twOLAw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@jridgewell/resolve-uri": "^3.1.0",
        "@jridgewell/sourcemap-codec": "^1.4.14"
      }
    },
    "node_modules/sucrase/node_modules/any-promise": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/any-promise/-/any-promise-1.3.0.tgz",
      "integrity": "sha512-7UvmKalWRt1wgjL1RrGxoSJW/0QZFIegpeGvZG9kjp8vrRu55XTHbwnqq2GpXm9uLbcuhxm3IqX9OB4MZR1b2A==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/sucrase/node_modules/commander": {
      "version": "4.1.1",
      "resolved": "https://registry.npmjs.org/commander/-/commander-4.1.1.tgz",
      "integrity": "sha512-NOKm8xhkzAjzFx8B2v5OAHT+u5pRQc2UCa2Vq9jYL/31o2wi9mxBA7LIFs3sV5VSC49z6pEhfbMULvShKj26WA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/sucrase/node_modules/fdir": {
      "version": "6.5.0",
      "resolved": "https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz",
      "integrity": "sha512-tIbYtZbucOs0BRGqPJkshJUYdL+SDH7dVM8gjy+ERp3WAUjLEFJE+02kanyHtwjWOnwrKYBiwAmM0p4kLJAnXg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12.0.0"
      },
      "peerDependencies": {
        "picomatch": "^3 || ^4"
      },
      "peerDependenciesMeta": {
        "picomatch": {
          "optional": true
        }
      }
    },
    "node_modules/sucrase/node_modules/lines-and-columns": {
      "version": "1.2.4",
      "resolved": "https://registry.npmjs.org/lines-and-columns/-/lines-and-columns-1.2.4.tgz",
      "integrity": "sha512-7ylylesZQ/PV29jhEDl3Ufjo6ZX7gCqJr5F7PKrqc93v7fzSymt1BpwEU8nAUXs8qzzvqhbjhK5QZg6Mt/HkBg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/sucrase/node_modules/mz": {
      "version": "2.7.0",
      "resolved": "https://registry.npmjs.org/mz/-/mz-2.7.0.tgz",
      "integrity": "sha512-z81GNO7nnYMEhrGh9LeymoE4+Yr0Wn5McHIZMK5cfQCl+NDX08sCZgUc9/6MHni9IWuFLm1Z3HTCXu2z9fN62Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "any-promise": "^1.0.0",
        "object-assign": "^4.0.1",
        "thenify-all": "^1.0.0"
      }
    },
    "node_modules/sucrase/node_modules/object-assign": {
      "version": "4.1.1",
      "resolved": "https://registry.npmjs.org/object-assign/-/object-assign-4.1.1.tgz",
      "integrity": "sha512-rJgTQnkUnH1sFw8yT6VSU3zD3sWmu6sZhIseY8VX+GRu3P6F7Fu+JNDoXfklElbLJSnc3FUQHVe4cU5hj+BcUg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/sucrase/node_modules/picomatch": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-4.0.7.tgz",
      "integrity": "sha512-qcJu88Q2IWqJsDD529JKMdwGm/dvInW4HvQnRwiH9JtihJvzGOscDtHE3x1pBKeUOTysQ8kVmLnJ2kJu7yhcGA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=12"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/sucrase/node_modules/pirates": {
      "version": "4.0.7",
      "resolved": "https://registry.npmjs.org/pirates/-/pirates-4.0.7.tgz",
      "integrity": "sha512-TfySrs/5nm8fQJDcBDuUng3VOUKsd7S+zqvbOTiGXHfxX4wK31ard+hoNuvkicM/2YFzlpDgABOevKSsB4G/FA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/sucrase/node_modules/thenify": {
      "version": "3.3.1",
      "resolved": "https://registry.npmjs.org/thenify/-/thenify-3.3.1.tgz",
      "integrity": "sha512-RVZSIV5IG10Hk3enotrhvz0T9em6cyHBLkH/YAZuKqd8hRkKhSfCGIcP2KUY0EPxndzANBmNllzWPwak+bheSw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "any-promise": "^1.0.0"
      }
    },
    "node_modules/sucrase/node_modules/thenify-all": {
      "version": "1.6.0",
      "resolved": "https://registry.npmjs.org/thenify-all/-/thenify-all-1.6.0.tgz",
      "integrity": "sha512-RNxQH/qI8/t3thXJDwcstUO4zeqo64+Uy/+sNVRBx4Xn2OX+OZ9oP+iJnNFqplFra2ZUVeKCSa2oVWi3T4uVmA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "thenify": ">= 3.1.0 < 4"
      },
      "engines": {
        "node": ">=0.8"
      }
    },
    "node_modules/sucrase/node_modules/tinyglobby": {
      "version": "0.2.17",
      "resolved": "https://registry.npmjs.org/tinyglobby/-/tinyglobby-0.2.17.tgz",
      "integrity": "sha512-wXR/dYpcqKmfWpEdZjiKJOwCNFndD0DMnrW/cYjVGttEkBfVgcLFHoNrlj47mjOVic9yyNu65alsgF4NQyTa2g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fdir": "^6.5.0",
        "picomatch": "^4.0.4"
      },
      "engines": {
        "node": ">=12.0.0"
      },
      "funding": {
        "url": "https://github.com/sponsors/SuperchupuDev"
      }
    },
    "node_modules/sucrase/node_modules/ts-interface-checker": {
      "version": "0.1.13",
      "resolved": "https://registry.npmjs.org/ts-interface-checker/-/ts-interface-checker-0.1.13.tgz",
      "integrity": "sha512-Y/arvbn+rrz3JCKl9C4kVNfTfSm2/mEp5FSz5EsZSANGPSlQrpRI5M4PKF+mJnE52jOO90PnPSc3Ur3bTQw0gA==",
      "dev": true,
      "license": "Apache-2.0"
    },
    "node_modules/symbol-tree": {
      "version": "3.2.4",
      "resolved": "https://registry.npmjs.org/symbol-tree/-/symbol-tree-3.2.4.tgz",
      "integrity": "sha512-9QNk5KwDF+Bvz+PyObkmSYjI5ksVUYtjW7AU22r2NKcfLJcXp96hkDWU3+XndOsUb+AQ9QhfzfCT2O+CNWT5Tw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/tailwindcss": {
      "version": "3.4.19",
      "resolved": "https://registry.npmjs.org/tailwindcss/-/tailwindcss-3.4.19.tgz",
      "integrity": "sha512-3ofp+LL8E+pK/JuPLPggVAIaEuhvIz4qNcf3nA1Xn2o/7fb7s/TYpHhwGDv1ZU3PkBluUVaF8PyCHcm48cKLWQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@alloc/quick-lru": "^5.2.0",
        "arg": "^5.0.2",
        "chokidar": "^3.6.0",
        "didyoumean": "^1.2.2",
        "dlv": "^1.1.3",
        "fast-glob": "^3.3.2",
        "glob-parent": "^6.0.2",
        "is-glob": "^4.0.3",
        "jiti": "^1.21.7",
        "lilconfig": "^3.1.3",
        "micromatch": "^4.0.8",
        "normalize-path": "^3.0.0",
        "object-hash": "^3.0.0",
        "picocolors": "^1.1.1",
        "postcss": "^8.4.47",
        "postcss-import": "^15.1.0",
        "postcss-js": "^4.0.1",
        "postcss-load-config": "^4.0.2 || ^5.0 || ^6.0",
        "postcss-nested": "^6.2.0",
        "postcss-selector-parser": "^6.1.2",
        "resolve": "^1.22.8",
        "sucrase": "^3.35.0"
      },
      "bin": {
        "tailwind": "lib/cli.js",
        "tailwindcss": "lib/cli.js"
      },
      "engines": {
        "node": ">=14.0.0"
      }
    },
    "node_modules/tiny-invariant": {
      "version": "1.3.3",
      "resolved": "https://registry.npmjs.org/tiny-invariant/-/tiny-invariant-1.3.3.tgz",
      "integrity": "sha512-+FbBPE1o9QAYvviau/qC5SE3caw21q3xkvWKBtja5vgqOWIHHJ3ioaq1VPfn/Szqctz2bU/oYeKd9/z5BL+PVg==",
      "license": "MIT"
    },
    "node_modules/tinybench": {
      "version": "2.9.0",
      "resolved": "https://registry.npmjs.org/tinybench/-/tinybench-2.9.0.tgz",
      "integrity": "sha512-0+DUvqWMValLmha6lr4kD8iAMK1HzV0/aKnCtWb9v9641TnP/MFb7Pc2bxoxQjTXAErryXVgUOfv2YqNllqGeg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/tinyexec": {
      "version": "0.3.2",
      "resolved": "https://registry.npmjs.org/tinyexec/-/tinyexec-0.3.2.tgz",
      "integrity": "sha512-KQQR9yN7R5+OSwaK0XQoj22pwHoTlgYqmUscPYoknOoWCWfj/5/ABTMRi69FrKU5ffPVh5QcFikpWJI/P1ocHA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/tinypool": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/tinypool/-/tinypool-1.1.1.tgz",
      "integrity": "sha512-Zba82s87IFq9A9XmjiX5uZA/ARWDrB03OHlq+Vw1fSdt0I+4/Kutwy8BP4Y/y/aORMo61FQ0vIb5j44vSo5Pkg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "^18.0.0 || >=20.0.0"
      }
    },
    "node_modules/tinyrainbow": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/tinyrainbow/-/tinyrainbow-1.2.0.tgz",
      "integrity": "sha512-weEDEq7Z5eTHPDh4xjX789+fHfF+P8boiFB+0vbWzpbnbsEr/GRaohi/uMKxg8RZMXnl1ItAi/IUHWMsjDV7kQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=14.0.0"
      }
    },
    "node_modules/tough-cookie": {
      "version": "5.1.2",
      "resolved": "https://registry.npmjs.org/tough-cookie/-/tough-cookie-5.1.2.tgz",
      "integrity": "sha512-FVDYdxtnj0G6Qm/DhNPSb8Ju59ULcup3tuJxkFb5K8Bv2pUXILbf0xZWU8PX8Ov19OXljbUyveOFwRMwkXzO+A==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "tldts": "^6.1.32"
      },
      "engines": {
        "node": ">=16"
      }
    },
    "node_modules/tough-cookie/node_modules/tldts": {
      "version": "6.1.86",
      "resolved": "https://registry.npmjs.org/tldts/-/tldts-6.1.86.tgz",
      "integrity": "sha512-WMi/OQ2axVTf/ykqCQgXiIct+mSQDFdH2fkwhPwgEwvJ1kSzZRiinb0zF2Xb8u4+OqPChmyI6MEu4EezNJz+FQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "tldts-core": "^6.1.86"
      },
      "bin": {
        "tldts": "bin/cli.js"
      }
    },
    "node_modules/tough-cookie/node_modules/tldts-core": {
      "version": "6.1.86",
      "resolved": "https://registry.npmjs.org/tldts-core/-/tldts-core-6.1.86.tgz",
      "integrity": "sha512-Je6p7pkk+KMzMv2XXKmAE3McmolOQFdxkKw0R8EYNr7sELW46JqnNeTX8ybPiQgvg1ymCoF8LXs5fzFaZvJPTA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/typescript": {
      "version": "5.6.3",
      "resolved": "https://registry.npmjs.org/typescript/-/typescript-5.6.3.tgz",
      "integrity": "sha512-hjcS1mhfuyi4WW8IWtjP7brDrG2cuDZukyrYrSauoXGNgx0S7zceP07adYkJycEr56BOUTNPzbInooiN3fn1qw==",
      "dev": true,
      "license": "Apache-2.0",
      "bin": {
        "tsc": "bin/tsc",
        "tsserver": "bin/tsserver"
      },
      "engines": {
        "node": ">=14.17"
      }
    },
    "node_modules/victory-vendor": {
      "version": "36.9.2",
      "resolved": "https://registry.npmjs.org/victory-vendor/-/victory-vendor-36.9.2.tgz",
      "integrity": "sha512-PnpQQMuxlwYdocC8fIJqVXvkeViHYzotI+NJrCuav0ZYFoq912ZHBk3mCeuj+5/VpodOjPe1z0Fk2ihgzlXqjQ==",
      "license": "MIT AND ISC",
      "dependencies": {
        "@types/d3-array": "^3.0.3",
        "@types/d3-ease": "^3.0.0",
        "@types/d3-interpolate": "^3.0.1",
        "@types/d3-scale": "^4.0.2",
        "@types/d3-shape": "^3.1.0",
        "@types/d3-time": "^3.0.0",
        "@types/d3-timer": "^3.0.0",
        "d3-array": "^3.1.6",
        "d3-ease": "^3.0.1",
        "d3-interpolate": "^3.0.1",
        "d3-scale": "^4.0.2",
        "d3-shape": "^3.1.0",
        "d3-time": "^3.0.0",
        "d3-timer": "^3.0.1"
      }
    },
    "node_modules/victory-vendor/node_modules/@types/d3-array": {
      "version": "3.2.2",
      "resolved": "https://registry.npmjs.org/@types/d3-array/-/d3-array-3.2.2.tgz",
      "integrity": "sha512-hOLWVbm7uRza0BYXpIIW5pxfrKe0W+D5lrFiAEYR+pb6w3N2SwSMaJbXdUfSEv+dT4MfHBLtn5js0LAWaO6otw==",
      "license": "MIT"
    },
    "node_modules/victory-vendor/node_modules/@types/d3-ease": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/@types/d3-ease/-/d3-ease-3.0.2.tgz",
      "integrity": "sha512-NcV1JjO5oDzoK26oMzbILE6HW7uVXOHLQvHshBUW4UMdZGfiY6v5BeQwh9a9tCzv+CeefZQHJt5SRgK154RtiA==",
      "license": "MIT"
    },
    "node_modules/victory-vendor/node_modules/@types/d3-interpolate": {
      "version": "3.0.4",
      "resolved": "https://registry.npmjs.org/@types/d3-interpolate/-/d3-interpolate-3.0.4.tgz",
      "integrity": "sha512-mgLPETlrpVV1YRJIglr4Ez47g7Yxjl1lj7YKsiMCb27VJH9W8NVM6Bb9d8kkpG/uAQS5AmbA48q2IAolKKo1MA==",
      "license": "MIT",
      "dependencies": {
        "@types/d3-color": "*"
      }
    },
    "node_modules/victory-vendor/node_modules/@types/d3-scale": {
      "version": "4.0.9",
      "resolved": "https://registry.npmjs.org/@types/d3-scale/-/d3-scale-4.0.9.tgz",
      "integrity": "sha512-dLmtwB8zkAeO/juAMfnV+sItKjlsw2lKdZVVy6LRr0cBmegxSABiLEpGVmSJJ8O08i4+sGR6qQtb6WtuwJdvVw==",
      "license": "MIT",
      "dependencies": {
        "@types/d3-time": "*"
      }
    },
    "node_modules/victory-vendor/node_modules/@types/d3-shape": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/@types/d3-shape/-/d3-shape-3.2.0.tgz",
      "integrity": "sha512-kVd74ta9eof3eJOvbNd1vGKS/XERRyQbT26Og63hIsvDO84cjD5gEOhsXf26w3FSoNlPVz84DOFcKv/oou+fMw==",
      "license": "MIT",
      "dependencies": {
        "@types/d3-path": "*"
      }
    },
    "node_modules/victory-vendor/node_modules/@types/d3-time": {
      "version": "3.0.4",
      "resolved": "https://registry.npmjs.org/@types/d3-time/-/d3-time-3.0.4.tgz",
      "integrity": "sha512-yuzZug1nkAAaBlBBikKZTgzCeA+k1uy4ZFwWANOfKw5z5LRhV0gNA7gNkKm7HoK+HRN0wX3EkxGk0fpbWhmB7g==",
      "license": "MIT"
    },
    "node_modules/victory-vendor/node_modules/@types/d3-timer": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/@types/d3-timer/-/d3-timer-3.0.2.tgz",
      "integrity": "sha512-Ps3T8E8dZDam6fUyNiMkekK3XUsaUEik+idO9/YjPtfj2qruF8tFBXS7XhtE4iIXBLxhmLjP3SXpLhVf21I9Lw==",
      "license": "MIT"
    },
    "node_modules/victory-vendor/node_modules/d3-array": {
      "version": "3.2.5",
      "resolved": "https://registry.npmjs.org/d3-array/-/d3-array-3.2.5.tgz",
      "integrity": "sha512-Th8qGXoBalmWsstpkuhmBuTsBQIFqYOJtjlBvNVvBfJ8E3uYusBUwUR8HU20U0qKKQkgCvKyR1YjiozWadk5QA==",
      "license": "ISC",
      "dependencies": {
        "internmap": "1 - 2"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/victory-vendor/node_modules/d3-color": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/d3-color/-/d3-color-3.1.1.tgz",
      "integrity": "sha512-lfab8x0Bj0UO7SNsY8dZSbNIA6ipbkE3X0NG9nqjCu6CfCHZseuDnOSJY7hidKrjpP++i1M2qT+FlAdPKYRilA==",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/victory-vendor/node_modules/d3-ease": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/d3-ease/-/d3-ease-3.0.2.tgz",
      "integrity": "sha512-B5znKqRmKROAN4oHWQ50W/qisVjA9GXh2WMsVKdFVp4DxWmcrOsweqgUOUVsv5th96kwaZlokU6SlV4J3gak1w==",
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/victory-vendor/node_modules/d3-format": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/d3-format/-/d3-format-3.1.3.tgz",
      "integrity": "sha512-+F+/49swqmGuQJmSKnVMIDH/QkEFV5li9QRj0xm/KhyAUBv099O5PrvpQFxBp24PYph17Mnvt9mjKQV0ii0nMA==",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/victory-vendor/node_modules/d3-interpolate": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/d3-interpolate/-/d3-interpolate-3.0.2.tgz",
      "integrity": "sha512-IRzGU62DtxhvsnSTWMQIdnoZ6gA+BCWwBon1EJI6SjoN595799b6z/QRBzXfFhE8iupUPp3042yBNo0STPqnzQ==",
      "license": "ISC",
      "dependencies": {
        "d3-color": "1 - 3"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/victory-vendor/node_modules/d3-path": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/d3-path/-/d3-path-3.1.1.tgz",
      "integrity": "sha512-jsbgV8zIT38ReB9O7X7gcLndTQRONSqNNd+oGIaTBdUug4r5jFmp0N6RY9R5GWbdUDucn0qoTGyfjapT4tDhcg==",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/victory-vendor/node_modules/d3-scale": {
      "version": "4.0.3",
      "resolved": "https://registry.npmjs.org/d3-scale/-/d3-scale-4.0.3.tgz",
      "integrity": "sha512-66cWobCNzcMvlfoaDHCxuIv9TBUWG1BLOWdv9kHHFuCr1JdqAWPvTmsaEYDD5NRMyWZ5+7u0GqiCDfMXMqh3hg==",
      "license": "ISC",
      "dependencies": {
        "d3-array": "2.10.0 - 3",
        "d3-format": "1 - 3",
        "d3-interpolate": "1.2.0 - 3",
        "d3-time": "2.1.1 - 3",
        "d3-time-format": "2 - 4"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/victory-vendor/node_modules/d3-shape": {
      "version": "3.2.1",
      "resolved": "https://registry.npmjs.org/d3-shape/-/d3-shape-3.2.1.tgz",
      "integrity": "sha512-dm2o+lbKdzg9tY7GEag/dB9hcbodLfwkE/DkvqbELJXaMz0yKzWWhZqhbI7CKubukA7HnRyz0avdtvi7EPxPvw==",
      "license": "ISC",
      "dependencies": {
        "d3-path": "^3.1.1"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/victory-vendor/node_modules/d3-time": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/d3-time/-/d3-time-3.1.1.tgz",
      "integrity": "sha512-Ze7rjrhMzdeulh0/hjcfFj7XLAHOfowtEMfsoG6DU866HPynQNW7Wfen6hzXcqKTv8XzxvF6Hzr5XD6bMHr2ug==",
      "license": "ISC",
      "dependencies": {
        "d3-array": "2 - 3"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/victory-vendor/node_modules/d3-time-format": {
      "version": "4.1.1",
      "resolved": "https://registry.npmjs.org/d3-time-format/-/d3-time-format-4.1.1.tgz",
      "integrity": "sha512-22XaqjyCjpqgda20erhsOjGmC3vvYwTNYniKAd45W5UWLDF43moeOuV9qYpRqobIlsnK0UhnKZjUUJm3VgORUA==",
      "license": "ISC",
      "dependencies": {
        "d3-time": "1 - 3"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/victory-vendor/node_modules/d3-timer": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/d3-timer/-/d3-timer-3.0.2.tgz",
      "integrity": "sha512-1Il1aliroVSErrv5aulRBxAY+7+DnaoLIWGd1C6SsBTWDeobWiP/V69vwb8vT6abR1kKwaNe1196pmaQ1fK90A==",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/victory-vendor/node_modules/internmap": {
      "version": "2.0.3",
      "resolved": "https://registry.npmjs.org/internmap/-/internmap-2.0.3.tgz",
      "integrity": "sha512-5Hh7Y1wQbvY5ooGgPbDaL5iYLAPzMTUrjMulskHLH6wnv/A+1q5rgEaiuqEjB+oxGXIVZs1FF+R/KPN3ZSQYYg==",
      "license": "ISC",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite": {
      "version": "5.4.21",
      "resolved": "https://registry.npmjs.org/vite/-/vite-5.4.21.tgz",
      "integrity": "sha512-o5a9xKjbtuhY6Bi5S3+HvbRERmouabWbyUcpXXUA1u+GNUKoROi9byOJ8M0nHbHYHkYICiMlqxkg1KkYmm25Sw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "esbuild": "^0.21.3",
        "postcss": "^8.4.43",
        "rollup": "^4.20.0"
      },
      "bin": {
        "vite": "bin/vite.js"
      },
      "engines": {
        "node": "^18.0.0 || >=20.0.0"
      },
      "funding": {
        "url": "https://github.com/vitejs/vite?sponsor=1"
      },
      "optionalDependencies": {
        "fsevents": "~2.3.3"
      },
      "peerDependencies": {
        "@types/node": "^18.0.0 || >=20.0.0",
        "less": "*",
        "lightningcss": "^1.21.0",
        "sass": "*",
        "sass-embedded": "*",
        "stylus": "*",
        "sugarss": "*",
        "terser": "^5.4.0"
      },
      "peerDependenciesMeta": {
        "@types/node": {
          "optional": true
        },
        "less": {
          "optional": true
        },
        "lightningcss": {
          "optional": true
        },
        "sass": {
          "optional": true
        },
        "sass-embedded": {
          "optional": true
        },
        "stylus": {
          "optional": true
        },
        "sugarss": {
          "optional": true
        },
        "terser": {
          "optional": true
        }
      }
    },
    "node_modules/vite-node": {
      "version": "2.1.9",
      "resolved": "https://registry.npmjs.org/vite-node/-/vite-node-2.1.9.tgz",
      "integrity": "sha512-AM9aQ/IPrW/6ENLQg3AGY4K1N2TGZdR5e4gu/MmmR2xR3Ll1+dib+nook92g4TV3PXVyeyxdWwtaCAiUL0hMxA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "cac": "^6.7.14",
        "debug": "^4.3.7",
        "es-module-lexer": "^1.5.4",
        "pathe": "^1.1.2",
        "vite": "^5.0.0"
      },
      "bin": {
        "vite-node": "vite-node.mjs"
      },
      "engines": {
        "node": "^18.0.0 || >=20.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/vitest"
      }
    },
    "node_modules/vite-node/node_modules/cac": {
      "version": "6.7.14",
      "resolved": "https://registry.npmjs.org/cac/-/cac-6.7.14.tgz",
      "integrity": "sha512-b6Ilus+c3RrdDk+JhLKUAQfzzgLEPy6wcXqS7f/xe1EETvsDP6GORG7SFuOs6cID5YkqchW/LXZbX5bc8j7ZcQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/vite-node/node_modules/es-module-lexer": {
      "version": "1.7.0",
      "resolved": "https://registry.npmjs.org/es-module-lexer/-/es-module-lexer-1.7.0.tgz",
      "integrity": "sha512-jEQoCwk8hyb2AZziIOLhDqpm5+2ww5uIE6lkO/6jcOCusfk6LhMHpXXfBLXTZ7Ydyt0j4VoUQv6uGNYbdW+kBA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/vite/node_modules/@esbuild/aix-ppc64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/aix-ppc64/-/aix-ppc64-0.21.5.tgz",
      "integrity": "sha512-1SDgH6ZSPTlggy1yI6+Dbkiz8xzpHJEVAlF/AM1tHPLsf5STom9rwtjE4hKAF20FfXXNTFqEYXyJNWh1GiZedQ==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "aix"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/android-arm": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/android-arm/-/android-arm-0.21.5.tgz",
      "integrity": "sha512-vCPvzSjpPHEi1siZdlvAlsPxXl7WbOVUBBAowWug4rJHb68Ox8KualB+1ocNvT5fjv6wpkX6o/iEpbDrf68zcg==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/android-arm64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/android-arm64/-/android-arm64-0.21.5.tgz",
      "integrity": "sha512-c0uX9VAUBQ7dTDCjq+wdyGLowMdtR/GoC2U5IYk/7D1H1JYC0qseD7+11iMP2mRLN9RcCMRcjC4YMclCzGwS/A==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/android-x64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/android-x64/-/android-x64-0.21.5.tgz",
      "integrity": "sha512-D7aPRUUNHRBwHxzxRvp856rjUHRFW1SdQATKXH2hqA0kAZb1hKmi02OpYRacl0TxIGz/ZmXWlbZgjwWYaCakTA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/darwin-arm64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/darwin-arm64/-/darwin-arm64-0.21.5.tgz",
      "integrity": "sha512-DwqXqZyuk5AiWWf3UfLiRDJ5EDd49zg6O9wclZ7kUMv2WRFr4HKjXp/5t8JZ11QbQfUS6/cRCKGwYhtNAY88kQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/darwin-x64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/darwin-x64/-/darwin-x64-0.21.5.tgz",
      "integrity": "sha512-se/JjF8NlmKVG4kNIuyWMV/22ZaerB+qaSi5MdrXtd6R08kvs2qCN4C09miupktDitvh8jRFflwGFBQcxZRjbw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/freebsd-arm64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/freebsd-arm64/-/freebsd-arm64-0.21.5.tgz",
      "integrity": "sha512-5JcRxxRDUJLX8JXp/wcBCy3pENnCgBR9bN6JsY4OmhfUtIHe3ZW0mawA7+RDAcMLrMIZaf03NlQiX9DGyB8h4g==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/freebsd-x64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/freebsd-x64/-/freebsd-x64-0.21.5.tgz",
      "integrity": "sha512-J95kNBj1zkbMXtHVH29bBriQygMXqoVQOQYA+ISs0/2l3T9/kj42ow2mpqerRBxDJnmkUDCaQT/dfNXWX/ZZCQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/linux-arm": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-arm/-/linux-arm-0.21.5.tgz",
      "integrity": "sha512-bPb5AHZtbeNGjCKVZ9UGqGwo8EUu4cLq68E95A53KlxAPRmUyYv2D6F0uUI65XisGOL1hBP5mTronbgo+0bFcA==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/linux-arm64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-arm64/-/linux-arm64-0.21.5.tgz",
      "integrity": "sha512-ibKvmyYzKsBeX8d8I7MH/TMfWDXBF3db4qM6sy+7re0YXya+K1cem3on9XgdT2EQGMu4hQyZhan7TeQ8XkGp4Q==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/linux-ia32": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-ia32/-/linux-ia32-0.21.5.tgz",
      "integrity": "sha512-YvjXDqLRqPDl2dvRODYmmhz4rPeVKYvppfGYKSNGdyZkA01046pLWyRKKI3ax8fbJoK5QbxblURkwK/MWY18Tg==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/linux-loong64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-loong64/-/linux-loong64-0.21.5.tgz",
      "integrity": "sha512-uHf1BmMG8qEvzdrzAqg2SIG/02+4/DHB6a9Kbya0XDvwDEKCoC8ZRWI5JJvNdUjtciBGFQ5PuBlpEOXQj+JQSg==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/linux-mips64el": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-mips64el/-/linux-mips64el-0.21.5.tgz",
      "integrity": "sha512-IajOmO+KJK23bj52dFSNCMsz1QP1DqM6cwLUv3W1QwyxkyIWecfafnI555fvSGqEKwjMXVLokcV5ygHW5b3Jbg==",
      "cpu": [
        "mips64el"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/linux-ppc64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-ppc64/-/linux-ppc64-0.21.5.tgz",
      "integrity": "sha512-1hHV/Z4OEfMwpLO8rp7CvlhBDnjsC3CttJXIhBi+5Aj5r+MBvy4egg7wCbe//hSsT+RvDAG7s81tAvpL2XAE4w==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/linux-riscv64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-riscv64/-/linux-riscv64-0.21.5.tgz",
      "integrity": "sha512-2HdXDMd9GMgTGrPWnJzP2ALSokE/0O5HhTUvWIbD3YdjME8JwvSCnNGBnTThKGEB91OZhzrJ4qIIxk/SBmyDDA==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/linux-s390x": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-s390x/-/linux-s390x-0.21.5.tgz",
      "integrity": "sha512-zus5sxzqBJD3eXxwvjN1yQkRepANgxE9lgOW2qLnmr8ikMTphkjgXu1HR01K4FJg8h1kEEDAqDcZQtbrRnB41A==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/linux-x64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/linux-x64/-/linux-x64-0.21.5.tgz",
      "integrity": "sha512-1rYdTpyv03iycF1+BhzrzQJCdOuAOtaqHTWJZCWvijKD2N5Xu0TtVC8/+1faWqcP9iBCWOmjmhoH94dH82BxPQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/netbsd-x64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/netbsd-x64/-/netbsd-x64-0.21.5.tgz",
      "integrity": "sha512-Woi2MXzXjMULccIwMnLciyZH4nCIMpWQAs049KEeMvOcNADVxo0UBIQPfSmxB3CWKedngg7sWZdLvLczpe0tLg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "netbsd"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/openbsd-x64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/openbsd-x64/-/openbsd-x64-0.21.5.tgz",
      "integrity": "sha512-HLNNw99xsvx12lFBUwoT8EVCsSvRNDVxNpjZ7bPn947b8gJPzeHWyNVhFsaerc0n3TsbOINvRP2byTZ5LKezow==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openbsd"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/sunos-x64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/sunos-x64/-/sunos-x64-0.21.5.tgz",
      "integrity": "sha512-6+gjmFpfy0BHU5Tpptkuh8+uw3mnrvgs+dSPQXQOv3ekbordwnzTVEb4qnIvQcYXq6gzkyTnoZ9dZG+D4garKg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "sunos"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/win32-arm64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/win32-arm64/-/win32-arm64-0.21.5.tgz",
      "integrity": "sha512-Z0gOTd75VvXqyq7nsl93zwahcTROgqvuAcYDUr+vOv8uHhNSKROyU961kgtCD1e95IqPKSQKH7tBTslnS3tA8A==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/win32-ia32": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/win32-ia32/-/win32-ia32-0.21.5.tgz",
      "integrity": "sha512-SWXFF1CL2RVNMaVs+BBClwtfZSvDgtL//G/smwAc5oVK/UPu2Gu9tIaRgFmYFFKrmg3SyAjSrElf0TiJ1v8fYA==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@esbuild/win32-x64": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/@esbuild/win32-x64/-/win32-x64-0.21.5.tgz",
      "integrity": "sha512-tQd/1efJuzPC6rCFwEvLtci/xNFcTZknmXs98FYDfGE4wP9ClFV98nyKrzJKVPMhdDnjzLhdUyMX4PsQAPjwIw==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ],
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/vite/node_modules/@rollup/rollup-android-arm-eabi": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-android-arm-eabi/-/rollup-android-arm-eabi-4.68.3.tgz",
      "integrity": "sha512-mqfypgH/liYjaSCoPI4erckUcROgZtmFUUmyOJ05oyayi/tVqOEYAzWP7ufqCoCT3xB31Fw4XIVO/jX42hYvKA==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-android-arm64": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-android-arm64/-/rollup-android-arm64-4.68.3.tgz",
      "integrity": "sha512-5tY+GC/1gpt79cKS2DQzu6iD824j6BmI4q5Zb6qftZ4kWqIQmvR3DD4eJ2Gclu6/nVMYDk2IVpqxypWOiAuWJg==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-android-x64": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-android-x64/-/rollup-android-x64-4.68.3.tgz",
      "integrity": "sha512-nDBcQ/o3PMmGxmAzGBJFn+n1rb83Va9WSdFIq1AHmlEF3tuibVsyJ3kG5x13r7VIy6WI8SvzCdHVNSlSDIdj8w==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "android"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-darwin-arm64": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-darwin-arm64/-/rollup-darwin-arm64-4.68.3.tgz",
      "integrity": "sha512-dra5zl0QWKkIkaMgNDNPC19gkMlPAfAf41yWlkGztXMIvUQrX9XWZFQRw7abhH3nks+XZGQpybINAxT2pKdFew==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-darwin-x64": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-darwin-x64/-/rollup-darwin-x64-4.68.3.tgz",
      "integrity": "sha512-xo5xeo/AjEB/ArzQjGn0JRDZuybZicQ5O3VPfko6ocH1li/qNrN4p5+R/WgjavzRz6UwAOaqsau7VvRQA6i6AA==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-freebsd-arm64": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-freebsd-arm64/-/rollup-freebsd-arm64-4.68.3.tgz",
      "integrity": "sha512-zdckkcxHDEEKyDbC1t21DeaaiKGymxbkBU9c3zyfaaz+8N96ItJw4nmzHhZF+Mukgt906fnf2tsc90pVyStuHA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-freebsd-x64": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-freebsd-x64/-/rollup-freebsd-x64-4.68.3.tgz",
      "integrity": "sha512-9oXqI7g/ycEz7TyicdGBC4sL6PfWMXAx8u15f/nd7lYkCLJd8U8VdBfbpc4SSnRBU/e7aPALve3mhzasGDeCYg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "freebsd"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-arm-gnueabihf": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm-gnueabihf/-/rollup-linux-arm-gnueabihf-4.68.3.tgz",
      "integrity": "sha512-hbgT4NlaOELE3D5UUzSqF+OFgwz4Scvo2SQD9nZJUFjdIsg9Kg3FabQauUxkHKY9N5yjNXfXRRmiKNN4JpLmFA==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-arm-musleabihf": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm-musleabihf/-/rollup-linux-arm-musleabihf-4.68.3.tgz",
      "integrity": "sha512-yECcXZ/Bl+JVRhLFgld42rYrXgPdE0LtySGAmmmH6OtkaJM17A4cWG/eCzDymMVb52/jZjW0R54YrTHj4xXlSA==",
      "cpu": [
        "arm"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-arm64-gnu": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm64-gnu/-/rollup-linux-arm64-gnu-4.68.3.tgz",
      "integrity": "sha512-q4Q4/B7wyqM+TFqY5tJYQlaz5+ksGopcRmMeMdu4q6eaPK7N1PymTjIaH5LL32mMJBqIzpRof7BhlYLim5JgNQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-arm64-musl": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-arm64-musl/-/rollup-linux-arm64-musl-4.68.3.tgz",
      "integrity": "sha512-Ich3TGl/7GqhQ6G6jVPzgGQGJjd3E5hECxSVanPYchy6Vwcq+WI8wG/gmEMilHNy+ZYCR6U8EN50EejG3TaIgw==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-loong64-gnu": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-loong64-gnu/-/rollup-linux-loong64-gnu-4.68.3.tgz",
      "integrity": "sha512-URBmOhwv4Y0Hi5Hhxc3cmqZLtQlx55DOs5PUhhITDC3zu0qwAfhcNAFAIwAhOUdA6NFVEck07CNZX6cBEs1vTg==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-loong64-musl": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-loong64-musl/-/rollup-linux-loong64-musl-4.68.3.tgz",
      "integrity": "sha512-PTdJXuZplRyaE3ECArlbZubI2LlUHWm0oCipCexnE/8LM+L7qIqUiNbU0piBxt46EB5zxXX+cpmDvHX4Z3WwcQ==",
      "cpu": [
        "loong64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-ppc64-gnu": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-ppc64-gnu/-/rollup-linux-ppc64-gnu-4.68.3.tgz",
      "integrity": "sha512-IlSQPDExSm9YdtrWeZIHj87GPXI9lYygRvHVwQ1o9t91JHIiB2CihrvNIASpc/zI28atqm04jS3proaQuaJMww==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-ppc64-musl": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-ppc64-musl/-/rollup-linux-ppc64-musl-4.68.3.tgz",
      "integrity": "sha512-O2ssyDcBTZkH5v2P/9ZaXJreL0hCKvUA5UwuHn0jCKeMLKi4GhspZJ1I5FT5QsHtJ/dPx4pup7pg/Lw0emeY0Q==",
      "cpu": [
        "ppc64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-riscv64-gnu": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-riscv64-gnu/-/rollup-linux-riscv64-gnu-4.68.3.tgz",
      "integrity": "sha512-fesqagxcnc87lH2+aBWne/tFCmQVIGH+YezjY1wQwbUODuTBBlhHoyxju6umwn8LnjHVanjpoeaQdLsXP8JQSQ==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-riscv64-musl": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-riscv64-musl/-/rollup-linux-riscv64-musl-4.68.3.tgz",
      "integrity": "sha512-WAjFDtLW3HjJ2RAytKoWdFwlK/hW8rJHrjhRZFw14nR+c9JN//WIlSBkyXUjEYCNOFs2sGLNutOEPQG4iVYHgA==",
      "cpu": [
        "riscv64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-s390x-gnu": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-s390x-gnu/-/rollup-linux-s390x-gnu-4.68.3.tgz",
      "integrity": "sha512-+fZiTeHV/1fy/14dRqE4thjYwUOABL6qQjxElOEQg2oHLkCamO8dxhHphVgD4+pFxtVEUIWxsGVduPtwnAlvbg==",
      "cpu": [
        "s390x"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-x64-gnu": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-x64-gnu/-/rollup-linux-x64-gnu-4.68.3.tgz",
      "integrity": "sha512-pfn4Zd9Ic3lEaSwW3GsQhTIDd7929C+eiEkOutsSCT2IHD6rDLblwmMQkgeGOso0oDo9Jk/ERtFdtFr9ElLs+g==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-linux-x64-musl": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-linux-x64-musl/-/rollup-linux-x64-musl-4.68.3.tgz",
      "integrity": "sha512-eUXzaeNQbKXKNqseL3g/usUqOPmRu+DbQsvwr9MXMdV+VQFUNb9bcWSNAAs/TRV95PCbFK46kLzHEOhFSzujsg==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "linux"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-openbsd-x64": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-openbsd-x64/-/rollup-openbsd-x64-4.68.3.tgz",
      "integrity": "sha512-OiUclE7QDU4H/hr3ACRHhVGKWl+gNx+6Emignfq0hmNmzzTkZnT79wzB9NXKd0QH16S4t/wVqlAFBfC17nkZ5A==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openbsd"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-openharmony-arm64": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-openharmony-arm64/-/rollup-openharmony-arm64-4.68.3.tgz",
      "integrity": "sha512-s6EclDWmk6zvIfk1yixgYthk7xHNx0xu5cEF5RDpS4IHNTpfswRX6xOXVG5cHF5xWn0B6EpDGARhPQ520KTlsA==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "openharmony"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-win32-arm64-msvc": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-arm64-msvc/-/rollup-win32-arm64-msvc-4.68.3.tgz",
      "integrity": "sha512-G2xnmxGnU8XHLwtjnnXNRcLrub+Af3nm9VQ1QzL2aEiAL7woBdRgTCZBslJl8umA+YMqdEFpUh9kJB/Vyzk2wQ==",
      "cpu": [
        "arm64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-win32-ia32-msvc": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-ia32-msvc/-/rollup-win32-ia32-msvc-4.68.3.tgz",
      "integrity": "sha512-Y/4tApNVrMUYWbAHsyRWJgwuuJOfhTNhA2B04Xpa6+G9btkPZ9kU3XagUKzPTwF3hg36NpQk748JsnoTVho67Q==",
      "cpu": [
        "ia32"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-win32-x64-gnu": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-x64-gnu/-/rollup-win32-x64-gnu-4.68.3.tgz",
      "integrity": "sha512-i2vH/OA5BcW+TdNg12ZTRC4rn+vILaPMP9CvHqnv+QEpMjBHGGNLo4k4EnEqzjYvTD6x1Xark9WhsQbH4bTzUQ==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/vite/node_modules/@rollup/rollup-win32-x64-msvc": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/@rollup/rollup-win32-x64-msvc/-/rollup-win32-x64-msvc-4.68.3.tgz",
      "integrity": "sha512-ADb1Uz2MNM0sxVpAlMNdQG16Hw4sgW1aqVL7NeqBMpcZeiHb192d7W6shZdMQs33D+w9ihDYBBPsYqqc4MlD8w==",
      "cpu": [
        "x64"
      ],
      "dev": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "win32"
      ]
    },
    "node_modules/vite/node_modules/@types/estree": {
      "version": "1.0.10",
      "resolved": "https://registry.npmjs.org/@types/estree/-/estree-1.0.10.tgz",
      "integrity": "sha512-lTyOMnOcmRBzdCv6/4zUZCrEhV0xrqQiUZBZtVcbmLHBXKLnN8q89v/wKRF/Q0HbwVsqbIG3o5HDoFl9sduM+g==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/vite/node_modules/esbuild": {
      "version": "0.21.5",
      "resolved": "https://registry.npmjs.org/esbuild/-/esbuild-0.21.5.tgz",
      "integrity": "sha512-mg3OPMV4hXywwpoDxu3Qda5xCKQi+vCTZq8S9J/EpkhB2HzKXq4SNFZE3+NK93JYxc8VMSep+lOUSC/RVKaBqw==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "bin": {
        "esbuild": "bin/esbuild"
      },
      "engines": {
        "node": ">=12"
      },
      "optionalDependencies": {
        "@esbuild/aix-ppc64": "0.21.5",
        "@esbuild/android-arm": "0.21.5",
        "@esbuild/android-arm64": "0.21.5",
        "@esbuild/android-x64": "0.21.5",
        "@esbuild/darwin-arm64": "0.21.5",
        "@esbuild/darwin-x64": "0.21.5",
        "@esbuild/freebsd-arm64": "0.21.5",
        "@esbuild/freebsd-x64": "0.21.5",
        "@esbuild/linux-arm": "0.21.5",
        "@esbuild/linux-arm64": "0.21.5",
        "@esbuild/linux-ia32": "0.21.5",
        "@esbuild/linux-loong64": "0.21.5",
        "@esbuild/linux-mips64el": "0.21.5",
        "@esbuild/linux-ppc64": "0.21.5",
        "@esbuild/linux-riscv64": "0.21.5",
        "@esbuild/linux-s390x": "0.21.5",
        "@esbuild/linux-x64": "0.21.5",
        "@esbuild/netbsd-x64": "0.21.5",
        "@esbuild/openbsd-x64": "0.21.5",
        "@esbuild/sunos-x64": "0.21.5",
        "@esbuild/win32-arm64": "0.21.5",
        "@esbuild/win32-ia32": "0.21.5",
        "@esbuild/win32-x64": "0.21.5"
      }
    },
    "node_modules/vite/node_modules/fsevents": {
      "version": "2.3.3",
      "resolved": "https://registry.npmjs.org/fsevents/-/fsevents-2.3.3.tgz",
      "integrity": "sha512-5xoDfX+fL7faATnagmWPpbFtwh/R77WmMMqqHGS65C3vvB0YHrgF+B1YmZ3441tMj5n63k0212XNoJwzlhffQw==",
      "dev": true,
      "hasInstallScript": true,
      "license": "MIT",
      "optional": true,
      "os": [
        "darwin"
      ],
      "engines": {
        "node": "^8.16.0 || ^10.6.0 || >=11.0.0"
      }
    },
    "node_modules/vite/node_modules/rollup": {
      "version": "4.68.3",
      "resolved": "https://registry.npmjs.org/rollup/-/rollup-4.68.3.tgz",
      "integrity": "sha512-wd2gavj7CEQv52rdcVqfUupO/KPIKcoJKxyFWl4cOqYZGMQEOSijJRkliz0dRa7gpkj/h4TRqyWa+dJJi6T0OA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@types/estree": "^1.0.10"
      },
      "bin": {
        "rollup": "dist/bin/rollup"
      },
      "engines": {
        "node": ">=18.0.0",
        "npm": ">=8.0.0"
      },
      "optionalDependencies": {
        "@rollup/rollup-android-arm-eabi": "4.68.3",
        "@rollup/rollup-android-arm64": "4.68.3",
        "@rollup/rollup-android-x64": "4.68.3",
        "@rollup/rollup-darwin-arm64": "4.68.3",
        "@rollup/rollup-darwin-x64": "4.68.3",
        "@rollup/rollup-freebsd-arm64": "4.68.3",
        "@rollup/rollup-freebsd-x64": "4.68.3",
        "@rollup/rollup-linux-arm-gnueabihf": "4.68.3",
        "@rollup/rollup-linux-arm-musleabihf": "4.68.3",
        "@rollup/rollup-linux-arm64-gnu": "4.68.3",
        "@rollup/rollup-linux-arm64-musl": "4.68.3",
        "@rollup/rollup-linux-loong64-gnu": "4.68.3",
        "@rollup/rollup-linux-loong64-musl": "4.68.3",
        "@rollup/rollup-linux-ppc64-gnu": "4.68.3",
        "@rollup/rollup-linux-ppc64-musl": "4.68.3",
        "@rollup/rollup-linux-riscv64-gnu": "4.68.3",
        "@rollup/rollup-linux-riscv64-musl": "4.68.3",
        "@rollup/rollup-linux-s390x-gnu": "4.68.3",
        "@rollup/rollup-linux-x64-gnu": "4.68.3",
        "@rollup/rollup-linux-x64-musl": "4.68.3",
        "@rollup/rollup-openbsd-x64": "4.68.3",
        "@rollup/rollup-openharmony-arm64": "4.68.3",
        "@rollup/rollup-win32-arm64-msvc": "4.68.3",
        "@rollup/rollup-win32-ia32-msvc": "4.68.3",
        "@rollup/rollup-win32-x64-gnu": "4.68.3",
        "@rollup/rollup-win32-x64-msvc": "4.68.3",
        "fsevents": "~2.3.2"
      }
    },
    "node_modules/vitest": {
      "version": "2.1.9",
      "resolved": "https://registry.npmjs.org/vitest/-/vitest-2.1.9.tgz",
      "integrity": "sha512-MSmPM9REYqDGBI8439mA4mWhV5sKmDlBKWIYbA3lRb2PTHACE0mgKwA8yQ2xq9vxDTuk4iPrECBAEW2aoFXY0Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "@vitest/expect": "2.1.9",
        "@vitest/mocker": "2.1.9",
        "@vitest/pretty-format": "^2.1.9",
        "@vitest/runner": "2.1.9",
        "@vitest/snapshot": "2.1.9",
        "@vitest/spy": "2.1.9",
        "@vitest/utils": "2.1.9",
        "chai": "^5.1.2",
        "debug": "^4.3.7",
        "expect-type": "^1.1.0",
        "magic-string": "^0.30.12",
        "pathe": "^1.1.2",
        "std-env": "^3.8.0",
        "tinybench": "^2.9.0",
        "tinyexec": "^0.3.1",
        "tinypool": "^1.0.1",
        "tinyrainbow": "^1.2.0",
        "vite": "^5.0.0",
        "vite-node": "2.1.9",
        "why-is-node-running": "^2.3.0"
      },
      "bin": {
        "vitest": "vitest.mjs"
      },
      "engines": {
        "node": "^18.0.0 || >=20.0.0"
      },
      "funding": {
        "url": "https://opencollective.com/vitest"
      },
      "peerDependencies": {
        "@edge-runtime/vm": "*",
        "@types/node": "^18.0.0 || >=20.0.0",
        "@vitest/browser": "2.1.9",
        "@vitest/ui": "2.1.9",
        "happy-dom": "*",
        "jsdom": "*"
      },
      "peerDependenciesMeta": {
        "@edge-runtime/vm": {
          "optional": true
        },
        "@types/node": {
          "optional": true
        },
        "@vitest/browser": {
          "optional": true
        },
        "@vitest/ui": {
          "optional": true
        },
        "happy-dom": {
          "optional": true
        },
        "jsdom": {
          "optional": true
        }
      }
    },
    "node_modules/w3c-xmlserializer": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/w3c-xmlserializer/-/w3c-xmlserializer-5.0.0.tgz",
      "integrity": "sha512-o8qghlI8NZHU1lLPrpi2+Uq7abh4GGPpYANlalzWxyWteJOCsr/P+oPBA49TOLu5FTZO4d3F9MnWJfiMo4BkmA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "xml-name-validator": "^5.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/webidl-conversions": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/webidl-conversions/-/webidl-conversions-7.0.0.tgz",
      "integrity": "sha512-VwddBukDzu71offAQR975unBIGqfKZpM+8ZX6ySk8nYhVoo5CYaZyzt3YBvYtRtO+aoGlqxPg/B87NGVZ/fu6g==",
      "dev": true,
      "license": "BSD-2-Clause",
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/whatwg-encoding": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/whatwg-encoding/-/whatwg-encoding-3.1.1.tgz",
      "integrity": "sha512-6qN4hJdMwfYBtE3YBTTHhoeuUrDBPZmbQaxWAqSALV/MeEnR5z1xd8UKud2RAkFoPkmB+hli1TZSnyi84xz1vQ==",
      "deprecated": "Use @exodus/bytes instead for a more spec-conformant and faster implementation",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "iconv-lite": "0.6.3"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/whatwg-encoding/node_modules/iconv-lite": {
      "version": "0.6.3",
      "resolved": "https://registry.npmjs.org/iconv-lite/-/iconv-lite-0.6.3.tgz",
      "integrity": "sha512-4fCk79wshMdzMp2rH06qWrJE4iolqLhCUH+OiuIgU++RB0+94NlDL81atO7GX55uUKueo0txHNtvEyI6D7WdMw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "safer-buffer": ">= 2.1.2 < 3.0.0"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/whatwg-encoding/node_modules/safer-buffer": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/safer-buffer/-/safer-buffer-2.1.2.tgz",
      "integrity": "sha512-YZo3K82SD7Riyi0E1EQPojLz7kpepnSQI9IyPbHHg1XXXevb5dJI7tpyN2ADxGcQbHG7vcyRHk0cbwqcQriUtg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/whatwg-mimetype": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/whatwg-mimetype/-/whatwg-mimetype-4.0.0.tgz",
      "integrity": "sha512-QaKxh0eNIi2mE9p2vEdzfagOKHCcj1pJ56EEHGQOVxp8r9/iszLUUV7v89x9O1p/T+NlTM5W7jW6+cz4Fq1YVg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/whatwg-url": {
      "version": "14.2.0",
      "resolved": "https://registry.npmjs.org/whatwg-url/-/whatwg-url-14.2.0.tgz",
      "integrity": "sha512-De72GdQZzNTUBBChsXueQUnPKDkg/5A5zp7pFDuQAj5UFoENpiACU0wlCvzpAGnTkj++ihpKwKyYewn/XNUbKw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "tr46": "^5.1.0",
        "webidl-conversions": "^7.0.0"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/whatwg-url/node_modules/punycode": {
      "version": "2.3.1",
      "resolved": "https://registry.npmjs.org/punycode/-/punycode-2.3.1.tgz",
      "integrity": "sha512-vYt7UD1U9Wg6138shLtLOvdAu+8DsC/ilFtEVHcH+wydcSpNE20AfSOduf6MkRFahL5FY7X1oU7nKVZFtfq8Fg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/whatwg-url/node_modules/tr46": {
      "version": "5.1.1",
      "resolved": "https://registry.npmjs.org/tr46/-/tr46-5.1.1.tgz",
      "integrity": "sha512-hdF5ZgjTqgAntKkklYw0R03MG2x/bSzTtkxmIRw/sTNV8YXsCJ1tfLAX23lhxhHJlEf3CRCOCGGWw3vI3GaSPw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "punycode": "^2.3.1"
      },
      "engines": {
        "node": ">=18"
      }
    },
    "node_modules/why-is-node-running": {
      "version": "2.3.0",
      "resolved": "https://registry.npmjs.org/why-is-node-running/-/why-is-node-running-2.3.0.tgz",
      "integrity": "sha512-hUrmaWBdVDcxvYqnyh09zunKzROWjbZTiNy8dBEjkS7ehEDQibXJ7XvlmtbwuTclUiIyN+CyXQD4Vmko8fNm8w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "siginfo": "^2.0.0",
        "stackback": "0.0.2"
      },
      "bin": {
        "why-is-node-running": "cli.js"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/why-is-node-running/node_modules/siginfo": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/siginfo/-/siginfo-2.0.0.tgz",
      "integrity": "sha512-ybx0WO1/8bSBLEWXZvEd7gMW3Sn3JFlW3TvX1nREbDLRNQNaeNN8WK0meBwPdAaOI7TtRRRJn/Es1zhrrCHu7g==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/why-is-node-running/node_modules/stackback": {
      "version": "0.0.2",
      "resolved": "https://registry.npmjs.org/stackback/-/stackback-0.0.2.tgz",
      "integrity": "sha512-1XMJE5fQo1jGH6Y/7ebnwPOBEkIEnT4QF32d5R1+VXdXveM0IBMJt8zfaxX1P3QhVwrYe+576+jkANtSS2mBbw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/ws": {
      "version": "8.23.0",
      "resolved": "https://registry.npmjs.org/ws/-/ws-8.23.0.tgz",
      "integrity": "sha512-wCkmX8QMOrKjgO8HW2WyDbTSGeqkocxgDzS9iR79rEAexty6/2qzilx3Ag8Tqf9ykop3irLKle0MtVn5qjVnoQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=10.0.0"
      },
      "peerDependencies": {
        "bufferutil": "^4.0.1",
        "utf-8-validate": ">=5.0.2"
      },
      "peerDependenciesMeta": {
        "bufferutil": {
          "optional": true
        },
        "utf-8-validate": {
          "optional": true
        }
      }
    },
    "node_modules/xml-name-validator": {
      "version": "5.0.0",
      "resolved": "https://registry.npmjs.org/xml-name-validator/-/xml-name-validator-5.0.0.tgz",
      "integrity": "sha512-EvGK8EJ3DhaHfbRlETOWAS5pO9MZITeauHKJyb8wyajUfQUenkIg2MvLDTZ4T/TgIcm3HU0TFBgWWboAZ30UHg==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=18"
      }
    }
  }
}
````

---

<a id="s110"></a>
## 110 - `frontend/postcss.config.js`

````javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
````

---

<a id="s111"></a>
## 111 - `frontend/public/favicon.svg`

````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <rect width="32" height="32" rx="8" fill="#0a0f16"/>
  <path d="M9 22V10h3v4.6h8V10h3v12h-3v-4.5h-8V22H9Z" fill="#41bfb0"/>
  <circle cx="23" cy="9" r="2.4" fill="#ffb21f"/>
</svg>
````

---

<a id="s112"></a>
## 112 - `frontend/src/App.tsx`

````tsx
import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import PublicLayout from './components/PublicLayout';
import DashboardLayout from './components/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/Toast';

import Landing from './pages/public/Landing';
import About from './pages/public/About';
import Features from './pages/public/Features';
import PublicJobs from './pages/public/PublicJobs';
import PublicJobDetail from './pages/public/PublicJobDetail';
import Login from './pages/public/Login';
import RegisterCandidate from './pages/public/RegisterCandidate';
import RegisterRecruiter from './pages/public/RegisterRecruiter';

import CandidateDashboard from './pages/candidate/Dashboard';
import CandidateProfile from './pages/candidate/Profile';
import CandidateResumes from './pages/candidate/Resumes';
import CandidateResumeDetail from './pages/candidate/ResumeDetail';
import CandidateJobs from './pages/candidate/Jobs';
import CandidateJobDetail from './pages/candidate/JobDetail';
import CandidateApplications from './pages/candidate/Applications';
import CandidateSkillGap from './pages/candidate/SkillGap';

import RecruiterDashboard from './pages/recruiter/Dashboard';
import RecruiterJobs from './pages/recruiter/Jobs';
import RecruiterJobForm from './pages/recruiter/JobForm';
import RecruiterApplicants from './pages/recruiter/Applicants';
import RecruiterCandidateDetail from './pages/recruiter/CandidateDetail';
import RecruiterRankings from './pages/recruiter/Rankings';
import RecruiterCompanyProfile from './pages/recruiter/CompanyProfile';
import RecruiterAnalytics from './pages/recruiter/Analytics';

import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminJobs from './pages/admin/Jobs';
import AdminAnalytics from './pages/admin/Analytics';

import NotFound from './pages/NotFound';

/** Reset scroll position when the path changes, but keep hash anchors working. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <ScrollToTop />
          <Routes>
            {/* Public marketing, auth and job board */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/about" element={<About />} />
              <Route path="/features" element={<Features />} />
              <Route path="/jobs" element={<PublicJobs />} />
              <Route path="/jobs/:id" element={<PublicJobDetail />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            <Route path="/login" element={<Login />} />
            <Route path="/register/candidate" element={<RegisterCandidate />} />
            <Route path="/register/recruiter" element={<RegisterRecruiter />} />

            {/* Candidate workspace */}
            <Route
              path="/candidate"
              element={
                <ProtectedRoute roles={['CANDIDATE']}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/candidate/dashboard" replace />} />
              <Route path="dashboard" element={<CandidateDashboard />} />
              <Route path="jobs" element={<CandidateJobs />} />
              <Route path="jobs/:id" element={<CandidateJobDetail />} />
              <Route path="applications" element={<CandidateApplications />} />
              <Route path="skill-gap" element={<CandidateSkillGap />} />
              <Route path="resumes" element={<CandidateResumes />} />
              <Route path="resumes/:id" element={<CandidateResumeDetail />} />
              <Route path="profile" element={<CandidateProfile />} />
            </Route>

            {/* Recruiter workspace */}
            <Route
              path="/recruiter"
              element={
                <ProtectedRoute roles={['RECRUITER']}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/recruiter/dashboard" replace />} />
              <Route path="dashboard" element={<RecruiterDashboard />} />
              <Route path="jobs" element={<RecruiterJobs />} />
              <Route path="jobs/new" element={<RecruiterJobForm />} />
              <Route path="jobs/:id/edit" element={<RecruiterJobForm />} />
              <Route path="jobs/:id/applicants" element={<RecruiterApplicants />} />
              <Route path="jobs/:id/rankings" element={<RecruiterRankings />} />
              <Route path="applicants/:id" element={<RecruiterCandidateDetail />} />
              <Route path="analytics" element={<RecruiterAnalytics />} />
              <Route path="company" element={<RecruiterCompanyProfile />} />
            </Route>

            {/* Administrator workspace */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute roles={['ADMIN']}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="jobs" element={<AdminJobs />} />
              <Route path="analytics" element={<AdminAnalytics />} />
            </Route>
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
````

---

<a id="s113"></a>
## 113 - `frontend/src/components/AuthedImage.tsx`

````tsx
import { useEffect, useState, type ReactNode } from 'react';
import { cn } from './ui';

/**
 * Fetches an authenticated binary resource (candidate photo, company logo) with the
 * JWT attached by the axios instance, then renders it from an object URL. Plain
 * <img src> cannot carry the Authorization header, so this keeps private media private.
 */
export default function AuthedImage({
  loader,
  alt,
  className,
  fallback,
}: {
  loader: () => Promise<Blob>;
  alt: string;
  className?: string;
  fallback?: ReactNode;
}) {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;

    setUrl(null);
    setFailed(false);

    loader()
      .then((blob) => {
        if (!active) return;
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [loader]);

  if (failed || (!url && fallback)) {
    return <>{fallback ?? null}</>;
  }

  if (!url) {
    return <div className={cn('animate-pulse rounded-xl bg-ink-100', className)} aria-hidden />;
  }

  return <img src={url} alt={alt} className={className} />;
}
````

---

<a id="s114"></a>
## 114 - `frontend/src/components/AuthShell.tsx`

````tsx
import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { Brand } from './Brand';

export default function AuthShell({
  title,
  subtitle,
  asideTitle,
  asidePoints,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  asideTitle: string;
  asidePoints: string[];
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ink-50 lg:grid lg:grid-cols-[0.95fr_1.05fr]">
      <aside className="relative hidden overflow-hidden bg-teal-950 p-10 text-white lg:flex lg:flex-col">
        <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-50" aria-hidden />
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-brand-700/30 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />
        </div>
        <div className="relative">
          <Brand inverted />
        </div>
        <div className="relative mt-auto max-w-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-300">Why HireLens</p>
          <h2 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] text-white">
            {asideTitle}
          </h2>
          <ul className="mt-6 space-y-3.5 text-[13px] leading-relaxed text-teal-100">
            {asidePoints.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-teal-300 text-teal-950">
                  <Check className="h-2.5 w-2.5" aria-hidden />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <a
            href="http://localhost:8080/swagger-ui.html"
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-300 hover:underline"
          >
            Explore the API reference
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <p className="mt-8 text-[11px] text-teal-400">
            Resume analysis is automated and always requires human review.
          </p>
        </div>
      </aside>

      <main className="flex min-h-screen flex-col">
        <div className="container-page flex h-14 items-center justify-between">
          <div className="lg:hidden">
            <Brand />
          </div>
          <Link
            to="/"
            className="ml-auto inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-500 transition-colors hover:text-ink-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            Back to site
          </Link>
        </div>
        <div className="flex flex-1 items-start justify-center px-5 pb-16 pt-8 sm:pt-14">
          <div className="w-full max-w-sm">
            <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-ink-950 sm:text-[32px]">{title}</h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">{subtitle}</p>
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-6 text-sm text-ink-600">{footer}</div>}
          </div>
        </div>
      </main>
    </div>
  );
}
````

---

<a id="s115"></a>
## 115 - `frontend/src/components/Brand.tsx`

````tsx
import { Link } from 'react-router-dom';
import { cn } from './ui';

/** Geometric prism mark on a deep-teal tile with a warm orange highlight. */
export function BrandMark({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <span
      className={cn(
        'relative grid h-8 w-8 shrink-0 place-items-center rounded-md',
        inverted ? 'bg-white' : 'bg-teal-900',
        className,
      )}
      aria-hidden
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
        <path d="M12 3.5 21.5 20H2.5L12 3.5Z" fill={inverted ? '#0c1818' : 'white'} />
        <path d="M12 10.2 16.8 18H7.2L12 10.2Z" fill={inverted ? 'white' : '#6cd890'} />
      </svg>
      <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-accent-500 ring-2 ring-white" />
    </span>
  );
}

export function Brand({ to = '/', inverted = false }: { to?: string; inverted?: boolean }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-2" aria-label="HireLens AI home">
      <BrandMark inverted={inverted} />
      <span
        className={cn(
          'text-[15px] font-semibold tracking-[-0.02em]',
          inverted ? 'text-white' : 'text-ink-950',
        )}
      >
        HireLens<span className={inverted ? 'text-teal-300' : 'text-brand-700'}> / AI</span>
      </span>
    </Link>
  );
}
````

---

<a id="s116"></a>
## 116 - `frontend/src/components/charts.tsx`

````tsx
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { SkillDemand, TimePoint } from '../lib/types';
import { applicationStatusLabel, formatDate } from '../lib/format';
import type { ApplicationStatus } from '../lib/types';

const PALETTE = ['#2448a8', '#fc5400', '#6cd890', '#4860c0', '#0c1818', '#9ca8d8', '#ffa46e', '#1e3a86'];

function ChartEmpty({ message }: { message: string }) {
  return (
    <div className="grid h-full min-h-[180px] place-items-center rounded-md border border-dashed border-ink-200 text-sm text-ink-500">
      {message}
    </div>
  );
}

export function TrendChart({
  data,
  label = 'Applications',
  height = 220,
}: {
  data: TimePoint[];
  label?: string;
  height?: number;
}) {
  if (!data || data.length === 0) {
    return <ChartEmpty message="No activity recorded yet." />;
  }

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
          <defs>
            <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2448a8" stopOpacity={0.18} />
              <stop offset="100%" stopColor="#2448a8" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={(value: string) => formatDate(value).replace(/,.*$/, '')}
            tick={{ fill: '#737373', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            minTickGap={16}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: '#737373', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={36}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 6,
              border: '1px solid #e0e7ff',
              boxShadow: '0 8px 24px -16px rgba(0,0,0,0.35)',
              fontSize: 12,
            }}
            labelFormatter={(value) => formatDate(String(value))}
            formatter={(value) => [Number(value), label]}
          />
          <Area
            type="monotone"
            dataKey="count"
            name={label}
            stroke="#2448a8"
            strokeWidth={2}
            fill="url(#trendFill)"
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function StatusBreakdownChart({
  data,
  height = 220,
}: {
  data: Record<string, number>;
  height?: number;
}) {
  const entries = Object.entries(data ?? {}).filter(([, value]) => Number(value) > 0);
  if (entries.length === 0) {
    return <ChartEmpty message="No status data yet." />;
  }

  const chartData = entries.map(([key, value]) => ({
    key,
    name: applicationStatusLabel(key as ApplicationStatus),
    value: Number(value),
  }));

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <BarChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: '#737373', fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            interval={0}
            angle={chartData.length > 5 ? -18 : 0}
            textAnchor={chartData.length > 5 ? 'end' : 'middle'}
            height={chartData.length > 5 ? 48 : 30}
          />
          <YAxis allowDecimals={false} tick={{ fill: '#737373', fontSize: 11 }} tickLine={false} axisLine={false} width={36} />
          <Tooltip
            cursor={{ fill: 'rgba(36,72,168,0.06)' }}
            contentStyle={{
              borderRadius: 6,
              border: '1px solid #e0e7ff',
              boxShadow: '0 8px 24px -16px rgba(0,0,0,0.35)',
              fontSize: 12,
            }}
            formatter={(value) => [Number(value), 'Applications']}
          />
          <Bar dataKey="value" radius={[3, 3, 0, 0]} maxBarSize={54}>
            {chartData.map((entry, index) => (
              <Cell key={entry.key} fill={PALETTE[index % PALETTE.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SkillDemandChart({
  data,
  height = 260,
}: {
  data: SkillDemand[];
  height?: number;
}) {
  if (!data || data.length === 0) {
    return <ChartEmpty message="No skill demand data yet." />;
  }

  const chartData = data.slice(0, 8).map((item) => ({
    skill: item.skill,
    demand: item.demand,
    hasSkill: item.hasSkill,
  }));

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        <BarChart data={chartData} layout="vertical" margin={{ top: 4, right: 16, bottom: 0, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" horizontal={false} />
          <XAxis type="number" allowDecimals={false} tick={{ fill: '#737373', fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis
            type="category"
            dataKey="skill"
            width={118}
            tick={{ fill: '#404040', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(36,72,168,0.06)' }}
            contentStyle={{
              borderRadius: 6,
              border: '1px solid #e0e7ff',
              boxShadow: '0 8px 24px -16px rgba(0,0,0,0.35)',
              fontSize: 12,
            }}
            formatter={(value) => [Number(value), 'Open roles requiring it']}
          />
          <Bar dataKey="demand" radius={[0, 3, 3, 0]} maxBarSize={22}>
            {chartData.map((entry) => (
              <Cell key={entry.skill} fill={entry.hasSkill ? '#2448a8' : '#fc5400'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
````

---

<a id="s117"></a>
## 117 - `frontend/src/components/DashboardLayout.tsx`

````tsx
import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Building2,
  FileText,
  Files,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  ShieldCheck,
  Target,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { Brand } from './Brand';
import { cn } from './ui';
import { useAuth, roleHome } from '../context/AuthContext';
import { initials } from '../lib/format';

interface NavItem {
  to: string;
  label: string;
  icon: ReactNode;
  end?: boolean;
}

const NAV: Record<string, { label: string; items: NavItem[] }> = {
  CANDIDATE: {
    label: 'Candidate workspace',
    items: [
      { to: '/candidate/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
      { to: '/candidate/jobs', label: 'Browse jobs', icon: <Briefcase className="h-4 w-4" /> },
      { to: '/candidate/applications', label: 'My applications', icon: <FileText className="h-4 w-4" /> },
      { to: '/candidate/skill-gap', label: 'Skill gap', icon: <Target className="h-4 w-4" /> },
      { to: '/candidate/resumes', label: 'Resumes', icon: <Files className="h-4 w-4" /> },
      { to: '/candidate/profile', label: 'My profile', icon: <UserRound className="h-4 w-4" /> },
    ],
  },
  RECRUITER: {
    label: 'Recruiter workspace',
    items: [
      { to: '/recruiter/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
      { to: '/recruiter/jobs', label: 'Manage jobs', icon: <Briefcase className="h-4 w-4" />, end: true },
      { to: '/recruiter/jobs/new', label: 'Create job', icon: <PlusCircle className="h-4 w-4" /> },
      { to: '/recruiter/analytics', label: 'Recruitment analytics', icon: <BarChart3 className="h-4 w-4" /> },
      { to: '/recruiter/company', label: 'Company profile', icon: <Building2 className="h-4 w-4" /> },
    ],
  },
  ADMIN: {
    label: 'Administration',
    items: [
      { to: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
      { to: '/admin/users', label: 'User management', icon: <Users className="h-4 w-4" /> },
      { to: '/admin/jobs', label: 'Job moderation', icon: <Briefcase className="h-4 w-4" /> },
      { to: '/admin/analytics', label: 'Platform analytics', icon: <BarChart3 className="h-4 w-4" /> },
    ],
  },
};

const ROLE_NAMES: Record<string, string> = {
  CANDIDATE: 'Candidate',
  RECRUITER: 'Recruiter',
  ADMIN: 'Administrator',
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  if (!user) return null;
  const config = NAV[user.role] ?? NAV.CANDIDATE;

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const sidebar = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-14 items-center border-b border-ink-200 px-5">
        <Brand to={roleHome(user.role)} />
      </div>
      <div className="px-3 pt-6">
        <p className="px-2 nx-kicker">{config.label}</p>
        <nav className="mt-3 flex flex-col gap-0.5" aria-label="Workspace">
          {config.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'relative flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-800'
                    : 'text-ink-600 hover:bg-brand-50/70 hover:text-brand-800',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span className="absolute bottom-1.5 left-0 top-1.5 w-0.5 rounded-full bg-brand-700" aria-hidden />}
                  {item.icon}
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="mt-auto border-t border-ink-200 p-3">
        <Link
          to="/jobs"
          className="flex items-center justify-between rounded-md px-3 py-2 text-[13px] text-ink-600 transition-colors hover:bg-brand-50 hover:text-brand-800"
        >
          Public job board
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
        <div className="mt-2 flex items-center gap-3 rounded-md border border-ink-200 p-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-teal-900 text-[11px] font-semibold text-teal-200">
            {initials(user.fullName)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-ink-900">{user.fullName}</p>
            <p className="truncate text-[11px] text-ink-500">{ROLE_NAMES[user.role]}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-md p-1.5 text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-900"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
        {user.role === 'ADMIN' && (
          <p className="mt-3 flex items-center gap-1.5 px-1 text-[11px] text-ink-500">
            <ShieldCheck className="h-3 w-3 text-brand-700" aria-hidden />
            Elevated permissions active
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-ink-50">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] border-r border-ink-200 bg-white lg:block">{sidebar}</aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-ink-950/30 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 h-full w-[280px] border-r border-ink-200 bg-white shadow-lift animate-fade-in">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="absolute right-3 top-3 z-20 grid h-8 w-8 place-items-center rounded-md text-ink-400 hover:bg-ink-100 hover:text-ink-900"
              aria-label="Close navigation"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-ink-200 bg-ink-50/85 px-4 backdrop-blur-xl sm:px-6">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="grid h-8 w-8 place-items-center rounded-md border border-ink-200 bg-white text-ink-700 lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-2 text-[13px]">
            <span className="text-ink-400">Workspace</span>
            <span className="text-ink-300">/</span>
            <span className="truncate font-medium text-ink-900">{ROLE_NAMES[user.role]}</span>
          </div>
          <span className="hidden text-xs text-ink-500 sm:block">{user.email}</span>
          <span className="grid h-7 w-7 place-items-center rounded-md bg-teal-900 text-[10px] font-semibold text-teal-200 sm:hidden">
            {initials(user.fullName)}
          </span>
        </header>
        <main className="mx-auto w-full max-w-[1180px] px-4 py-7 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
````

---

<a id="s118"></a>
## 118 - `frontend/src/components/JobCard.tsx`

````tsx
import { Link } from 'react-router-dom';
import { Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import type { JobSummary, MatchResponse } from '../lib/types';
import {
  formatExperience,
  formatRelative,
  formatSalaryRange,
  scoreTone,
  workModeLabel,
  employmentTypeLabel,
} from '../lib/format';
import { Badge, Card, cn, ScoreRing, SkillChip } from './ui';

export default function JobCard({
  job,
  to,
  match,
  applied = false,
  showScore = false,
}: {
  job: JobSummary;
  to: string;
  match?: MatchResponse | null;
  applied?: boolean;
  showScore?: boolean;
}) {
  const tone = match ? scoreTone(match.score) : null;

  return (
    <Link to={to} className="group block focus-visible:outline-none">
      <Card className="h-full transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-lift group-focus-visible:ring-2 group-focus-visible:ring-ink-900/20">
        <div className="flex items-start gap-3.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-teal-900 text-sm font-semibold text-teal-200">
            {job.companyName.slice(0, 2).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="truncate text-[15px] font-semibold text-ink-950">
                  {job.title}
                </h3>
                <p className="mt-0.5 truncate text-sm text-ink-600">{job.companyName}</p>
              </div>
              {showScore && match ? (
                <ScoreRing score={match.score} size={58} label="match" />
              ) : (
                applied && (
                  <Badge tone="brand">
                    <CheckCircle2 className="h-3 w-3" aria-hidden />
                    Applied
                  </Badge>
                )
              )}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {job.location || 'Location flexible'}
              </span>
              <span className="inline-flex items-center gap-1">
                <Briefcase className="h-3.5 w-3.5" aria-hidden />
                {employmentTypeLabel(job.employmentType)} · {workModeLabel(job.workMode)}
              </span>
              <span>{formatExperience(job.minExperience, job.maxExperience)}</span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {job.requiredSkills.slice(0, 4).map((skill) => (
                <SkillChip
                  key={skill}
                  tone={match?.matchedSkills.includes(skill) ? 'matched' : match ? 'missing' : 'neutral'}
                >
                  {skill}
                </SkillChip>
              ))}
              {job.requiredSkills.length > 4 && (
                <SkillChip>+{job.requiredSkills.length - 4}</SkillChip>
              )}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-ink-200 pt-3">
              <p className="text-sm font-semibold text-ink-900">
                {formatSalaryRange(job.salaryMin, job.salaryMax, job.currency)}
              </p>
              <p className="text-[11px] text-ink-400">
                {job.applicantCount} applicant{job.applicantCount === 1 ? '' : 's'} ·{' '}
                {formatRelative(job.postedAt ?? job.createdAt)}
              </p>
            </div>
            {showScore && match && tone && (
              <p className="mt-2 text-[11px] text-ink-500">
                <span className={cn('font-semibold', tone.text)}>{match.matchedSkills.length}</span> of{' '}
                {match.requiredSkills.length} required skills matched
              </p>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
````

---

<a id="s119"></a>
## 119 - `frontend/src/components/ProtectedRoute.tsx`

````tsx
import { type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth, roleHome } from '../context/AuthContext';
import type { Role } from '../lib/types';
import { Spinner } from './ui';

export default function ProtectedRoute({
  roles,
  children,
}: {
  roles: Role[];
  children: ReactNode;
}) {
  const { user, initializing } = useAuth();
  const location = useLocation();

  if (initializing) {
    return (
      <div className="grid min-h-screen place-items-center bg-ink-50">
        <Spinner label="Restoring your session" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (!roles.includes(user.role)) {
    return <Navigate to={roleHome(user.role)} replace />;
  }

  return <>{children}</>;
}
````

---

<a id="s120"></a>
## 120 - `frontend/src/components/PublicLayout.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Brand } from './Brand';
import { buttonClasses, ButtonLink, cn } from './ui';
import { useAuth, roleHome } from '../context/AuthContext';

const NAV_ITEMS = [
  { to: '/features', label: 'Features' },
  { to: '/jobs', label: 'Open roles' },
  { to: '/about', label: 'About' },
];

function navLinkClass({ isActive }: { isActive: boolean }): string {
  return cn(
    'relative py-1 text-[13px] font-medium transition-colors',
    isActive ? 'text-brand-800' : 'text-ink-500 hover:text-brand-700',
    isActive && 'after:absolute after:-bottom-[3px] after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-brand-700',
  );
}

export default function PublicLayout() {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-ink-50">
      <header className="sticky top-0 z-40 border-b border-ink-200 bg-ink-50/85 backdrop-blur-xl">
        <div className="h-0.5 bg-gradient-to-r from-brand-700 via-accent-500 to-teal-300" aria-hidden />
        <div className="container-page flex h-14 items-center justify-between gap-4">
          <Brand />
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
            <a
              href="http://localhost:8080/swagger-ui.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 py-1 text-[13px] font-medium text-ink-500 transition-colors hover:text-brand-700"
            >
              API reference
              <ArrowUpRight className="h-3 w-3" aria-hidden />
            </a>
          </nav>
          <div className="hidden items-center gap-4 md:flex">
            {user ? (
              <ButtonLink to={roleHome(user.role)} variant="primary" size="sm">
                Open dashboard
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </ButtonLink>
            ) : (
              <>
                <Link to="/login" className="text-[13px] font-medium text-ink-700 transition-colors hover:text-brand-700">
                  Sign In
                </Link>
                <ButtonLink to="/register/candidate" variant="primary" size="sm">
                  Get Started
                </ButtonLink>
              </>
            )}
          </div>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-md border border-ink-200 bg-white text-ink-700 md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
        {mobileOpen && (
          <div className="border-t border-ink-200 bg-white px-5 py-4 md:hidden animate-fade-in">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV_ITEMS.map((item) => (
                <NavLink key={item.to} to={item.to} className="rounded-md px-2 py-2 text-sm font-medium text-ink-700 hover:bg-ink-100 hover:text-ink-950">
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2 border-t border-ink-200 pt-4">
              {user ? (
                <ButtonLink to={roleHome(user.role)} variant="primary" size="md">
                  Open dashboard
                </ButtonLink>
              ) : (
                <>
                  <Link to="/login" className={buttonClasses('secondary', 'md')}>
                    Sign In
                  </Link>
                  <ButtonLink to="/register/candidate" variant="primary" size="md">
                    Get Started
                  </ButtonLink>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-ink-200 bg-white">
        <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-ink-500">
              A hiring workspace built on transparent skill matching. Every score is explainable, and every
              shortlist stays in human hands.
            </p>
          </div>
          <FooterColumn title="Platform">
            <FooterLink to="/features">Features</FooterLink>
            <FooterLink to="/jobs">Open roles</FooterLink>
            <FooterLink to="/register/candidate">For candidates</FooterLink>
            <FooterLink to="/register/recruiter">For recruiters</FooterLink>
          </FooterColumn>
          <FooterColumn title="Company">
            <FooterLink to="/about">About</FooterLink>
            <FooterLink to="/about#principles">Principles</FooterLink>
            <FooterLink to="/about#security">Security</FooterLink>
          </FooterColumn>
          <FooterColumn title="Account">
            <FooterLink to="/login">Sign in</FooterLink>
            <FooterLink to="/register/candidate">Create account</FooterLink>
            <a
              href="http://localhost:8080/swagger-ui.html"
              target="_blank"
              rel="noreferrer"
              className="text-[13px] text-ink-500 transition-colors hover:text-brand-700"
            >
              API reference
            </a>
          </FooterColumn>
        </div>
        <div className="border-t border-ink-200">
          <div className="container-page flex flex-col items-start justify-between gap-2 py-5 text-[11px] text-ink-500 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} HireLens AI. Built as a full-stack engineering project.</p>
            <p>Resume analysis is automated and always requires human review.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 nx-kicker">{title}</p>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="text-[13px] text-ink-500 transition-colors hover:text-brand-700">
      {children}
    </Link>
  );
}
````

---

<a id="s121"></a>
## 121 - `frontend/src/components/Toast.tsx`

````tsx
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { cn } from './ui';

type ToastTone = 'success' | 'error' | 'info';

interface ToastItem {
  id: number;
  tone: ToastTone;
  message: string;
}

interface ToastContextValue {
  push: (tone: ToastTone, message: string) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  info: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TONE_STYLES: Record<ToastTone, { icon: ReactNode; className: string }> = {
  success: { icon: <CheckCircle2 className="h-5 w-5 text-teal-600" aria-hidden />, className: 'border-teal-200 bg-teal-50/60' },
  error: { icon: <XCircle className="h-5 w-5 text-rose-600" aria-hidden />, className: 'border-rose-200' },
  info: { icon: <Info className="h-5 w-5 text-sky-600" aria-hidden />, className: 'border-sky-200' },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const counter = useRef(0);

  const remove = useCallback((id: number) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const push = useCallback(
    (tone: ToastTone, message: string) => {
      counter.current += 1;
      const id = counter.current;
      setItems((current) => [...current.slice(-3), { id, tone, message }]);
      window.setTimeout(() => remove(id), 5200);
    },
    [remove],
  );

  const value = useMemo<ToastContextValue>(
    () => ({
      push,
      success: (message: string) => push('success', message),
      error: (message: string) => push('error', message),
      info: (message: string) => push('info', message),
    }),
    [push],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex flex-col items-center gap-2 p-4 sm:items-end sm:p-6">
        {items.map((item) => (
          <div
            key={item.id}
            role="status"
            className={cn(
              'pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg border bg-white p-3.5 shadow-lift animate-fade-up',
              TONE_STYLES[item.tone].className,
            )}
          >
            <span className="mt-0.5 shrink-0">{TONE_STYLES[item.tone].icon}</span>
            <p className="flex-1 text-sm leading-relaxed text-ink-800">{item.message}</p>
            <button
              type="button"
              onClick={() => remove(item.id)}
              aria-label="Dismiss notification"
              className="mt-0.5 rounded-md p-1 text-ink-400 transition hover:bg-ink-100 hover:text-ink-700"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used inside a ToastProvider');
  }
  return context;
}
````

---

<a id="s122"></a>
## 122 - `frontend/src/components/ui.tsx`

````tsx
import { forwardRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight, Loader2, RefreshCw } from 'lucide-react';

export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}

type ButtonVariant = 'primary' | 'brand' | 'secondary' | 'ghost' | 'danger' | 'subtle';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-brand-700 text-white hover:bg-brand-800 active:bg-brand-900 shadow-brand',
  brand: 'bg-accent-500 text-white hover:bg-accent-600 active:bg-accent-700',
  secondary: 'bg-white text-ink-800 border border-ink-200 hover:bg-brand-50 hover:border-brand-200',
  ghost: 'text-ink-600 hover:bg-brand-50 hover:text-brand-800',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
  subtle: 'bg-brand-50 text-brand-800 hover:bg-brand-100 border border-brand-200',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-[15px] gap-2',
  icon: 'h-9 w-9 justify-center',
};

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', extra?: string): string {
  return cn(
    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600/20 disabled:cursor-not-allowed disabled:opacity-55',
    VARIANTS[variant],
    SIZES[size],
    extra,
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', loading = false, className, children, disabled, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={buttonClasses(variant, size, className)}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
});

interface ButtonLinkProps {
  to: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  state?: unknown;
}

export function ButtonLink({ to, variant = 'primary', size = 'md', className, children, state }: ButtonLinkProps) {
  return (
    <Link to={to} state={state} className={buttonClasses(variant, size, className)}>
      {children}
    </Link>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('surface p-5 sm:p-6', className)}>{children}</div>;
}

type BadgeTone = 'neutral' | 'brand' | 'accent' | 'danger' | 'info';

const BADGE_TONES: Record<BadgeTone, string> = {
  neutral: 'bg-ink-100 text-ink-700 border-ink-200',
  brand: 'bg-brand-700 text-white border-brand-700',
  accent: 'bg-accent-50 text-accent-800 border-accent-200',
  danger: 'bg-rose-50 text-rose-700 border-rose-200',
  info: 'bg-sky-50 text-sky-800 border-sky-200',
};

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium',
        BADGE_TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
  className,
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="field-label" htmlFor={htmlFor}>
        {label}
        {required && <span className="ml-0.5 text-rose-500">*</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-ink-500">{hint}</p>}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input(
  { className, ...rest },
  ref,
) {
  return <input ref={ref} className={cn('field-input', className)} {...rest} />;
});

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ className, ...rest }, ref) {
    return <textarea ref={ref} className={cn('field-input min-h-[110px] resize-y', className)} {...rest} />;
  },
);

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(function Select(
  { className, children, ...rest },
  ref,
) {
  return (
    <select ref={ref} className={cn('field-input pr-9', className)} {...rest}>
      {children}
    </select>
  );
});

export function Spinner({ label = 'Loading' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-14 text-sm text-ink-500" role="status">
      <Loader2 className="h-5 w-5 animate-spin text-brand-700" aria-hidden />
      <span>{label}…</span>
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-md bg-ink-100', className)} />;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="mb-1.5 nx-kicker">{eyebrow}</p>
        )}
        <h1 className="text-[26px] font-semibold tracking-[-0.03em] text-ink-950 sm:text-[30px]">{title}</h1>
        {description && <p className="mt-2 text-sm leading-relaxed text-ink-600">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = 'default',
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: ReactNode;
  tone?: 'default' | 'brand' | 'accent';
}) {
  const tones = {
    default: 'bg-ink-50 text-ink-700',
    brand: 'bg-brand-100 text-brand-700',
    accent: 'bg-accent-100 text-accent-700',
  } as const;
  return (
    <div className="surface p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[13px] font-medium text-ink-600">{label}</p>
        {icon && <span className={cn('grid h-9 w-9 place-items-center rounded-md', tones[tone])}>{icon}</span>}
      </div>
      <p className="mt-3 text-[28px] font-semibold tracking-[-0.03em] text-ink-950">{value}</p>
      {hint && <p className="mt-1.5 text-xs text-ink-500">{hint}</p>}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center rounded-lg border border-dashed border-ink-200 bg-white/60 px-6 py-14 text-center', className)}>
      {icon && <div className="mb-4 grid h-12 w-12 place-items-center rounded-md bg-brand-50 text-brand-700">{icon}</div>}
      <h3 className="text-base font-semibold text-ink-900">{title}</h3>
      {description && <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink-600">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
  className,
}: {
  message: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div className={cn('rounded-lg border border-rose-200 bg-rose-50/70 p-5', className)}>
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden />
        <div className="flex-1">
          <p className="text-sm font-semibold text-rose-900">Something needs attention</p>
          <p className="mt-1 text-sm text-rose-800">{message}</p>
        </div>
        {onRetry && (
          <Button variant="secondary" size="sm" onClick={onRetry}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden />
            Retry
          </Button>
        )}
      </div>
    </div>
  );
}

export function ProgressBar({ value, className, barClassName }: { value: number; className?: string; barClassName?: string }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-ink-100', className)}>
      <div className={cn('h-full rounded-full bg-brand-600 transition-all duration-500', barClassName)} style={{ width: `${clamped}%` }} />
    </div>
  );
}

export function ScoreRing({ score, size = 84, label }: { score: number; size?: number; label?: string }) {
  const clamped = Math.max(0, Math.min(100, score));
  const stroke = 7;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;
  const color = clamped >= 75 ? '#2448a8' : clamped >= 45 ? '#fc5400' : '#e11d48';
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e0e7ff" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute text-center">
        <span className="block font-display text-lg font-semibold text-brand-800">{Math.round(clamped)}%</span>
        {label && <span className="block text-[10px] font-medium uppercase tracking-wide text-ink-500">{label}</span>}
      </div>
    </div>
  );
}

export function SkillChip({
  children,
  tone = 'neutral',
  title,
}: {
  children: ReactNode;
  tone?: 'neutral' | 'matched' | 'missing' | 'extra';
  title?: string;
}) {
  const tones = {
    neutral: 'bg-ink-100 text-ink-700 border-ink-200',
    matched: 'bg-brand-700 text-white border-brand-700',
    missing: 'bg-rose-50 text-rose-700 border-rose-200',
    extra: 'bg-accent-50 text-accent-800 border-accent-200',
  } as const;
  return (
    <span
      title={title}
      className={cn('inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium', tones[tone])}
    >
      {children}
    </span>
  );
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: 'md' | 'lg';
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink-950/35 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <button type="button" aria-label="Close dialog" className="absolute inset-0 cursor-default" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          'relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-lg border border-ink-200 bg-white p-6 shadow-lift animate-fade-up sm:rounded-lg',
          size === 'lg' ? 'sm:max-w-2xl' : 'sm:max-w-lg',
        )}
      >
        <div className="mb-4 pr-8">
          <h2 className="text-lg font-semibold text-ink-950">{title}</h2>
          {description && <p className="mt-1.5 text-sm text-ink-600">{description}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg text-ink-400 transition hover:bg-ink-100 hover:text-ink-700"
        >
          <span aria-hidden className="text-lg leading-none">×</span>
        </button>
        <div>{children}</div>
        {footer && <div className="mt-6 flex flex-wrap justify-end gap-2.5">{footer}</div>}
      </div>
    </div>
  );
}

export function Paginator({
  page,
  totalPages,
  onChange,
  disabled,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  disabled?: boolean;
}) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-between gap-3 pt-4">
      <p className="text-xs text-ink-500">
        Page {page + 1} of {totalPages}
      </p>
      <div className="flex items-center gap-2">
        <Button variant="secondary" size="sm" disabled={disabled || page <= 0} onClick={() => onChange(page - 1)}>
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          Previous
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={disabled || page >= totalPages - 1}
          onClick={() => onChange(page + 1)}
        >
          Next
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Button>
      </div>
    </div>
  );
}

export function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div>
        <h2 className="text-base font-semibold text-ink-950">{title}</h2>
        {description && <p className="mt-1 text-sm text-ink-600">{description}</p>}
      </div>
      {action}
    </div>
  );
}
````

---

<a id="s123"></a>
## 123 - `frontend/src/context/AuthContext.tsx`

````tsx
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { authApi, UNAUTHORIZED_EVENT } from '../lib/api';
import { clearSession, getStoredUser, getToken, setStoredUser, setToken } from '../lib/storage';
import type { AuthResponse, Role, UserSummary } from '../lib/types';

interface LoginInput {
  email: string;
  password: string;
}

interface CandidateRegisterInput {
  fullName: string;
  email: string;
  password: string;
  headline?: string;
  location?: string;
}

interface RecruiterRegisterInput {
  fullName: string;
  email: string;
  password: string;
  companyName: string;
  companyWebsite?: string;
  companyIndustry?: string;
  companyLocation?: string;
  jobTitle?: string;
}

interface AuthContextValue {
  user: UserSummary | null;
  initializing: boolean;
  isAuthenticated: boolean;
  login: (input: LoginInput) => Promise<UserSummary>;
  registerCandidate: (input: CandidateRegisterInput) => Promise<UserSummary>;
  registerRecruiter: (input: RecruiterRegisterInput) => Promise<UserSummary>;
  logout: () => void;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function roleHome(role: Role | undefined | null): string {
  switch (role) {
    case 'CANDIDATE':
      return '/candidate/dashboard';
    case 'RECRUITER':
      return '/recruiter/dashboard';
    case 'ADMIN':
      return '/admin/dashboard';
    default:
      return '/';
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserSummary | null>(() => (getToken() ? getStoredUser<UserSummary>() : null));
  const [initializing, setInitializing] = useState<boolean>(() => Boolean(getToken()));

  const applySession = useCallback((response: AuthResponse) => {
    setToken(response.token);
    setStoredUser(response.user);
    setUser(response.user);
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const refresh = useCallback(async () => {
    if (!getToken()) {
      setUser(null);
      setInitializing(false);
      return;
    }
    try {
      const me = await authApi.me();
      setStoredUser(me);
      setUser(me);
    } catch {
      clearSession();
      setUser(null);
    } finally {
      setInitializing(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const handleUnauthorized = () => setUser(null);
    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
  }, [refresh]);

  const login = useCallback(
    async (input: LoginInput) => {
      const response = await authApi.login(input);
      applySession(response);
      return response.user;
    },
    [applySession],
  );

  const registerCandidate = useCallback(
    async (input: CandidateRegisterInput) => {
      const response = await authApi.registerCandidate(input);
      applySession(response);
      return response.user;
    },
    [applySession],
  );

  const registerRecruiter = useCallback(
    async (input: RecruiterRegisterInput) => {
      const response = await authApi.registerRecruiter(input);
      applySession(response);
      return response.user;
    },
    [applySession],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      initializing,
      isAuthenticated: Boolean(user),
      login,
      registerCandidate,
      registerRecruiter,
      logout,
      refresh,
    }),
    [user, initializing, login, registerCandidate, registerRecruiter, logout, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}
````

---

<a id="s124"></a>
## 124 - `frontend/src/index.css`

````css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    color-scheme: light;
  }

  html {
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  body {
    @apply bg-ink-50 text-ink-900 font-sans antialiased;
    font-feature-settings: 'cv11', 'ss01';
  }

  ::selection {
    @apply bg-brand-200 text-brand-950;
  }

  h1,
  h2,
  h3,
  h4 {
    @apply font-sans tracking-[-0.025em];
  }

  :focus-visible {
    outline-color: theme('colors.brand.700');
  }
}

@layer components {
  .container-page {
    @apply mx-auto w-full max-w-6xl px-5 sm:px-8;
  }

  /* Crisp white surface; colour comes from accents, not heavy cards. */
  .surface {
    @apply rounded-lg border border-ink-200 bg-white;
  }

  .field-label {
    @apply mb-1.5 block text-sm font-medium text-ink-800;
  }

  .field-input {
    @apply w-full rounded-md border border-ink-200 bg-white px-3 py-2 text-sm text-ink-900 outline-none transition
      placeholder:text-ink-400
      hover:border-ink-300
      focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15
      disabled:cursor-not-allowed disabled:bg-ink-100 disabled:text-ink-400;
  }

  .field-error {
    @apply mt-1.5 text-xs font-medium text-rose-600;
  }

  .link {
    @apply font-medium text-brand-700 underline decoration-brand-300 underline-offset-4 transition hover:decoration-brand-700;
  }

  .scrollbar-thin {
    scrollbar-width: thin;
    scrollbar-color: theme('colors.brand.200') transparent;
  }

  .scrollbar-thin::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  .scrollbar-thin::-webkit-scrollbar-thumb {
    @apply rounded-full bg-brand-200;
  }

  /* Faint indigo + orange grid, masked toward the edges. */
  .grid-backdrop {
    background-image:
      linear-gradient(to right, rgba(36, 72, 168, 0.065) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(252, 84, 0, 0.05) 1px, transparent 1px);
    background-size: 64px 64px;
  }

  .noise-mask {
    mask-image: radial-gradient(ellipse at 50% 0%, black 20%, transparent 72%);
  }

  /* Soft indigo/orange bloom behind hero content. */
  .hero-glow {
    background:
      radial-gradient(55% 50% at 18% 8%, rgba(36, 72, 168, 0.11), transparent 70%),
      radial-gradient(42% 45% at 88% 20%, rgba(252, 84, 0, 0.07), transparent 72%);
  }

  .nx-kicker {
    @apply text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-700;
  }

  .nx-divider {
    @apply border-ink-200;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}
````

---

<a id="s125"></a>
## 125 - `frontend/src/lib/api.ts`

````typescript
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
````

---

<a id="s126"></a>
## 126 - `frontend/src/lib/format.ts`

````typescript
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
````

---

<a id="s127"></a>
## 127 - `frontend/src/lib/options.ts`

````typescript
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
````

---

<a id="s128"></a>
## 128 - `frontend/src/lib/storage.ts`

````typescript
const TOKEN_KEY = 'hirelens.token';
const USER_KEY = 'hirelens.user';

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string): void {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    /* storage may be unavailable in private mode */
  }
}

export function getStoredUser<T>(): T | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function setStoredUser(user: unknown): void {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    /* ignore */
  }
}

export function clearSession(): void {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch {
    /* ignore */
  }
}
````

---

<a id="s129"></a>
## 129 - `frontend/src/lib/types.ts`

````typescript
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
````

---

<a id="s130"></a>
## 130 - `frontend/src/main.tsx`

````tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Root element #root was not found in index.html');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
````

---

<a id="s131"></a>
## 131 - `frontend/src/pages/admin/Analytics.tsx`

````tsx
import { useEffect, useState } from 'react';
import { BarChart3, Briefcase, FileText, UserPlus, Users } from 'lucide-react';
import { adminApi, getErrorMessage } from '../../lib/api';
import type { AdminAnalytics } from '../../lib/types';
import {
  Badge,
  ButtonLink,
  Card,
  ErrorState,
  PageHeader,
  SectionHeading,
  Skeleton,
  StatCard,
} from '../../components/ui';
import { SkillDemandChart, StatusBreakdownChart, TrendChart } from '../../components/charts';
import { jobStatusLabel, metric } from '../../lib/format';

const ROLE_LABELS: Record<string, string> = {
  CANDIDATE: 'Candidates',
  RECRUITER: 'Recruiters',
  ADMIN: 'Administrators',
};

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AdminAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    adminApi
      .analytics()
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load platform analytics.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-56" />
        <Skeleton className="mt-3 h-4 w-96" />
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-28" />
          ))}
        </div>
        <Skeleton className="mt-6 h-80" />
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? 'Analytics unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Platform analytics"
        title="Growth, volume and skill demand"
        description="Aggregate metrics across every account, job and application in this installation."
        actions={
          <ButtonLink to="/admin/dashboard" variant="secondary" size="md">
            <BarChart3 className="h-4 w-4" aria-hidden />
            Dashboard
          </ButtonLink>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total users"
          value={data.totalUsers}
          hint={`${data.newUsersLast30Days} new in the last 30 days`}
          icon={<Users className="h-4 w-4" aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="New users (30d)"
          value={data.newUsersLast30Days}
          hint="Accounts created recently"
          icon={<UserPlus className="h-4 w-4" aria-hidden />}
          tone="accent"
        />
        <StatCard
          label="Jobs"
          value={data.totalJobs}
          hint="All statuses"
          icon={<Briefcase className="h-4 w-4" aria-hidden />}
        />
        <StatCard
          label="Applications"
          value={data.totalApplications}
          hint={`Average match ${metric(data.averageMatchScore)}%`}
          icon={<FileText className="h-4 w-4" aria-hidden />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card>
          <SectionHeading title="Application volume" description="Applications platform-wide over the last 30 days." />
          <TrendChart data={data.applicationTrend} label="Applications" height={250} />
        </Card>
        <Card>
          <SectionHeading title="User growth" description="New account creation over the last 30 days." />
          <TrendChart data={data.userGrowthTrend} label="New users" height={250} />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card>
          <SectionHeading title="Application pipeline" />
          <StatusBreakdownChart data={data.applicationStatusCounts} height={240} />
        </Card>

        <Card>
          <SectionHeading title="Accounts by role" />
          <ul className="space-y-3">
            {Object.entries(data.roleCounts).map(([role, count]) => {
              const percent = data.totalUsers === 0 ? 0 : (count / data.totalUsers) * 100;
              return (
                <li key={role}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-ink-800">{ROLE_LABELS[role] ?? role}</span>
                    <span className="text-xs text-ink-500">{count}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink-100">
                    <div
                      className={`h-full rounded-full ${
                        role === 'ADMIN' ? 'bg-accent-400' : role === 'RECRUITER' ? 'bg-sky-400' : 'bg-brand-500'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card>
          <SectionHeading title="Jobs by status" />
          <ul className="space-y-3">
            {Object.entries(data.jobStatusCounts).map(([jobStatus, count]) => {
              const percent = data.totalJobs === 0 ? 0 : (count / data.totalJobs) * 100;
              return (
                <li key={jobStatus}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-ink-800">
                      {jobStatusLabel(jobStatus as 'DRAFT' | 'OPEN' | 'CLOSED')}
                    </span>
                    <span className="text-xs text-ink-500">{count}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink-100">
                    <div className="h-full rounded-full bg-ink-400" style={{ width: `${percent}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <Card className="mt-6">
        <SectionHeading
          title="Skill demand across open roles"
          description="Which catalog skills appear most often in job requirements."
          action={<Badge tone="brand">Top {Math.min(8, data.topSkills.length)}</Badge>}
        />
        <SkillDemandChart data={data.topSkills} height={300} />
      </Card>
    </div>
  );
}
````

---

<a id="s132"></a>
## 132 - `frontend/src/pages/admin/Dashboard.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Users,
  UserX,
} from 'lucide-react';
import { adminApi, getErrorMessage } from '../../lib/api';
import type { AdminDashboard } from '../../lib/types';
import {
  Badge,
  ButtonLink,
  Card,
  ErrorState,
  PageHeader,
  SectionHeading,
  Skeleton,
  StatCard,
} from '../../components/ui';
import { StatusBreakdownChart, TrendChart } from '../../components/charts';
import { formatDate, formatRelative, metric } from '../../lib/format';

const ROLE_LABELS: Record<string, string> = {
  CANDIDATE: 'Candidates',
  RECRUITER: 'Recruiters',
  ADMIN: 'Administrators',
};

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    adminApi
      .dashboard()
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load the admin dashboard.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-3 h-4 w-96" />
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-32" />
          ))}
        </div>
        <Skeleton className="mt-6 h-72" />
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? 'Dashboard unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  const roleEntries = Object.entries(data.roleCounts);

  return (
    <div>
      <PageHeader
        eyebrow="Administration"
        title="Platform health"
        description="Users, roles, jobs and application activity across the entire installation — all live queries."
        actions={
          <ButtonLink to="/admin/analytics" variant="secondary" size="md">
            <BarChart3 className="h-4 w-4" aria-hidden />
            Full analytics
          </ButtonLink>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total users"
          value={data.totalUsers}
          hint={`${data.activeUsers} active · ${data.inactiveUsers} inactive`}
          icon={<Users className="h-4 w-4" aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="Job postings"
          value={data.totalJobs}
          hint={`${data.openJobs} currently open`}
          icon={<Briefcase className="h-4 w-4" aria-hidden />}
        />
        <StatCard
          label="Applications"
          value={data.totalApplications}
          hint="Across all companies"
          icon={<FileText className="h-4 w-4" aria-hidden />}
          tone="accent"
        />
        <StatCard
          label="Companies"
          value={data.totalCompanies}
          hint="Registered recruiter organisations"
          icon={<Building2 className="h-4 w-4" aria-hidden />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <div className="space-y-6">
          <Card>
            <SectionHeading title="Platform activity" description="Applications across all companies, last 30 days." />
            <TrendChart data={data.applicationTrend} label="Applications" height={240} />
          </Card>

          <Card>
            <SectionHeading
              title="Recent users"
              description="Newest accounts first."
              action={
                <Link to="/admin/users" className="link text-sm">
                  Manage users
                </Link>
              }
            />
            <div className="divide-y divide-ink-100 overflow-hidden rounded-xl border border-ink-200">
              {data.recentUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-3 px-4 py-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal-900 text-[11px] font-semibold text-teal-200">
                    {user.fullName
                      .split(' ')
                      .slice(0, 2)
                      .map((part) => part[0]?.toUpperCase())
                      .join('')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink-900">{user.fullName}</p>
                    <p className="truncate text-xs text-ink-500">{user.email}</p>
                  </div>
                  <Badge tone={user.role === 'ADMIN' ? 'accent' : user.role === 'RECRUITER' ? 'info' : 'neutral'}>
                    {user.role}
                  </Badge>
                  <Badge tone={user.active ? 'brand' : 'danger'}>
                    {user.active ? 'Active' : 'Inactive'}
                  </Badge>
                  <span className="hidden text-xs text-ink-400 sm:block">
                    {user.createdAt ? formatRelative(user.createdAt) : '—'}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <SectionHeading title="Application pipeline" />
            <StatusBreakdownChart data={data.applicationStatusCounts} height={220} />
          </Card>

          <Card>
            <SectionHeading title="Accounts by role" />
            <ul className="space-y-3">
              {roleEntries.map(([role, count]) => {
                const percent = data.totalUsers === 0 ? 0 : (count / data.totalUsers) * 100;
                return (
                  <li key={role}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-ink-800">{ROLE_LABELS[role] ?? role}</span>
                      <span className="text-xs text-ink-500">{count}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink-100">
                      <div
                        className={`h-full rounded-full ${
                          role === 'ADMIN' ? 'bg-accent-400' : role === 'RECRUITER' ? 'bg-sky-400' : 'bg-brand-500'
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-ink-100 pt-4 text-center">
              <div>
                <p className="font-display text-lg font-semibold text-ink-950">{data.candidates}</p>
                <p className="text-[11px] text-ink-500">Candidates</p>
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink-950">{data.recruiters}</p>
                <p className="text-[11px] text-ink-500">Recruiters</p>
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink-950">{data.admins}</p>
                <p className="text-[11px] text-ink-500">Admins</p>
              </div>
            </div>
          </Card>

          <Card>
            <SectionHeading
              title="Most requested skills"
              description="Derived from open job postings."
              action={
                <Link to="/admin/analytics" className="link text-sm">
                  All
                </Link>
              }
            />
            {data.topSkills.length === 0 ? (
              <p className="text-sm text-ink-500">No open jobs with required skills yet.</p>
            ) : (
              <ul className="space-y-2.5">
                {data.topSkills.slice(0, 6).map((skill) => (
                  <li key={skill.skill} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-ink-800">{skill.skill}</span>
                    <Badge tone="neutral">
                      {metric(skill.demand)} role{skill.demand === 1 ? '' : 's'}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>

      <Card className="mt-6 border border-teal-800 bg-teal-950 text-white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden />
            <div>
              <p className="text-sm font-semibold">Administrative actions are explicit</p>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-teal-200">
                Deactivating a user blocks their sign-in immediately. Job moderation changes public
                visibility. Both are recorded against the current data, not simulated.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <ButtonLink to="/admin/users" variant="brand" size="md">
              <UserX className="h-4 w-4" aria-hidden />
              Manage users
            </ButtonLink>
            <Link
              to="/admin/jobs"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/20 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              Moderate jobs
            </Link>
          </div>
        </div>
        <p className="mt-4 border-t border-white/10 pt-3 text-[11px] text-ink-500">
          Snapshot generated {formatDate(new Date().toISOString())} from the live database.
        </p>
      </Card>
    </div>
  );
}
````

---

<a id="s133"></a>
## 133 - `frontend/src/pages/admin/Jobs.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, ExternalLink, Search } from 'lucide-react';
import { adminApi, getErrorMessage } from '../../lib/api';
import { JOB_STATUSES } from '../../lib/options';
import type { JobStatus, JobSummary, PageResponse } from '../../lib/types';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  Input,
  Paginator,
  Select,
  Skeleton,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import {
  formatExperience,
  formatRelative,
  formatSalaryRange,
  jobStatusLabel,
  jobStatusTone,
} from '../../lib/format';

const PAGE_SIZE = 12;

export default function AdminJobsPage() {
  const toast = useToast();
  const [status, setStatus] = useState<'' | JobStatus>('');
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<JobSummary> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    adminApi
      .jobs({ status: status || undefined, query: search || undefined, page, size: PAGE_SIZE })
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load jobs.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [status, search, page, reloadKey]);

  const moderate = async (job: JobSummary, next: JobStatus) => {
    if (next === 'CLOSED') {
      const confirmed = window.confirm(
        `Close "${job.title}"? It will disappear from the public job board immediately.`,
      );
      if (!confirmed) return;
    }
    setBusyId(job.id);
    try {
      await adminApi.setJobStatus(job.id, next);
      toast.success(`Job set to ${jobStatusLabel(next).toLowerCase()}.`);
      setReloadKey((key) => key + 1);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not moderate this job.'));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1.5 nx-kicker">Job moderation</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">All job postings</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-600">
            Review every role across companies. Closing a job removes it from public listings; opening it
            restores visibility.
          </p>
        </div>
        <ButtonLink to="/admin/users" variant="secondary" size="md">
          Manage users
        </ButtonLink>
      </div>

      <Card className="mb-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_auto]">
          <form
            className="relative"
            onSubmit={(event) => {
              event.preventDefault();
              setPage(0);
              setSearch(query.trim());
            }}
          >
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
            <Input
              aria-label="Search jobs"
              placeholder="Title or company"
              className="pl-10"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </form>
          <Select
            aria-label="Filter by status"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value as '' | JobStatus);
              setPage(0);
            }}
          >
            <option value="">All statuses</option>
            {JOB_STATUSES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Button
            variant="secondary"
            onClick={() => {
              setPage(0);
              setSearch(query.trim());
            }}
          >
            Search
          </Button>
        </div>
      </Card>

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-28" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : !data || data.content.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-6 w-6" />}
          title="No jobs match those filters"
          description="Try a different status or search term."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setStatus('');
                setQuery('');
                setSearch('');
                setPage(0);
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-ink-600">
            {data.totalElements} job{data.totalElements === 1 ? '' : 's'}
          </p>
          <div className="space-y-3">
            {data.content.map((job) => (
              <Card key={job.id}>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate text-[15px] font-semibold text-ink-950">{job.title}</h2>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${jobStatusTone(job.status)}`}>
                        {jobStatusLabel(job.status)}
                      </span>
                      <Badge tone="neutral">{job.applicantCount} applicant{job.applicantCount === 1 ? '' : 's'}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-ink-600">
                      {job.companyName} Â· {job.location || 'Location flexible'} Â·{' '}
                      {formatExperience(job.minExperience, job.maxExperience)}
                    </p>
                    <p className="mt-1 text-xs text-ink-500">
                      {formatSalaryRange(job.salaryMin, job.salaryMax, job.currency)} Â· posted{' '}
                      {formatRelative(job.postedAt ?? job.createdAt)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                    <Link
                      to={`/jobs/${job.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-ink-200 bg-white px-3 text-sm font-semibold text-ink-800 shadow-sm transition hover:border-ink-300 hover:bg-ink-50"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      View
                    </Link>
                    <Button
                      variant="secondary"
                      size="sm"
                      loading={busyId === job.id}
                      onClick={() => moderate(job, 'OPEN')}
                      disabled={job.status === 'OPEN'}
                    >
                      Open
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-rose-600 hover:bg-rose-50"
                      loading={busyId === job.id}
                      onClick={() => moderate(job, 'CLOSED')}
                      disabled={job.status === 'CLOSED'}
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <Paginator page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
````

---

<a id="s134"></a>
## 134 - `frontend/src/pages/admin/Users.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Search, ShieldCheck, UserCheck, UserX } from 'lucide-react';
import { adminApi, getErrorMessage } from '../../lib/api';
import type { PageResponse, Role, UserSummary } from '../../lib/types';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  Input,
  Paginator,
  Select,
  Skeleton,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import { useAuth } from '../../context/AuthContext';
import { formatDate, formatRelative } from '../../lib/format';

const PAGE_SIZE = 12;

export default function AdminUsersPage() {
  const toast = useToast();
  const { user: me } = useAuth();
  const [role, setRole] = useState<'' | Role>('');
  const [active, setActive] = useState<'' | 'true' | 'false'>('');
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<UserSummary> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let activeRun = true;
    setLoading(true);
    setError(null);
    adminApi
      .users({
        role: role || undefined,
        active: active === '' ? undefined : active === 'true',
        query: search || undefined,
        page,
        size: PAGE_SIZE,
      })
      .then((response) => {
        if (activeRun) setData(response);
      })
      .catch((err) => {
        if (activeRun) setError(getErrorMessage(err, 'Could not load users.'));
      })
      .finally(() => {
        if (activeRun) setLoading(false);
      });
    return () => {
      activeRun = false;
    };
  }, [role, active, search, page, reloadKey]);

  const toggleActive = async (target: UserSummary) => {
    const next = !target.active;
    if (!next && !window.confirm(`Deactivate ${target.fullName}? They will be signed out and blocked from signing in.`)) {
      return;
    }
    setBusyId(target.id);
    try {
      await adminApi.setUserActive(target.id, next);
      toast.success(next ? 'User activated.' : 'User deactivated.');
      setReloadKey((key) => key + 1);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update this user.'));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1.5 nx-kicker">User management</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">Accounts & access</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-600">
            Search accounts by name or email, filter by role and activation, then revoke or restore access.
          </p>
        </div>
        <ButtonLink to="/admin/jobs" variant="secondary" size="md">
          Review jobs
        </ButtonLink>
      </div>

      <Card className="mb-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_auto]">
          <form
            className="relative"
            onSubmit={(event) => {
              event.preventDefault();
              setPage(0);
              setSearch(query.trim());
            }}
          >
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
            <Input
              aria-label="Search users"
              placeholder="Name or email"
              className="pl-10"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </form>
          <Select
            aria-label="Filter by role"
            value={role}
            onChange={(event) => {
              setRole(event.target.value as '' | Role);
              setPage(0);
            }}
          >
            <option value="">All roles</option>
            <option value="CANDIDATE">Candidates</option>
            <option value="RECRUITER">Recruiters</option>
            <option value="ADMIN">Administrators</option>
          </Select>
          <Select
            aria-label="Filter by active status"
            value={active}
            onChange={(event) => {
              setActive(event.target.value as '' | 'true' | 'false');
              setPage(0);
            }}
          >
            <option value="">Any status</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </Select>
          <Button
            variant="secondary"
            onClick={() => {
              setPage(0);
              setSearch(query.trim());
            }}
          >
            Search
          </Button>
        </div>
      </Card>

      {loading ? (
        <div className="space-y-2">
          {[0, 1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-16" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : !data || data.content.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" />}
          title="No users match those filters"
          description="Try a different role, status or search term."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setRole('');
                setActive('');
                setQuery('');
                setSearch('');
                setPage(0);
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-ink-600">
            {data.totalElements} account{data.totalElements === 1 ? '' : 's'}
          </p>
          <div className="surface overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm">
                <thead>
                  <tr className="border-b border-ink-200 bg-ink-50 text-left text-[11px] uppercase tracking-wide text-ink-500">
                    <th className="px-5 py-3 font-semibold">User</th>
                    <th className="px-3 py-3 font-semibold">Role</th>
                    <th className="px-3 py-3 font-semibold">Status</th>
                    <th className="px-3 py-3 font-semibold">Joined</th>
                    <th className="px-5 py-3 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {data.content.map((user) => (
                    <tr key={user.id} className="transition hover:bg-ink-50/60">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal-900 text-[11px] font-semibold text-teal-200">
                            {user.fullName
                              .split(' ')
                              .slice(0, 2)
                              .map((part) => part[0]?.toUpperCase())
                              .join('')}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-ink-900">
                              {user.fullName}
                              {me?.id === user.id && <span className="ml-1.5 text-[11px] text-ink-400">(you)</span>}
                            </p>
                            <p className="truncate text-xs text-ink-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3.5">
                        <Badge tone={user.role === 'ADMIN' ? 'accent' : user.role === 'RECRUITER' ? 'info' : 'neutral'}>
                          {user.role === 'ADMIN' && <ShieldCheck className="h-3 w-3" aria-hidden />}
                          {user.role}
                        </Badge>
                      </td>
                      <td className="px-3 py-3.5">
                        <Badge tone={user.active ? 'brand' : 'danger'}>{user.active ? 'Active' : 'Inactive'}</Badge>
                      </td>
                      <td className="px-3 py-3.5 text-xs text-ink-600">
                        <p>{formatDate(user.createdAt)}</p>
                        <p className="text-ink-400">{user.createdAt ? formatRelative(user.createdAt) : ''}</p>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Button
                          variant={user.active ? 'ghost' : 'secondary'}
                          size="sm"
                          className={user.active ? 'text-rose-600 hover:bg-rose-50' : ''}
                          loading={busyId === user.id}
                          disabled={me?.id === user.id && user.active}
                          onClick={() => toggleActive(user)}
                          title={me?.id === user.id && user.active ? 'You cannot deactivate yourself' : undefined}
                        >
                          {user.active ? (
                            <>
                              <UserX className="h-3.5 w-3.5" aria-hidden />
                              Deactivate
                            </>
                          ) : (
                            <>
                              <UserCheck className="h-3.5 w-3.5" aria-hidden />
                              Activate
                            </>
                          )}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Paginator page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
````

---

<a id="s135"></a>
## 135 - `frontend/src/pages/candidate/Applications.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  FileText,
  MessageSquare,
  Search,
  Undo2,
} from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import { APPLICATION_STATUSES } from '../../lib/options';
import type { Application, ApplicationStatus, PageResponse } from '../../lib/types';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  ErrorState,
  Paginator,
  ScoreRing,
  Select,
  Skeleton,
  SkillChip,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import {
  applicationStatusLabel,
  applicationStatusTone,
  formatDateTime,
  formatRelative,
} from '../../lib/format';

const PAGE_SIZE = 8;

export default function CandidateApplicationsPage() {
  const toast = useToast();
  const [status, setStatus] = useState<'' | ApplicationStatus>('');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<Application> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
      .applications({ status: status || undefined, page, size: PAGE_SIZE })
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load your applications.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [status, page, reloadKey]);

  const handleWithdraw = async (application: Application) => {
    if (!window.confirm(`Withdraw your application for ${application.job.title}? Recruiters will see it as withdrawn.`)) {
      return;
    }
    setBusyId(application.id);
    try {
      await candidateApi.withdraw(application.id);
      toast.success('Application withdrawn.');
      setReloadKey((key) => key + 1);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not withdraw this application.'));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1.5 nx-kicker">Applications</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">Your application pipeline</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-600">
            Status changes are made by recruiters. Everything here is read live from the database.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select
            aria-label="Filter by status"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value as '' | ApplicationStatus);
              setPage(0);
            }}
            className="w-44"
          >
            <option value="">All statuses</option>
            {APPLICATION_STATUSES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Link to="/candidate/jobs" className="link whitespace-nowrap text-sm">
            Find roles
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-40" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : !data || data.content.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-6 w-6" />}
          title={status ? 'No applications with that status' : 'No applications yet'}
          description={
            status
              ? 'Try a different status filter to see the rest of your pipeline.'
              : 'Browse roles to see your skill match, then apply with the resume you want reviewed.'
          }
          action={
            <Link
              to="/candidate/jobs"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-brand-700 px-3.5 text-sm font-semibold text-white shadow-brand transition hover:bg-brand-800"
            >
              <Search className="h-3.5 w-3.5" aria-hidden />
              Browse open roles
            </Link>
          }
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-ink-600">
            {data.totalElements} application{data.totalElements === 1 ? '' : 's'}
          </p>
          <div className="space-y-4">
            {data.content.map((application) => {
              const expanded = expandedId === application.id;
              const canWithdraw = application.status !== 'WITHDRAWN' && application.status !== 'HIRED';
              return (
                <Card key={application.id}>
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-teal-900 text-[11px] font-semibold text-teal-200">
                          {application.job.companyName.slice(0, 2).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <h2 className="truncate text-[15px] font-semibold text-ink-950">
                            {application.job.title}
                          </h2>
                          <p className="text-xs text-ink-500">
                            {application.job.companyName} Â· {application.job.location || 'Location flexible'}
                          </p>
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${applicationStatusTone(
                            application.status,
                          )}`}
                        >
                          {applicationStatusLabel(application.status)}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-500">
                        <span>Applied {formatRelative(application.appliedAt)}</span>
                        <span>Updated {formatRelative(application.updatedAt)}</span>
                        <span>Resume: {application.resume.originalFilename}</span>
                      </div>

                      {application.recruiterNote && (
                        <div className="mt-3 flex items-start gap-2 rounded-lg border border-ink-200 bg-ink-50 p-2.5 text-sm text-ink-700">
                          <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-400" aria-hidden />
                          {application.recruiterNote}
                        </div>
                      )}

                      {expanded && (
                        <div className="mt-4 space-y-4 border-t border-ink-100 pt-4">
                          {application.coverLetter ? (
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">
                                Your cover letter
                              </p>
                              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-ink-700">
                                {application.coverLetter}
                              </p>
                            </div>
                          ) : (
                            <p className="text-sm text-ink-500">No cover letter was submitted.</p>
                          )}

                          {application.match && (
                            <div className="grid gap-4 sm:grid-cols-2">
                              <div>
                                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-brand-700">
                                  Matched skills
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {application.match.matchedSkills.length > 0 ? (
                                    application.match.matchedSkills.map((skill) => (
                                      <SkillChip key={skill} tone="matched">
                                        {skill}
                                      </SkillChip>
                                    ))
                                  ) : (
                                    <span className="text-xs text-ink-500">None matched.</span>
                                  )}
                                </div>
                              </div>
                              <div>
                                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-rose-700">
                                  Missing required skills
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {application.match.missingSkills.length > 0 ? (
                                    application.match.missingSkills.map((skill) => (
                                      <SkillChip key={skill} tone="missing">
                                        {skill}
                                      </SkillChip>
                                    ))
                                  ) : (
                                    <span className="text-xs text-ink-500">All required skills covered.</span>
                                  )}
                                </div>
                              </div>
                              <p className="text-xs text-ink-500 sm:col-span-2">{application.match.explanation}</p>
                            </div>
                          )}

                          <div className="flex flex-wrap items-center gap-3 text-xs text-ink-500">
                            <span>Submitted {formatDateTime(application.appliedAt)}</span>
                            <span>Last update {formatDateTime(application.updatedAt)}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 border-t border-ink-100 pt-3 lg:w-48 lg:shrink-0 lg:flex-col lg:items-stretch lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                      {application.match && (
                        <div className="flex items-center gap-2">
                          <ScoreRing score={application.match.score} size={52} />
                          <div className="text-xs text-ink-500">
                            <p className="font-semibold text-ink-800">Skill match</p>
                            <p>
                              {application.match.matchedSkills.length}/{application.match.requiredSkills.length} required
                            </p>
                          </div>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2 lg:flex-col">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setExpandedId(expanded ? null : application.id)}
                        >
                          {expanded ? (
                            <>
                              <ChevronUp className="h-3.5 w-3.5" aria-hidden />
                              Hide details
                            </>
                          ) : (
                            <>
                              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
                              View details
                            </>
                          )}
                        </Button>
                        {canWithdraw && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-rose-600 hover:bg-rose-50"
                            loading={busyId === application.id}
                            onClick={() => handleWithdraw(application)}
                          >
                            <Undo2 className="h-3.5 w-3.5" aria-hidden />
                            Withdraw
                          </Button>
                        )}
                        {application.status === 'WITHDRAWN' && <Badge tone="neutral">Withdrawn</Badge>}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
          <Paginator page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
````

---

<a id="s136"></a>
## 136 - `frontend/src/pages/candidate/Dashboard.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  FileText,
  Gauge,
  Sparkles,
  Target,
  Upload,
} from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import type { CandidateDashboard } from '../../lib/types';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  PageHeader,
  ProgressBar,
  SectionHeading,
  Skeleton,
  StatCard,
} from '../../components/ui';
import { StatusBreakdownChart } from '../../components/charts';
import JobCard from '../../components/JobCard';
import { useAuth } from '../../context/AuthContext';
import { applicationStatusLabel, applicationStatusTone, formatRelative, metric } from '../../lib/format';

export default function CandidateDashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<CandidateDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
      .dashboard()
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load your dashboard.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error || !data) {
    return <ErrorState message={error ?? 'Dashboard unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Candidate workspace"
        title={`Welcome back, ${user?.fullName.split(' ')[0] ?? 'there'}`}
        description="Your live match data, application pipeline and skill gaps — computed from your own records."
        actions={
          <>
            <ButtonLink to="/candidate/jobs" variant="secondary" size="md">
              <Briefcase className="h-4 w-4" aria-hidden />
              Browse roles
            </ButtonLink>
            <ButtonLink to="/candidate/resumes" variant="primary" size="md">
              <Upload className="h-4 w-4" aria-hidden />
              Manage resumes
            </ButtonLink>
          </>
        }
      />

      {!data.primaryResume && (
        <Card className="mb-6 border-accent-200 bg-accent-50">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-accent-700" aria-hidden />
              <div>
                <p className="text-sm font-semibold text-accent-900">Add a resume to unlock match scores</p>
                <p className="mt-1 text-sm text-accent-800">
                  Upload a PDF or DOCX resume. We extract your skills so every role can show a real overlap
                  score.
                </p>
              </div>
            </div>
            <ButtonLink to="/candidate/resumes" variant="primary" size="sm">
              Upload resume
            </ButtonLink>
          </div>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Applications"
          value={data.totalApplications}
          hint={`${data.activeApplications} still active`}
          icon={<FileText className="h-4 w-4" aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="In interview"
          value={data.interviews}
          hint={`${data.offers} offer${data.offers === 1 ? '' : 's'} received`}
          icon={<CalendarCheck className="h-4 w-4" aria-hidden />}
          tone="accent"
        />
        <StatCard
          label="Resume skills"
          value={data.skillCount}
          hint={`${data.resumeCount} resume${data.resumeCount === 1 ? '' : 's'} on file`}
          icon={<CheckCircle2 className="h-4 w-4" aria-hidden />}
        />
        <StatCard
          label="Profile completion"
          value={`${data.profileCompletion}%`}
          hint="Complete your profile for better context"
          icon={<Gauge className="h-4 w-4" aria-hidden />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <section>
            <SectionHeading
              title="Recommended for you"
              description="Open roles ranked by the share of required skills your primary resume covers."
              action={
                <Link to="/candidate/jobs" className="link text-sm">
                  View all
                </Link>
              }
            />
            {data.recommendedJobs.length === 0 ? (
              <EmptyState
                icon={<Briefcase className="h-6 w-6" />}
                title="No recommendations yet"
                description="Once a resume is parsed, open roles will be ranked against your extracted skills."
                action={
                  <ButtonLink to="/candidate/jobs" variant="secondary" size="sm">
                    Browse all roles
                  </ButtonLink>
                }
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {data.recommendedJobs.map((item) => (
                  <JobCard
                    key={item.job.id}
                    job={item.job}
                    match={item.match}
                    applied={item.applied}
                    showScore
                    to={`/candidate/jobs/${item.job.id}`}
                  />
                ))}
              </div>
            )}
          </section>

          <section>
            <SectionHeading
              title="Recent applications"
              description="Every status change here comes from a recruiter action in the database."
              action={
                <Link to="/candidate/applications" className="link text-sm">
                  Manage
                </Link>
              }
            />
            {data.recentApplications.length === 0 ? (
              <EmptyState
                icon={<FileText className="h-6 w-6" />}
                title="You have not applied yet"
                description="Open a role to see your skill match, then apply with the resume you want reviewed."
                action={
                  <ButtonLink to="/candidate/jobs" variant="primary" size="sm">
                    Find a role
                  </ButtonLink>
                }
              />
            ) : (
              <div className="surface divide-y divide-ink-100 overflow-hidden">
                {data.recentApplications.map((application) => (
                  <Link
                    key={application.id}
                    to="/candidate/applications"
                    className="flex items-center gap-3 px-5 py-4 transition hover:bg-ink-50"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-teal-900 text-[11px] font-semibold text-teal-200">
                      {application.job.companyName.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink-900">{application.job.title}</p>
                      <p className="truncate text-xs text-ink-500">
                        {application.job.companyName} · applied {formatRelative(application.appliedAt)}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${applicationStatusTone(
                        application.status,
                      )}`}
                    >
                      {applicationStatusLabel(application.status)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="space-y-6">
          <Card>
            <SectionHeading title="Application pipeline" />
            <StatusBreakdownChart data={data.applicationStatusCounts} height={200} />
          </Card>

          <Card>
            <SectionHeading
              title="Top skills to learn"
              description="Most requested skills you do not yet have."
              action={
                <Link to="/candidate/skill-gap" className="link text-sm">
                  Details
                </Link>
              }
            />
            {data.topMissingSkills.length === 0 ? (
              <div className="flex items-center gap-2.5 rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm text-brand-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
                No obvious gaps in the currently open roles.
              </div>
            ) : (
              <ul className="space-y-3">
                {data.topMissingSkills.slice(0, 5).map((skill) => (
                  <li key={skill.skill}>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-medium text-ink-800">{skill.skill}</span>
                      <span className="text-xs text-ink-500">
                        {metric(skill.demand)} role{skill.demand === 1 ? '' : 's'}
                      </span>
                    </div>
                    <ProgressBar
                      className="mt-1.5"
                      value={(skill.demand / Math.max(1, data.topMissingSkills[0].demand)) * 100}
                      barClassName="bg-accent-400"
                    />
                  </li>
                ))}
              </ul>
            )}
            <ButtonLink to="/candidate/skill-gap" variant="secondary" size="sm" className="mt-4 w-full">
              <Target className="h-4 w-4" aria-hidden />
              Open skill gap analysis
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </ButtonLink>
          </Card>

          <Card>
            <SectionHeading title="Profile completion" />
            <div className="flex items-baseline justify-between">
              <p className="font-display text-3xl font-semibold text-ink-950">{data.profileCompletion}%</p>
              <Badge tone={data.profileCompletion >= 70 ? 'brand' : 'accent'}>
                {data.profileCompletion >= 70 ? 'Looking good' : 'Add more detail'}
              </Badge>
            </div>
            <ProgressBar value={data.profileCompletion} className="mt-3" />
            <p className="mt-3 text-xs leading-relaxed text-ink-500">
              Completion is calculated from your headline, bio, location, phone, experience and education.
            </p>
            <ButtonLink to="/candidate/profile" variant="secondary" size="sm" className="mt-4 w-full">
              Edit profile
            </ButtonLink>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div>
      <Skeleton className="h-8 w-64" />
      <Skeleton className="mt-3 h-4 w-96" />
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((key) => (
          <Skeleton key={key} className="h-32" />
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Skeleton className="h-72" />
        <Skeleton className="h-72" />
      </div>
    </div>
  );
}
````

---

<a id="s137"></a>
## 137 - `frontend/src/pages/candidate/JobDetail.tsx`

````tsx
import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import type { JobDetail, ResumeSummary } from '../../lib/types';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  ErrorState,
  Field,
  ScoreRing,
  Select,
  SkillChip,
  Skeleton,
  Textarea,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import {
  employmentTypeLabel,
  formatDate,
  formatExperience,
  formatSalaryRange,
  workModeLabel,
} from '../../lib/format';

export default function CandidateJobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const jobId = Number(id);
  const navigate = useNavigate();
  const toast = useToast();
  const [job, setJob] = useState<JobDetail | null>(null);
  const [resumes, setResumes] = useState<ResumeSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [resumeId, setResumeId] = useState<string>('');
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isFinite(jobId)) {
      setError('Invalid job reference.');
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    Promise.all([candidateApi.job(jobId), candidateApi.resumes()])
      .then(([jobResponse, resumeResponse]) => {
        if (!active) return;
        setJob(jobResponse);
        setResumes(resumeResponse);
        const preferred = resumeResponse.find((resume) => resume.primary) ?? resumeResponse[0];
        setResumeId(preferred ? String(preferred.id) : '');
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load this role.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [jobId, reloadKey]);

  const handleApply = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!job) return;
    if (!resumeId) {
      setFormError('Select a resume for this application.');
      return;
    }
    setApplying(true);
    setFormError(null);
    try {
      await candidateApi.apply({
        jobId: job.id,
        resumeId: Number(resumeId),
        coverLetter: coverLetter.trim() || undefined,
      });
      toast.success('Application submitted.');
      navigate('/candidate/applications');
    } catch (err) {
      setFormError(getErrorMessage(err, 'Could not submit your application.'));
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Skeleton className="h-4 w-32" />
        <div className="mt-5 grid gap-6 lg:grid-cols-[1.55fr_1fr]">
          <Skeleton className="h-[520px]" />
          <Skeleton className="h-80" />
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div>
        <Link to="/candidate/jobs" className="link inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to jobs
        </Link>
        <div className="mt-5">
          <ErrorState message={error ?? 'Role not found.'} onRetry={() => setReloadKey((key) => key + 1)} />
        </div>
      </div>
    );
  }

  const match = job.match;

  return (
    <div>
      <Link to="/candidate/jobs" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-ink-950">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to job discovery
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:items-start">
        <div className="space-y-5">
          <Card>
            <div className="flex items-start gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-teal-900 text-base font-semibold text-teal-200">
                {job.companyName.slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={job.status === 'OPEN' ? 'brand' : 'neutral'}>{job.status}</Badge>
                  {job.applied && (
                    <Badge tone="info">
                      <CheckCircle2 className="h-3 w-3" aria-hidden />
                      Applied
                    </Badge>
                  )}
                </div>
                <h1 className="mt-2 text-2xl font-semibold leading-tight text-ink-950 sm:text-3xl">{job.title}</h1>
                <p className="mt-1.5 text-sm font-medium text-ink-700">{job.companyName}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-ink-600">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-ink-400" aria-hidden />
                    {job.location || 'Location flexible'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-ink-400" aria-hidden />
                    {employmentTypeLabel(job.employmentType)} · {workModeLabel(job.workMode)}
                  </span>
                  <span>{formatExperience(job.minExperience, job.maxExperience)}</span>
                </div>
              </div>
            </div>
            <div className="mt-5 grid gap-3 border-t border-ink-100 pt-5 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-ink-500">Salary</p>
                <p className="mt-1 text-sm font-semibold text-ink-900">
                  {formatSalaryRange(job.salaryMin, job.salaryMax, job.currency)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-ink-500">Applicants</p>
                <p className="mt-1 text-sm font-semibold text-ink-900">{job.applicantCount}</p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-ink-500">Closing date</p>
                <p className="mt-1 text-sm font-semibold text-ink-900">
                  {job.closingDate ? formatDate(job.closingDate) : 'Open until filled'}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-ink-950">About the role</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-700">
              {job.description
                .split(/\n{2,}/)
                .filter((paragraph) => paragraph.trim().length > 0)
                .map((paragraph, index) => (
                  <p key={index} className="whitespace-pre-line">
                    {paragraph.trim()}
                  </p>
                ))}
            </div>
            {job.responsibilities && (
              <>
                <h2 className="mt-6 text-lg font-semibold text-ink-950">Responsibilities</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-700">{job.responsibilities}</p>
              </>
            )}
            {job.qualifications && (
              <>
                <h2 className="mt-6 text-lg font-semibold text-ink-950">Qualifications</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-700">{job.qualifications}</p>
              </>
            )}
          </Card>

          {match && (
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-ink-950">Your skill match</h2>
                  <p className="mt-1 text-sm text-ink-600">{match.explanation}</p>
                </div>
                <ScoreRing score={match.score} size={78} label="match" />
              </div>

              <div className="mt-5 space-y-4">
                <SkillGroup
                  title={`Matched skills (${match.matchedSkills.length}/${match.requiredSkills.length})`}
                  empty="No required skills matched yet."
                >
                  {match.matchedSkills.map((skill) => (
                    <SkillChip key={skill} tone="matched">
                      {skill}
                    </SkillChip>
                  ))}
                </SkillGroup>
                <SkillGroup title={`Missing skills (${match.missingSkills.length})`} empty="You cover every required skill.">
                  {match.missingSkills.map((skill) => (
                    <SkillChip key={skill} tone="missing">
                      {skill}
                    </SkillChip>
                  ))}
                </SkillGroup>
                {match.additionalSkills.length > 0 && (
                  <SkillGroup title="Additional skills on your resume" empty="">
                    {match.additionalSkills.map((skill) => (
                      <SkillChip key={skill} tone="extra">
                        {skill}
                      </SkillChip>
                    ))}
                  </SkillGroup>
                )}
              </div>
              <p className="mt-5 flex items-start gap-2 rounded-lg bg-ink-50 p-3 text-[11px] leading-relaxed text-ink-500">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                Automated overlap only — it does not read context, seniority or achievements. A recruiter
                reviews the full resume before any decision.
              </p>
            </Card>
          )}
        </div>

        <div className="space-y-5 lg:sticky lg:top-24">
          <Card>
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">Required skills</h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {job.requiredSkills.map((skill) => (
                <SkillChip key={skill} tone={match?.matchedSkills.includes(skill) ? 'matched' : match ? 'missing' : 'neutral'}>
                  {skill}
                </SkillChip>
              ))}
            </div>
          </Card>

          {job.applied ? (
            <Card className="border-brand-200 bg-brand-50">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-brand-900">Application submitted</p>
                  <p className="mt-1 text-sm text-brand-800">
                    Track status changes in your applications list. Recruiters move it through the pipeline.
                  </p>
                </div>
              </div>
              <ButtonLink to="/candidate/applications" variant="primary" size="md" className="mt-4 w-full">
                View my applications
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </Card>
          ) : job.status !== 'OPEN' ? (
            <Card>
              <p className="text-sm text-ink-600">This role is not currently accepting applications.</p>
            </Card>
          ) : resumes.length === 0 ? (
            <Card className="border-accent-200 bg-accent-50">
              <p className="text-sm font-semibold text-accent-900">A resume is required to apply</p>
              <p className="mt-1 text-sm text-accent-800">
                Upload a PDF or DOCX resume so the recruiter receives it with your application.
              </p>
              <ButtonLink to="/candidate/resumes" variant="primary" size="sm" className="mt-3 w-full">
                Upload a resume
              </ButtonLink>
            </Card>
          ) : (
            <Card>
              <h2 className="flex items-center gap-2 text-base font-semibold text-ink-950">
                <Sparkles className="h-4 w-4 text-brand-700" aria-hidden />
                Apply with a resume
              </h2>
              <form onSubmit={handleApply} className="mt-3 space-y-4">
                {formError && (
                  <p className="rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-xs text-rose-800">{formError}</p>
                )}
                <Field label="Resume" htmlFor="resumeId" required>
                  <Select id="resumeId" value={resumeId} onChange={(event) => setResumeId(event.target.value)}>
                    {resumes.map((resume) => (
                      <option key={resume.id} value={resume.id}>
                        {resume.originalFilename}
                        {resume.primary ? ' (primary)' : ''}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field
                  label="Cover letter"
                  htmlFor="coverLetter"
                  hint="Optional. Explain your fit beyond the skill overlap."
                >
                  <Textarea
                    id="coverLetter"
                    value={coverLetter}
                    onChange={(event) => setCoverLetter(event.target.value)}
                    maxLength={4000}
                    placeholder="Why this role, and what you would bring to it."
                    className="min-h-[120px]"
                  />
                </Field>
                <Button type="submit" size="lg" loading={applying} className="w-full">
                  <Send className="h-4 w-4" aria-hidden />
                  Submit application
                </Button>
                <p className="text-[11px] leading-relaxed text-ink-500">
                  Your match score is computed from the resume you select and shown alongside your application
                  to the recruiter.
                </p>
              </form>
            </Card>
          )}

          <Card>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500">Hiring team</p>
            <p className="mt-2 text-sm font-semibold text-ink-900">{job.recruiterName}</p>
            <p className="text-sm text-ink-600">{job.companyName}</p>
          </Card>
        </div>
      </div>
    </div>
  );
}

function SkillGroup({ title, empty, children }: { title: string; empty: string; children: React.ReactNode }) {
  const hasChildren = Array.isArray(children) ? children.length > 0 : Boolean(children);
  return (
    <div>
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-500">{title}</p>
      {hasChildren ? (
        <div className="flex flex-wrap gap-1.5">{children}</div>
      ) : (
        empty && <p className="text-xs text-ink-500">{empty}</p>
      )}
    </div>
  );
}
````

---

<a id="s138"></a>
## 138 - `frontend/src/pages/candidate/Jobs.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Briefcase, Search, SlidersHorizontal, Target, X } from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import { EMPLOYMENT_TYPES, WORK_MODES } from '../../lib/options';
import type { EmploymentType, JobWithMatch, PageResponse, WorkMode } from '../../lib/types';
import JobCard from '../../components/JobCard';
import {
  Button,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  Input,
  Paginator,
  Select,
  Skeleton,
} from '../../components/ui';

interface Filters {
  query: string;
  location: string;
  employmentType: '' | EmploymentType;
  workMode: '' | WorkMode;
}

const EMPTY_FILTERS: Filters = { query: '', location: '', employmentType: '', workMode: '' };
const PAGE_SIZE = 9;

export default function CandidateJobsPage() {
  const [draft, setDraft] = useState<Filters>(EMPTY_FILTERS);
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<JobWithMatch> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
      .jobs({
        query: filters.query || undefined,
        location: filters.location || undefined,
        employmentType: filters.employmentType || undefined,
        workMode: filters.workMode || undefined,
        page,
        size: PAGE_SIZE,
      })
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load roles.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [filters, page, reloadKey]);

  const applyFilters = (event: React.FormEvent) => {
    event.preventDefault();
    setPage(0);
    setFilters({
      query: draft.query.trim(),
      location: draft.location.trim(),
      employmentType: draft.employmentType,
      workMode: draft.workMode,
    });
  };

  const resetFilters = () => {
    setDraft(EMPTY_FILTERS);
    setFilters(EMPTY_FILTERS);
    setPage(0);
  };

  const activeFilterCount = [filters.query, filters.location, filters.employmentType, filters.workMode].filter(
    Boolean,
  ).length;

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="mb-1.5 nx-kicker">Job discovery</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">Roles ranked by your real overlap</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">
            Each score is the share of a roleâ€™s required skills found in your primary resume. Missing skills
            are shown up front.
          </p>
        </div>
        <ButtonLink to="/candidate/skill-gap" variant="secondary" size="md">
          <Target className="h-4 w-4" aria-hidden />
          Skill gap analysis
        </ButtonLink>
      </div>

      <Card className="mb-6">
        <form onSubmit={applyFilters} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.9fr_0.9fr_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
            <Input
              aria-label="Search jobs"
              placeholder="Title, company or skill"
              className="pl-10"
              value={draft.query}
              onChange={(event) => setDraft((current) => ({ ...current, query: event.target.value }))}
            />
          </div>
          <Input
            aria-label="Location"
            placeholder="Location"
            value={draft.location}
            onChange={(event) => setDraft((current) => ({ ...current, location: event.target.value }))}
          />
          <Select
            aria-label="Employment type"
            value={draft.employmentType}
            onChange={(event) =>
              setDraft((current) => ({ ...current, employmentType: event.target.value as Filters['employmentType'] }))
            }
          >
            <option value="">All types</option>
            {EMPLOYMENT_TYPES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Select
            aria-label="Work mode"
            value={draft.workMode}
            onChange={(event) =>
              setDraft((current) => ({ ...current, workMode: event.target.value as Filters['workMode'] }))
            }
          >
            <option value="">All modes</option>
            {WORK_MODES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Button type="submit" variant="primary" size="md">
            <SlidersHorizontal className="h-4 w-4" aria-hidden />
            Filter
          </Button>
        </form>
        {activeFilterCount > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink-500">
            <span>
              {activeFilterCount} filter{activeFilterCount === 1 ? '' : 's'} active
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-md border border-ink-200 bg-white px-2 py-1 font-medium text-ink-700 transition hover:bg-ink-50"
            >
              <X className="h-3 w-3" aria-hidden />
              Clear
            </button>
          </div>
        )}
      </Card>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((key) => (
            <Skeleton key={key} className="h-64" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : !data || data.content.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-6 w-6" />}
          title="No roles match those filters"
          description="Try a broader search or clear the filters. New roles appear as recruiters publish them."
          action={
            activeFilterCount > 0 ? (
              <Button variant="secondary" onClick={resetFilters}>
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-ink-600">
            {data.totalElements} role{data.totalElements === 1 ? '' : 's'} Â· sorted by compatibility
          </p>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.content.map((item) => (
              <JobCard
                key={item.job.id}
                job={item.job}
                match={item.match}
                applied={item.applied}
                showScore
                to={`/candidate/jobs/${item.job.id}`}
              />
            ))}
          </div>
          <Paginator page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
````

---

<a id="s139"></a>
## 139 - `frontend/src/pages/candidate/Profile.tsx`

````tsx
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
````

---

<a id="s140"></a>
## 140 - `frontend/src/pages/candidate/ResumeDetail.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  RefreshCw,
  Star,
} from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import type { ResumeDetail } from '../../lib/types';
import { Badge, Button, Card, ErrorState, PageHeader, Skeleton, SkillChip } from '../../components/ui';
import { useToast } from '../../components/Toast';
import { formatDate, formatFileSize } from '../../lib/format';

export default function CandidateResumeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const resumeId = Number(id);
  const navigate = useNavigate();
  const toast = useToast();
  const [resume, setResume] = useState<ResumeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!Number.isFinite(resumeId)) {
      setError('Invalid resume reference.');
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
      .resume(resumeId)
      .then((response) => {
        if (active) setResume(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load this resume.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [resumeId, reloadKey]);

  const refresh = () => setReloadKey((key) => key + 1);

  const handlePrimary = async () => {
    if (!resume) return;
    setBusy(true);
    try {
      await candidateApi.setPrimary(resume.id);
      toast.success('This is now your primary resume.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update the primary resume.'));
    } finally {
      setBusy(false);
    }
  };

  const handleReanalyze = async () => {
    if (!resume) return;
    setBusy(true);
    try {
      const updated = await candidateApi.reanalyze(resume.id);
      setResume(updated);
      toast.success('Resume re-analysed.');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not re-analyse this resume.'));
    } finally {
      setBusy(false);
    }
  };

  const handleDownload = async () => {
    if (!resume) return;
    setBusy(true);
    try {
      await candidateApi.downloadResume(resume.id, resume.originalFilename);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not download this resume.'));
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-3 h-4 w-80" />
        <div className="mt-7 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Skeleton className="h-96" />
          <Skeleton className="h-72" />
        </div>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div>
        <Link to="/candidate/resumes" className="link inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to resumes
        </Link>
        <div className="mt-5">
          <ErrorState message={error ?? 'Resume not found.'} onRetry={refresh} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link to="/candidate/resumes" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-ink-950">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to resumes
      </Link>

      <div className="mt-4">
        <PageHeader
          eyebrow="Resume analysis"
          title={resume.originalFilename}
          description={`${formatFileSize(resume.sizeBytes)} · uploaded ${formatDate(resume.createdAt)} · ${
            resume.parsedAt ? `analysed ${formatDate(resume.parsedAt)}` : 'not analysed yet'
          }`}
          actions={
            <>
              {!resume.primary && (
                <Button variant="secondary" size="md" loading={busy} onClick={handlePrimary}>
                  <Star className="h-4 w-4" aria-hidden />
                  Set as primary
                </Button>
              )}
              <Button variant="secondary" size="md" loading={busy} onClick={handleDownload}>
                <Download className="h-4 w-4" aria-hidden />
                Download
              </Button>
              <Button variant="primary" size="md" loading={busy} onClick={handleReanalyze}>
                <RefreshCw className="h-4 w-4" aria-hidden />
                Re-analyse
              </Button>
            </>
          }
        />
      </div>

      {resume.analysisStatus === 'FAILED' && (
        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden />
          <div>
            <p className="text-sm font-semibold text-rose-900">Analysis failed</p>
            <p className="mt-1 text-sm text-rose-800">
              {resume.errorMessage ?? 'The file could not be parsed. Try re-uploading a text-based PDF or DOCX.'}
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-ink-950">Extracted text</h2>
            <div className="flex items-center gap-2">
              {resume.primary && (
                <Badge tone="brand">
                  <Star className="h-3 w-3 fill-current" aria-hidden />
                  Primary
                </Badge>
              )}
              <Badge tone={resume.analysisStatus === 'PARSED' ? 'brand' : resume.analysisStatus === 'FAILED' ? 'danger' : 'accent'}>
                {resume.analysisStatus}
              </Badge>
            </div>
          </div>
          <p className="mt-1.5 text-xs text-ink-500">
            This is exactly what the parser read. Detection is automated and may miss context.
          </p>
          {resume.extractedText ? (
            <pre className="scrollbar-thin mt-4 max-h-[520px] overflow-auto whitespace-pre-wrap rounded-xl border border-ink-200 bg-ink-50 p-4 font-mono text-[12px] leading-relaxed text-ink-700">
              {resume.extractedText}
            </pre>
          ) : (
            <p className="mt-4 rounded-xl border border-dashed border-ink-200 p-4 text-sm text-ink-500">
              No text was extracted from this file.
            </p>
          )}
        </Card>

        <div className="space-y-5">
          <Card>
            <h2 className="text-base font-semibold text-ink-950">
              Detected skills <span className="text-ink-400">({resume.skills.length})</span>
            </h2>
            {resume.skills.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {resume.skills.map((skill) => (
                  <SkillChip key={skill} tone="matched">
                    <CheckCircle2 className="mr-1 h-3 w-3" aria-hidden />
                    {skill}
                  </SkillChip>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-ink-500">No skills from the catalog were detected.</p>
            )}
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-ink-950">Education</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-700">
              {resume.educationSummary || 'No education summary extracted.'}
            </p>
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-ink-950">Experience</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-700">
              {resume.experienceSummary || 'No experience summary extracted.'}
            </p>
          </Card>

          <Card className="bg-ink-50">
            <div className="flex items-start gap-2.5">
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-ink-500" aria-hidden />
              <p className="text-xs leading-relaxed text-ink-600">
                Applications keep the resume version they were submitted with. Deleting a resume that has been
                used in an application is blocked by the API.
              </p>
            </div>
            <Button variant="secondary" size="sm" className="mt-4 w-full" onClick={() => navigate('/candidate/resumes')}>
              Back to library
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
````

---

<a id="s141"></a>
## 141 - `frontend/src/pages/candidate/Resumes.tsx`

````tsx
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Download,
  FileText,
  RefreshCw,
  Search,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import type { ResumeSummary } from '../../lib/types';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  ErrorState,
  PageHeader,
  Skeleton,
  SkillChip,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import { formatDate, formatFileSize, formatRelative } from '../../lib/format';

export default function CandidateResumesPage() {
  const toast = useToast();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState<ResumeSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
      .resumes()
      .then((response) => {
        if (active) setResumes(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load your resumes.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const refresh = () => setReloadKey((key) => key + 1);

  const handleFile = async (file: File) => {
    if (!/\.(pdf|docx)$/i.test(file.name)) {
      toast.error('Only PDF and DOCX files are supported.');
      return;
    }
    setUploading(true);
    try {
      const response = await candidateApi.uploadResume(file);
      toast.success(response.message || 'Resume uploaded and analysed.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not upload that resume.'));
    } finally {
      setUploading(false);
    }
  };

  const handlePrimary = async (id: number) => {
    setBusyId(id);
    try {
      await candidateApi.setPrimary(id);
      toast.success('Primary resume updated. Match scores now use it.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update the primary resume.'));
    } finally {
      setBusyId(null);
    }
  };

  const handleReanalyze = async (id: number) => {
    setBusyId(id);
    try {
      await candidateApi.reanalyze(id);
      toast.success('Resume re-analysed.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not re-analyse this resume.'));
    } finally {
      setBusyId(null);
    }
  };

  const handleDownload = async (resume: ResumeSummary) => {
    setBusyId(resume.id);
    try {
      await candidateApi.downloadResume(resume.id, resume.originalFilename);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not download this resume.'));
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (resume: ResumeSummary) => {
    if (!window.confirm(`Delete ${resume.originalFilename}? This cannot be undone.`)) return;
    setBusyId(resume.id);
    try {
      await candidateApi.deleteResume(resume.id);
      toast.success('Resume deleted.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not delete this resume.'));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Resumes"
        title="Your resume library"
        description="Upload PDF or DOCX files. Each resume is parsed for skills and can be chosen per application."
        actions={
          <Button onClick={() => fileInput.current?.click()} loading={uploading}>
            <Upload className="h-4 w-4" aria-hidden />
            Upload resume
          </Button>
        }
      />

      <input
        ref={fileInput}
        type="file"
        accept=".pdf,.docx"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void handleFile(file);
          event.target.value = '';
        }}
      />

      <Card className="mb-6 border border-teal-800 bg-teal-950 text-white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold">How analysis works</p>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-teal-200">
              We extract text server-side, detect skills from a curated catalog, and store the result so it
              is reproducible. Extraction can miss context — always review what was found.
            </p>
          </div>
          <Badge tone="brand" className="shrink-0 border-brand-400/40 bg-brand-500/15 text-brand-200">
            Human review required
          </Badge>
        </div>
      </Card>

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-48" />
          <Skeleton className="h-40" />
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={refresh} />
      ) : resumes.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-6 w-6" />}
          title="No resumes yet"
          description="Upload a PDF or DOCX resume to unlock skill matching across open roles."
          action={
            <Button onClick={() => fileInput.current?.click()} loading={uploading}>
              <Upload className="h-4 w-4" aria-hidden />
              Upload your first resume
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {resumes.map((resume) => (
            <Card key={resume.id}>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-100 text-ink-700">
                      <FileText className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate text-[15px] font-semibold text-ink-950">{resume.originalFilename}</h3>
                      <p className="text-xs text-ink-500">
                        {formatFileSize(resume.sizeBytes)} · uploaded {formatRelative(resume.createdAt)}
                        {resume.parsedAt ? ` · analysed ${formatDate(resume.parsedAt)}` : ''}
                      </p>
                    </div>
                    {resume.primary && (
                      <Badge tone="brand">
                        <Star className="h-3 w-3 fill-current" aria-hidden />
                        Primary
                      </Badge>
                    )}
                    <Badge tone={resume.analysisStatus === 'PARSED' ? 'brand' : resume.analysisStatus === 'FAILED' ? 'danger' : 'accent'}>
                      {resume.analysisStatus === 'PARSED' ? 'Parsed' : resume.analysisStatus === 'FAILED' ? 'Failed' : 'Pending'}
                    </Badge>
                  </div>

                  <div className="mt-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">
                      {resume.skills.length} skill{resume.skills.length === 1 ? '' : 's'} detected
                    </p>
                    {resume.skills.length > 0 ? (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {resume.skills.map((skill) => (
                          <SkillChip key={skill} tone="matched">
                            {skill}
                          </SkillChip>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-1 text-sm text-ink-500">No catalog skills detected in this file.</p>
                    )}
                  </div>

                  {(resume.educationSummary || resume.experienceSummary) && (
                    <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                      {resume.educationSummary && (
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">Education</p>
                          <p className="mt-1 line-clamp-2 text-ink-700">{resume.educationSummary}</p>
                        </div>
                      )}
                      {resume.experienceSummary && (
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">Experience</p>
                          <p className="mt-1 line-clamp-2 text-ink-700">{resume.experienceSummary}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 lg:w-52 lg:shrink-0 lg:flex-col">
                  <Button variant="secondary" size="sm" onClick={() => navigate(`/candidate/resumes/${resume.id}`)}>
                    <Search className="h-3.5 w-3.5" aria-hidden />
                    View analysis
                  </Button>
                  {!resume.primary && (
                    <Button variant="secondary" size="sm" loading={busyId === resume.id} onClick={() => handlePrimary(resume.id)}>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                      Set primary
                    </Button>
                  )}
                  <Button variant="secondary" size="sm" loading={busyId === resume.id} onClick={() => handleReanalyze(resume.id)}>
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden />
                    Re-analyse
                  </Button>
                  <Button variant="secondary" size="sm" loading={busyId === resume.id} onClick={() => handleDownload(resume)}>
                    <Download className="h-3.5 w-3.5" aria-hidden />
                    Download
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-rose-600 hover:bg-rose-50"
                    loading={busyId === resume.id}
                    onClick={() => handleDelete(resume)}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden />
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
          <p className="text-xs text-ink-500">
            Need the full extracted text or the exact skill list?{' '}
            <Link to={`/candidate/resumes/${resumes[0].id}`} className="link">
              Open a resume analysis
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}
````

---

<a id="s142"></a>
## 142 - `frontend/src/pages/candidate/SkillGap.tsx`

````tsx
import { useEffect, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  Target,
  TrendingUp,
} from 'lucide-react';
import { candidateApi, getErrorMessage } from '../../lib/api';
import type { SkillGap } from '../../lib/types';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  PageHeader,
  ProgressBar,
  SectionHeading,
  Skeleton,
  SkillChip,
  StatCard,
} from '../../components/ui';
import { SkillDemandChart } from '../../components/charts';
import JobCard from '../../components/JobCard';

export default function CandidateSkillGapPage() {
  const [data, setData] = useState<SkillGap | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    candidateApi
      .skillGap()
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not build your skill gap report.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-3 h-4 w-96" />
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-28" />
          ))}
        </div>
        <Skeleton className="mt-6 h-80" />
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? 'Skill gap unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  const maxDemand = data.topMissingSkills.reduce((max, item) => Math.max(max, item.demand), 1);

  return (
    <div>
      <PageHeader
        eyebrow="Skill gap"
        title="What the market asks for — and what you already have"
        description="Demand is counted from the required skills of currently open roles, compared with the skills detected in your primary resume."
        actions={
          <ButtonLink to="/candidate/jobs" variant="secondary" size="md">
            <Briefcase className="h-4 w-4" aria-hidden />
            Browse matching roles
          </ButtonLink>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Open roles analysed"
          value={data.jobsAnalyzed}
          hint={`${data.totalOpenJobs} currently open in total`}
          icon={<Briefcase className="h-4 w-4" aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="Your detected skills"
          value={data.candidateSkills.length}
          hint="From your primary resume"
          icon={<CheckCircle2 className="h-4 w-4" aria-hidden />}
        />
        <StatCard
          label="Skills to consider"
          value={data.topMissingSkills.length}
          hint="Most requested skills you are missing"
          icon={<Target className="h-4 w-4" aria-hidden />}
          tone="accent"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <SectionHeading
            title="Demand for skills you are missing"
            description="Amber bars are skills you do not have yet; teal bars are already covered."
          />
          <SkillDemandChart data={data.topMissingSkills} height={300} />
        </Card>

        <Card>
          <SectionHeading title="Your current skill set" description="Detected from your primary resume." />
          {data.candidateSkills.length === 0 ? (
            <EmptyState
              icon={<BookOpen className="h-6 w-6" />}
              title="No skills detected yet"
              description="Upload a resume with a skills section so the parser can extract your strengths."
              action={
                <ButtonLink to="/candidate/resumes" variant="secondary" size="sm">
                  Manage resumes
                </ButtonLink>
              }
            />
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {data.candidateSkills.map((skill) => (
                <SkillChip key={skill} tone="matched">
                  {skill}
                </SkillChip>
              ))}
            </div>
          )}
        </Card>
      </div>

      <section className="mt-6">
        <SectionHeading
          title="Skill-by-skill breakdown"
          description="Learning resources are general starting points, not endorsements."
        />
        {data.topMissingSkills.length === 0 ? (
          <div className="flex items-center gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-5 text-sm text-brand-800">
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />
            Your resume covers every required skill appearing in the open roles we analysed.
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {data.topMissingSkills.map((skill) => (
              <Card key={skill.skill} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-ink-950">{skill.skill}</p>
                    <p className="text-xs text-ink-500">{skill.category}</p>
                  </div>
                  <Badge tone={skill.hasSkill ? 'brand' : 'accent'}>
                    {skill.hasSkill ? 'You have it' : `${skill.demand} role${skill.demand === 1 ? '' : 's'}`}
                  </Badge>
                </div>
                <ProgressBar
                  className="mt-3"
                  value={(skill.demand / maxDemand) * 100}
                  barClassName={skill.hasSkill ? 'bg-brand-500' : 'bg-accent-400'}
                />
                <a
                  href={skill.learningResource}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-brand-700 hover:underline"
                >
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden />
                  Learning resource
                </a>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="mt-8">
        <SectionHeading
          title="Roles where you already match well"
          description="Ranked by required-skill overlap with your primary resume."
          action={
            <ButtonLink to="/candidate/jobs" variant="secondary" size="sm">
              See all roles
            </ButtonLink>
          }
        />
        {data.recommendedJobs.length === 0 ? (
          <EmptyState
            icon={<Briefcase className="h-6 w-6" />}
            title="No open roles to recommend yet"
            description="Once recruiters publish open roles, your strongest matches will appear here."
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.recommendedJobs.map((item) => (
              <JobCard
                key={item.job.id}
                job={item.job}
                match={item.match}
                applied={item.applied}
                showScore
                to={`/candidate/jobs/${item.job.id}`}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
````

---

<a id="s143"></a>
## 143 - `frontend/src/pages/NotFound.tsx`

````tsx
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { ButtonLink, EmptyState } from '../components/ui';
import { useAuth, roleHome } from '../context/AuthContext';

export default function NotFound() {
  const { user } = useAuth();
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ink-50 px-5 py-16">
      <div className="w-full max-w-lg">
        <p className="mb-3 text-center font-display text-6xl font-semibold text-ink-200">404</p>
        <EmptyState
          icon={<Compass className="h-6 w-6" />}
          title="This page does not exist"
          description="The link may be outdated, or the role or record may have been removed."
          action={
            <div className="flex flex-wrap justify-center gap-2.5">
              <ButtonLink to={user ? roleHome(user.role) : '/'} variant="primary" size="md">
                {user ? 'Open dashboard' : 'Back to home'}
              </ButtonLink>
              <Link
                to="/jobs"
                className="inline-flex h-10 items-center rounded-xl border border-ink-200 bg-white px-4 text-sm font-semibold text-ink-800 transition hover:bg-ink-50"
              >
                Browse open roles
              </Link>
            </div>
          }
        />
      </div>
    </div>
  );
}
````

---

<a id="s144"></a>
## 144 - `frontend/src/pages/public/About.tsx`

````tsx
import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, Lock, Scale, ShieldCheck } from 'lucide-react';
import { ButtonLink, Card } from '../../components/ui';

const PRINCIPLES = [
  {
    icon: Scale,
    title: 'Transparency over theatre',
    body: 'Scores are arithmetic, not vibes. The platform shows exactly which required skills were found, which were missing, and which extra skills a candidate brings.',
  },
  {
    icon: HeartHandshake,
    title: 'Humans keep the decision',
    body: 'No application is auto-rejected and no candidate is auto-hired. A recruiter moves every application through the pipeline deliberately.',
  },
  {
    icon: Lock,
    title: 'Least privilege by default',
    body: 'Candidates are scoped to their own records. Recruiters are scoped to their company. Administrators have explicit, separate controls.',
  },
  {
    icon: ShieldCheck,
    title: 'Data you can inspect',
    body: 'Uploaded resumes store their extracted text, so analysis is reproducible. Files are served through authenticated endpoints, never public URLs.',
  },
];

export default function About() {
  return (
    <div className="bg-ink-50">
      <section className="border-b border-ink-200/70 bg-white">
        <div className="container-page py-16">
          <p className="nx-kicker">About HireLens AI</p>
          <h1 className="mt-2 max-w-3xl text-balance text-4xl font-semibold leading-tight text-ink-950">
            A recruitment workspace that shows its work.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600">
            HireLens AI is a full-stack engineering project: a Spring Boot API, PostgreSQL schema and React
            client built to demonstrate real skill matching, strict authorization and honest analytics.
          </p>
        </div>
      </section>

      <section id="principles" className="container-page py-14">
        <h2 className="text-2xl font-semibold text-ink-950">What we optimise for</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {PRINCIPLES.map((item) => (
            <Card key={item.title} className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <item.icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h3 className="text-[15px] font-semibold text-ink-950">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{item.body}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="security" className="border-y border-ink-200/70 bg-white py-14">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-ink-950">Security model</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              Authentication uses signed JWTs with role claims. Every controller re-checks ownership against
              the database rather than trusting the client.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ink-700">
              {[
                'BCrypt password hashing with a minimum password policy.',
                'Role-based request matchers for candidate, recruiter and admin routes.',
                'Company-scoped recruiter access to jobs, applicants and resumes.',
                'Upload validation on type, extension and magic bytes.',
                'Uniform JSON error bodies that never leak stack traces.',
              ].map((line) => (
                <li key={line} className="flex gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-ink-950">What this is not</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              HireLens AI does not call a paid AI provider, does not rank people with an opaque model, and
              does not promise a perfect fit. The matching engine is a deterministic rule-based overlap of a
              curated skill catalog.
            </p>
            <div className="mt-5 rounded-2xl border border-accent-200 bg-accent-50 p-5">
              <p className="text-sm font-semibold text-accent-900">Analysis needs human review</p>
              <p className="mt-1.5 text-sm leading-relaxed text-accent-800">
                Extracted skills can miss synonyms or context. Treat every score as a starting point for
                reading the resume, not a verdict about a person.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to="/register/candidate" size="md" variant="primary">
                Create a candidate account
              </ButtonLink>
              <Link to="/jobs" className="inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold text-ink-700 transition hover:bg-ink-100">
                Browse roles
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
````

---

<a id="s145"></a>
## 145 - `frontend/src/pages/public/Features.tsx`

````tsx
import {
  BarChart3,
  Briefcase,
  Building2,
  ClipboardList,
  FileText,
  Gauge,
  ShieldCheck,
  Target,
  UserRound,
} from 'lucide-react';
import { ButtonLink, Card } from '../../components/ui';

const GROUPS = [
  {
    title: 'For candidates',
    description: 'Understand your fit before you apply.',
    items: [
      { icon: FileText, title: 'Resume analysis', body: 'Upload PDF or DOCX resumes, keep multiple versions, and inspect exactly what was extracted.' },
      { icon: Target, title: 'Explainable match scores', body: 'See matched and missing required skills for every open role, with no invented percentages.' },
      { icon: ClipboardList, title: 'Application tracking', body: 'Follow every application through a real status pipeline and withdraw when circumstances change.' },
      { icon: Gauge, title: 'Skill gap intelligence', body: 'Find which skills appear most often in roles you are not yet matching, plus where to learn them.' },
    ],
  },
  {
    title: 'For recruiters',
    description: 'Run a structured, auditable pipeline.',
    items: [
      { icon: Briefcase, title: 'Job management', body: 'Create, edit, publish and close roles with structured required-skill sets and salary ranges.' },
      { icon: UserRound, title: 'Ranked applicants', body: 'Sort applicants by genuine skill overlap, then read the full profile and resume before deciding.' },
      { icon: ClipboardList, title: 'Pipeline stages', body: 'Move candidates from applied to reviewing, shortlisted, interview, offer and hire.' },
      { icon: BarChart3, title: 'Recruitment analytics', body: 'Track application volume, status mix, average match and per-job performance from live data.' },
    ],
  },
  {
    title: 'For administrators',
    description: 'Keep the platform healthy and accountable.',
    items: [
      { icon: ShieldCheck, title: 'User management', body: 'Review accounts by role and safely activate or deactivate access.' },
      { icon: Building2, title: 'Platform oversight', body: 'See companies, jobs and application volumes across the entire installation.' },
      { icon: BarChart3, title: 'Platform analytics', body: 'Follow user growth, job status distribution and hiring trends over time.' },
      { icon: Target, title: 'Skill demand', body: 'Understand which skills the marketplace actually asks for, based on open roles.' },
    ],
  },
];

export default function Features() {
  return (
    <div className="bg-ink-50">
      <section className="border-b border-ink-200/70 bg-white">
        <div className="container-page py-16">
          <p className="nx-kicker">Features</p>
          <h1 className="mt-2 max-w-3xl text-balance text-4xl font-semibold leading-tight text-ink-950">
            Everything each side of the hiring table actually needs.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600">
            Three focused workspaces, one shared source of truth. Every number you see is computed from the
            PostgreSQL database behind the API.
          </p>
        </div>
      </section>

      <div className="container-page space-y-12 py-14">
        {GROUPS.map((group) => (
          <section key={group.title}>
            <div className="mb-5">
              <h2 className="text-2xl font-semibold text-ink-950">{group.title}</h2>
              <p className="mt-1 text-sm text-ink-600">{group.description}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {group.items.map((item) => (
                <Card key={item.title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <item.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink-950">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{item.body}</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))}

        <section className="rounded-lg border border-teal-800 bg-teal-950 p-8 text-white sm:p-10">
          <h2 className="text-2xl font-semibold">Ready to see your own numbers?</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-teal-200">
            Create an account and the dashboards populate from your real profile, resumes and applications â€”
            nothing is pre-filled or simulated.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink to="/register/candidate" variant="brand" size="md">
              Candidate sign-up
            </ButtonLink>
            <ButtonLink to="/register/recruiter" variant="secondary" size="md">
              Recruiter sign-up
            </ButtonLink>
          </div>
        </section>
      </div>
    </div>
  );
}
````

---

<a id="s146"></a>
## 146 - `frontend/src/pages/public/Landing.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  FileSearch,
  Gauge,
  Lock,
  ScanSearch,
  Target,
  Users,
} from 'lucide-react';
import { publicApi } from '../../lib/api';
import type { PublicStats } from '../../lib/types';
import { ButtonLink, Card, ScoreRing, Skeleton } from '../../components/ui';
import { useAuth, roleHome } from '../../context/AuthContext';

const PRINCIPLES = [
  {
    icon: ScanSearch,
    title: 'Parsing with receipts',
    body: 'PDF and DOCX resumes are read server-side, skills are extracted against a curated catalog, and the extracted text stays inspectable.',
  },
  {
    icon: Target,
    title: 'Matching you can audit',
    body: 'Every score is the share of a role’s required skills that a resume actually contains. Matched and missing skills are always shown.',
  },
  {
    icon: Lock,
    title: 'Ownership enforced',
    body: 'Candidates see only their own applications. Recruiters see only their company’s roles. Administrators get audited controls.',
  },
];

const STEPS = [
  {
    title: 'Create your workspace',
    body: 'Candidates build a profile and upload a resume. Recruiters register their company and publish roles.',
    icon: Users,
  },
  {
    title: 'Analyse, never auto-reject',
    body: 'Resumes are parsed automatically. Skill overlap is computed for each application and shown with a plain-language explanation.',
    icon: FileSearch,
  },
  {
    title: 'Decide with context',
    body: 'Rank applicants by evidence, move them through a real pipeline, and keep every status change visible to the candidate.',
    icon: Gauge,
  },
];

export default function Landing() {
  const { user } = useAuth();
  const [stats, setStats] = useState<PublicStats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    publicApi
      .stats()
      .then((value) => {
        if (active) setStats(value);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {/* Hero: oversized Geist type with indigo + orange accents over a faint grid. */}
      <section className="relative overflow-hidden border-b border-ink-200 bg-ink-50">
        <div className="pointer-events-none absolute inset-0 grid-backdrop noise-mask" aria-hidden />
        <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden />
        <div className="container-page relative pt-16 text-center sm:pt-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-md border border-brand-200 bg-white px-2.5 py-1 font-mono text-[11px] text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden />
              HIRELENS AI / v1.0
            </span>
            <h1 className="mx-auto mt-7 max-w-4xl text-balance text-[clamp(2.75rem,7.2vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.05em] text-ink-950">
              Hire on evidence,
              <br className="hidden sm:block" />{' '}
              <span className="text-brand-700">not guesswork.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-balance text-[15px] leading-relaxed text-ink-600 sm:text-[17px]">
              HireLens AI turns resumes and job requirements into an explainable skill match — the exact
              required skills found, the ones missing, and the gap in between. No black boxes, no random scores.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {user ? (
                <ButtonLink to={roleHome(user.role)} size="lg" variant="primary">
                  Open your dashboard
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </ButtonLink>
              ) : (
                <>
                  <ButtonLink to="/register/candidate" size="lg" variant="primary">
                    Get started
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </ButtonLink>
                  <ButtonLink to="/jobs" size="lg" variant="secondary">
                    Browse open roles
                  </ButtonLink>
                </>
              )}
              <Link
                to="/features"
                className="inline-flex h-12 items-center gap-1.5 px-3 text-sm font-medium text-ink-600 transition-colors hover:text-brand-700"
              >
                Explore the platform
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-teal-500" aria-hidden />
                Human review on every decision
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-teal-500" aria-hidden />
                JWT-secured, role-scoped access
              </span>
            </div>
          </div>
        </div>

        {/* Product surface: a quiet window into the actual scoring model + live DB stats. */}
        <div className="container-page relative pb-16 pt-14 sm:pb-24 sm:pt-16">
          <div className="animate-fade-in overflow-hidden rounded-lg border border-ink-200 bg-white shadow-card">
            <div className="flex h-10 items-center justify-between border-b border-brand-100 bg-brand-50/60 px-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent-500" aria-hidden />
                <span className="h-2 w-2 rounded-full bg-brand-300" aria-hidden />
                <span className="h-2 w-2 rounded-full bg-teal-300" aria-hidden />
                <span className="ml-2 font-mono text-[11px] text-brand-700">application / match breakdown</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-teal-700">live data</span>
            </div>
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="border-b border-ink-200 p-6 sm:p-8 lg:border-b-0 lg:border-r">
                <p className="nx-kicker">Transparent scoring</p>
                <div className="mt-5 flex items-center gap-5">
                  <ScoreRing score={67} size={78} label="match" />
                  <div>
                    <p className="text-[15px] font-semibold text-ink-950">Senior Backend Engineer</p>
                    <p className="mt-1 text-[12px] text-ink-500">2 of 3 required skills found in the resume</p>
                  </div>
                </div>
                <div className="mt-5 rounded-md border border-brand-200 bg-brand-50 px-3 py-2.5 font-mono text-[11px] leading-relaxed text-brand-800">
                  score = matched required skills ÷ total required skills × 100
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 text-[11px]">
                  <span className="rounded-md border border-brand-700 bg-brand-700 px-2 py-0.5 font-medium text-white">Java ✓</span>
                  <span className="rounded-md border border-brand-700 bg-brand-700 px-2 py-0.5 font-medium text-white">Spring Boot ✓</span>
                  <span className="rounded-md border border-accent-200 bg-accent-50 px-2 py-0.5 font-medium text-accent-800">Kubernetes ✕</span>
                </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-y divide-ink-200">
                <LiveStat label="Open roles" value={stats?.openJobs} failed={failed} />
                <LiveStat label="Companies" value={stats?.companies} failed={failed} />
                <LiveStat label="Candidates" value={stats?.candidates} failed={failed} />
                <LiveStat label="Applications" value={stats?.applications} failed={failed} />
              </div>
            </div>
          </div>
          <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-wider text-ink-400">
            Every number above is queried from the database — no placeholder metrics.
          </p>
        </div>
      </section>

      <section className="border-b border-ink-200 bg-white py-16 sm:py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="nx-kicker">Built on principles</p>
            <h2 className="mt-3 text-[30px] font-semibold tracking-[-0.03em] text-ink-950 sm:text-[36px]">
              Honest tooling for a high-stakes decision.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              Hiring software should make its reasoning visible. HireLens AI is deliberately rule-based: no
              opaque model decides who moves forward.
            </p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <Card key={item.title} className="h-full">
                <span className="grid h-10 w-10 place-items-center rounded-md border border-brand-100 bg-brand-50 text-brand-700">
                  <item.icon className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold text-ink-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{item.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-50 py-16 sm:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="nx-kicker">How it works</p>
              <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.03em] text-ink-950 sm:text-[36px]">
                From upload to shortlist, in three steps.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                Each workspace is scoped to a role. Candidates track their own pipeline; recruiters manage
                only their company’s jobs and applicants.
              </p>
              <ButtonLink to="/features" variant="secondary" size="md" className="mt-6">
                See all features
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </div>
            <ol className="grid gap-3">
              {STEPS.map((step, index) => (
                <li key={step.title}>
                  <Card className="flex gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-teal-900 font-mono text-[13px] font-medium text-teal-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-2 text-[15px] font-semibold text-ink-950">
                        <step.icon className="h-4 w-4 text-accent-500" aria-hidden />
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{step.body}</p>
                    </div>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-teal-950 py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-40" aria-hidden />
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-700/25 blur-3xl" />
          <div className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />
        </div>
        <div className="container-page relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-300">
              <Braces className="h-3.5 w-3.5" aria-hidden />
              Open by design
            </p>
            <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[36px]">
              Start with a real account, not a demo video.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-teal-200">
              Every dashboard figure comes from live queries against your own data. Explore the public board
              first, then sign in to your role-specific workspace.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink
              to="/jobs"
              size="lg"
              className="border border-white/25 bg-white/5 text-white hover:bg-white/15"
            >
              Browse open roles
            </ButtonLink>
            <ButtonLink to="/register/recruiter" size="lg" variant="brand">
              Post a role
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}

function LiveStat({ label, value, failed }: { label: string; value?: number; failed: boolean }) {
  return (
    <div className="px-5 py-5 sm:px-6 sm:py-6">
      <p className="text-[11px] font-medium uppercase tracking-wider text-ink-500">{label}</p>
      {failed ? (
        <p className="mt-1 text-sm text-ink-400">Unavailable</p>
      ) : value === undefined ? (
        <Skeleton className="mt-2 h-7 w-16" />
      ) : (
        <p className="mt-1.5 text-[28px] font-semibold tracking-[-0.03em] text-ink-950">{value.toLocaleString()}</p>
      )}
    </div>
  );
}
````

---

<a id="s147"></a>
## 147 - `frontend/src/pages/public/Login.tsx`

````tsx
import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, LogIn } from 'lucide-react';
import AuthShell from '../../components/AuthShell';
import { Button, Field, Input } from '../../components/ui';
import { getErrorMessage, getFieldErrors } from '../../lib/api';
import { useAuth, roleHome } from '../../context/AuthContext';

const DEMO_ACCOUNTS = [
  { role: 'Candidate', email: 'candidate@hirelens.dev' },
  { role: 'Recruiter', email: 'recruiter@hirelens.dev' },
  { role: 'Admin', email: 'admin@hirelens.dev' },
];

export default function Login() {
  const { login, user, initializing } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  if (!initializing && user) {
    const from = (location.state as { from?: string } | null)?.from;
    return <Navigate to={from && from !== '/login' ? from : roleHome(user.role)} replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    try {
      const signedIn = await login({ email: email.trim(), password });
      const from = (location.state as { from?: string } | null)?.from;
      navigate(from && from !== '/login' ? from : roleHome(signedIn.role), { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to sign in. Check your email and password.'));
      setFieldErrors(getFieldErrors(err));
    } finally {
      setSubmitting(false);
    }
  };

  const useDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('HireLens@2026');
    setError(null);
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your role-specific workspace."
      asideTitle="Your pipeline, your evidence, your call."
      asidePoints={[
        'Candidates track applications and skill gaps.',
        'Recruiters manage jobs and review ranked applicants.',
        'Administrators oversee users and platform health.',
      ]}
      footer={
        <p>
          New to HireLens?{' '}
          <Link to="/register/candidate" className="link">
            Create a candidate account
          </Link>{' '}
          or{' '}
          <Link to="/register/recruiter" className="link">
            register a company
          </Link>
          .
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>{error}</p>
          </div>
        )}
        <Field label="Email" htmlFor="email" required error={fieldErrors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoFocus
          />
        </Field>
        <Field label="Password" htmlFor="password" required error={fieldErrors.password}>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </Field>
        <Button type="submit" size="lg" loading={submitting} className="w-full">
          <LogIn className="h-4 w-4" aria-hidden />
          Sign in
        </Button>
      </form>

      <div className="mt-7 rounded-xl border border-ink-200 bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">Demo accounts</p>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
          Seeded for local development. Password: <span className="font-mono text-ink-700">HireLens@2026</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {DEMO_ACCOUNTS.map((account) => (
            <button
              key={account.email}
              type="button"
              onClick={() => useDemo(account.email)}
              className="rounded-lg border border-ink-200 px-2.5 py-1.5 text-left text-[11px] font-medium text-ink-700 transition hover:border-brand-300 hover:bg-brand-50"
            >
              <span className="block text-[10px] uppercase tracking-wide text-ink-400">{account.role}</span>
              {account.email}
            </button>
          ))}
        </div>
      </div>
    </AuthShell>
  );
}
````

---

<a id="s148"></a>
## 148 - `frontend/src/pages/public/PublicJobDetail.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  CalendarClock,
  Globe,
  MapPin,
  Users,
} from 'lucide-react';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  SkillChip,
  Spinner,
} from '../../components/ui';
import { getErrorMessage, publicApi } from '../../lib/api';
import {
  employmentTypeLabel,
  formatDate,
  formatExperience,
  formatRelative,
  formatSalaryRange,
  jobStatusTone,
  jobStatusLabel,
  workModeLabel,
} from '../../lib/format';
import { useAuth } from '../../context/AuthContext';
import type { JobDetail } from '../../lib/types';

export default function PublicJobDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const jobId = Number(id);
  const [job, setJob] = useState<JobDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!Number.isFinite(jobId)) {
      setError('Invalid job reference.');
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    publicApi
      .job(jobId)
      .then((response) => {
        if (active) setJob(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load this role.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [jobId, reloadKey]);

  if (loading) {
    return (
      <div className="container-page py-16">
        <Spinner label="Loading role" />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="container-page py-16">
        <ErrorState message={error ?? 'This role could not be found.'} onRetry={() => setReloadKey((key) => key + 1)} />
        <div className="mt-6">
          <Link to="/jobs" className="link inline-flex items-center gap-1.5">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to all roles
          </Link>
        </div>
      </div>
    );
  }

  const isOpen = job.status === 'OPEN';

  return (
    <div className="bg-ink-50">
      <div className="container-page py-10">
        <Link to="/jobs" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-brand-700">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          All open roles
        </Link>

        <div className="mt-5 grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <div className="space-y-5">
            <Card>
              <div className="flex items-start gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-teal-900 text-base font-semibold text-teal-200">
                  {job.companyName.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={job.status === 'OPEN' ? 'brand' : job.status === 'DRAFT' ? 'accent' : 'neutral'}>
                      {jobStatusLabel(job.status)}
                    </Badge>
                    <span className={`text-[11px] font-medium ${jobStatusTone(job.status)}`}>
                      Posted {formatRelative(job.postedAt ?? job.createdAt)}
                    </span>
                  </div>
                  <h1 className="mt-2 text-2xl font-semibold leading-tight text-ink-950 sm:text-3xl">{job.title}</h1>
                  <p className="mt-1.5 text-sm font-medium text-ink-700">{job.companyName}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-ink-600">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-ink-400" aria-hidden />
                      {job.location || 'Location flexible'}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-4 w-4 text-ink-400" aria-hidden />
                      {employmentTypeLabel(job.employmentType)} · {workModeLabel(job.workMode)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-ink-400" aria-hidden />
                      {job.applicantCount} applicant{job.applicantCount === 1 ? '' : 's'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid gap-3 border-t border-ink-100 pt-5 sm:grid-cols-3">
                <Detail label="Salary" value={formatSalaryRange(job.salaryMin, job.salaryMax, job.currency)} />
                <Detail label="Experience" value={formatExperience(job.minExperience, job.maxExperience)} />
                <Detail
                  label="Closing date"
                  value={job.closingDate ? formatDate(job.closingDate) : 'Open until filled'}
                  icon={<CalendarClock className="h-3.5 w-3.5" aria-hidden />}
                />
              </div>
            </Card>

            <Card>
              <h2 className="text-lg font-semibold text-ink-950">About the role</h2>
              <Prose text={job.description} />
              {job.responsibilities && (
                <>
                  <h2 className="mt-6 text-lg font-semibold text-ink-950">Responsibilities</h2>
                  <Prose text={job.responsibilities} />
                </>
              )}
              {job.qualifications && (
                <>
                  <h2 className="mt-6 text-lg font-semibold text-ink-950">Qualifications</h2>
                  <Prose text={job.qualifications} />
                </>
              )}
            </Card>
          </div>

          <div className="space-y-5 lg:sticky lg:top-24">
            <Card>
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">Required skills</h2>
              {job.requiredSkills.length === 0 ? (
                <p className="mt-3 text-sm text-ink-500">No specific skills listed.</p>
              ) : (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {job.requiredSkills.map((skill) => (
                    <SkillChip key={skill}>{skill}</SkillChip>
                  ))}
                </div>
              )}

              <div className="mt-5 border-t border-ink-100 pt-5">
                {user?.role === 'CANDIDATE' ? (
                  isOpen ? (
                    <ButtonLink to={`/candidate/jobs/${job.id}`} variant="primary" size="lg" className="w-full">
                      View match & apply
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </ButtonLink>
                  ) : (
                    <p className="rounded-xl border border-ink-200 bg-ink-50 p-3 text-sm text-ink-600">
                      This role is not accepting applications right now.
                    </p>
                  )
                ) : user ? (
                  <p className="rounded-xl border border-ink-200 bg-ink-50 p-3 text-sm text-ink-600">
                    You are signed in as a {user.role.toLowerCase()}. Sign in with a candidate account to apply.
                  </p>
                ) : (
                  <>
                    <ButtonLink
                      to="/login"
                      state={{ from: `/jobs/${job.id}` }}
                      variant="primary"
                      size="lg"
                      className="w-full"
                    >
                      Sign in to apply
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </ButtonLink>
                    <p className="mt-2.5 text-center text-xs text-ink-500">
                      New here?{' '}
                      <Link to="/register/candidate" className="link">
                        Create a candidate account
                      </Link>
                    </p>
                  </>
                )}
              </div>
            </Card>

            <Card>
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-ink-500">
                <Building2 className="h-4 w-4" aria-hidden />
                Company
              </h2>
              <p className="mt-3 text-base font-semibold text-ink-950">{job.companyName}</p>
              {job.company?.industry && <p className="mt-0.5 text-sm text-ink-600">{job.company.industry}</p>}
              {job.company?.description && <p className="mt-2 text-sm leading-relaxed text-ink-600">{job.company.description}</p>}
              <div className="mt-3 space-y-1.5 text-sm text-ink-600">
                {job.company?.location && (
                  <p className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-ink-400" aria-hidden />
                    {job.company.location}
                  </p>
                )}
                {job.company?.website && (
                  <a
                    href={job.company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 break-all text-brand-700 hover:underline"
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    {job.company.website}
                  </a>
                )}
              </div>
              <p className="mt-4 border-t border-ink-100 pt-3 text-xs text-ink-500">
                Posted by {job.recruiterName}
              </p>
            </Card>
          </div>
        </div>

        {!job.description && (
          <EmptyState className="mt-6" title="No description provided" description="The recruiter has not added a detailed description for this role yet." />
        )}
        <div className="mt-6 lg:hidden">
          <Link to="/jobs" className="link">
            Back to all roles
          </Link>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div>
      <p className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-ink-500">
        {icon}
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-ink-900">{value}</p>
    </div>
  );
}

function Prose({ text }: { text: string }) {
  return (
    <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-700">
      {text
        .split(/\n{2,}/)
        .filter((paragraph) => paragraph.trim().length > 0)
        .map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph.trim()}
          </p>
        ))}
    </div>
  );
}
````

---

<a id="s149"></a>
## 149 - `frontend/src/pages/public/PublicJobs.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Briefcase, Search, SlidersHorizontal, X } from 'lucide-react';
import JobCard from '../../components/JobCard';
import { Button, EmptyState, ErrorState, Input, Paginator, Select, Spinner } from '../../components/ui';
import { getErrorMessage, publicApi } from '../../lib/api';
import { EMPLOYMENT_TYPES, WORK_MODES } from '../../lib/options';
import type { EmploymentType, JobSummary, PageResponse, WorkMode } from '../../lib/types';

interface Filters {
  query: string;
  location: string;
  employmentType: '' | EmploymentType;
  workMode: '' | WorkMode;
}

const EMPTY_FILTERS: Filters = { query: '', location: '', employmentType: '', workMode: '' };

const PAGE_SIZE = 9;

export default function PublicJobs() {
  const [draft, setDraft] = useState<Filters>(EMPTY_FILTERS);
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<JobSummary> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    publicApi
      .jobs({
        query: filters.query || undefined,
        location: filters.location || undefined,
        employmentType: filters.employmentType || undefined,
        workMode: filters.workMode || undefined,
        page,
        size: PAGE_SIZE,
      })
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load open roles.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [filters, page, reloadKey]);

  const applyFilters = (event: React.FormEvent) => {
    event.preventDefault();
    setPage(0);
    setFilters({
      query: draft.query.trim(),
      location: draft.location.trim(),
      employmentType: draft.employmentType,
      workMode: draft.workMode,
    });
  };

  const resetFilters = () => {
    setDraft(EMPTY_FILTERS);
    setFilters(EMPTY_FILTERS);
    setPage(0);
  };

  const activeFilterCount = [filters.query, filters.location, filters.employmentType, filters.workMode].filter(
    Boolean,
  ).length;

  return (
    <div className="bg-ink-50">
      <section className="border-b border-ink-200/70 bg-white">
        <div className="container-page py-12">
          <p className="nx-kicker">Open roles</p>
          <h1 className="mt-2 text-3xl font-semibold text-ink-950 sm:text-4xl">Find a role that fits your skills.</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-600">
            Sign in as a candidate to see your matched and missing required skills on every posting.
          </p>

          <form onSubmit={applyFilters} className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.9fr_0.9fr_auto]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
              <Input
                aria-label="Search jobs"
                placeholder="Title, company or skill"
                className="pl-10"
                value={draft.query}
                onChange={(event) => setDraft((current) => ({ ...current, query: event.target.value }))}
              />
            </div>
            <Input
              aria-label="Location"
              placeholder="Location"
              value={draft.location}
              onChange={(event) => setDraft((current) => ({ ...current, location: event.target.value }))}
            />
            <Select
              aria-label="Employment type"
              value={draft.employmentType}
              onChange={(event) =>
                setDraft((current) => ({ ...current, employmentType: event.target.value as Filters['employmentType'] }))
              }
            >
              <option value="">All types</option>
              {EMPLOYMENT_TYPES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
            <Select
              aria-label="Work mode"
              value={draft.workMode}
              onChange={(event) =>
                setDraft((current) => ({ ...current, workMode: event.target.value as Filters['workMode'] }))
              }
            >
              <option value="">All modes</option>
              {WORK_MODES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
            <Button type="submit" variant="primary" size="md">
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              Filter
            </Button>
          </form>

          {activeFilterCount > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink-500">
              <span>{activeFilterCount} filter{activeFilterCount === 1 ? '' : 's'} active</span>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-md border border-ink-200 bg-white px-2 py-1 font-medium text-ink-700 transition hover:bg-ink-50"
              >
                <X className="h-3 w-3" aria-hidden />
                Clear
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="container-page py-10">
        {loading ? (
          <Spinner label="Loading open roles" />
        ) : error ? (
          <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
        ) : !data || data.content.length === 0 ? (
          <EmptyState
            icon={<Briefcase className="h-6 w-6" />}
            title="No roles match those filters"
            description="Try a broader search, remove a filter, or check back soon â€” recruiters publish new roles regularly."
            action={
              activeFilterCount > 0 ? (
                <Button variant="secondary" onClick={resetFilters}>
                  Clear filters
                </Button>
              ) : undefined
            }
          />
        ) : (
          <>
            <p className="mb-4 text-sm text-ink-600">
              {data.totalElements} open role{data.totalElements === 1 ? '' : 's'}
            </p>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {data.content.map((job) => (
                <JobCard key={job.id} job={job} to={`/jobs/${job.id}`} />
              ))}
            </div>
            <Paginator page={data.page} totalPages={data.totalPages} onChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
}
````

---

<a id="s150"></a>
## 150 - `frontend/src/pages/public/RegisterCandidate.tsx`

````tsx
import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AlertTriangle, UserPlus } from 'lucide-react';
import AuthShell from '../../components/AuthShell';
import { Button, Field, Input } from '../../components/ui';
import { getErrorMessage, getFieldErrors } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

export default function RegisterCandidate() {
  const { registerCandidate, user, initializing } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    headline: '',
    location: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  if (!initializing && user) {
    return <Navigate to="/candidate/dashboard" replace />;
  }

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    try {
      await registerCandidate({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        headline: form.headline.trim() || undefined,
        location: form.location.trim() || undefined,
      });
      navigate('/candidate/dashboard', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Could not create your account.'));
      setFieldErrors(getFieldErrors(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Create your candidate account"
      subtitle="Upload a resume, see your real skill match, and track every application."
      asideTitle="Know your fit before you apply."
      asidePoints={[
        'Resume parsing with inspectable extracted text.',
        'Matched and missing skills for every role.',
        'Live application status from recruiters.',
      ]}
      footer={
        <p>
          Already have an account?{' '}
          <Link to="/login" className="link">
            Sign in
          </Link>
          . Hiring instead?{' '}
          <Link to="/register/recruiter" className="link">
            Create a recruiter account
          </Link>
          .
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>{error}</p>
          </div>
        )}
        <Field label="Full name" htmlFor="fullName" required error={fieldErrors.fullName}>
          <Input id="fullName" value={form.fullName} onChange={update('fullName')} autoComplete="name" required autoFocus />
        </Field>
        <Field label="Email" htmlFor="email" required error={fieldErrors.email}>
          <Input id="email" type="email" value={form.email} onChange={update('email')} autoComplete="email" required />
        </Field>
        <Field
          label="Password"
          htmlFor="password"
          required
          error={fieldErrors.password}
          hint="8–72 characters, including at least one letter and one number."
        >
          <Input
            id="password"
            type="password"
            value={form.password}
            onChange={update('password')}
            autoComplete="new-password"
            required
          />
        </Field>
        <Field label="Headline" htmlFor="headline" error={fieldErrors.headline} hint="Optional. e.g. Backend engineer focused on Java and distributed systems.">
          <Input id="headline" value={form.headline} onChange={update('headline')} maxLength={180} />
        </Field>
        <Field label="Location" htmlFor="location" error={fieldErrors.location}>
          <Input id="location" value={form.location} onChange={update('location')} placeholder="Bengaluru, India" maxLength={160} />
        </Field>
        <Button type="submit" size="lg" loading={submitting} className="w-full">
          <UserPlus className="h-4 w-4" aria-hidden />
          Create account
        </Button>
        <p className="text-xs leading-relaxed text-ink-500">
          By creating an account you acknowledge that resume analysis is automated and requires human review.
        </p>
      </form>
    </AuthShell>
  );
}
````

---

<a id="s151"></a>
## 151 - `frontend/src/pages/public/RegisterRecruiter.tsx`

````tsx
import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AlertTriangle, Building2 } from 'lucide-react';
import AuthShell from '../../components/AuthShell';
import { Button, Field, Input } from '../../components/ui';
import { getErrorMessage, getFieldErrors } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

export default function RegisterRecruiter() {
  const { registerRecruiter, user, initializing } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    jobTitle: '',
    companyName: '',
    companyWebsite: '',
    companyIndustry: '',
    companyLocation: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  if (!initializing && user) {
    return <Navigate to="/recruiter/dashboard" replace />;
  }

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    try {
      await registerRecruiter({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        companyName: form.companyName.trim(),
        companyWebsite: form.companyWebsite.trim() || undefined,
        companyIndustry: form.companyIndustry.trim() || undefined,
        companyLocation: form.companyLocation.trim() || undefined,
        jobTitle: form.jobTitle.trim() || undefined,
      });
      navigate('/recruiter/dashboard', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, 'Could not create your recruiter account.'));
      setFieldErrors(getFieldErrors(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Register your company"
      subtitle="Publish roles, review ranked applicants, and run an auditable pipeline."
      asideTitle="Structured hiring without the black box."
      asidePoints={[
        'Required-skill sets drive every match score.',
        'Applicants ranked by real skill overlap, not guesswork.',
        'Company-scoped access to jobs and resumes.',
      ]}
      footer={
        <p>
          Already registered?{' '}
          <Link to="/login" className="link">
            Sign in
          </Link>
          . Looking for a role?{' '}
          <Link to="/register/candidate" className="link">
            Create a candidate account
          </Link>
          .
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>{error}</p>
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Your name" htmlFor="fullName" required error={fieldErrors.fullName}>
            <Input id="fullName" value={form.fullName} onChange={update('fullName')} autoComplete="name" required autoFocus />
          </Field>
          <Field label="Your job title" htmlFor="jobTitle" error={fieldErrors.jobTitle}>
            <Input id="jobTitle" value={form.jobTitle} onChange={update('jobTitle')} placeholder="Talent Partner" maxLength={120} />
          </Field>
        </div>
        <Field label="Work email" htmlFor="email" required error={fieldErrors.email}>
          <Input id="email" type="email" value={form.email} onChange={update('email')} autoComplete="email" required />
        </Field>
        <Field
          label="Password"
          htmlFor="password"
          required
          error={fieldErrors.password}
          hint="8–72 characters, including at least one letter and one number."
        >
          <Input
            id="password"
            type="password"
            value={form.password}
            onChange={update('password')}
            autoComplete="new-password"
            required
          />
        </Field>

        <div className="border-t border-ink-200 pt-4">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink-800">
            <Building2 className="h-4 w-4 text-brand-700" aria-hidden />
            Company details
          </p>
          <div className="space-y-4">
            <Field label="Company name" htmlFor="companyName" required error={fieldErrors.companyName}>
              <Input id="companyName" value={form.companyName} onChange={update('companyName')} required maxLength={160} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Website" htmlFor="companyWebsite" error={fieldErrors.companyWebsite}>
                <Input id="companyWebsite" value={form.companyWebsite} onChange={update('companyWebsite')} placeholder="https://" maxLength={300} />
              </Field>
              <Field label="Industry" htmlFor="companyIndustry" error={fieldErrors.companyIndustry}>
                <Input id="companyIndustry" value={form.companyIndustry} onChange={update('companyIndustry')} placeholder="Software" maxLength={120} />
              </Field>
            </div>
            <Field label="Location" htmlFor="companyLocation" error={fieldErrors.companyLocation}>
              <Input id="companyLocation" value={form.companyLocation} onChange={update('companyLocation')} placeholder="Pune, India" maxLength={160} />
            </Field>
          </div>
        </div>

        <Button type="submit" size="lg" loading={submitting} className="w-full">
          Create recruiter account
        </Button>
      </form>
    </AuthShell>
  );
}
````

---

<a id="s152"></a>
## 152 - `frontend/src/pages/recruiter/Analytics.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Briefcase, CheckCircle2, Percent, Users } from 'lucide-react';
import { getErrorMessage, recruiterApi } from '../../lib/api';
import type { RecruiterAnalytics } from '../../lib/types';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  PageHeader,
  SectionHeading,
  Skeleton,
  StatCard,
} from '../../components/ui';
import { SkillDemandChart, StatusBreakdownChart, TrendChart } from '../../components/charts';
import { jobStatusLabel, jobStatusTone, metric } from '../../lib/format';

export default function RecruiterAnalyticsPage() {
  const [data, setData] = useState<RecruiterAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    recruiterApi
      .analytics()
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load recruitment analytics.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-56" />
        <Skeleton className="mt-3 h-4 w-96" />
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-28" />
          ))}
        </div>
        <Skeleton className="mt-6 h-80" />
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? 'Analytics unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Recruitment analytics"
        title="Your hiring funnel, measured"
        description="Every figure is aggregated from your company’s jobs, applications and stored match results."
        actions={
          <ButtonLink to="/recruiter/jobs" variant="secondary" size="md">
            <Briefcase className="h-4 w-4" aria-hidden />
            Manage jobs
          </ButtonLink>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total applications"
          value={data.totalApplications}
          hint={`${data.totalJobs} role${data.totalJobs === 1 ? '' : 's'} · ${data.openJobs} open`}
          icon={<Users className="h-4 w-4" aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="Average match"
          value={`${metric(data.averageMatchScore)}%`}
          hint="Mean stored skill overlap"
          icon={<BarChart3 className="h-4 w-4" aria-hidden />}
        />
        <StatCard
          label="Shortlist rate"
          value={`${metric(data.shortlistRate)}%`}
          hint="Shortlisted, interview, offer or hired"
          icon={<Percent className="h-4 w-4" aria-hidden />}
          tone="accent"
        />
        <StatCard
          label="Open roles"
          value={data.openJobs}
          hint={`${data.totalJobs - data.openJobs} closed or draft`}
          icon={<CheckCircle2 className="h-4 w-4" aria-hidden />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <SectionHeading title="Application volume" description="Last 30 days of applications." />
          <TrendChart data={data.applicationTrend} label="Applications" height={250} />
        </Card>
        <Card>
          <SectionHeading title="Pipeline distribution" description="Current status mix across all roles." />
          <StatusBreakdownChart data={data.applicationStatusCounts} height={250} />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <SectionHeading title="Per-role performance" description="Applications received by each role." />
          {data.jobPerformance.length === 0 ? (
            <EmptyState
              icon={<Briefcase className="h-6 w-6" />}
              title="No roles to analyse"
              description="Create a job to start collecting application data."
              action={
                <ButtonLink to="/recruiter/jobs/new" variant="primary" size="sm">
                  Create a job
                </ButtonLink>
              }
            />
          ) : (
            <div className="overflow-hidden rounded-xl border border-ink-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink-200 bg-ink-50 text-left text-[11px] uppercase tracking-wide text-ink-500">
                    <th className="px-4 py-2.5 font-semibold">Role</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Applications</th>
                    <th className="px-3 py-2.5" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {data.jobPerformance.map((job) => (
                    <tr key={job.jobId} className="transition hover:bg-ink-50/60">
                      <td className="max-w-[220px] truncate px-4 py-3 font-medium text-ink-900">{job.title}</td>
                      <td className="px-3 py-3">
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${jobStatusTone(job.status)}`}>
                          {jobStatusLabel(job.status)}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-xs font-semibold text-ink-800">
                        {job.applications}
                      </td>
                      <td className="px-3 py-3 text-right">
                        <Link
                          to={`/recruiter/jobs/${job.jobId}/applicants`}
                          className="text-xs font-semibold text-brand-700 hover:underline"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card>
          <SectionHeading
            title="Skill demand"
            description="Required skills across your open roles."
          />
          {data.topRequiredSkills.length === 0 ? (
            <p className="text-sm text-ink-500">Publish an open role with required skills to see demand.</p>
          ) : (
            <>
              <SkillDemandChart data={data.topRequiredSkills} height={280} />
              <div className="mt-3 flex items-center gap-3 text-[11px] text-ink-500">
                <Badge tone="accent">Top {Math.min(8, data.topRequiredSkills.length)}</Badge>
                Counted from open roles only.
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
````

---

<a id="s153"></a>
## 153 - `frontend/src/pages/recruiter/Applicants.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  Edit3,
  MapPin,
  Search,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { getErrorMessage, recruiterApi } from '../../lib/api';
import { APPLICATION_STATUSES } from '../../lib/options';
import type { Application, ApplicationStatus, JobDetail, PageResponse } from '../../lib/types';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  Field,
  Input,
  Paginator,
  Select,
  Skeleton,
} from '../../components/ui';
import {
  applicationStatusLabel,
  applicationStatusTone,
  formatExperience,
  formatRelative,
  metric,
  scoreTone,
} from '../../lib/format';

const PAGE_SIZE = 10;

const SORTS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'score', label: 'Highest match' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'name', label: 'Candidate name' },
];

export default function RecruiterApplicantsPage() {
  const { id } = useParams<{ id: string }>();
  const jobId = Number(id);
  const [job, setJob] = useState<JobDetail | null>(null);
  const [status, setStatus] = useState<'' | ApplicationStatus>('');
  const [minScore, setMinScore] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<Application> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!Number.isFinite(jobId)) {
      setError('Invalid job reference.');
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    Promise.all([
      recruiterApi.job(jobId),
      recruiterApi.applicants(jobId, {
        status: status || undefined,
        minScore: minScore === '' ? undefined : Number(minScore),
        sort,
        page,
        size: PAGE_SIZE,
      }),
    ])
      .then(([jobResponse, applicantResponse]) => {
        if (!active) return;
        setJob(jobResponse);
        setData(applicantResponse);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load applicants.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [jobId, status, minScore, sort, page, reloadKey]);

  return (
    <div>
      <Link to="/recruiter/jobs" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-ink-950">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to jobs
      </Link>

      <div className="mt-4 mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1.5 nx-kicker">Applicants</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">
            {job ? job.title : 'Loading roleâ€¦'}
          </h1>
          {job && (
            <p className="mt-1.5 text-sm text-ink-600">
              {job.companyName} Â· {job.location} Â·{' '}
              {data ? `${data.totalElements} applicant${data.totalElements === 1 ? '' : 's'}` : 'â€”'}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink to={`/recruiter/jobs/${jobId}/rankings`} variant="secondary" size="md">
            <BarChart3 className="h-4 w-4" aria-hidden />
            Rankings
          </ButtonLink>
          <ButtonLink to={`/recruiter/jobs/${jobId}/edit`} variant="secondary" size="md">
            <Edit3 className="h-4 w-4" aria-hidden />
            Edit job
          </ButtonLink>
        </div>
      </div>

      <Card className="mb-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink-800">
          <SlidersHorizontal className="h-4 w-4 text-ink-400" aria-hidden />
          Filter & sort
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Status" htmlFor="status">
            <Select
              id="status"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value as '' | ApplicationStatus);
                setPage(0);
              }}
            >
              <option value="">All statuses</option>
              {APPLICATION_STATUSES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Minimum match" htmlFor="minScore" hint="0â€“100">
            <Input
              id="minScore"
              type="number"
              min={0}
              max={100}
              value={minScore}
              onChange={(event) => {
                setMinScore(event.target.value);
                setPage(0);
              }}
              placeholder="Any"
            />
          </Field>
          <Field label="Sort by" htmlFor="sort">
            <Select
              id="sort"
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setPage(0);
              }}
            >
              {SORTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </Field>
          <div className="flex items-end">
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => {
                setStatus('');
                setMinScore('');
                setSort('newest');
                setPage(0);
              }}
            >
              Reset filters
            </Button>
          </div>
        </div>
      </Card>

      {loading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-36" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : !data || data.content.length === 0 ? (
        <EmptyState
          icon={<Users className="h-6 w-6" />}
          title="No applicants match these filters"
          description="Broaden the filters, or share the role to attract candidates. Applications appear here with their stored match score."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setStatus('');
                setMinScore('');
                setPage(0);
              }}
            >
              Clear filters
            </Button>
          }
        />
      ) : (
        <>
          <div className="space-y-3">
            {data.content.map((application) => {
              const tone = application.match ? scoreTone(application.match.score) : null;
              return (
                <Card key={application.id}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-teal-900 text-xs font-semibold text-teal-200">
                        {application.candidate.fullName
                          .split(' ')
                          .slice(0, 2)
                          .map((part) => part[0]?.toUpperCase())
                          .join('')}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="truncate text-[15px] font-semibold text-ink-950">
                            {application.candidate.fullName}
                          </h2>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${applicationStatusTone(
                              application.status,
                            )}`}
                          >
                            {applicationStatusLabel(application.status)}
                          </span>
                        </div>
                        <p className="truncate text-sm text-ink-600">
                          {application.candidate.headline || 'No headline provided'}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" aria-hidden />
                            {application.candidate.location || 'Location not set'}
                          </span>
                          <span>
                            {formatExperience(application.candidate.experienceYears, null)} Â· applied{' '}
                            {formatRelative(application.appliedAt)}
                          </span>
                        </div>
                        {application.match && (
                          <p className="mt-1.5 text-xs text-ink-500">
                            Matched {application.match.matchedSkills.length} of{' '}
                            {application.match.requiredSkills.length} required skills
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 border-t border-ink-100 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                      {application.match && tone ? (
                        <div className={`rounded-xl px-3 py-2 text-center ${tone.bg}`}>
                          <p className={`font-display text-xl font-semibold ${tone.text}`}>
                            {metric(application.match.score)}%
                          </p>
                          <p className="text-[10px] font-medium uppercase tracking-wide text-ink-500">match</p>
                        </div>
                      ) : (
                        <Badge tone="neutral">No score</Badge>
                      )}
                      <ButtonLink to={`/recruiter/applicants/${application.id}`} variant="primary" size="sm">
                        <Search className="h-3.5 w-3.5" aria-hidden />
                        Review
                      </ButtonLink>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
          <Paginator page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
````

---

<a id="s154"></a>
## 154 - `frontend/src/pages/recruiter/CandidateDetail.tsx`

````tsx
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  Download,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Save,
  UserRound,
} from 'lucide-react';
import { getErrorMessage, recruiterApi } from '../../lib/api';
import { APPLICATION_STATUSES } from '../../lib/options';
import type { Application, ApplicationStatus } from '../../lib/types';
import {
  Badge,
  Button,
  Card,
  ErrorState,
  Field,
  ScoreRing,
  Select,
  Skeleton,
  SkillChip,
  Textarea,
} from '../../components/ui';
import AuthedImage from '../../components/AuthedImage';
import { useToast } from '../../components/Toast';
import {
  applicationStatusLabel,
  applicationStatusTone,
  formatDateTime,
  formatExperience,
  formatFileSize,
  formatSalaryRange,
  initials,
  scoreTone,
} from '../../lib/format';

export default function RecruiterCandidateDetailPage() {
  const { id } = useParams<{ id: string }>();
  const applicationId = Number(id);
  const toast = useToast();
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [status, setStatus] = useState<ApplicationStatus>('APPLIED');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!Number.isFinite(applicationId)) {
      setError('Invalid application reference.');
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    recruiterApi
      .application(applicationId)
      .then((response) => {
        if (!active) return;
        setApplication(response);
        setStatus(response.status === 'WITHDRAWN' ? 'REVIEWING' : response.status);
        setNote(response.recruiterNote ?? '');
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load this applicant.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [applicationId, reloadKey]);

  const candidateId = application?.candidate.id;
  const loadPhoto = useCallback(
    () => recruiterApi.candidatePhotoBlob(candidateId as number),
    [candidateId],
  );

  const handleDownload = async () => {
    if (!application) return;
    setDownloading(true);
    try {
      await recruiterApi.downloadResume(application.resume.id, application.resume.originalFilename);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not download this resume.'));
    } finally {
      setDownloading(false);
    }
  };

  const handleStatus = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!application) return;
    setSaving(true);
    try {
      await recruiterApi.updateApplicationStatus(application.id, { status, recruiterNote: note.trim() });
      toast.success(`Application moved to ${applicationStatusLabel(status)}.`);
      setReloadKey((key) => key + 1);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update the application status.'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Skeleton className="h-4 w-40" />
        <div className="mt-5 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <Skeleton className="h-[520px]" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (error || !application) {
    return (
      <div>
        <Link to="/recruiter/jobs" className="link inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to jobs
        </Link>
        <div className="mt-5">
          <ErrorState message={error ?? 'Applicant not found.'} onRetry={() => setReloadKey((key) => key + 1)} />
        </div>
      </div>
    );
  }

  const { candidate, match } = application;
  const tone = match ? scoreTone(match.score) : null;

  return (
    <div>
      <Link
        to={`/recruiter/jobs/${application.job.id}/applicants`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-ink-950"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to {application.job.title} applicants
      </Link>

      <div className="mt-4 grid gap-6 xl:grid-cols-[1.4fr_1fr] xl:items-start">
        <div className="space-y-5">
          <Card>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              {candidate.hasPhoto ? (
                <AuthedImage
                  loader={loadPhoto}
                  alt={`${candidate.fullName} photo`}
                  className="h-20 w-20 shrink-0 rounded-2xl object-cover ring-4 ring-ink-100"
                  fallback={
                    <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-teal-900 font-display text-xl font-semibold text-teal-200">
                      {initials(candidate.fullName)}
                    </span>
                  }
                />
              ) : (
                <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-teal-900 font-display text-xl font-semibold text-teal-200">
                  {initials(candidate.fullName)}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-semibold text-ink-950">{candidate.fullName}</h1>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${applicationStatusTone(
                      application.status,
                    )}`}
                  >
                    {applicationStatusLabel(application.status)}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-ink-700">
                  {candidate.headline || 'No headline provided'}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-ink-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-ink-400" aria-hidden />
                    <a href={`mailto:${candidate.email}`} className="hover:text-brand-700 hover:underline">
                      {candidate.email}
                    </a>
                  </span>
                  {candidate.phone && (
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-ink-400" aria-hidden />
                      {candidate.phone}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-ink-400" aria-hidden />
                    {candidate.location || 'Location not set'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <UserRound className="h-3.5 w-3.5 text-ink-400" aria-hidden />
                    {formatExperience(candidate.experienceYears, null)}
                  </span>
                </div>
              </div>
            </div>

            {candidate.bio && (
              <div className="mt-5 border-t border-ink-100 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">About</p>
                <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-ink-700">{candidate.bio}</p>
              </div>
            )}

            <div className="mt-5 grid gap-4 border-t border-ink-100 pt-4 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">Education</p>
                <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-ink-700">
                  {candidate.educationSummary || 'Not provided'}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">Skills on profile</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {candidate.skills.length > 0 ? (
                    candidate.skills.map((skill) => <SkillChip key={skill}>{skill}</SkillChip>)
                  ) : (
                    <span className="text-sm text-ink-500">Not provided</span>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {application.coverLetter && (
            <Card>
              <h2 className="flex items-center gap-2 text-base font-semibold text-ink-950">
                <MessageSquare className="h-4 w-4 text-brand-700" aria-hidden />
                Cover letter
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink-700">{application.coverLetter}</p>
            </Card>
          )}

          {match && (
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-ink-950">Skill overlap for this role</h2>
                  <p className="mt-1 text-sm text-ink-600">{match.explanation}</p>
                </div>
                <ScoreRing score={match.score} size={72} label="match" />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-brand-700">
                    Matched ({match.matchedSkills.length}/{match.requiredSkills.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {match.matchedSkills.length > 0 ? (
                      match.matchedSkills.map((skill) => (
                        <SkillChip key={skill} tone="matched">
                          {skill}
                        </SkillChip>
                      ))
                    ) : (
                      <span className="text-xs text-ink-500">No required skills matched.</span>
                    )}
                  </div>
                </div>
                <div>
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-rose-700">Missing</p>
                  <div className="flex flex-wrap gap-1.5">
                    {match.missingSkills.length > 0 ? (
                      match.missingSkills.map((skill) => (
                        <SkillChip key={skill} tone="missing">
                          {skill}
                        </SkillChip>
                      ))
                    ) : (
                      <span className="text-xs text-ink-500">All required skills present.</span>
                    )}
                  </div>
                </div>
              </div>
              <p className="mt-4 rounded-lg bg-ink-50 p-3 text-[11px] leading-relaxed text-ink-500">
                This is an automated overlap score. Review the full resume and interview before making a
                decision — the platform never rejects candidates automatically.
              </p>
            </Card>
          )}

          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-100 text-ink-700">
                  <FileText className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">{application.resume.originalFilename}</p>
                  <p className="text-xs text-ink-500">
                    {formatFileSize(application.resume.sizeBytes)} · {application.resume.skills.length} detected
                    skills
                  </p>
                </div>
              </div>
              <Button variant="secondary" size="sm" loading={downloading} onClick={handleDownload}>
                <Download className="h-3.5 w-3.5" aria-hidden />
                Download resume
              </Button>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {application.resume.skills.map((skill) => (
                <SkillChip key={skill}>{skill}</SkillChip>
              ))}
            </div>
            {application.resume.educationSummary && (
              <p className="mt-3 flex items-start gap-1.5 text-xs text-ink-600">
                <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-400" aria-hidden />
                {application.resume.educationSummary}
              </p>
            )}
          </Card>
        </div>

        <div className="space-y-5 xl:sticky xl:top-24">
          <Card>
            <h2 className="text-base font-semibold text-ink-950">Application</h2>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-ink-500">Role</dt>
                <dd className="text-right font-medium text-ink-900">{application.job.title}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-ink-500">Applied</dt>
                <dd className="text-right text-ink-800">{formatDateTime(application.appliedAt)}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-ink-500">Last update</dt>
                <dd className="text-right text-ink-800">{formatDateTime(application.updatedAt)}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-ink-500">Salary</dt>
                <dd className="text-right text-ink-800">
                  {formatSalaryRange(application.job.salaryMin, application.job.salaryMax, application.job.currency)}
                </dd>
              </div>
            </dl>
            {tone && match && (
              <div className={`mt-4 rounded-xl px-3 py-2.5 ${tone.bg}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wide text-ink-500">Match score</span>
                  <span className={`font-display text-xl font-semibold ${tone.text}`}>{match.score.toFixed(1)}%</span>
                </div>
              </div>
            )}
            <Link
              to={`/jobs/${application.job.id}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline"
            >
              <Briefcase className="h-3.5 w-3.5" aria-hidden />
              View public posting
            </Link>
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-ink-950">Update pipeline stage</h2>
            <p className="mt-1 text-sm text-ink-600">
              The candidate sees this change and any note you add.
            </p>
            <form onSubmit={handleStatus} className="mt-4 space-y-4">
              <Field label="Status" htmlFor="status" required>
                <Select id="status" value={status} onChange={(event) => setStatus(event.target.value as ApplicationStatus)}>
                  {APPLICATION_STATUSES.filter((option) => option.value !== 'WITHDRAWN').map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field
                label="Note to candidate"
                htmlFor="note"
                hint="Optional, up to 2000 characters. Visible to the candidate."
              >
                <Textarea
                  id="note"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  maxLength={2000}
                  placeholder="Next steps, interview availability, or constructive feedback."
                  className="min-h-[110px]"
                />
              </Field>
              <Button type="submit" loading={saving} className="w-full">
                <Save className="h-4 w-4" aria-hidden />
                Save stage
              </Button>
            </form>
            {application.status === 'WITHDRAWN' && (
              <p className="mt-3 flex items-start gap-2 rounded-lg border border-ink-200 bg-ink-50 p-2.5 text-xs text-ink-600">
                <Badge tone="neutral" className="shrink-0">
                  Withdrawn
                </Badge>
                The candidate withdrew this application. You can still move it to another stage if they ask to
                re-open it.
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
````

---

<a id="s155"></a>
## 155 - `frontend/src/pages/recruiter/CompanyProfile.tsx`

````tsx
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
````

---

<a id="s156"></a>
## 156 - `frontend/src/pages/recruiter/Dashboard.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  PlusCircle,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { getErrorMessage, recruiterApi } from '../../lib/api';
import type { RecruiterDashboard } from '../../lib/types';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  PageHeader,
  SectionHeading,
  Skeleton,
  StatCard,
} from '../../components/ui';
import { StatusBreakdownChart, TrendChart } from '../../components/charts';
import { useAuth } from '../../context/AuthContext';
import {
  applicationStatusLabel,
  applicationStatusTone,
  formatRelative,
  jobStatusTone,
  jobStatusLabel,
  metric,
  scoreTone,
} from '../../lib/format';

export default function RecruiterDashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<RecruiterDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    recruiterApi
      .dashboard()
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load your dashboard.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-64" />
        <Skeleton className="mt-3 h-4 w-96" />
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-32" />
          ))}
        </div>
        <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
          <Skeleton className="h-72" />
          <Skeleton className="h-72" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? 'Dashboard unavailable.'} onRetry={() => setReloadKey((key) => key + 1)} />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Recruiter workspace"
        title={`Good to see you, ${user?.fullName.split(' ')[0] ?? 'there'}`}
        description="Live pipeline metrics for your company’s roles. Scores are stored skill-overlap results, not estimates."
        actions={
          <>
            <ButtonLink to="/recruiter/analytics" variant="secondary" size="md">
              <BarChart3 className="h-4 w-4" aria-hidden />
              Analytics
            </ButtonLink>
            <ButtonLink to="/recruiter/jobs/new" variant="primary" size="md">
              <PlusCircle className="h-4 w-4" aria-hidden />
              Create job
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Open roles"
          value={`${data.openJobs}/${data.totalJobs}`}
          hint="Open out of all your roles"
          icon={<Briefcase className="h-4 w-4" aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="Applications"
          value={data.totalApplications}
          hint={`${data.newApplications} awaiting first review`}
          icon={<Users className="h-4 w-4" aria-hidden />}
        />
        <StatCard
          label="Average match"
          value={`${metric(data.averageMatchScore)}%`}
          hint="Across all applications"
          icon={<Sparkles className="h-4 w-4" aria-hidden />}
          tone="accent"
        />
        <StatCard
          label="Hires"
          value={data.hires}
          hint={`${data.interviews} in interview · ${data.shortlisted} shortlisted`}
          icon={<CheckCircle2 className="h-4 w-4" aria-hidden />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Card>
            <SectionHeading
              title="Application volume"
              description="Applications received over the last 30 days."
            />
            <TrendChart data={data.applicationTrend} label="Applications" height={230} />
          </Card>

          <Card>
            <SectionHeading
              title="Recent applications"
              description="Newest first. Open an applicant to read the resume and update status."
              action={
                <Link to="/recruiter/jobs" className="link text-sm">
                  All jobs
                </Link>
              }
            />
            {data.recentApplications.length === 0 ? (
              <EmptyState
                icon={<Users className="h-6 w-6" />}
                title="No applications yet"
                description="Publish an open role and share it. Candidates will appear here with their skill overlap."
                action={
                  <ButtonLink to="/recruiter/jobs/new" variant="primary" size="sm">
                    Create your first job
                  </ButtonLink>
                }
              />
            ) : (
              <div className="divide-y divide-ink-100 overflow-hidden rounded-xl border border-ink-200">
                {data.recentApplications.map((application) => {
                  const tone = application.match ? scoreTone(application.match.score) : null;
                  return (
                    <Link
                      key={application.id}
                      to={`/recruiter/applicants/${application.id}`}
                      className="flex items-center gap-3 px-4 py-3.5 transition hover:bg-ink-50"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal-900 text-[11px] font-semibold text-teal-200">
                        {application.candidate.fullName
                          .split(' ')
                          .slice(0, 2)
                          .map((part) => part[0]?.toUpperCase())
                          .join('')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-ink-900">{application.candidate.fullName}</p>
                        <p className="truncate text-xs text-ink-500">
                          {application.job.title} · {formatRelative(application.appliedAt)}
                        </p>
                      </div>
                      {application.match && tone && (
                        <span className={`shrink-0 rounded-md px-2 py-1 font-mono text-xs font-semibold ${tone.bg} ${tone.text}`}>
                          {metric(application.match.score)}%
                        </span>
                      )}
                      <span
                        className={`hidden shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:inline-flex ${applicationStatusTone(
                          application.status,
                        )}`}
                      >
                        {applicationStatusLabel(application.status)}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <SectionHeading title="Pipeline mix" />
            <StatusBreakdownChart data={data.applicationStatusCounts} height={210} />
          </Card>

          <Card>
            <SectionHeading title="Top performing roles" />
            {data.topJobs.length === 0 ? (
              <p className="text-sm text-ink-500">No roles yet.</p>
            ) : (
              <ul className="space-y-2.5">
                {data.topJobs.map((job) => (
                  <li key={job.jobId} className="flex items-center justify-between gap-3">
                    <Link
                      to={`/recruiter/jobs/${job.jobId}/applicants`}
                      className="min-w-0 flex-1 truncate text-sm font-medium text-ink-800 hover:text-brand-800"
                    >
                      {job.title}
                    </Link>
                    <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${jobStatusTone(job.status)}`}>
                      {jobStatusLabel(job.status)}
                    </span>
                    <span className="shrink-0 text-xs text-ink-500">{job.applications} app</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card>
            <SectionHeading
              title="Most requested skills"
              description="Across your currently open roles."
              action={
                <Link to="/recruiter/analytics" className="link text-sm">
                  More
                </Link>
              }
            />
            {data.topRequiredSkills.length === 0 ? (
              <p className="text-sm text-ink-500">Publish a role with required skills to see demand.</p>
            ) : (
              <ul className="space-y-2.5">
                {data.topRequiredSkills.slice(0, 7).map((skill) => (
                  <li key={skill.skill} className="flex items-center justify-between gap-3 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-ink-800">
                      <Star className="h-3.5 w-3.5 text-accent-500" aria-hidden />
                      {skill.skill}
                    </span>
                    <Badge tone="neutral">{skill.demand} role{skill.demand === 1 ? '' : 's'}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="border border-teal-800 bg-teal-950 text-white">
            <div className="flex items-start gap-3">
              <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden />
              <div>
                <p className="text-sm font-semibold">Keep the pipeline moving</p>
                <p className="mt-1 text-sm leading-relaxed text-teal-200">
                  Update statuses so candidates see real progress. No application is auto-rejected by the
                  platform.
                </p>
              </div>
            </div>
            <Link
              to="/recruiter/jobs"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 transition hover:text-brand-200"
            >
              Review applicants
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
````

---

<a id="s157"></a>
## 157 - `frontend/src/pages/recruiter/JobForm.tsx`

````tsx
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Plus, Save, X } from 'lucide-react';
import { getErrorMessage, getFieldErrors, recruiterApi, skillApi } from '../../lib/api';
import { EMPLOYMENT_TYPES, JOB_STATUSES, WORK_MODES } from '../../lib/options';
import type { EmploymentType, JobRequest, JobStatus, Skill, WorkMode } from '../../lib/types';
import {
  Button,
  Card,
  ErrorState,
  Field,
  Input,
  PageHeader,
  Select,
  Skeleton,
  Textarea,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import { toDateInputValue } from '../../lib/format';

interface FormState {
  title: string;
  description: string;
  responsibilities: string;
  qualifications: string;
  location: string;
  employmentType: EmploymentType;
  workMode: WorkMode;
  minExperience: string;
  maxExperience: string;
  salaryMin: string;
  salaryMax: string;
  currency: string;
  status: JobStatus;
  closingDate: string;
  requiredSkills: string[];
}

const EMPTY_FORM: FormState = {
  title: '',
  description: '',
  responsibilities: '',
  qualifications: '',
  location: '',
  employmentType: 'FULL_TIME',
  workMode: 'ONSITE',
  minExperience: '',
  maxExperience: '',
  salaryMin: '',
  salaryMax: '',
  currency: 'INR',
  status: 'DRAFT',
  closingDate: '',
  requiredSkills: [],
};

export default function RecruiterJobFormPage() {
  const { id } = useParams<{ id: string }>();
  const editing = Boolean(id);
  const jobId = Number(id);
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [catalog, setCatalog] = useState<Skill[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [loading, setLoading] = useState(editing);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    let active = true;
    skillApi
      .catalog()
      .then((response) => {
        if (active) setCatalog(response);
      })
      .catch(() => {
        /* catalog is a convenience; ignore failures */
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!editing) return;
    let active = true;
    setLoading(true);
    setLoadError(null);
    recruiterApi
      .job(jobId)
      .then((job) => {
        if (!active) return;
        setForm({
          title: job.title,
          description: job.description,
          responsibilities: job.responsibilities ?? '',
          qualifications: job.qualifications ?? '',
          location: job.location,
          employmentType: job.employmentType,
          workMode: job.workMode,
          minExperience: job.minExperience === null ? '' : String(job.minExperience),
          maxExperience: job.maxExperience === null ? '' : String(job.maxExperience),
          salaryMin: job.salaryMin === null ? '' : String(job.salaryMin),
          salaryMax: job.salaryMax === null ? '' : String(job.salaryMax),
          currency: job.currency || 'INR',
          status: job.status,
          closingDate: toDateInputValue(job.closingDate),
          requiredSkills: job.requiredSkills,
        });
      })
      .catch((err) => {
        if (active) setLoadError(getErrorMessage(err, 'Could not load this job.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [editing, jobId]);

  const suggestions = useMemo(() => {
    const term = skillInput.trim().toLowerCase();
    if (!term) return [];
    return catalog
      .filter(
        (skill) =>
          skill.name.toLowerCase().includes(term) && !form.requiredSkills.includes(skill.name),
      )
      .slice(0, 6);
  }, [catalog, skillInput, form.requiredSkills]);

  const update = (key: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed) return;
    if (form.requiredSkills.some((existing) => existing.toLowerCase() === trimmed.toLowerCase())) {
      setSkillInput('');
      return;
    }
    if (form.requiredSkills.length >= 20) {
      toast.error('A job can list at most 20 required skills.');
      return;
    }
    setForm((current) => ({ ...current, requiredSkills: [...current.requiredSkills, trimmed] }));
    setSkillInput('');
  };

  const removeSkill = (skill: string) =>
    setForm((current) => ({ ...current, requiredSkills: current.requiredSkills.filter((item) => item !== skill) }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    if (!form.title.trim()) {
      setError('Job title is required.');
      return;
    }
    if (form.description.trim().length < 50) {
      setError('The description must be at least 50 characters.');
      return;
    }
    if (!form.location.trim()) {
      setError('Location is required.');
      return;
    }
    if (form.requiredSkills.length === 0) {
      setError('Add at least one required skill.');
      return;
    }

    const payload: JobRequest = {
      title: form.title.trim(),
      description: form.description.trim(),
      responsibilities: form.responsibilities.trim(),
      qualifications: form.qualifications.trim(),
      location: form.location.trim(),
      employmentType: form.employmentType,
      workMode: form.workMode,
      minExperience: form.minExperience === '' ? null : Number(form.minExperience),
      maxExperience: form.maxExperience === '' ? null : Number(form.maxExperience),
      salaryMin: form.salaryMin === '' ? null : Number(form.salaryMin),
      salaryMax: form.salaryMax === '' ? null : Number(form.salaryMax),
      currency: form.currency.trim().toUpperCase() || 'INR',
      status: form.status,
      closingDate: form.closingDate || null,
      requiredSkills: form.requiredSkills,
    };

    if (
      payload.minExperience !== null &&
      payload.maxExperience !== null &&
      payload.minExperience > payload.maxExperience
    ) {
      setError('Minimum experience cannot be greater than maximum experience.');
      return;
    }
    if (payload.salaryMin !== null && payload.salaryMax !== null && payload.salaryMin > payload.salaryMax) {
      setError('Minimum salary cannot be greater than maximum salary.');
      return;
    }

    setSaving(true);
    try {
      if (editing) {
        await recruiterApi.updateJob(jobId, payload);
        toast.success('Job updated. Match scores will recompute on the next analysis.');
      } else {
        await recruiterApi.createJob(payload);
        toast.success('Job created.');
      }
      navigate('/recruiter/jobs');
    } catch (err) {
      setError(getErrorMessage(err, 'Could not save this job.'));
      setFieldErrors(getFieldErrors(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Skeleton className="h-8 w-56" />
        <Skeleton className="mt-3 h-4 w-80" />
        <Skeleton className="mt-7 h-[640px]" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div>
        <Link to="/recruiter/jobs" className="link inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to jobs
        </Link>
        <div className="mt-5">
          <ErrorState message={loadError} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link to="/recruiter/jobs" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-ink-950">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to jobs
      </Link>
      <div className="mt-4">
        <PageHeader
          eyebrow={editing ? 'Edit job' : 'New job'}
          title={editing ? 'Update this role' : 'Create a role'}
          description="Required skills are the backbone of matching. Be specific: each listed skill is checked against resumes."
        />
      </div>

      <form onSubmit={handleSubmit} className="grid gap-6 xl:grid-cols-[1.5fr_1fr] xl:items-start">
        <div className="space-y-5">
          <Card>
            <h2 className="text-base font-semibold text-ink-950">Role basics</h2>
            {error && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <p>{error}</p>
              </div>
            )}
            <div className="mt-4 space-y-4">
              <Field label="Job title" htmlFor="title" required error={fieldErrors.title}>
                <Input id="title" value={form.title} onChange={update('title')} maxLength={180} required />
              </Field>
              <Field
                label="Description"
                htmlFor="description"
                required
                error={fieldErrors.description}
                hint={`${form.description.trim().length}/50 characters minimum`}
              >
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={update('description')}
                  maxLength={12000}
                  className="min-h-[160px]"
                  required
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Responsibilities" htmlFor="responsibilities" error={fieldErrors.responsibilities}>
                  <Textarea id="responsibilities" value={form.responsibilities} onChange={update('responsibilities')} maxLength={6000} />
                </Field>
                <Field label="Qualifications" htmlFor="qualifications" error={fieldErrors.qualifications}>
                  <Textarea id="qualifications" value={form.qualifications} onChange={update('qualifications')} maxLength={6000} />
                </Field>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-ink-950">Required skills</h2>
            <p className="mt-1 text-sm text-ink-600">
              Add up to 20. Skills are matched case-insensitively against parsed resumes.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {form.requiredSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 rounded-lg border border-brand-200 bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-800"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="rounded p-0.5 text-brand-600 transition hover:bg-brand-100 hover:text-brand-900"
                    aria-label={`Remove ${skill}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
              {form.requiredSkills.length === 0 && <p className="text-sm text-ink-500">No skills added yet.</p>}
            </div>

            <div className="relative mt-3">
              <div className="flex gap-2">
                <Input
                  aria-label="Add a required skill"
                  placeholder="Type a skill, e.g. Java"
                  value={skillInput}
                  onChange={(event) => setSkillInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      addSkill(skillInput);
                    }
                  }}
                />
                <Button type="button" variant="secondary" onClick={() => addSkill(skillInput)}>
                  <Plus className="h-4 w-4" aria-hidden />
                  Add
                </Button>
              </div>
              {suggestions.length > 0 && (
                <div className="absolute z-10 mt-1 w-full overflow-hidden rounded-xl border border-ink-200 bg-white shadow-lift">
                  {suggestions.map((skill) => (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => addSkill(skill.name)}
                      className="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-ink-800 transition hover:bg-brand-50"
                    >
                      <span>{skill.name}</span>
                      <span className="text-[11px] text-ink-400">{skill.category}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            {fieldErrors.requiredSkills && <p className="field-error">{fieldErrors.requiredSkills}</p>}
          </Card>
        </div>

        <div className="space-y-5 xl:sticky xl:top-24">
          <Card>
            <h2 className="text-base font-semibold text-ink-950">Logistics</h2>
            <div className="mt-4 space-y-4">
              <Field label="Location" htmlFor="location" required error={fieldErrors.location}>
                <Input id="location" value={form.location} onChange={update('location')} maxLength={160} required />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                <Field label="Employment type" htmlFor="employmentType" error={fieldErrors.employmentType}>
                  <Select id="employmentType" value={form.employmentType} onChange={update('employmentType')}>
                    {EMPLOYMENT_TYPES.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Work mode" htmlFor="workMode" error={fieldErrors.workMode}>
                  <Select id="workMode" value={form.workMode} onChange={update('workMode')}>
                    {WORK_MODES.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Min experience" htmlFor="minExperience" error={fieldErrors.minExperience}>
                  <Input
                    id="minExperience"
                    type="number"
                    min={0}
                    max={60}
                    step="0.5"
                    value={form.minExperience}
                    onChange={update('minExperience')}
                  />
                </Field>
                <Field label="Max experience" htmlFor="maxExperience" error={fieldErrors.maxExperience}>
                  <Input
                    id="maxExperience"
                    type="number"
                    min={0}
                    max={60}
                    step="0.5"
                    value={form.maxExperience}
                    onChange={update('maxExperience')}
                  />
                </Field>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-base font-semibold text-ink-950">Compensation & status</h2>
            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-[1fr_1fr_88px] gap-3">
                <Field label="Salary min" htmlFor="salaryMin" error={fieldErrors.salaryMin}>
                  <Input
                    id="salaryMin"
                    type="number"
                    min={0}
                    step="1000"
                    value={form.salaryMin}
                    onChange={update('salaryMin')}
                  />
                </Field>
                <Field label="Salary max" htmlFor="salaryMax" error={fieldErrors.salaryMax}>
                  <Input
                    id="salaryMax"
                    type="number"
                    min={0}
                    step="1000"
                    value={form.salaryMax}
                    onChange={update('salaryMax')}
                  />
                </Field>
                <Field label="Currency" htmlFor="currency" error={fieldErrors.currency}>
                  <Input id="currency" value={form.currency} onChange={update('currency')} maxLength={3} />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Status" htmlFor="status" error={fieldErrors.status}>
                  <Select id="status" value={form.status} onChange={update('status')}>
                    {JOB_STATUSES.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Closing date" htmlFor="closingDate" error={fieldErrors.closingDate} hint="Optional">
                  <Input id="closingDate" type="date" value={form.closingDate} onChange={update('closingDate')} />
                </Field>
              </div>
            </div>
          </Card>

          <div className="flex flex-wrap justify-end gap-2.5">
            <Button type="button" variant="secondary" onClick={() => navigate('/recruiter/jobs')}>
              Cancel
            </Button>
            <Button type="submit" size="lg" loading={saving}>
              <Save className="h-4 w-4" aria-hidden />
              {editing ? 'Save changes' : 'Create job'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
````

---

<a id="s158"></a>
## 158 - `frontend/src/pages/recruiter/Jobs.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Briefcase,
  Edit3,
  ExternalLink,
  PlusCircle,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { getErrorMessage, recruiterApi } from '../../lib/api';
import { JOB_STATUSES } from '../../lib/options';
import type { JobStatus, JobSummary, PageResponse } from '../../lib/types';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  Input,
  Paginator,
  Select,
  Skeleton,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import {
  formatExperience,
  formatRelative,
  formatSalaryRange,
  jobStatusLabel,
  jobStatusTone,
} from '../../lib/format';

const PAGE_SIZE = 8;

export default function RecruiterJobsPage() {
  const toast = useToast();
  const [status, setStatus] = useState<'' | JobStatus>('');
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<JobSummary> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    recruiterApi
      .jobs({ status: status || undefined, query: search || undefined, page, size: PAGE_SIZE })
      .then((response) => {
        if (active) setData(response);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load your jobs.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [status, search, page, reloadKey]);

  const refresh = () => setReloadKey((key) => key + 1);

  const toggleStatus = async (job: JobSummary) => {
    const next: JobStatus = job.status === 'OPEN' ? 'CLOSED' : 'OPEN';
    setBusyId(job.id);
    try {
      await recruiterApi.updateJobStatus(job.id, next);
      toast.success(next === 'OPEN' ? 'Job opened.' : 'Job closed.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not change the job status.'));
    } finally {
      setBusyId(null);
    }
  };

  const deleteJob = async (job: JobSummary) => {
    if (!window.confirm(`Delete "${job.title}"? Jobs with applications cannot be deleted.`)) return;
    setBusyId(job.id);
    try {
      await recruiterApi.deleteJob(job.id);
      toast.success('Job deleted.');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not delete this job. It may already have applications.'));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1.5 nx-kicker">Job management</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">Your roles</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-600">
            Create, publish, close and review roles. Required skills drive every candidate match score.
          </p>
        </div>
        <ButtonLink to="/recruiter/jobs/new" variant="primary" size="md">
          <PlusCircle className="h-4 w-4" aria-hidden />
          Create job
        </ButtonLink>
      </div>

      <Card className="mb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <form
            className="relative flex-1"
            onSubmit={(event) => {
              event.preventDefault();
              setPage(0);
              setSearch(query.trim());
            }}
          >
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
            <Input
              aria-label="Search your jobs"
              placeholder="Search by title"
              className="pl-10"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </form>
          <Select
            aria-label="Filter by job status"
            className="sm:w-44"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value as '' | JobStatus);
              setPage(0);
            }}
          >
            <option value="">All statuses</option>
            {JOB_STATUSES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              setPage(0);
              setSearch(query.trim());
            }}
          >
            Search
          </Button>
        </div>
      </Card>

      {loading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-40" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={refresh} />
      ) : !data || data.content.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-6 w-6" />}
          title={search || status ? 'No jobs match those filters' : 'You have not created a job yet'}
          description={
            search || status
              ? 'Try clearing the search or choosing a different status.'
              : 'Publish your first role with a clear set of required skills so candidates get accurate match scores.'
          }
          action={
            <ButtonLink to="/recruiter/jobs/new" variant="primary" size="sm">
              <PlusCircle className="h-4 w-4" aria-hidden />
              Create a job
            </ButtonLink>
          }
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-ink-600">
            {data.totalElements} role{data.totalElements === 1 ? '' : 's'}
          </p>
          <div className="space-y-4">
            {data.content.map((job) => (
              <Card key={job.id}>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-[15px] font-semibold text-ink-950">{job.title}</h2>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${jobStatusTone(job.status)}`}>
                        {jobStatusLabel(job.status)}
                      </span>
                      <Badge tone="neutral">
                        <Users className="h-3 w-3" aria-hidden />
                        {job.applicantCount} applicant{job.applicantCount === 1 ? '' : 's'}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-ink-600">
                      {job.location || 'Location flexible'} Â· {formatExperience(job.minExperience, job.maxExperience)} Â·{' '}
                      {formatSalaryRange(job.salaryMin, job.salaryMax, job.currency)}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {job.requiredSkills.slice(0, 8).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-ink-200 bg-ink-50 px-2 py-0.5 text-[11px] font-medium text-ink-700"
                        >
                          {skill}
                        </span>
                      ))}
                      {job.requiredSkills.length > 8 && (
                        <span className="rounded-md border border-ink-200 bg-ink-50 px-2 py-0.5 text-[11px] font-medium text-ink-700">
                          +{job.requiredSkills.length - 8}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[11px] text-ink-400">
                      Posted {formatRelative(job.postedAt ?? job.createdAt)}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 border-t border-ink-100 pt-3 sm:flex sm:flex-wrap lg:w-[280px] lg:shrink-0 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                    <ButtonLink
                      to={`/recruiter/jobs/${job.id}/applicants`}
                      variant="secondary"
                      size="sm"
                      className="w-full"
                    >
                      <Users className="h-3.5 w-3.5" aria-hidden />
                      Applicants
                    </ButtonLink>
                    <ButtonLink
                      to={`/recruiter/jobs/${job.id}/rankings`}
                      variant="secondary"
                      size="sm"
                      className="w-full"
                    >
                      <BarChart3 className="h-3.5 w-3.5" aria-hidden />
                      Rankings
                    </ButtonLink>
                    <ButtonLink to={`/recruiter/jobs/${job.id}/edit`} variant="secondary" size="sm" className="w-full">
                      <Edit3 className="h-3.5 w-3.5" aria-hidden />
                      Edit
                    </ButtonLink>
                    <Link
                      to={`/jobs/${job.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-ink-200 bg-white px-3 text-sm font-semibold text-ink-800 shadow-sm transition hover:border-ink-300 hover:bg-ink-50"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      Preview
                    </Link>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="w-full"
                      loading={busyId === job.id}
                      onClick={() => toggleStatus(job)}
                    >
                      {job.status === 'OPEN' ? 'Close job' : 'Open job'}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full text-rose-600 hover:bg-rose-50"
                      loading={busyId === job.id}
                      onClick={() => deleteJob(job)}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden />
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <Paginator page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
````

---

<a id="s159"></a>
## 159 - `frontend/src/pages/recruiter/Rankings.tsx`

````tsx
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Trophy, Users } from 'lucide-react';
import { getErrorMessage, recruiterApi } from '../../lib/api';
import type { Application, JobDetail } from '../../lib/types';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  ScoreRing,
  Skeleton,
  SkillChip,
} from '../../components/ui';
import { formatExperience, metric, scoreTone } from '../../lib/format';

export default function RecruiterRankingsPage() {
  const { id } = useParams<{ id: string }>();
  const jobId = Number(id);
  const [job, setJob] = useState<JobDetail | null>(null);
  const [rankings, setRankings] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!Number.isFinite(jobId)) {
      setError('Invalid job reference.');
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    Promise.all([recruiterApi.job(jobId), recruiterApi.rankings(jobId)])
      .then(([jobResponse, rankingResponse]) => {
        if (!active) return;
        setJob(jobResponse);
        setRankings(rankingResponse);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err, 'Could not load rankings.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [jobId, reloadKey]);

  return (
    <div>
      <Link to="/recruiter/jobs" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-ink-950">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to jobs
      </Link>

      <div className="mt-4 mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1.5 nx-kicker">Rankings</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">
            {job ? job.title : 'Loading roleâ€¦'}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-600">
            Ordered by the stored skill-overlap score. The formula is matched required skills Ã· total required
            skills Ã— 100 â€” nothing else.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink to={`/recruiter/jobs/${jobId}/applicants`} variant="secondary" size="md">
            <Users className="h-4 w-4" aria-hidden />
            Applicant list
          </ButtonLink>
          <ButtonLink to={`/recruiter/jobs/${jobId}/edit`} variant="secondary" size="md">
            Edit job
          </ButtonLink>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((key) => (
            <Skeleton key={key} className="h-28" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : rankings.length === 0 ? (
        <EmptyState
          icon={<Trophy className="h-6 w-6" />}
          title="No ranked applicants yet"
          description="Rankings appear once candidates apply. Each application gets a score from the resume selected at apply time."
          action={
            <ButtonLink to={`/recruiter/jobs/${jobId}/applicants`} variant="secondary" size="sm">
              Open applicant list
            </ButtonLink>
          }
        />
      ) : (
        <>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge tone="brand">{rankings.length} ranked</Badge>
            {job && <Badge tone="neutral">{job.requiredSkills.length} required skills</Badge>}
          </div>
          <div className="space-y-3">
            {rankings.map((application, index) => {
              const tone = application.match ? scoreTone(application.match.score) : null;
              return (
                <Card key={application.id}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold ${
                          index === 0
                            ? 'bg-accent-100 text-accent-800'
                            : index === 1
                              ? 'bg-ink-200 text-ink-800'
                              : index === 2
                                ? 'bg-accent-50 text-accent-700'
                                : 'bg-ink-100 text-ink-600'
                        }`}
                      >
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[15px] font-semibold text-ink-950">
                          {application.candidate.fullName}
                        </p>
                        <p className="truncate text-xs text-ink-500">
                          {application.candidate.headline || 'No headline'} Â·{' '}
                          {formatExperience(application.candidate.experienceYears, null)}
                        </p>
                        {application.match && (
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {application.match.matchedSkills.slice(0, 5).map((skill) => (
                              <SkillChip key={skill} tone="matched">
                                {skill}
                              </SkillChip>
                            ))}
                            {application.match.missingSkills.slice(0, 3).map((skill) => (
                              <SkillChip key={skill} tone="missing">
                                {skill}
                              </SkillChip>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 border-t border-ink-100 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                      {application.match ? (
                        <div className="text-right">
                          <p className={`font-display text-2xl font-semibold ${tone?.text ?? 'text-ink-900'}`}>
                            {metric(application.match.score)}%
                          </p>
                          <p className="text-[11px] text-ink-500">
                            {application.match.matchedSkills.length}/{application.match.requiredSkills.length}{' '}
                            matched
                          </p>
                        </div>
                      ) : (
                        <Badge tone="neutral">No score</Badge>
                      )}
                      <ScoreRing score={application.match?.score ?? 0} size={48} />
                      <ButtonLink to={`/recruiter/applicants/${application.id}`} variant="primary" size="sm">
                        Review
                      </ButtonLink>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
````

---

<a id="s160"></a>
## 160 - `frontend/src/test/api.test.ts`

````typescript
import axios, { AxiosError } from 'axios';
import { describe, expect, it } from 'vitest';
import { getErrorMessage, getFieldErrors, UNAUTHORIZED_EVENT } from '../lib/api';

function axiosErrorWithResponse(data: unknown, status = 400): AxiosError {
  return new axios.AxiosError('Request failed', 'ERR_BAD_REQUEST', undefined, undefined, {
    data,
    status,
    statusText: '',
    headers: {},
    config: { headers: {} } as never,
  });
}

describe('getErrorMessage', () => {
  it('prefers the server message for object error bodies', () => {
    const error = axiosErrorWithResponse({ message: 'Email is already registered.' }, 409);
    expect(getErrorMessage(error)).toBe('Email is already registered.');
  });

  it('accepts short plain-text bodies', () => {
    expect(getErrorMessage(axiosErrorWithResponse('Forbidden', 403))).toBe('Forbidden');
  });

  it('explains network failures when no response exists', () => {
    const networkError = new axios.AxiosError('Network Error', 'ERR_NETWORK');
    expect(getErrorMessage(networkError)).toContain('Cannot reach the HireLens API');
  });

  it('falls back to plain Error messages and then the default', () => {
    expect(getErrorMessage(new Error('Boom'))).toBe('Boom');
    expect(getErrorMessage(undefined)).toBe('Something went wrong. Please try again.');
    expect(getErrorMessage(null, 'Custom fallback')).toBe('Custom fallback');
  });

  it('ignores long HTML error pages', () => {
    const error = axiosErrorWithResponse('<html>'.repeat(100), 500);
    expect(getErrorMessage(error)).not.toContain('<html>');
  });
});

describe('getFieldErrors', () => {
  it('returns validation field errors when present', () => {
    const error = axiosErrorWithResponse({
      message: 'Validation failed',
      fieldErrors: { email: 'Enter a valid email address.', password: 'Password is required.' },
    });
    expect(getFieldErrors(error)).toEqual({
      email: 'Enter a valid email address.',
      password: 'Password is required.',
    });
  });

  it('returns an empty object for other errors', () => {
    expect(getFieldErrors(axiosErrorWithResponse({ message: 'Nope' }))).toEqual({});
    expect(getFieldErrors(new Error('plain'))).toEqual({});
    expect(getFieldErrors(undefined)).toEqual({});
  });
});

describe('unauthenticated event name', () => {
  it('stays stable for listeners', () => {
    expect(UNAUTHORIZED_EVENT).toBe('hirelens:unauthorized');
  });
});
````

---

<a id="s161"></a>
## 161 - `frontend/src/test/format.test.ts`

````typescript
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
````

---

<a id="s162"></a>
## 162 - `frontend/src/test/JobCard.test.tsx`

````tsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import JobCard from '../components/JobCard';
import type { JobSummary, MatchResponse } from '../lib/types';

const job: JobSummary = {
  id: 12,
  title: 'Senior Java Engineer',
  companyName: 'Northstar Labs',
  companyLogoUrl: null,
  location: 'Bengaluru',
  employmentType: 'FULL_TIME',
  workMode: 'HYBRID',
  status: 'OPEN',
  minExperience: 3,
  maxExperience: 6,
  salaryMin: 1_800_000,
  salaryMax: 2_600_000,
  currency: 'INR',
  postedAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  requiredSkills: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Docker'],
  applicantCount: 3,
};

const match: MatchResponse = {
  score: 60,
  requiredSkills: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Docker'],
  matchedSkills: ['Java', 'Spring Boot', 'PostgreSQL'],
  missingSkills: ['Kafka', 'Docker'],
  additionalSkills: ['React'],
  suggestedSkills: ['Kafka', 'Docker'],
  explanation: 'Rule-based overlap of required skills.',
};

function renderCard(ui: React.ReactElement) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe('JobCard', () => {
  it('renders the job summary and links to the detail route', () => {
    renderCard(<JobCard job={job} to="/jobs/12" />);

    expect(screen.getByRole('heading', { name: 'Senior Java Engineer' })).toBeInTheDocument();
    expect(screen.getByText('Northstar Labs')).toBeInTheDocument();
    expect(screen.getByText(/Bengaluru/)).toBeInTheDocument();
    expect(screen.getByText(/Full-time · Hybrid/)).toBeInTheDocument();
    expect(screen.getByText('3–6 years')).toBeInTheDocument();
    expect(screen.getByText(/3 applicants/)).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/jobs/12');
  });

  it('caps visible skills and shows the remaining count', () => {
    renderCard(<JobCard job={job} to="/jobs/12" />);

    expect(screen.getByText('Java')).toBeInTheDocument();
    expect(screen.getByText('+1')).toBeInTheDocument();
    expect(screen.queryByText('Docker')).not.toBeInTheDocument();
  });

  it('shows an applied badge without a match score', () => {
    renderCard(<JobCard job={job} to="/jobs/12" applied />);
    expect(screen.getByText('Applied')).toBeInTheDocument();
  });

  it('renders the real match score and the matched skill count', () => {
    renderCard(<JobCard job={job} to="/jobs/12" match={match} showScore />);

    const matchedLine = screen.getByText(/of 5 required skills matched/);
    expect(matchedLine).toHaveTextContent('3 of 5 required skills matched');
    expect(screen.queryByText('Applied')).not.toBeInTheDocument();
  });
});
````

---

<a id="s163"></a>
## 163 - `frontend/src/test/setup.ts`

````typescript
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

// jsdom does not implement the layout APIs used by Recharts and scroll helpers.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

if (!('ResizeObserver' in globalThis)) {
  Object.defineProperty(globalThis, 'ResizeObserver', {
    writable: true,
    configurable: true,
    value: ResizeObserverStub,
  });
}

if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

Object.defineProperty(window, 'scrollTo', {
  writable: true,
  configurable: true,
  value: vi.fn(),
});

Object.defineProperty(window.HTMLElement.prototype, 'scrollIntoView', {
  writable: true,
  configurable: true,
  value: vi.fn(),
});

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
````

---

<a id="s164"></a>
## 164 - `frontend/src/test/storage.test.ts`

````typescript
import { describe, expect, it } from 'vitest';
import { clearSession, getStoredUser, getToken, setStoredUser, setToken } from '../lib/storage';

describe('session storage', () => {
  it('stores and reads the JWT', () => {
    expect(getToken()).toBeNull();
    setToken('signed.jwt.token');
    expect(getToken()).toBe('signed.jwt.token');
    expect(localStorage.getItem('hirelens.token')).toBe('signed.jwt.token');
  });

  it('stores and reads the user summary as JSON', () => {
    const user = { id: 4, fullName: 'Ananya Rao', email: 'ananya@example.com', role: 'CANDIDATE' };
    setStoredUser(user);
    expect(getStoredUser<typeof user>()).toEqual(user);
  });

  it('returns null for corrupt user JSON instead of throwing', () => {
    localStorage.setItem('hirelens.user', '{not json');
    expect(getStoredUser()).toBeNull();
  });

  it('clears both keys on sign-out', () => {
    setToken('token');
    setStoredUser({ id: 1 });
    clearSession();
    expect(getToken()).toBeNull();
    expect(getStoredUser()).toBeNull();
  });
});
````

---

<a id="s165"></a>
## 165 - `frontend/tailwind.config.js`

````javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Neutral text and surfaces: the crisp nextjs.org-style foundation.
        ink: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#eaeaea',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
        // Indigo / electric blue from the light reference image: primary actions, links, scores.
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#9ca8d8',
          400: '#6c84cc',
          500: '#4860c0',
          600: '#2f50b4',
          700: '#2448a8',
          800: '#1e3a86',
          900: '#1b316d',
          950: '#111f47',
        },
        // Warm orange from the dark reference image: highlights, partial matches, CTAs on dark.
        accent: {
          50: '#fff4ed',
          100: '#ffe3d2',
          200: '#ffc6a5',
          300: '#ffa46e',
          400: '#fc7a32',
          500: '#fc5400',
          600: '#e34a00',
          700: '#b93c00',
          800: '#93310a',
          900: '#7a2c0d',
          950: '#451703',
        },
        // Deep teal and mint from the dark reference image: dark surfaces and success signals.
        teal: {
          50: '#eaf6f0',
          100: '#d2eee0',
          200: '#a6ddc4',
          300: '#6cd890',
          400: '#43be78',
          500: '#2a9e62',
          600: '#1d7a4d',
          700: '#175c40',
          800: '#182424',
          900: '#0c1818',
          950: '#061010',
        },
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'ui-sans-serif', 'system-ui', '"Segoe UI"', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['Geist', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', '"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(0, 0, 0, 0.04)',
        lift: '0 12px 32px -16px rgba(0, 0, 0, 0.25)',
        ring: '0 0 0 1px rgba(0, 0, 0, 0.06)',
        brand: '0 8px 24px -12px rgba(36, 72, 168, 0.45)',
      },
      borderRadius: {
        xl2: '0.75rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease-out both',
        'fade-in': 'fade-in 0.25s ease-out both',
      },
    },
  },
  plugins: [],
};
````

---

<a id="s166"></a>
## 166 - `frontend/tsconfig.json`

````json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": false,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "types": ["vite/client", "vitest/globals", "@testing-library/jest-dom"]
  },
  "include": ["src"]
}
````

---

<a id="s167"></a>
## 167 - `frontend/vite.config.ts`

````typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8080',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: true,
  },
});
````

---

<a id="s168"></a>
## 168 - `README.md`

````markdown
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
````

---

