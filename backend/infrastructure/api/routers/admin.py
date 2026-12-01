from fastapi import APIRouter, HTTPException

from infrastructure.api.dependencies import AdminUserIdDep, RepoDep
from infrastructure.api.types import TopicCreate, TopicResponse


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
            "test_kind": topic.test_kind,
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
        test_kind=body.test_kind,
        language_ids=language_ids,
        titles=body.titles,
    )
