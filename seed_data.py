"""
Seed data — 10 jobseekers + 10 job postings with realistic skills and profiles.
"""
from database import (
    init_db, SessionLocal, User, Skill, Jobseeker, Employer, Job,
    jobseeker_skills, job_skills
)


SKILL_NAMES = [
    "Python", "JavaScript", "React", "Node.js", "SQL", "Machine Learning",
    "PyTorch", "TensorFlow", "NLP", "Data Analysis", "AWS", "Docker",
    "Kubernetes", "TypeScript", "Java", "C++", "Go", "Rust", "Spark",
    "Scala", "R", "Statistics", "Deep Learning", "Computer Vision",
    "MLOps", "FastAPI", "Django", "Flask", "PostgreSQL", "MongoDB",
    "Redis", "GraphQL", "HTML/CSS", "Figma", "Agile", "CI/CD",
    "Transformers", "A/B Testing", "Tableau", "Power BI",
    # Healthcare
    "Patient Care", "BLS/ACLS", "Medical Diagnostics", "EHR Systems", "Phlebotomy",
    # Education
    "Curriculum Design", "Online Tutoring", "Pedagogy", "LMS Management", "Student Mentoring",
    # Manufacturing/Engineering
    "AutoCAD", "Six Sigma", "PLC Programming", "Supply Chain", "Quality Control",
    # Finance/Banking
    "Accounting", "Financial Analysis", "Risk Management", "Banking Software", "Audit",
    # Sales/Marketing
    "Digital Marketing", "SEO/SEM", "CRM (Salesforce)", "Business Development", "Content Strategy"
]

JOBSEEKERS = [
    {"name": "Aisha Patel", "email": "aisha@demo.com", "skills": ["Python", "PyTorch", "Machine Learning", "MLOps", "SQL", "Deep Learning"], "years": 5, "qual": "M.Tech AI", "loc": "Mumbai", "sal_min": 100000, "sal_max": 140000, "job_type": "hybrid", "bio": "ML engineer with 5 years building production recommender systems."},
    {"name": "Carlos Rivera", "email": "carlos@demo.com", "skills": ["Python", "SQL", "Statistics", "R", "Data Analysis", "Tableau"], "years": 4, "qual": "M.Sc Data Science", "loc": "Remote", "sal_min": 90000, "sal_max": 120000, "job_type": "remote", "bio": "Data scientist passionate about statistical modeling and visualization."},
    {"name": "Dr. Sarah Miller", "email": "sarah.m@demo.com", "skills": ["Patient Care", "BLS/ACLS", "Medical Diagnostics", "EHR Systems"], "years": 8, "qual": "MD / MBBS", "loc": "New York", "sal_min": 150000, "sal_max": 200000, "job_type": "onsite", "bio": "Dedicated physician with expertise in geriatric care and diagnostics."},
    {"name": "John Doe", "email": "john.edu@demo.com", "skills": ["Pedagogy", "Curriculum Design", "LMS Management", "Online Tutoring"], "years": 6, "qual": "M.Ed Education", "loc": "London", "sal_min": 60000, "sal_max": 85000, "job_type": "remote", "bio": "Innovative educator specializing in K-12 online curriculum development."},
    {"name": "Vikram Singh", "email": "vikram@demo.com", "skills": ["AutoCAD", "Six Sigma", "Supply Chain", "Quality Control"], "years": 10, "qual": "B.E. Mechanical", "loc": "Pune", "sal_min": 80000, "sal_max": 120000, "job_type": "onsite", "bio": "Production manager with a decade of experience in automotive manufacturing."},
    {"name": "Elena Kovalev", "email": "elena@demo.com", "skills": ["Accounting", "Financial Analysis", "Audit", "Risk Management"], "years": 7, "qual": "CPA / CA", "loc": "Toronto", "sal_min": 95000, "sal_max": 130000, "job_type": "hybrid", "bio": "Chartered accountant with deep experience in corporate audits and risk assessments."},
    {"name": "Mark Spencer", "email": "mark.s@demo.com", "skills": ["Digital Marketing", "SEO/SEM", "CRM (Salesforce)", "Business Development"], "years": 5, "qual": "MBA Marketing", "loc": "Remote", "sal_min": 75000, "sal_max": 110000, "job_type": "remote", "bio": "Growth marketer focused on conversion rate optimization and B2B lead generation."},
    {"name": "Yuki Tanaka", "email": "yuki@demo.com", "skills": ["Scala", "Spark", "Machine Learning", "A/B Testing", "Python", "SQL"], "years": 6, "qual": "M.Eng CS", "loc": "Tokyo", "sal_min": 110000, "sal_max": 150000, "job_type": "onsite", "bio": "RecSys engineer building large-scale recommendation engines."},
    {"name": "Sara Okonkwo", "email": "sara@demo.com", "skills": ["NLP", "Transformers", "Python", "Deep Learning", "PyTorch", "Statistics"], "years": 3, "qual": "PhD NLP", "loc": "London", "sal_min": 80000, "sal_max": 110000, "job_type": "hybrid", "bio": "NLP researcher focusing on transformer architectures and few-shot learning."},
    {"name": "Dmitri Volkov", "email": "dmitri@demo.com", "skills": ["Python", "Kubernetes", "Docker", "MLOps", "AWS", "CI/CD", "Go"], "years": 7, "qual": "B.Sc CS", "loc": "Berlin", "sal_min": 120000, "sal_max": 160000, "job_type": "remote", "bio": "Platform engineer specializing in ML infrastructure and deployment pipelines."},
]

