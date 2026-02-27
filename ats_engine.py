"""
Resume Enhancer & ATS Score Engine
Analyzes resumes for ATS compatibility and provides improvement suggestions.
"""
import re
import json
from typing import Dict, List, Any
from collections import Counter

# Common ATS keywords for different job domains
DOMAIN_KEYWORDS = {
    "software_engineering": [
        "python", "java", "javascript", "react", "nodejs", "sql", "git", "docker",
        "kubernetes", "aws", "azure", "microservices", "agile", "scrum", "ci/cd",
        "restful", "api", "database", "cloud", "devops", "testing", "debugging"
    ],
    "data_science": [
        "python", "r", "sql", "machine learning", "deep learning", "statistics",
        "pandas", "numpy", "scikit-learn", "tensorflow", "pytorch", "data analysis",
        "visualization", "tableau", "power bi", "big data", "spark", "hadoop",
        "regression", "classification", "clustering", "nlp", "computer vision"
    ],
    "product_management": [
        "product strategy", "roadmap", "agile", "scrum", "user research",
        "data analysis", "stakeholder management", "jira", "confluence",
        "go-to-market", "mvp", "user experience", "business analysis",
        "competitive analysis", "market research", "prioritization"
    ],
    "marketing": [
        "digital marketing", "seo", "sem", "content marketing", "social media",
        "google analytics", "email marketing", "crm", "marketing automation",
        "brand management", "campaign management", "data analysis", "roi",
        "conversion optimization", "a/b testing", "customer acquisition"
    ]
}

# Resume formatting guidelines
ATS_FORMATTING_RULES = {
    "section_headers": ["experience", "education", "skills", "projects", "certifications"],
    "date_formats": [r"\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4}",
                      r"\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{4}",
                      r"\b\d{1,2}/\d{4}", r"\b\d{4}-\d{4}"],
    "forbidden_elements": ["tables", "columns", "headers", "footers", "images"],
    "recommended_fonts": ["Arial", "Calibri", "Helvetica", "Times New Roman", "Georgia"]
}

def extract_text_from_resume(resume_text: str) -> str:
    """Clean and normalize resume text for analysis."""
    # Remove extra whitespace and normalize
    text = re.sub(r'\s+', ' ', resume_text.strip())
    text = text.lower()
    return text

def calculate_ats_score(resume_text: str, job_description: str = "", domain: str = "software_engineering") -> Dict[str, Any]:
    """
    Calculate ATS compatibility score based on various factors.
    Returns detailed score breakdown and suggestions.
    """
    clean_resume = extract_text_from_resume(resume_text)
    clean_job_desc = extract_text_from_resume(job_description) if job_description else ""
    
    # Get domain-specific keywords
    keywords = DOMAIN_KEYWORDS.get(domain, DOMAIN_KEYWORDS["software_engineering"])
    
    # Calculate keyword match score
    keyword_score = calculate_keyword_score(clean_resume, keywords, clean_job_desc)
    
    # Check formatting compliance
    formatting_score = check_formatting_compliance(resume_text)
    
    # Analyze section structure
    structure_score = analyze_section_structure(clean_resume)
    
    # Check for quantifiable achievements
    achievement_score = analyze_achievements(clean_resume)
    
    # Calculate overall score
    overall_score = (keyword_score["score"] * 0.4 + 
                    formatting_score["score"] * 0.2 + 
                    structure_score["score"] * 0.2 + 
                    achievement_score["score"] * 0.2)
    
    return {
        "overall_score": round(overall_score, 1),
        "keyword_match": keyword_score,
        "formatting": formatting_score,
        "structure": structure_score,
        "achievements": achievement_score,
        "suggestions": generate_improvement_suggestions(
            keyword_score, formatting_score, structure_score, achievement_score
        )
    }

def calculate_keyword_score(resume_text: str, keywords: List[str], job_description: str = "") -> Dict[str, Any]:
    """Calculate keyword matching score."""
    resume_words = set(resume_text.split())
    job_desc_words = set(job_description.split()) if job_description else set()
    
    # Combine domain keywords with job description keywords
    all_keywords = set(keywords) | job_desc_words
    
    matched_keywords = []
    missing_keywords = []
    
    for keyword in all_keywords:
        if keyword in resume_text:
            matched_keywords.append(keyword)
        else:
            missing_keywords.append(keyword)
    
    score = (len(matched_keywords) / len(all_keywords)) * 100 if all_keywords else 0
    
    return {
        "score": score,
        "matched_keywords": matched_keywords,
        "missing_keywords": missing_keywords[:10],  # Top 10 missing
        "keyword_density": calculate_keyword_density(resume_text, matched_keywords)
    }

