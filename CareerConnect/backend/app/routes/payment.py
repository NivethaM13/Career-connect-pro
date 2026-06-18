from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.payment import Payment
from app.schemas.payment_schema import (
    PaymentSchema,
    UpdatePaymentSchema
)

router = APIRouter()


@router.post("/create")
def create_payment(
    payment: PaymentSchema,
    db: Session = Depends(get_db)
):

    new_payment = Payment(
        user_id=payment.user_id,
        subscription_id=payment.subscription_id,
        amount=payment.amount,
        payment_method=payment.payment_method,
        transaction_id=payment.transaction_id,
        invoice_number=payment.invoice_number,
        status="Paid"
    )

    db.add(new_payment)
    db.commit()
    db.refresh(new_payment)

    return {
        "message": "Payment Created Successfully"
    }


@router.get("/")
def get_payments(
    db: Session = Depends(get_db)
):

    return db.query(Payment).all()


@router.put("/{payment_id}")
def update_payment(
    payment_id: int,
    payment: UpdatePaymentSchema,
    db: Session = Depends(get_db)
):

    db_payment = db.query(
        Payment
    ).filter(
        Payment.id == payment_id
    ).first()

    if not db_payment:
        return {
            "message": "Payment Not Found"
        }

    db_payment.status = payment.status

    db.commit()

    return {
        "message": "Payment Updated Successfully"
    }


@router.delete("/{payment_id}")
def delete_payment(
    payment_id: int,
    db: Session = Depends(get_db)
):

    db_payment = db.query(
        Payment
    ).filter(
        Payment.id == payment_id
    ).first()

    if not db_payment:
        return {
            "message": "Payment Not Found"
        }

    db.delete(db_payment)
    db.commit()

    return {
        "message": "Payment Deleted Successfully"
    }