EMPLOYERS = [
    {"name": "DeepMind HR", "email": "hr@deepmind.demo", "company": "DeepMind", "industry": "AI Research"},
    {"name": "Stripe Talent", "email": "talent@stripe.demo", "company": "Stripe", "industry": "FinTech"},
    {"name": "City General Hospital", "email": "careers@cityhealth.demo", "company": "City General", "industry": "Healthcare"},
    {"name": "Global Online Academy", "email": "hiring@globaledu.demo", "company": "Global Academy", "industry": "Education"},
    {"name": "Industrial Dynamics", "email": "ops@industrial.demo", "company": "Industrial Dynamics", "industry": "Manufacturing"},
    {"name": "Airbnb Hiring", "email": "hiring@airbnb.demo", "company": "Airbnb", "industry": "Travel Tech"},
]

JOBS = [
    {"emp_idx": 0, "title": "Senior ML Engineer", "desc": "Design and deploy production ML models for research applications.", "loc": "London", "sal_min": 120000, "sal_max": 160000, "exp_min": 4, "exp_max": 8, "job_type": "hybrid", "skills": ["Python", "PyTorch", "Machine Learning", "MLOps", "Deep Learning"]},
    {"emp_idx": 2, "title": "Lead Nurse (Emergency)", "desc": "Provide high-level patient care in a fast-paced ER environment.", "loc": "New York", "sal_min": 90000, "sal_max": 130000, "exp_min": 5, "exp_max": 15, "job_type": "onsite", "skills": ["Patient Care", "BLS/ACLS", "EHR Systems"]},
    {"emp_idx": 3, "title": "Mathematics Tutor", "desc": "Teach advanced calculus and statistics to high school students online.", "loc": "Remote", "sal_min": 50000, "sal_max": 80000, "exp_min": 2, "exp_max": 10, "job_type": "remote", "skills": ["Pedagogy", "Online Tutoring", "Statistics"]},
    {"emp_idx": 4, "title": "Production Supervisor", "desc": "Oversee manufacturing lines and ensure quality standards are met.", "loc": "Pune", "sal_min": 70000, "sal_max": 110000, "exp_min": 6, "exp_max": 12, "job_type": "onsite", "skills": ["Quality Control", "Six Sigma", "Supply Chain", "AutoCAD"]},
    {"emp_idx": 1, "title": "FinTech Analyst", "desc": "Support payment product development with rigorous financial modeling.", "loc": "Toronto", "sal_min": 100000, "sal_max": 140000, "exp_min": 3, "exp_max": 7, "job_type": "hybrid", "skills": ["Financial Analysis", "SQL", "Risk Management", "Accounting"]},
    {"emp_idx": 5, "title": "Digital Marketing Lead", "desc": "Drive growth through SEO, SEM, and performance marketing channels.", "loc": "Remote", "sal_min": 90000, "sal_max": 130000, "exp_min": 5, "exp_max": 10, "job_type": "remote", "skills": ["Digital Marketing", "SEO/SEM", "CRM (Salesforce)", "Content Strategy"]},
    {"emp_idx": 1, "title": "Data Scientist", "desc": "Analyze payment data and build fraud detection models.", "loc": "Remote", "sal_min": 100000, "sal_max": 140000, "exp_min": 2, "exp_max": 6, "job_type": "remote", "skills": ["Python", "SQL", "Statistics", "Machine Learning", "Data Analysis"]},
    {"emp_idx": 5, "title": "ML Platform Engineer", "desc": "Build and maintain the ML infrastructure powering search and recommendations.", "loc": "San Francisco", "sal_min": 130000, "sal_max": 175000, "exp_min": 5, "exp_max": 10, "job_type": "hybrid", "skills": ["Python", "Kubernetes", "Spark", "MLOps", "AWS", "Docker"]},
    {"emp_idx": 5, "title": "Recommendation Systems Lead", "desc": "Lead the team building personalized search ranking.", "loc": "San Francisco", "sal_min": 140000, "sal_max": 200000, "exp_min": 5, "exp_max": 12, "job_type": "onsite", "skills": ["Python", "Machine Learning", "Scala", "Spark", "A/B Testing"]},
    {"emp_idx": 5, "title": "Data Analyst", "desc": "Drive product decisions with data insights and dashboards.", "loc": "Remote", "sal_min": 80000, "sal_max": 115000, "exp_min": 1, "exp_max": 5, "job_type": "remote", "skills": ["SQL", "Python", "Data Analysis", "Tableau", "Statistics"]},
]


