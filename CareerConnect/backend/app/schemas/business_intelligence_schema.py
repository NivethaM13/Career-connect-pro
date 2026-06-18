from pydantic import BaseModel


class BusinessIntelligenceSchema(BaseModel):

    metric_name: str
    metric_value: float
    category: str


class UpdateBusinessIntelligenceSchema(BaseModel):

    metric_name: str
    metric_value: float
    category: str