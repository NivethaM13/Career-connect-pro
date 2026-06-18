from sqlalchemy import Column, Integer, String, Text
from app.database.connection import Base


class Review(Base):

    __tablename__ = "reviews"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer
    )

    company_id = Column(
        Integer
    )

    rating = Column(
        Integer
    )

    review_text = Column(
        Text
    )