def calculate_keyword_density(text: str, keywords: List[str]) -> float:
    """Calculate keyword density percentage."""
    total_words = len(text.split())
    keyword_count = sum(text.count(keyword) for keyword in keywords)
    return (keyword_count / total_words) * 100 if total_words > 0 else 0

def check_formatting_compliance(resume_text: str) -> Dict[str, Any]:
    """Check for ATS-friendly formatting."""
    issues = []
    score = 100
    
    # Check for special characters that might cause parsing issues
    if re.search(r'[^\w\s\-.,:;()/@+]', resume_text):
        issues.append("Remove special characters that might confuse ATS parsers")
        score -= 10
    
    # Check for proper date formatting
    has_dates = any(re.search(pattern, resume_text) for pattern in ATS_FORMATTING_RULES["date_formats"])
    if not has_dates:
        issues.append("Include proper date formatting for work experience")
        score -= 15
    
    # Check for contact information
    if not re.search(r'\b\d{10}\b', resume_text) and not re.search(r'[\w.-]+@[\w.-]+\.\w+', resume_text):
        issues.append("Include clear contact information (email or phone)")
        score -= 10
    
    return {
        "score": max(score, 0),
        "issues": issues,
        "compliant": len(issues) == 0
    }

def analyze_section_structure(resume_text: str) -> Dict[str, Any]:
    """Analyze resume section structure."""
    sections_found = []
    sections_missing = []
    score = 100
    
    for section in ATS_FORMATTING_RULES["section_headers"]:
        if section.lower() in resume_text:
            sections_found.append(section)
        else:
            sections_missing.append(section)
    
    # Deduct points for missing critical sections
    critical_sections = ["experience", "skills"]
    for section in critical_sections:
        if section not in [s.lower() for s in sections_found]:
            score -= 20
    
    return {
        "score": max(score, 0),
        "sections_found": sections_found,
        "sections_missing": sections_missing,
        "has_experience": "experience" in [s.lower() for s in sections_found],
        "has_skills": "skills" in [s.lower() for s in sections_found]
    }

def analyze_achievements(resume_text: str) -> Dict[str, Any]:
    """Analyze quantifiable achievements and impact statements."""
    achievement_patterns = [
        r'\bincreased\b.*?\b\d+%?\b',
        r'\bdecreased\b.*?\b\d+%?\b',
        r'\bimproved\b.*?\b\d+%?\b',
        r'\breduced\b.*?\b\d+%?\b',
        r'\bsaved\b.*?\$?\d+%?\b',
        r'\bgenerated\b.*?\$?\d+%?\b',
        r'\bmanaged\b.*?\b\d+\b',
        r'\bled\b.*?\b\d+\b',
        r'\b\d+\s*(?:million|billion|thousand)',
        r'\$\d+(?:,\d{3})*(?:\.\d{2})?'
    ]
    
    achievements = []
    for pattern in achievement_patterns:
        matches = re.findall(pattern, resume_text, re.IGNORECASE)
        achievements.extend(matches)
    
    score = min(len(achievements) * 10, 100)  # 10 points per achievement, max 100
    
    return {
        "score": score,
        "achievements_found": len(achievements),
        "achievement_examples": achievements[:5]  # Top 5 examples
    }

def generate_improvement_suggestions(keyword_score: Dict, formatting_score: Dict, 
                                     structure_score: Dict, achievement_score: Dict) -> List[str]:
    """Generate specific improvement suggestions based on scores."""
    suggestions = []
    
    # Keyword suggestions
    if keyword_score["score"] < 70:
        suggestions.append(f"Add more relevant keywords: {', '.join(keyword_score['missing_keywords'][:5])}")
    
    if keyword_score.get("keyword_density", 0) < 2:
        suggestions.append("Increase keyword density by naturally incorporating more industry terms")
    
    # Formatting suggestions
    if not formatting_score["compliant"]:
        suggestions.extend(formatting_score["issues"])
    
    # Structure suggestions
    if structure_score["score"] < 80:
        missing = structure_score.get("sections_missing", [])
        if missing:
            suggestions.append(f"Add these sections: {', '.join(missing[:3])}")
    
    # Achievement suggestions
    if achievement_score["score"] < 50:
        suggestions.append("Include more quantifiable achievements with numbers and percentages")
        suggestions.append("Use action verbs like 'increased', 'improved', 'reduced' with specific metrics")
    
    # General suggestions
    suggestions.extend([
        "Use standard section headers (Experience, Education, Skills)",
        "Include both hard and soft skills relevant to the position",
        "Keep formatting simple with consistent fonts and spacing",
        "Save as .docx or .pdf for better ATS compatibility"
    ])
    
    return suggestions[:8]  # Return top 8 suggestions

