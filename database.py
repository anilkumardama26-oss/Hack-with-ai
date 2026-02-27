"""
Database models and connection setup for MatchAI.
Uses SQLite + SQLAlchemy ORM.
"""
from sqlalchemy import (
    create_engine, Column, Integer, String, Float, Text, DateTime,
    ForeignKey, Boolean, Table
)
from sqlalchemy.orm import declarative_base, relationship, sessionmaker
from datetime import datetime

DATABASE_URL = "sqlite:///./matchai.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


# ── Association Tables ──────────────────────────────────────────────

jobseeker_skills = Table(
    "jobseeker_skills", Base.metadata,
    Column("jobseeker_id", Integer, ForeignKey("jobseekers.id"), primary_key=True),
    Column("skill_id", Integer, ForeignKey("skills.id"), primary_key=True),
)

job_skills = Table(
    "job_skills", Base.metadata,
    Column("job_id", Integer, ForeignKey("jobs.id"), primary_key=True),
    Column("skill_id", Integer, ForeignKey("skills.id"), primary_key=True),
)


# ── Models ──────────────────────────────────────────────────────────

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    name = Column(String(255), nullable=False)
    role = Column(String(20), nullable=False)  # 'jobseeker' or 'employer'
    created_at = Column(DateTime, default=datetime.utcnow)

    jobseeker = relationship("Jobseeker", back_populates="user", uselist=False)
    employer = relationship("Employer", back_populates="user", uselist=False)


class Skill(Base):
    __tablename__ = "skills"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, nullable=False, index=True)


class Jobseeker(Base):
    __tablename__ = "jobseekers"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True)
    years_experience = Column(Integer, default=0)
    qualification = Column(String(255), default="")
    preferred_location = Column(String(255), default="")
    expected_salary_min = Column(Float, default=0)
    expected_salary_max = Column(Float, default=0)
    job_type = Column(String(50), default="")  # remote / hybrid / onsite
    bio = Column(Text, default="")

    user = relationship("User", back_populates="jobseeker")
    skills = relationship("Skill", secondary=jobseeker_skills, lazy="joined")


class Employer(Base):
    __tablename__ = "employers"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True)
    company_name = Column(String(255), default="")
    industry = Column(String(255), default="")

    user = relationship("User", back_populates="employer")
    jobs = relationship("Job", back_populates="employer", lazy="joined")


class Job(Base):
    __tablename__ = "jobs"
    id = Column(Integer, primary_key=True, index=True)
    employer_id = Column(Integer, ForeignKey("employers.id"))
    title = Column(String(255), nullable=False)
    description = Column(Text, default="")
    location = Column(String(255), default="")
    salary_min = Column(Float, default=0)
    salary_max = Column(Float, default=0)
    experience_min = Column(Integer, default=0)
    experience_max = Column(Integer, default=10)
    job_type = Column(String(50), default="")  # remote / hybrid / onsite
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    employer = relationship("Employer", back_populates="jobs")
    required_skills = relationship("Skill", secondary=job_skills, lazy="joined")


class Match(Base):
    __tablename__ = "matches"
    id = Column(Integer, primary_key=True, index=True)
    jobseeker_id = Column(Integer, ForeignKey("jobseekers.id"))
    job_id = Column(Integer, ForeignKey("jobs.id"))
    overall_score = Column(Float, default=0)
    skill_score = Column(Float, default=0)
    experience_score = Column(Float, default=0)
    location_score = Column(Float, default=0)
    salary_score = Column(Float, default=0)
    status = Column(String(20), default="pending")  # pending / shortlisted / rejected
    created_at = Column(DateTime, default=datetime.utcnow)

    jobseeker = relationship("Jobseeker", lazy="joined")
    job = relationship("Job", lazy="joined")


def init_db():
    Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
