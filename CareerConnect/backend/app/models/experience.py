from sqlalchemy import Column, Integer, String, ForeignKey
from app.database.connection import Base


class Experience(Base):

    __tablename__ = "experience"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    company_name = Column(String(255))

    job_title = Column(String(255))

    employment_type = Column(String(100))

    start_date = Column(String(50))

    end_date = Column(String(50))

    current_job = Column(String(20))

    description = Column(String(1000))