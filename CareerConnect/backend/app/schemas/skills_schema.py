from pydantic import BaseModel


class SkillSchema(BaseModel):

    skill_name: str

    category: str

    level: str


class UpdateSkillSchema(BaseModel):

    skill_name: str

    category: str

    level: str