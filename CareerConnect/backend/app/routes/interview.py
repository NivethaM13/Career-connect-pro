
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.interview import Interview
from app.models.notification import Notification

from app.schemas.interview_schema import (
    InterviewSchema,
    UpdateInterviewSchema
)

router = APIRouter()


@router.post("/schedule")
def schedule_interview(
    interview: InterviewSchema,
    db: Session = Depends(get_db)
):

    new_interview = Interview(
        application_id=interview.application_id,
        interview_date=interview.interview_date,
        interview_time=interview.interview_time,
        interviewer=interview.interviewer,
        meeting_link=interview.meeting_link,
        status="Scheduled"
    )

    db.add(new_interview)
    db.commit()
    db.refresh(new_interview)

    # Automatic Notification
    notification = Notification(
        user_id=1,
        title="Interview Scheduled",
        message=f"Interview scheduled on {interview.interview_date} at {interview.interview_time}",
        notification_type="Interview",
        status="Unread"
    )

    db.add(notification)
    db.commit()

    return {
        "message": "Interview Scheduled Successfully"
    }


@router.get("/")
def get_interviews(
    db: Session = Depends(get_db)
):

    interviews = db.query(Interview).all()

    return interviews


@router.put("/{interview_id}")
def update_interview(
    interview_id: int,
    interview: UpdateInterviewSchema,
    db: Session = Depends(get_db)
):

    db_interview = db.query(Interview).filter(
        Interview.id == interview_id
    ).first()

    if not db_interview:
        return {
            "message": "Interview Not Found"
        }

    db_interview.interview_date = interview.interview_date
    db_interview.interview_time = interview.interview_time
    db_interview.interviewer = interview.interviewer
    db_interview.meeting_link = interview.meeting_link
    db_interview.status = interview.status

    db_interview.notes = interview.notes
    db_interview.feedback = interview.feedback
    db_interview.result = interview.result

    db.commit()

    return {
        "message": "Interview Updated Successfully"
    }


@router.delete("/{interview_id}")
def delete_interview(
    interview_id: int,
    db: Session = Depends(get_db)
):

    db_interview = db.query(Interview).filter(
        Interview.id == interview_id
    ).first()

    if not db_interview:
        return {
            "message": "Interview Not Found"
        }

    db.delete(db_interview)
    db.commit()

    return {
        "message": "Interview Deleted Successfully"
    }
