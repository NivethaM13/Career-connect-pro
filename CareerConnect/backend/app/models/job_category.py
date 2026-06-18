from sqlalchemy import Column, Integer, String
from app.database.connection import Base


class JobCategory(Base):

    __tablename__ = "job_categories"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    category_name = Column(
        String(200)
    )

    description = Column(
        String(500)
    )