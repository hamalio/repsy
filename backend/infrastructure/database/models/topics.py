from decimal import Decimal

from sqlalchemy import CheckConstraint, ForeignKey, Integer, Numeric, String, Text, text
from sqlalchemy.orm import Mapped, mapped_column

from .base import Base, TableNameMixin, UpdatedAtMixin, int_pk


class Topic(Base, TableNameMixin):
    __table_args__ = (
        CheckConstraint("pass_ratio > 0 AND pass_ratio <= 1", name="pass_ratio"),
    )

    topic_id: Mapped[int_pk]
    slug: Mapped[str] = mapped_column(String(64), unique=True)
    position: Mapped[int] = mapped_column(Integer)
    mark: Mapped[str] = mapped_column(String(8))
    pass_ratio: Mapped[Decimal] = mapped_column(
        Numeric(3, 2), server_default=text("0.70"))


class TopicTranslation(Base):
    __tablename__ = "topic_translations"

    topic_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("topics.topic_id", ondelete="CASCADE"), primary_key=True)
    language_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("languages.language_id"), primary_key=True)
    title: Mapped[str] = mapped_column(String(64))


class TopicTheory(Base, UpdatedAtMixin):
    __tablename__ = "topic_theories"

    topic_theory_id: Mapped[int_pk]
    topic_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("topics.topic_id", ondelete="CASCADE"), unique=True)
    content: Mapped[str] = mapped_column(Text)
