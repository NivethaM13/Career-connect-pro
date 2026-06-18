from sqlalchemy import Column, Integer, String, ForeignKey
from app.database.connection import Base


class Interview(Base):

    __tablename__ = "interviews"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    application_id = Column(
        Integer,
        ForeignKey("applications.id")
    )

    interview_date = Column(
        String(50)
    )

    interview_time = Column(
        String(50)
    )

    interviewer = Column(
        String(200)
    )

    meeting_link = Column(
        String(500)
    )

    status = Column(
        String(100),
        default="Scheduled"
    )

    notes = Column(String(1000))

    feedback = Column(String(1000))

    result = Column(String(100))