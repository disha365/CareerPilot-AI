from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Application
from schemas import ApplicationCreate, ApplicationUpdate

router = APIRouter()


@router.post("/applications")
def create_application(
    request: ApplicationCreate,
    db: Session = Depends(get_db)
):

    application = Application(
        company=request.company,
        role=request.role,
        status=request.status
    )

    db.add(application)
    db.commit()
    db.refresh(application)

    return application


@router.get("/applications")
def get_applications(db: Session = Depends(get_db)):

    return db.query(Application).all()


@router.put("/applications/{application_id}")
def update_application(
    application_id: int,
    request: ApplicationUpdate,
    db: Session = Depends(get_db)
):

    application = (
        db.query(Application)
        .filter(Application.id == application_id)
        .first()
    )

    if application is None:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    application.status = request.status

    db.commit()
    db.refresh(application)

    return application


@router.delete("/applications/{application_id}")
def delete_application(
    application_id: int,
    db: Session = Depends(get_db)
):

    application = (
        db.query(Application)
        .filter(Application.id == application_id)
        .first()
    )

    if application is None:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    db.delete(application)
    db.commit()

    return {
        "message": "Application deleted successfully"
    }


@router.get("/dashboard-stats")
def dashboard_stats(db: Session = Depends(get_db)):

    applications = db.query(Application).all()

    total = len(applications)

    applied = len([a for a in applications if a.status.lower() == "applied"])

    interview = len([a for a in applications if a.status.lower() == "interview"])

    offer = len([a for a in applications if a.status.lower() == "offer"])

    rejected = len([a for a in applications if a.status.lower() == "rejected"])

    return {
        "total_applications": total,
        "applied": applied,
        "interview": interview,
        "offer": offer,
        "rejected": rejected
    }