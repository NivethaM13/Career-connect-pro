from sqlalchemy import Column, Integer, String, ForeignKey

from app.database.connection import Base


class Skill(Base):

    __tablename__ = "skills"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    skill_name = Column(String(100))

    category = Column(String(100))

    level = Column(String(50))