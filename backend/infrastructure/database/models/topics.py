from sqlalchemy import ForeignKey, Integer, Numeric, String, text
from sqlalchemy.orm import Mapped, mapped_column

from .base import Base, TableNameMixin, int_pk
from .enums import QuestionKind, str_enum


class Topic(Base, TableNameMixin):
    topic_id: Mapped[int_pk]
    slug: Mapped[str] = mapped_column(String(64), unique=True)
    position: Mapped[int] = mapped_column(Integer)
    mark: Mapped[str] = mapped_column(String(8))
    test_kind: Mapped[QuestionKind] = mapped_column(
        str_enum(QuestionKind, "test_kind"), server_default=QuestionKind.INPUT.value)


class TopicTranslation(Base):
    __tablename__ = "topic_translations"

    topic_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("topics.topic_id", ondelete="CASCADE"), primary_key=True)
    language_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("languages.language_id"), primary_key=True)
    title: Mapped[str] = mapped_column(String(64))
