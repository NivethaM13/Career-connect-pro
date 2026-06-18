from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.message import Message
from app.schemas.message_schema import (
    MessageSchema,
    UpdateMessageSchema
)

router = APIRouter()


@router.post("/send")
def send_message(
    message: MessageSchema,
    db: Session = Depends(get_db)
):

    new_message = Message(
        sender_id=message.sender_id,
        receiver_id=message.receiver_id,
        message=message.message,
        status="Sent"
    )

    db.add(new_message)
    db.commit()
    db.refresh(new_message)

    return {
        "message": "Message Sent Successfully"
    }


@router.get("/")
def get_messages(
    db: Session = Depends(get_db)
):

    return db.query(Message).all()


@router.put("/{message_id}")
def update_message_status(
    message_id: int,
    message: UpdateMessageSchema,
    db: Session = Depends(get_db)
):

    db_message = db.query(Message).filter(
        Message.id == message_id
    ).first()

    if not db_message:
        return {
            "message": "Message Not Found"
        }

    db_message.status = message.status

    db.commit()

    return {
        "message": "Message Updated Successfully"
    }


@router.delete("/{message_id}")
def delete_message(
    message_id: int,
    db: Session = Depends(get_db)
):

    db_message = db.query(Message).filter(
        Message.id == message_id
    ).first()

    if not db_message:
        return {
            "message": "Message Not Found"
        }

    db.delete(db_message)
    db.commit()

    return {
        "message": "Message Deleted Successfully"
    }