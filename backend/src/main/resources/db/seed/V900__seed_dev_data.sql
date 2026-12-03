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
