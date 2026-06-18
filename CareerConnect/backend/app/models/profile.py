from sqlalchemy import Column, Integer, String, ForeignKey
from app.database.connection import Base


class Profile(Base):

    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    phone = Column(String(20))

    location = Column(String(100))

    skills = Column(String(500))

    experience = Column(String(500))

    photo = Column(String(255))

    resume = Column(String(255))