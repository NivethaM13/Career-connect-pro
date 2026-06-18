from sqlalchemy import Column, Integer, String, ForeignKey
from app.database.connection import Base


class Education(Base):

    __tablename__ = "education"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    institution = Column(String(255))

    degree = Column(String(255))

    field_of_study = Column(String(255))

    start_year = Column(String(20))

    end_year = Column(String(20))

    grade = Column(String(50))

    certification = Column(String(255))