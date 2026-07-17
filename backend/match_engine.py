import re
from resume_parser import extract_skills


def analyze_job_description(job_description: str):

    skills = extract_skills(job_description)

    # Improved keyword extraction
    stop_words = {
        "the", "and", "or", "on", "in", "with", "for",
        "to", "of", "a", "an", "is", "are", "will",
        "work", "working", "job", "description",
        "project", "overview", "required", "skills",
        "experience", "good", "strong", "knowledge",
        "based", "using", "develop", "development"
    }

    words = re.findall(
        r'\b[a-zA-Z][a-zA-Z0-9+#.]*\b',
        job_description
    )

    keywords = []

    for word in words:
        clean_word = word.strip()

        if (
            clean_word.lower() not in stop_words
            and len(clean_word) > 2
        ):
            keywords.append(clean_word)

    # Remove duplicates while preserving order
    keywords = list(dict.fromkeys(keywords))[:15]


    # Find experience like "0-2 years", "3+ years", etc.
    experience_match = re.search(
        r'(\d+\s*[-+]?\s*\d*\s*years?)',
        job_description,
        re.IGNORECASE
    )

    experience = (
        experience_match.group(0)
        if experience_match
        else "Not Specified"
    )

    return {
        "required_skills": skills,
        "keywords": keywords,
        "experience": experience
    }


def calculate_match(resume_text: str, job_description: str):

    resume_skills = set(extract_skills(resume_text))
    job_skills = set(extract_skills(job_description))

    matching_skills = sorted(list(resume_skills & job_skills))
    missing_skills = sorted(list(job_skills - resume_skills))
    extra_skills = sorted(list(resume_skills - job_skills))

    if len(job_skills) == 0:
        match_percentage = 0
    else:
        match_percentage = round(
            (len(matching_skills) / len(job_skills)) * 100,
            2
        )

    return {
        "match_percentage": match_percentage,
        "matching_skills": matching_skills,
        "missing_skills": missing_skills,
        "extra_skills": extra_skills
    }