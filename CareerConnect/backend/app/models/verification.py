from sqlalchemy import Column, Integer, String

from app.database.connection import Base


class Verification(Base):
    __tablename__ = "verifications"

    id = Column(Integer, primary_key=True, index=True)

    company_name = Column(String(255))

    recruiter_name = Column(String(255))

    status = Column(String(50), default="PENDING")