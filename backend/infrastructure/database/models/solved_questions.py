from sqlalchemy import BIGINT, ForeignKey, Integer
from sqlalchemy.orm import Mapped, mapped_column

from .base import Base


class SolvedQuestion(Base):
    # A practice question
    __tablename__ = "solved_questions"

    user_id: Mapped[int] = mapped_column(
        BIGINT, ForeignKey("users.user_id"), primary_key=True)
    question_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("questions.question_id", ondelete="CASCADE"),
        primary_key=True)
