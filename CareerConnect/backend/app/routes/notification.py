
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.notification import Notification
from app.schemas.notification_schema import (
    NotificationSchema,
    UpdateNotificationSchema
)

router = APIRouter()


@router.post("/create")
def create_notification(
    notification: NotificationSchema,
    db: Session = Depends(get_db)
):

    new_notification = Notification(
        user_id=notification.user_id,
        title=notification.title,
        message=notification.message,
        notification_type=notification.notification_type,
        status="Unread"
    )

    db.add(new_notification)
    db.commit()

    return {
        "message": "Notification Created Successfully"
    }


@router.get("/")
def get_notifications(
    db: Session = Depends(get_db)
):

    return db.query(Notification).all()


@router.put("/{notification_id}")
def mark_as_read(
    notification_id: int,
    notification: UpdateNotificationSchema,
    db: Session = Depends(get_db)
):

    db_notification = db.query(Notification).filter(
        Notification.id == notification_id
    ).first()

    if not db_notification:
        return {
            "message": "Notification Not Found"
        }

    db_notification.status = notification.status

    db.commit()

    return {
        "message": "Notification Updated Successfully"
    }


@router.delete("/{notification_id}")
def delete_notification(
    notification_id: int,
    db: Session = Depends(get_db)
):

    db_notification = db.query(Notification).filter(
        Notification.id == notification_id
    ).first()

    if not db_notification:
        return {
            "message": "Notification Not Found"
        }

    db.delete(db_notification)
    db.commit()

    return {
        "message": "Notification Deleted Successfully"
    }