def seed():
    init_db()
    db = SessionLocal()

    # Create skills
    skill_map = {}
    for name in SKILL_NAMES:
        sk = db.query(Skill).filter(Skill.name == name).first()
        if not sk:
            sk = Skill(name=name)
            db.add(sk)
            db.flush()
        skill_map[name] = sk

    # Create jobseekers
    js_records = []
    for js in JOBSEEKERS:
        user = db.query(User).filter(User.email == js["email"]).first()
        if not user:
            user = User(email=js["email"], name=js["name"], role="jobseeker")
            db.add(user)
            db.flush()
            jobseeker = Jobseeker(
                user_id=user.id,
                years_experience=js["years"],
                qualification=js["qual"],
                preferred_location=js["loc"],
                expected_salary_min=js["sal_min"],
                expected_salary_max=js["sal_max"],
                job_type=js["job_type"],
                bio=js["bio"],
            )
            db.add(jobseeker)
            db.flush()
            for sk_name in js["skills"]:
                if sk_name in skill_map:
                    jobseeker.skills.append(skill_map[sk_name])
            js_records.append(jobseeker)

    # Create employers + jobs
    emp_records = []
    for emp in EMPLOYERS:
        user = db.query(User).filter(User.email == emp["email"]).first()
        if not user:
            user = User(email=emp["email"], name=emp["name"], role="employer")
            db.add(user)
            db.flush()
            employer = Employer(
                user_id=user.id,
                company_name=emp["company"],
                industry=emp["industry"],
            )
            db.add(employer)
            db.flush()
        else:
            employer = db.query(Employer).filter(Employer.user_id == user.id).first()
        emp_records.append(employer)

    job_records = []
    for j in JOBS:
        emp = emp_records[j["emp_idx"]]
        existing_job = db.query(Job).filter(Job.employer_id == emp.id, Job.title == j["title"]).first()
        if not existing_job:
            job = Job(
                employer_id=emp.id,
                title=j["title"],
                description=j["desc"],
                location=j["loc"],
                salary_min=j["sal_min"],
                salary_max=j["sal_max"],
                experience_min=j["exp_min"],
                experience_max=j["exp_max"],
                job_type=j["job_type"],
            )
            db.add(job)
            db.flush()
            for sk_name in j["skills"]:
                if sk_name in skill_map:
                    job.required_skills.append(skill_map[sk_name])
            job_records.append(job)

    db.commit()
    print(f"Update seeded: new records added where missing.")
    db.close()


if __name__ == "__main__":
    seed()
