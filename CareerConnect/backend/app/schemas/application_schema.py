from pydantic import BaseModel


class ApplicationSchema(BaseModel):

    user_id: int
    job_id: int


class UpdateApplicationSchema(BaseModel):

    status: str