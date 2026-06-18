from sqlalchemy import Column, Integer, String
from app.database.connection import Base


class Company(Base):

    __tablename__ = "companies"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    company_name = Column(String(200))

    industry = Column(String(150))

    location = Column(String(200))

    website = Column(String(255))

    email = Column(String(200))

    phone = Column(String(50))

    company_size = Column(String(100))

    description = Column(String(1000))

    logo = Column(String(255))

    created_by = Column(Integer)