def get_ats_recommendations(resume_text: str, target_role: str = "") -> Dict[str, Any]:
    """
    Get comprehensive ATS recommendations for a resume.
    """
    # Determine domain based on target role or resume content
    domain = "software_engineering"  # Default
    if target_role:
        if "data" in target_role.lower() or "analyst" in target_role.lower():
            domain = "data_science"
        elif "product" in target_role.lower():
            domain = "product_management"
        elif "marketing" in target_role.lower():
            domain = "marketing"
    
    ats_score = calculate_ats_score(resume_text, domain=domain)
    
    return {
        "ats_score": ats_score["overall_score"],
        "grade": get_ats_grade(ats_score["overall_score"]),
        "detailed_analysis": ats_score,
        "recommendations": ats_score["suggestions"],
        "target_domain": domain
    }

def get_ats_grade(score: float) -> str:
    """Convert ATS score to letter grade."""
    if score >= 90:
        return "A+"
    elif score >= 80:
        return "A"
    elif score >= 70:
        return "B+"
    elif score >= 60:
        return "B"
    elif score >= 50:
        return "C"
    else:
        return "D"

def optimize_resume_for_job(resume_text: str, job_description: str) -> Dict[str, Any]:
    """
    Optimize resume for a specific job description.
    """
    ats_analysis = calculate_ats_score(resume_text, job_description)
    
    # Extract job-specific keywords
    job_keywords = extract_job_keywords(job_description)
    
    # Generate optimization suggestions
    optimization_suggestions = generate_optimization_suggestions(
        resume_text, job_keywords, ats_analysis
    )
    
    return {
        "original_score": ats_analysis["overall_score"],
        "potential_score": calculate_potential_score(ats_analysis),
        "job_keywords": job_keywords,
        "optimization_suggestions": optimization_suggestions,
        "missing_keywords": ats_analysis["keyword_match"]["missing_keywords"]
    }

def extract_job_keywords(job_description: str) -> List[str]:
    """Extract important keywords from job description."""
    # Simple keyword extraction - in production, use more sophisticated NLP
    words = job_description.lower().split()
    word_freq = Counter(words)
    
    # Filter for relevant keywords (length > 3, not common words)
    common_words = {"the", "and", "for", "are", "with", "they", "this", "that", "from", "have", "will", "been", "their", "said", "each", "which", "would", "there", "what", "about", "when", "where", "your", "how", "all", "any", "can", "had", "her", "his", "him", "has", "but", "not", "what", "were", "been", "more", "some", "very", "what", "with"}
    
    keywords = [word for word, freq in word_freq.items() 
                if len(word) > 3 and word not in common_words and freq > 1]
    
    return keywords[:20]  # Top 20 keywords

def generate_optimization_suggestions(resume_text: str, job_keywords: List[str], ats_analysis: Dict) -> List[str]:
    """Generate specific optimization suggestions for a job."""
    suggestions = []
    
    missing_keywords = ats_analysis["keyword_match"]["missing_keywords"]
    
    for keyword in missing_keywords[:5]:
        suggestions.append(f"Consider adding '{keyword}' to your resume if relevant to your experience")
    
    suggestions.extend([
        f"Include these job-specific keywords: {', '.join(job_keywords[:5])}",
        "Mirror the language used in the job description",
        "Place important keywords in your summary and experience sections",
        "Use both spelled-out and abbreviated versions of terms (e.g., 'Artificial Intelligence (AI)')"
    ])
    
    return suggestions

def calculate_potential_score(ats_analysis: Dict) -> float:
    """Calculate potential score after optimization."""
    current_score = ats_analysis["overall_score"]
    
    # Estimate potential improvement
    keyword_potential = (100 - ats_analysis["keyword_match"]["score"]) * 0.8
    formatting_potential = (100 - ats_analysis["formatting"]["score"]) * 0.9
    structure_potential = (100 - ats_analysis["structure"]["score"]) * 0.7
    achievement_potential = (100 - ats_analysis["achievements"]["score"]) * 0.6
    
    potential_improvement = (keyword_potential * 0.4 + 
                           formatting_potential * 0.2 + 
                           structure_potential * 0.2 + 
                           achievement_potential * 0.2)
    
    return min(current_score + potential_improvement, 95)  # Cap at 95