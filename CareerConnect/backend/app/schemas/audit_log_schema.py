from pydantic import BaseModel


class AuditLogSchema(BaseModel):

    user_id: int
    action: str
    module_name: str
    description: str


class UpdateAuditLogSchema(BaseModel):

    action: str
    module_name: str
    description: str