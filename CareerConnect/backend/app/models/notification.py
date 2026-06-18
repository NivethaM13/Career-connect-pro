
from sqlalchemy import Column, Integer, String
from app.database.connection import Base


class Notification(Base):

    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer)

    title = Column(String(255))

    message = Column(String(1000))

    notification_type = Column(String(100))

    status = Column(String(50), default="Unread")

