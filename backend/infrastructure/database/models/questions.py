from sqlalchemy import (
    CheckConstraint,
    ForeignKey,
    Index,
    Integer,
    String,
    UniqueConstraint,
    text,
)
from sqlalchemy.orm import Mapped, mapped_column

from .base import Base, TableNameMixin, TimestampMixin, int_pk
from .enums import QuestionKind, QuestionPurpose, str_enum


class Question(Base, TimestampMixin, TableNameMixin):
    __table_args__ = (
        # at least one blank; sequential numbering is checked by validate_question
        CheckConstraint("template LIKE '%[[1]]%'", name="template"),
        Index(
            "ix_questions_topic_id_purpose_kind",
            "topic_id", "purpose", "kind",
        ),
    )

    question_id: Mapped[int_pk]
    topic_id: Mapped[int] = mapped_column(Integer, ForeignKey("topics.topic_id"))
    kind: Mapped[QuestionKind] = mapped_column(str_enum(QuestionKind, "kind"))
    purpose: Mapped[QuestionPurpose] = mapped_column(
        str_enum(QuestionPurpose, "purpose"))
    # sentence with [[n]] markers in place of blanks
    template: Mapped[str] = mapped_column(String(150))
    explanation: Mapped[str] = mapped_column(String(100))
    is_active: Mapped[bool] = mapped_column(server_default=text("true"))


class OptionSet(Base):
    __tablename__ = "option_sets"

    option_set_id: Mapped[int_pk]


class TopicDefaultOptionSet(Base):
    __tablename__ = "topic_default_option_sets"

    topic_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("topics.topic_id", ondelete="CASCADE"),
        primary_key=True, autoincrement=False)
    option_set_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("option_sets.option_set_id"))


class Option(Base, TableNameMixin):
    __table_args__ = (
        UniqueConstraint("option_set_id", "position"),
    )

    option_id: Mapped[int_pk]
    option_set_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("option_sets.option_set_id", ondelete="CASCADE"))
    content: Mapped[str] = mapped_column(String(64))
    position: Mapped[int] = mapped_column(Integer)


class ChoiceAnswer(Base):
    __tablename__ = "choice_answers"

    question_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("questions.question_id", ondelete="CASCADE"),
        primary_key=True, autoincrement=False)
    correct_option_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("options.option_id"))


class InputAnswer(Base):
    __tablename__ = "input_answers"

    input_answer_id: Mapped[int_pk]
    question_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("questions.question_id", ondelete="CASCADE"))
    blank_index: Mapped[int] = mapped_column(Integer)
    answer: Mapped[str] = mapped_column(String(64))
