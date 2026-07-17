from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session

import shutil
import os

from database import get_db
from models import Resume
from resume_parser import extract_text_from_pdf, extract_skills

router = APIRouter()


@router.post("/upload-resume")
async def upload_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    upload_folder = "uploads"

    os.makedirs(upload_folder, exist_ok=True)

    file_path = os.path.join(upload_folder, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    resume_text = extract_text_from_pdf(file_path)

    skills = extract_skills(resume_text)

    resume = Resume(
        filename=file.filename,
        resume_text=resume_text,
        extracted_skills=",".join(skills)
    )

    db.add(resume)
    db.commit()
    db.refresh(resume)

    return {
        "message": "Resume uploaded successfully!",
        "id": resume.id,
        "filename": file.filename,
        "skills": skills,
        "resume_text": resume_text
    }


@router.get("/resumes")
def get_all_resumes(db: Session = Depends(get_db)):

    resumes = db.query(Resume).all()

    return resumes