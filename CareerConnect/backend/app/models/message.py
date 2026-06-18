from sqlalchemy import Column, Integer, String
from app.database.connection import Base


class Message(Base):

    __tablename__ = "messages"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    sender_id = Column(
        Integer
    )

    receiver_id = Column(
        Integer
    )

    message = Column(
        String(1000)
    )

    status = Column(
        String(100),
        default="Sent"
    )