from pydantic import BaseModel


class EducationSchema(BaseModel):

    institution: str
    degree: str
    field_of_study: str
    start_year: str
    end_year: str
    grade: str
    certification: str


class UpdateEducationSchema(BaseModel):

    institution: str
    degree: str
    field_of_study: str
    start_year: str
    end_year: str
    grade: str
    certification: str