from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.skills import Skill
from app.schemas.skills_schema import (
    SkillSchema,
    UpdateSkillSchema
)

router = APIRouter()


@router.post("/create")
def create_skill(
    skill: SkillSchema,
    db: Session = Depends(get_db)
):

    new_skill = Skill(
        user_id=1,
        skill_name=skill.skill_name,
        category=skill.category,
        level=skill.level
    )

    db.add(new_skill)
    db.commit()
    db.refresh(new_skill)

    return {
        "message": "Skill Added Successfully"
    }


@router.get("/")
def get_skills(
    db: Session = Depends(get_db)
):

    skills = db.query(Skill).all()

    return skills


@router.put("/{skill_id}")
def update_skill(
    skill_id: int,
    skill: UpdateSkillSchema,
    db: Session = Depends(get_db)
):

    db_skill = db.query(Skill).filter(
        Skill.id == skill_id
    ).first()

    if not db_skill:
        return {
            "message": "Skill Not Found"
        }

    db_skill.skill_name = skill.skill_name
    db_skill.category = skill.category
    db_skill.level = skill.level

    db.commit()

    return {
        "message": "Skill Updated Successfully"
    }


@router.delete("/{skill_id}")
def delete_skill(
    skill_id: int,
    db: Session = Depends(get_db)
):

    db_skill = db.query(Skill).filter(
        Skill.id == skill_id
    ).first()

    if not db_skill:
        return {
            "message": "Skill Not Found"
        }

    db.delete(db_skill)
    db.commit()

    return {
        "message": "Skill Deleted Successfully"
    }