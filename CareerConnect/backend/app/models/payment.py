from sqlalchemy import Column, Integer, String, Float
from app.database.connection import Base


class Payment(Base):

    __tablename__ = "payments"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer
    )

    subscription_id = Column(
        Integer
    )

    amount = Column(
        Float
    )

    payment_method = Column(
        String(100)
    )

    transaction_id = Column(
        String(100)
    )

    invoice_number = Column(
        String(100)
    )

    status = Column(
        String(100),
        default="Paid"
    )