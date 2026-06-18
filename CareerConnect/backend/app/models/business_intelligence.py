from sqlalchemy import Column, Integer, String, Float

from app.database.connection import Base


class BusinessIntelligence(Base):

    __tablename__ = "business_intelligence"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    metric_name = Column(
        String(255)
    )

    metric_value = Column(
        Float
    )

    category = Column(
        String(255)
    )