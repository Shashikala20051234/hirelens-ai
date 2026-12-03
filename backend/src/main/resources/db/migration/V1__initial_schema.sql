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
