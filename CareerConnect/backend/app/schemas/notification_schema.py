
from pydantic import BaseModel


class NotificationSchema(BaseModel):

    user_id: int
    title: str
    message: str
    notification_type: str


class UpdateNotificationSchema(BaseModel):

    status: str
