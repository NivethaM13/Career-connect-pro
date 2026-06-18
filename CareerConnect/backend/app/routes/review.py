from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.review import Review
from app.schemas.review_schema import (
    ReviewSchema,
    UpdateReviewSchema
)

router = APIRouter()


@router.post("/create")
def create_review(
    review: ReviewSchema,
    db: Session = Depends(get_db)
):

    new_review = Review(
        user_id=review.user_id,
        company_id=review.company_id,
        rating=review.rating,
        review_text=review.review_text
    )

    db.add(new_review)
    db.commit()

    return {
        "message": "Review Added Successfully"
    }


@router.get("/")
def get_reviews(
    db: Session = Depends(get_db)
):

    return db.query(Review).all()


@router.put("/{review_id}")
def update_review(
    review_id: int,
    review: UpdateReviewSchema,
    db: Session = Depends(get_db)
):

    db_review = db.query(Review).filter(
        Review.id == review_id
    ).first()

    if not db_review:
        return {
            "message": "Review Not Found"
        }

    db_review.rating = review.rating
    db_review.review_text = review.review_text

    db.commit()

    return {
        "message": "Review Updated Successfully"
    }


@router.delete("/{review_id}")
def delete_review(
    review_id: int,
    db: Session = Depends(get_db)
):

    db_review = db.query(Review).filter(
        Review.id == review_id
    ).first()

    if not db_review:
        return {
            "message": "Review Not Found"
        }

    db.delete(db_review)
    db.commit()

    return {
        "message": "Review Deleted Successfully"
    }