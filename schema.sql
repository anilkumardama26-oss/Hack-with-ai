-- MatchAI Database Schema (SQLite)
-- Tables: users, skills, jobseekers, employers, jobs, matches
-- Association tables: jobseeker_skills, job_skills

CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('jobseeker', 'employer')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS jobseekers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER UNIQUE NOT NULL,
    years_experience INTEGER DEFAULT 0,
    qualification VARCHAR(255) DEFAULT '',
    preferred_location VARCHAR(255) DEFAULT '',
    expected_salary_min REAL DEFAULT 0,
    expected_salary_max REAL DEFAULT 0,
    job_type VARCHAR(50) DEFAULT '',
    bio TEXT DEFAULT '',
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS employers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER UNIQUE NOT NULL,
    company_name VARCHAR(255) DEFAULT '',
    industry VARCHAR(255) DEFAULT '',
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employer_id INTEGER NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT DEFAULT '',
    location VARCHAR(255) DEFAULT '',
    salary_min REAL DEFAULT 0,
    salary_max REAL DEFAULT 0,
    experience_min INTEGER DEFAULT 0,
    experience_max INTEGER DEFAULT 10,
    job_type VARCHAR(50) DEFAULT '',
    is_active BOOLEAN DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employer_id) REFERENCES employers(id)
);

CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    jobseeker_id INTEGER NOT NULL,
    job_id INTEGER NOT NULL,
    overall_score REAL DEFAULT 0,
    skill_score REAL DEFAULT 0,
    experience_score REAL DEFAULT 0,
    location_score REAL DEFAULT 0,
    salary_score REAL DEFAULT 0,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'shortlisted', 'rejected')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (jobseeker_id) REFERENCES jobseekers(id),
    FOREIGN KEY (job_id) REFERENCES jobs(id)
);

CREATE TABLE IF NOT EXISTS jobseeker_skills (
    jobseeker_id INTEGER NOT NULL,
    skill_id INTEGER NOT NULL,
    PRIMARY KEY (jobseeker_id, skill_id),
    FOREIGN KEY (jobseeker_id) REFERENCES jobseekers(id),
    FOREIGN KEY (skill_id) REFERENCES skills(id)
);

CREATE TABLE IF NOT EXISTS job_skills (
    job_id INTEGER NOT NULL,
    skill_id INTEGER NOT NULL,
    PRIMARY KEY (job_id, skill_id),
    FOREIGN KEY (job_id) REFERENCES jobs(id),
    FOREIGN KEY (skill_id) REFERENCES skills(id)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_skills_name ON skills(name);
CREATE INDEX IF NOT EXISTS idx_jobs_active ON jobs(is_active);
CREATE INDEX IF NOT EXISTS idx_matches_jobseeker ON matches(jobseeker_id);
CREATE INDEX IF NOT EXISTS idx_matches_job ON matches(job_id);
CREATE INDEX IF NOT EXISTS idx_matches_score ON matches(overall_score DESC);
