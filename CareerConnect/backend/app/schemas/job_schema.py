from pydantic import BaseModel


class JobSchema(BaseModel):

    company_id: int
    title: str
    description: str
    location: str
    salary: str
    job_type: str
    experience_required: str
    skills_required: str


class UpdateJobSchema(BaseModel):

    company_id: int
    title: str
    description: str
    location: str
    salary: str
    job_type: str
    experience_required: str
    skills_required: str
    status: str