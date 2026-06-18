from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.job_category import JobCategory
from app.schemas.job_category_schema import (
    JobCategorySchema,
    UpdateJobCategorySchema
)

router = APIRouter()


@router.post("/create")
def create_category(
    category: JobCategorySchema,
    db: Session = Depends(get_db)
):

    new_category = JobCategory(
        category_name=category.category_name,
        description=category.description
    )

    db.add(new_category)
    db.commit()
    db.refresh(new_category)

    return {
        "message": "Category Created Successfully"
    }


@router.get("/")
def get_categories(
    db: Session = Depends(get_db)
):

    categories = db.query(JobCategory).all()

    return categories


@router.get("/{category_id}")
def get_category(
    category_id: int,
    db: Session = Depends(get_db)
):

    category = db.query(JobCategory).filter(
        JobCategory.id == category_id
    ).first()

    return category


@router.put("/{category_id}")
def update_category(
    category_id: int,
    category: UpdateJobCategorySchema,
    db: Session = Depends(get_db)
):

    db_category = db.query(JobCategory).filter(
        JobCategory.id == category_id
    ).first()

    if not db_category:
        return {
            "message": "Category Not Found"
        }

    db_category.category_name = category.category_name
    db_category.description = category.description

    db.commit()

    return {
        "message": "Category Updated Successfully"
    }


@router.delete("/{category_id}")
def delete_category(
    category_id: int,
    db: Session = Depends(get_db)
):

    db_category = db.query(JobCategory).filter(
        JobCategory.id == category_id
    ).first()

    if not db_category:
        return {
            "message": "Category Not Found"
        }

    db.delete(db_category)
    db.commit()

    return {
        "message": "Category Deleted Successfully"
    }