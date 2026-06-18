from pydantic import BaseModel


class SavedJobSchema(BaseModel):

    user_id: int
    job_id: int