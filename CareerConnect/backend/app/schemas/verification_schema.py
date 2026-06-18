from pydantic import BaseModel


class VerificationCreate(BaseModel):
    company_name: str
    recruiter_name: str


class VerificationResponse(BaseModel):
    id: int
    company_name: str
    recruiter_name: str
    status: str

    class Config:
        from_attributes = True