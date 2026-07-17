from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Resume
from schemas import JobDescriptionRequest, MatchRequest
from match_engine import analyze_job_description, calculate_match

router = APIRouter()


@router.post("/analyze-job")
def analyze_job(request: JobDescriptionRequest):

    return analyze_job_description(request.job_description)


@router.post("/match")
def match_resume(
    request: MatchRequest,
    db: Session = Depends(get_db)
):

    latest_resume = (
        db.query(Resume)
        .order_by(Resume.id.desc())
        .first()
    )

    if latest_resume is None:
        raise HTTPException(
            status_code=404,
            detail="No resume uploaded."
        )

    return calculate_match(
        latest_resume.resume_text,
        request.job_description
    )