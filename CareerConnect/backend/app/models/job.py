from sqlalchemy import Column, Integer, String, ForeignKey
from app.database.connection import Base


class Job(Base):

    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)

    company_id = Column(
        Integer,
        ForeignKey("companies.id")
    )

    title = Column(String(255))

    description = Column(String(2000))

    location = Column(String(255))

    salary = Column(String(100))

    job_type = Column(String(100))

    experience_required = Column(String(100))

    skills_required = Column(String(500))

    status = Column(String(50), default="Open")