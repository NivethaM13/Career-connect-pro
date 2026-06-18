from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.saved_job import SavedJob
from app.schemas.saved_job_schema import SavedJobSchema

router = APIRouter()


@router.post("/save")
def save_job(
    saved_job: SavedJobSchema,
    db: Session = Depends(get_db)
):

    existing = db.query(SavedJob).filter(
        SavedJob.user_id == saved_job.user_id,
        SavedJob.job_id == saved_job.job_id
    ).first()

    if existing:
        return {
            "message": "Job Already Saved"
        }

    new_saved_job = SavedJob(
        user_id=saved_job.user_id,
        job_id=saved_job.job_id
    )

    db.add(new_saved_job)
    db.commit()
    db.refresh(new_saved_job)

    return {
        "message": "Job Saved Successfully"
    }


@router.get("/")
def get_saved_jobs(
    db: Session = Depends(get_db)
):

    saved_jobs = db.query(SavedJob).all()

    return saved_jobs


@router.delete("/{saved_job_id}")
def delete_saved_job(
    saved_job_id: int,
    db: Session = Depends(get_db)
):

    saved_job = db.query(SavedJob).filter(
        SavedJob.id == saved_job_id
    ).first()

    if not saved_job:
        return {
            "message": "Saved Job Not Found"
        }

    db.delete(saved_job)
    db.commit()

    return {
        "message": "Saved Job Removed Successfully"
    }