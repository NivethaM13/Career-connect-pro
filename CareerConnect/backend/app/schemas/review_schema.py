from pydantic import BaseModel


class ReviewSchema(BaseModel):

    user_id: int
    company_id: int
    rating: int
    review_text: str


class UpdateReviewSchema(BaseModel):

    rating: int
    review_text: str