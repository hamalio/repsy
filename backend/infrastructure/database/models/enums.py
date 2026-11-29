import enum

from sqlalchemy import Enum


class QuestionKind(str, enum.Enum):
    CHOICE = "choice"
    INPUT = "input"


class QuestionPurpose(str, enum.Enum):
    PRACTICE = "practice"
    TEST = "test"


def str_enum(enum_cls: type[enum.Enum], name: str) -> Enum:
    return Enum(
        enum_cls,
        name=name,
        native_enum=False,
        create_constraint=True,
        length=16,
        values_callable=lambda e: [m.value for m in e],
    )
