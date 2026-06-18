
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.skills import Skill
from app.models.job import Job

router = APIRouter()


@router.get("/")
def get_recommendations(
    db: Session = Depends(get_db)
):

    skills = db.query(Skill).all()
    jobs = db.query(Job).all()

    recommended_jobs = {}

    for skill in skills:

        for job in jobs:

            if (
                skill.skill_name.lower()
                in job.skills_required.lower()
            ):

                recommended_jobs[job.id] = job

    return list(recommended_jobs.values())

