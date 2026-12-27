from typing import Annotated, Optional

from pydantic import BaseModel, ConfigDict, Field

from infrastructure.database.models import QuestionKind, QuestionPurpose


class UserMeResponse(BaseModel):
    user_id: int
    username: Optional[str]
    full_name: str
    language: str
    language_code: str


class UserLanguageResponse(BaseModel):
    language_code: Optional[str]


class UserLanguageUpdate(BaseModel):
    language_code: str


class LanguageResponse(BaseModel):
    name: str
    code: str


class TopicCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    slug: str = Field(max_length=64, pattern=r"^[a-z0-9]+(-[a-z0-9]+)*$")
    mark: str = Field(min_length=1, max_length=8)
    titles: dict[str, Annotated[str, Field(min_length=1, max_length=64)]]


class TopicResponse(BaseModel):
    topic_id: int
    slug: str
    position: int
    mark: str
    title: Optional[str] = None


OptionList = Annotated[
    list[Annotated[str, Field(min_length=1, max_length=64)]],
    Field(min_length=2, max_length=8),
]


class OptionResponse(BaseModel):
    option_id: int
    content: str


class OptionSetCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    options: OptionList


class ChoiceQuestionCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    purpose: QuestionPurpose
    template: str = Field(max_length=150)
    explanation: str = Field(max_length=100)
    correct_option_id: Optional[int] = None
    options: Optional[OptionList] = None
    correct_index: Optional[int] = Field(default=None, ge=0)

    
class QuestionResponse(BaseModel):
    question_id: int
    template: str
    explanation: str
    answer: str  # correct option of a choice question


class PracticeQuestionResponse(BaseModel):
    question_id: int
    template: str
    options: list[OptionResponse]


class PracticeAnswerCreate(BaseModel):
    option_id: int


class PracticeAnswerResponse(BaseModel):
    is_correct: bool
    correct_option_id: int
    explanation: str


class QuestionCountResponse(BaseModel):
    purpose: QuestionPurpose
    kind: QuestionKind
    count: int