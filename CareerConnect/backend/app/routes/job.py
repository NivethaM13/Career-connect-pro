from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.job import Job
from app.schemas.job_schema import (
    JobSchema,
    UpdateJobSchema
)

router = APIRouter()


@router.post("/create")
def create_job(
    job: JobSchema,
    db: Session = Depends(get_db)
):

    new_job = Job(
        company_id=job.company_id,
        title=job.title,
        description=job.description,
        location=job.location,
        salary=job.salary,
        job_type=job.job_type,
        experience_required=job.experience_required,
        skills_required=job.skills_required,
        status="Open"
    )

    db.add(new_job)
    db.commit()
    db.refresh(new_job)

    return {
        "message": "Job Created Successfully"
    }


@router.get("/")
def get_jobs(
    db: Session = Depends(get_db)
):

    jobs = db.query(Job).all()

    return jobs


@router.get("/{job_id}")
def get_job(
    job_id: int,
    db: Session = Depends(get_db)
):

    job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    return job


@router.put("/{job_id}")
def update_job(
    job_id: int,
    job: UpdateJobSchema,
    db: Session = Depends(get_db)
):

    db_job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    if not db_job:
        return {
            "message": "Job Not Found"
        }

    db_job.company_id = job.company_id
    db_job.title = job.title
    db_job.description = job.description
    db_job.location = job.location
    db_job.salary = job.salary
    db_job.job_type = job.job_type
    db_job.experience_required = job.experience_required
    db_job.skills_required = job.skills_required
    db_job.status = job.status

    db.commit()

    return {
        "message": "Job Updated Successfully"
    }


@router.delete("/{job_id}")
def delete_job(
    job_id: int,
    db: Session = Depends(get_db)
):

    db_job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    if not db_job:
        return {
            "message": "Job Not Found"
        }

    db.delete(db_job)
    db.commit()

    return {
        "message": "Job Deleted Successfully"
    }