from pydantic import BaseModel


class ExperienceSchema(BaseModel):

    company_name: str
    job_title: str
    employment_type: str
    start_date: str
    end_date: str
    current_job: str
    description: str


class UpdateExperienceSchema(BaseModel):

    company_name: str
    job_title: str
    employment_type: str
    start_date: str
    end_date: str
    current_job: str
    description: str