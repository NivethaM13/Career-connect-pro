from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.subscription import Subscription
from app.schemas.subscription_schema import (
    SubscriptionSchema,
    UpdateSubscriptionSchema
)

router = APIRouter()


@router.post("/create")
def create_subscription(
    subscription: SubscriptionSchema,
    db: Session = Depends(get_db)
):

    new_subscription = Subscription(
        user_id=subscription.user_id,
        plan_name=subscription.plan_name,
        price=subscription.price,
        duration=subscription.duration,
        status="Active"
    )

    db.add(new_subscription)
    db.commit()
    db.refresh(new_subscription)

    return {
        "message": "Subscription Created Successfully"
    }


@router.get("/")
def get_subscriptions(
    db: Session = Depends(get_db)
):

    return db.query(Subscription).all()


@router.put("/{subscription_id}")
def update_subscription(
    subscription_id: int,
    subscription: UpdateSubscriptionSchema,
    db: Session = Depends(get_db)
):

    db_subscription = db.query(
        Subscription
    ).filter(
        Subscription.id == subscription_id
    ).first()

    if not db_subscription:
        return {
            "message": "Subscription Not Found"
        }

    db_subscription.status = subscription.status

    db.commit()

    return {
        "message": "Subscription Updated Successfully"
    }


@router.delete("/{subscription_id}")
def delete_subscription(
    subscription_id: int,
    db: Session = Depends(get_db)
):

    db_subscription = db.query(
        Subscription
    ).filter(
        Subscription.id == subscription_id
    ).first()

    if not db_subscription:
        return {
            "message": "Subscription Not Found"
        }

    db.delete(db_subscription)
    db.commit()

    return {
        "message": "Subscription Deleted Successfully"
    }