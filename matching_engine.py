"""
MatchAI — Smart Matching Engine
Reusable Python module for AI-based job matching.
Uses TF-IDF cosine similarity for skills, plus experience/location/salary scoring.
"""
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from typing import List, Dict, Any

# ── Weights for composite score ─────────────────────────────────────
WEIGHTS = {
    "skill": 0.40,
    "experience": 0.20,
    "location": 0.20,
    "salary": 0.20,
}


def compute_skill_score(jobseeker_skills: List[str], job_skills: List[str]) -> float:
    """Compute cosine similarity between skill sets using TF-IDF."""
    if not jobseeker_skills or not job_skills:
        return 0.0
    js_text = " ".join(s.lower().strip() for s in jobseeker_skills)
    job_text = " ".join(s.lower().strip() for s in job_skills)
    try:
        vectorizer = TfidfVectorizer()
        tfidf = vectorizer.fit_transform([js_text, job_text])
        sim = cosine_similarity(tfidf[0:1], tfidf[1:2])[0][0]
        return float(round(sim * 100, 1))
    except Exception:
        return 0.0


def compute_experience_score(
    years_exp: int, exp_min: int, exp_max: int
) -> float:
    """Score based on how well experience fits the required range."""
    if exp_max <= 0:
        exp_max = 99
    if exp_min <= years_exp <= exp_max:
        return 100.0
    elif years_exp < exp_min:
        diff = exp_min - years_exp
        return max(0.0, 100.0 - diff * 20)
    else:
        diff = years_exp - exp_max
        return max(0.0, 100.0 - diff * 10)


def compute_location_score(
    jobseeker_location: str, job_location: str, job_type: str = ""
) -> float:
    """Score based on location match. Remote jobs get full score."""
    jt = (job_type or "").lower().strip()
    if jt == "remote":
        return 100.0

    js_loc = (jobseeker_location or "").lower().strip()
    job_loc = (job_location or "").lower().strip()

    if not js_loc or not job_loc:
        return 50.0
    if js_loc == job_loc:
        return 100.0

    # City-level partial matching
    js_parts = set(js_loc.replace(",", " ").split())
    job_parts = set(job_loc.replace(",", " ").split())
    overlap = js_parts & job_parts
    if overlap:
        return min(100.0, 60.0 + len(overlap) * 20)
    return 30.0


def compute_salary_score(
    expected_min: float, expected_max: float,
    offered_min: float, offered_max: float
) -> float:
    """Score based on salary range overlap."""
    if offered_max <= 0 and expected_max <= 0:
        return 50.0
    if offered_max <= 0:
        return 50.0
    if expected_max <= 0:
        return 70.0

    # Check overlap
    overlap_start = max(expected_min, offered_min)
    overlap_end = min(expected_max, offered_max)

    if overlap_start <= overlap_end:
        overlap_range = overlap_end - overlap_start
        total_range = max(expected_max - expected_min, offered_max - offered_min, 1)
        return min(100.0, 60.0 + (overlap_range / total_range) * 40)

    # No overlap — penalize by gap
    gap = min(abs(expected_min - offered_max), abs(offered_min - expected_max))
    avg = max((expected_min + expected_max + offered_min + offered_max) / 4, 1)
    penalty = (gap / avg) * 100
    return max(0.0, 80.0 - penalty)


def compute_match(jobseeker: Dict[str, Any], job: Dict[str, Any]) -> Dict[str, float]:
    """
    Compute full match breakdown between a jobseeker and a job.
    Returns dict with individual scores and overall weighted score.
    """
    skill = compute_skill_score(
        jobseeker.get("skills", []),
        job.get("required_skills", [])
    )
    experience = compute_experience_score(
        jobseeker.get("years_experience", 0),
        job.get("experience_min", 0),
        job.get("experience_max", 10)
    )
    location = compute_location_score(
        jobseeker.get("preferred_location", ""),
        job.get("location", ""),
        job.get("job_type", "")
    )
    salary = compute_salary_score(
        jobseeker.get("expected_salary_min", 0),
        jobseeker.get("expected_salary_max", 0),
        job.get("salary_min", 0),
        job.get("salary_max", 0)
    )

    overall = (
        skill * WEIGHTS["skill"]
        + experience * WEIGHTS["experience"]
        + location * WEIGHTS["location"]
        + salary * WEIGHTS["salary"]
    )

    return {
        "skill_score": round(skill, 1),
        "experience_score": round(experience, 1),
        "location_score": round(location, 1),
        "salary_score": round(salary, 1),
        "overall_score": round(overall, 1),
    }


def rank_matches(
    jobseekers: List[Dict], jobs: List[Dict]
) -> List[Dict[str, Any]]:
    """Compute and rank all jobseeker×job matches. Returns sorted list."""
    results = []
    for js in jobseekers:
        for job in jobs:
            scores = compute_match(js, job)
            results.append({
                "jobseeker_id": js["id"],
                "job_id": job["id"],
                **scores,
            })
    results.sort(key=lambda x: x["overall_score"], reverse=True)
    return results


def get_skill_gaps(
    jobseeker_skills: List[str], job_skills: List[str]
) -> List[str]:
    """Return skills the jobseeker is missing for a job."""
    js_set = {s.lower().strip() for s in jobseeker_skills}
    return [s for s in job_skills if s.lower().strip() not in js_set]


def compute_algorithm_metrics(matches: List[Dict]) -> Dict[str, Any]:
    """Generate algorithm performance metrics from match data."""
    if not matches:
        return {}
    scores = [m["overall_score"] for m in matches]
    skill_scores = [m["skill_score"] for m in matches]
    exp_scores = [m["experience_score"] for m in matches]
    loc_scores = [m["location_score"] for m in matches]
    sal_scores = [m["salary_score"] for m in matches]

    high_quality = [s for s in scores if s >= 70]
    precision = len(high_quality) / len(scores) * 100 if scores else 0
    relevant = [s for s in scores if s >= 50]
    recall = len(relevant) / len(scores) * 100 if scores else 0

    def dist(vals):
        arr = np.array(vals)
        bins = [(0, 20), (20, 40), (40, 60), (60, 80), (80, 100)]
        return {f"{lo}-{hi}": int(np.sum((arr >= lo) & (arr < hi))) for lo, hi in bins}

    return {
        "total_matches": len(matches),
        "avg_overall": round(float(np.mean(scores)), 1),
        "avg_skill": round(float(np.mean(skill_scores)), 1),
        "avg_experience": round(float(np.mean(exp_scores)), 1),
        "avg_location": round(float(np.mean(loc_scores)), 1),
        "avg_salary": round(float(np.mean(sal_scores)), 1),
        "precision": round(precision, 1),
        "recall": round(recall, 1),
        "score_distribution": dist(scores),
        "max_score": round(float(np.max(scores)), 1),
        "min_score": round(float(np.min(scores)), 1),
        "median_score": round(float(np.median(scores)), 1),
        "high_quality_matches": len(high_quality),
        "component_averages": {
            "Skill Match": round(float(np.mean(skill_scores)), 1),
            "Experience Fit": round(float(np.mean(exp_scores)), 1),
            "Location Score": round(float(np.mean(loc_scores)), 1),
            "Salary Alignment": round(float(np.mean(sal_scores)), 1),
        }
    }
