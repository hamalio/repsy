import logging
from fastapi import APIRouter, HTTPException

from domain.questions import validate_choice_question
from infrastructure.api.dependencies import AdminUserIdDep, RepoDep
from infrastructure.api.types import (
    ChoiceQuestionCreate,
    OptionResponse,
    OptionSetCreate,
    QuestionCountResponse,
    QuestionResponse,
    TopicCreate,
    TopicResponse,
)
from infrastructure.database.models import QuestionKind, QuestionPurpose


router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/topics", response_model=list[TopicResponse])
async def get_topics(
    repo: RepoDep,
    admin_id: AdminUserIdDep,
):
    admin = await repo.users.get_user_by_id(user_id=admin_id)

    if admin is None:
        raise HTTPException(
            status_code=404,
            detail="User not found",
        )

    rows = await repo.topics.get_topics(language_id=admin.language_id)

    return [
        {
            "topic_id": topic.topic_id,
            "slug": topic.slug,
            "position": topic.position,
            "mark": topic.mark,
            "title": title,
        }
        for topic, title in rows
    ]


@router.post("/topics", response_model=TopicResponse, status_code=201)
async def create_topic(
    body: TopicCreate,
    repo: RepoDep,
    _: AdminUserIdDep,
):
    languages = await repo.users.get_languages()
    language_ids = {language.code: language.language_id for language in languages}

    if set(body.titles) != set(language_ids):
        raise HTTPException(
            status_code=400,
            detail="A title is required for every language",
        )

    if await repo.topics.get_topic_by_slug(slug=body.slug):
        raise HTTPException(
            status_code=409,
            detail="Topic with this slug already exists",
        )

    return await repo.topics.create_topic(
        slug=body.slug,
        mark=body.mark,
        language_ids=language_ids,
        titles=body.titles,
    )


@router.get("/topics/{topic_id}/questions/counts", response_model=list[QuestionCountResponse])
async def get_question_counts(
    topic_id: int,
    repo: RepoDep,
    _: AdminUserIdDep,
):
    if await repo.topics.get_topic_by_id(topic_id=topic_id) is None:
        raise HTTPException(
            status_code=404,
            detail="Topic not found",
        )

    rows = await repo.questions.get_question_counts(topic_id=topic_id)

    return [
        {
            "purpose": purpose,
            "kind": kind,
            "count": count,
        }
        for purpose, kind, count in rows
    ]


@router.get("/topics/{topic_id}/questions/choice", response_model=list[QuestionResponse])
async def get_choice_questions(
    topic_id: int,
    purpose: QuestionPurpose,
    repo: RepoDep,
    _: AdminUserIdDep,
):
    if await repo.topics.get_topic_by_id(topic_id=topic_id) is None:
        raise HTTPException(
            status_code=404,
            detail="Topic not found",
        )

    rows = await repo.questions.get_choice_questions(topic_id=topic_id, purpose=purpose)

    return [
        {
            "question_id": question.question_id,
            "template": question.template,
            "explanation": question.explanation,
            "answer": answer,
        }
        for question, answer in rows
    ]


@router.post("/topics/{topic_id}/questions/choice", response_model=QuestionResponse, status_code=201)
async def create_choice_question(
    topic_id: int,
    body: ChoiceQuestionCreate,
    repo: RepoDep,
    _: AdminUserIdDep,
):
    topic = await repo.topics.get_topic_by_id(topic_id=topic_id)

    if topic is None:
        raise HTTPException(
            status_code=404,
            detail="Topic not found",
        )

    try:
        validate_choice_question(
            template=body.template,
            correct_option_id=body.correct_option_id,
            options=body.options,
            correct_index=body.correct_index,
        )
    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error),
        )

    if body.purpose == QuestionPurpose.TEST:
        test_kind = await repo.questions.get_test_kind(topic_id=topic_id)

        if test_kind not in (None, QuestionKind.CHOICE):
            raise HTTPException(
                status_code=400,
                detail="Test questions of this topic are input questions",
            )

    if body.options is None:
        default_options = await repo.questions.get_default_options(topic_id=topic_id)
        option_contents = {option.option_id: option.content for option in default_options}

        if body.correct_option_id not in option_contents:
            raise HTTPException(
                status_code=400,
                detail="The option is not in the topic's default set",
            )

        correct_option_id = body.correct_option_id
        answer = option_contents[correct_option_id]

    else:
        own_options = await repo.questions.create_option_set(contents=body.options)
        correct_option = own_options[body.correct_index]

        correct_option_id = correct_option.option_id
        answer = correct_option.content

    question = await repo.questions.create_choice_question(
        topic_id=topic_id,
        purpose=body.purpose,
        template=body.template,
        explanation=body.explanation,
        correct_option_id=correct_option_id,
    )

    return {
        "question_id": question.question_id,
        "template": question.template,
        "explanation": question.explanation,
        "answer": answer,
    }


@router.get("/topics/{topic_id}/default-options", response_model=list[OptionResponse])
async def get_default_options(
    topic_id: int,
    repo: RepoDep,
    _: AdminUserIdDep,
):
    if await repo.topics.get_topic_by_id(topic_id=topic_id) is None:
        raise HTTPException(
            status_code=404,
            detail="Topic not found",
        )

    return await repo.questions.get_default_options(topic_id=topic_id)


@router.post("/topics/{topic_id}/default-options", response_model=list[OptionResponse], status_code=201)
async def create_default_options(
    topic_id: int,
    body: OptionSetCreate,
    repo: RepoDep,
    _: AdminUserIdDep,
):
    if await repo.topics.get_topic_by_id(topic_id=topic_id) is None:
        raise HTTPException(
            status_code=404,
            detail="Topic not found",
        )

    if await repo.questions.get_default_options(topic_id=topic_id):
        raise HTTPException(
            status_code=409,
            detail="The topic already has a default set",
        )

    return await repo.questions.create_default_option_set(
        topic_id=topic_id,
        contents=body.options,
    )
