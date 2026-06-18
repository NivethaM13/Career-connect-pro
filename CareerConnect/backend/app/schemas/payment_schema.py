from pydantic import BaseModel


class PaymentSchema(BaseModel):

    user_id: int
    subscription_id: int
    amount: float
    payment_method: str
    transaction_id: str
    invoice_number: str


class UpdatePaymentSchema(BaseModel):

    status: str