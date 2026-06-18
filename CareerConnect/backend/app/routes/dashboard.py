
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db

from app.models.job import Job
from app.models.application import Application
from app.models.interview import Interview
from app.models.notification import Notification

router = APIRouter()


@router.get("/stats")
def get_dashboard_stats(
    db: Session = Depends(get_db)
):

    total_jobs = db.query(Job).count()

    total_applications = db.query(
        Application
    ).count()

    total_interviews = db.query(
        Interview
    ).count()

    total_notifications = db.query(
        Notification
    ).count()

    return {
        "total_jobs": total_jobs,
        "total_applications": total_applications,
        "total_interviews": total_interviews,
        "total_notifications": total_notifications
    }

