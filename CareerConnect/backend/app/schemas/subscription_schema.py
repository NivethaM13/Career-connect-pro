from pydantic import BaseModel


class SubscriptionSchema(BaseModel):

    user_id: int
    plan_name: str
    price: float
    duration: str


class UpdateSubscriptionSchema(BaseModel):

    status: str