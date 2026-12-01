from typing import Annotated, Optional

from pydantic import BaseModel, ConfigDict, Field

from infrastructure.database.models import QuestionKind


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
    test_kind: QuestionKind
    titles: dict[str, Annotated[str, Field(min_length=1, max_length=64)]]


class TopicResponse(BaseModel):
    topic_id: int
    slug: str
    position: int
    mark: str
    test_kind: QuestionKind
    title: Optional[str] = None