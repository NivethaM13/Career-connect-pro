from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.education import Education
from app.schemas.education_schema import (
    EducationSchema,
    UpdateEducationSchema
)

router = APIRouter()


@router.post("/create")
def create_education(
    education: EducationSchema,
    db: Session = Depends(get_db)
):

    new_education = Education(
        user_id=1,
        institution=education.institution,
        degree=education.degree,
        field_of_study=education.field_of_study,
        start_year=education.start_year,
        end_year=education.end_year,
        grade=education.grade,
        certification=education.certification
    )

    db.add(new_education)
    db.commit()
    db.refresh(new_education)

    return {
        "message": "Education Added Successfully"
    }


@router.get("/")
def get_education(
    db: Session = Depends(get_db)
):

    education = db.query(Education).all()

    return education


@router.put("/{education_id}")
def update_education(
    education_id: int,
    education: UpdateEducationSchema,
    db: Session = Depends(get_db)
):

    db_education = db.query(Education).filter(
        Education.id == education_id
    ).first()

    if not db_education:
        return {
            "message": "Education Not Found"
        }

    db_education.institution = education.institution
    db_education.degree = education.degree
    db_education.field_of_study = education.field_of_study
    db_education.start_year = education.start_year
    db_education.end_year = education.end_year
    db_education.grade = education.grade
    db_education.certification = education.certification

    db.commit()

    return {
        "message": "Education Updated Successfully"
    }


@router.delete("/{education_id}")
def delete_education(
    education_id: int,
    db: Session = Depends(get_db)
):

    db_education = db.query(Education).filter(
        Education.id == education_id
    ).first()

    if not db_education:
        return {
            "message": "Education Not Found"
        }

    db.delete(db_education)
    db.commit()

    return {
        "message": "Education Deleted Successfully"
    }