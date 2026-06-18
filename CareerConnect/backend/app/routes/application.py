from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.application import Application
from app.schemas.application_schema import (
    ApplicationSchema,
    UpdateApplicationSchema
)

router = APIRouter()


@router.post("/apply")
def apply_job(
    application: ApplicationSchema,
    db: Session = Depends(get_db)
):

    new_application = Application(
        user_id=application.user_id,
        job_id=application.job_id,
        status="Applied"
    )

    db.add(new_application)
    db.commit()
    db.refresh(new_application)

    return {
        "message": "Job Applied Successfully"
    }


@router.get("/")
def get_applications(
    db: Session = Depends(get_db)
):

    applications = db.query(Application).all()

    return applications


@router.put("/{application_id}")
def update_application_status(
    application_id: int,
    application: UpdateApplicationSchema,
    db: Session = Depends(get_db)
):

    db_application = db.query(Application).filter(
        Application.id == application_id
    ).first()

    if not db_application:
        return {
            "message": "Application Not Found"
        }

    db_application.status = application.status

    db.commit()

    return {
        "message": "Application Status Updated Successfully"
    }


@router.get("/stats")
def application_stats(
    db: Session = Depends(get_db)
):

    applied = db.query(Application).filter(
        Application.status == "Applied"
    ).count()

    shortlisted = db.query(Application).filter(
        Application.status == "Shortlisted"
    ).count()

    interviews = db.query(Application).filter(
        Application.status == "Interview Scheduled"
    ).count()

    hired = db.query(Application).filter(
        Application.status == "Hired"
    ).count()

    rejected = db.query(Application).filter(
        Application.status == "Rejected"
    ).count()

    return {
        "applied": applied,
        "shortlisted": shortlisted,
        "interviews": interviews,
        "hired": hired,
        "rejected": rejected
    }




@router.delete("/{application_id}")
def delete_application(
    application_id: int,
    db: Session = Depends(get_db)
):

    db_application = db.query(Application).filter(
        Application.id == application_id
    ).first()

    if not db_application:
        return {
            "message": "Application Not Found"
        }

    db.delete(db_application)
    db.commit()

    return {
        "message": "Application Deleted Successfully"
    }


