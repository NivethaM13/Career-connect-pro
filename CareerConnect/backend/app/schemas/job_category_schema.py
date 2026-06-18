from pydantic import BaseModel


class JobCategorySchema(BaseModel):

    category_name: str
    description: str


class UpdateJobCategorySchema(BaseModel):

    category_name: str
    description: str