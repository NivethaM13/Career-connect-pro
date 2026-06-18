from sqlalchemy import Column, Integer, String, Float
from app.database.connection import Base


class Subscription(Base):

    __tablename__ = "subscriptions"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer
    )

    plan_name = Column(
        String(100)
    )

    price = Column(
        Float
    )

    duration = Column(
        String(100)
    )

    status = Column(
        String(100),
        default="Active"
    )