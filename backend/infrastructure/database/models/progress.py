from datetime import datetime
from decimal import Decimal

from sqlalchemy import BIGINT, ForeignKey, Index, Integer, Numeric, text
from sqlalchemy.dialects.postgresql import TIMESTAMP
from sqlalchemy.orm import Mapped, mapped_column

from .base import Base


class TopicProgress(Base):
    __tablename__ = "topic_progress"
    __table_args__ = (
        Index("ix_topic_progress_user_id_next_review_at", "user_id", "next_review_at"),
    )

    user_id: Mapped[int] = mapped_column(
        BIGINT, ForeignKey("users.user_id"), primary_key=True)
    topic_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("topics.topic_id"), primary_key=True)
    ease_factor: Mapped[Decimal] = mapped_column(
        Numeric(4, 2), server_default=text("2.50"))
    interval_days: Mapped[int] = mapped_column(Integer, server_default=text("0"))
    repetitions: Mapped[int] = mapped_column(Integer, server_default=text("0"))
    next_review_at: Mapped[datetime] = mapped_column(TIMESTAMP(timezone=True))
    last_review_at: Mapped[datetime] = mapped_column(TIMESTAMP(timezone=True))


class SolvedQuestion(Base):
    # A practice question
    __tablename__ = "solved_questions"

    user_id: Mapped[int] = mapped_column(
        BIGINT, ForeignKey("users.user_id"), primary_key=True)
    question_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("questions.question_id", ondelete="CASCADE"),
        primary_key=True)
