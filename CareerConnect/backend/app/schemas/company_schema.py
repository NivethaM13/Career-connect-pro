from pydantic import BaseModel


class CompanySchema(BaseModel):

    company_name: str
    industry: str
    location: str
    website: str
    email: str
    phone: str
    company_size: str
    description: str


class UpdateCompanySchema(BaseModel):

    company_name: str
    industry: str
    location: str
    website: str
    email: str
    phone: str
    company_size: str
    description: str