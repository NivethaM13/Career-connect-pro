from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.experience import Experience
from app.schemas.experience_schema import (
    ExperienceSchema,
    UpdateExperienceSchema
)

router = APIRouter()


@router.post("/create")
def create_experience(
    experience: ExperienceSchema,
    db: Session = Depends(get_db)
):

    new_experience = Experience(
        user_id=1,
        company_name=experience.company_name,
        job_title=experience.job_title,
        employment_type=experience.employment_type,
        start_date=experience.start_date,
        end_date=experience.end_date,
        current_job=experience.current_job,
        description=experience.description
    )

    db.add(new_experience)
    db.commit()
    db.refresh(new_experience)

    return {
        "message": "Experience Added Successfully"
    }


@router.get("/")
def get_experience(
    db: Session = Depends(get_db)
):

    experience = db.query(Experience).all()

    return experience


@router.put("/{experience_id}")
def update_experience(
    experience_id: int,
    experience: UpdateExperienceSchema,
    db: Session = Depends(get_db)
):

    db_experience = db.query(Experience).filter(
        Experience.id == experience_id
    ).first()

    if not db_experience:
        return {
            "message": "Experience Not Found"
        }

    db_experience.company_name = experience.company_name
    db_experience.job_title = experience.job_title
    db_experience.employment_type = experience.employment_type
    db_experience.start_date = experience.start_date
    db_experience.end_date = experience.end_date
    db_experience.current_job = experience.current_job
    db_experience.description = experience.description

    db.commit()

    return {
        "message": "Experience Updated Successfully"
    }


@router.delete("/{experience_id}")
def delete_experience(
    experience_id: int,
    db: Session = Depends(get_db)
):

    db_experience = db.query(Experience).filter(
        Experience.id == experience_id
    ).first()

    if not db_experience:
        return {
            "message": "Experience Not Found"
        }

    db.delete(db_experience)
    db.commit()

    return {
        "message": "Experience Deleted Successfully"
    }