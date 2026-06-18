from pydantic import BaseModel

class ProfileSchema(BaseModel):
    phone: str
    location: str
    skills: str
    experience: str


class UpdateProfileSchema(BaseModel):
    phone: str
    location: str
    skills: str
    experience: str