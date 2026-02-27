# MatchAI — AI-Based Smart Job Matching Engine

A full-stack web application that uses **TF-IDF cosine similarity** and multi-factor scoring to intelligently match jobseekers with job postings.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Python, FastAPI, Uvicorn |
| **Database** | SQLite + SQLAlchemy ORM |
| **ML Engine** | scikit-learn (TF-IDF + Cosine Similarity) |
| **Frontend** | React 18, Tailwind CSS, Chart.js |
| **API** | RESTful JSON endpoints |

## Quick Start

```bash
# 1. Install Python dependencies
pip install -r requirements.txt

# 2. Start the server (auto-seeds demo data on first run)
python app.py
```

Then open **http://localhost:8000** in your browser.

## Project Structure

```
├── app.py               # FastAPI server + REST API endpoints
├── database.py           # SQLAlchemy models (6 tables)
├── matching_engine.py    # Reusable ML matching module
├── seed_data.py          # Demo data (10 jobseekers, 10 jobs)
├── frontend.html         # React SPA (served by FastAPI)
├── schema.sql            # Raw SQL schema reference
├── requirements.txt      # Python dependencies
└── README.md
```

## Features

### Pages
1. **Landing Page** — Hero section, how it works, CTA buttons
2. **Jobseeker Dashboard** — AI-ranked job recommendations, skill gap indicators, filters
3. **Employer Dashboard** — Ranked candidate matches per job, score breakdown, shortlist/reject
4. **Match Rankings** — Full ranking table across all jobseeker×job pairs
5. **Algorithm Report** — Precision, recall, score distributions, Chart.js visualizations

### Matching Engine
- **Skill Matching (40%)**: TF-IDF vectorization + cosine similarity
- **Experience Fit (20%)**: Range-based scoring with penalty decay
- **Location Score (20%)**: City matching, remote job detection
- **Salary Alignment (20%)**: Range overlap scoring

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/jobseekers` | List all jobseekers |
| POST | `/api/jobseekers` | Create jobseeker profile |
| GET | `/api/employers` | List all employers |
| POST | `/api/employers` | Create employer |
| GET | `/api/jobs` | List active jobs |
| POST | `/api/jobs` | Post a job |
| GET | `/api/matches/jobseeker/{id}` | AI-ranked jobs for a jobseeker |
| GET | `/api/matches/job/{id}` | AI-ranked candidates for a job |
| GET | `/api/matches/all` | All pairwise match rankings |
| GET | `/api/algorithm/report` | Algorithm performance metrics |
| GET | `/api/skills` | List all skills |

### Demo Data
- **10 Jobseekers**: Diverse ML/Data/Engineering backgrounds
- **3 Employers**: DeepMind, Stripe, Airbnb
- **10 Job Postings**: ML Engineer, Data Scientist, NLP Researcher, etc.
- **40 Skills**: Python, PyTorch, React, SQL, etc.

## Database Schema

6 tables: `users`, `jobseekers`, `employers`, `jobs`, `matches`, `skills`
Plus association tables: `jobseeker_skills`, `job_skills`

See `schema.sql` for the full DDL.
