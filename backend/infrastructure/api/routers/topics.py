from fastapi import APIRouter, HTTPException

from infrastructure.api.dependencies import CurrentUserIdDep, RepoDep
from infrastructure.api.types import TopicResponse


router = APIRouter(prefix="/topics", tags=["Topics"])


@router.get("", response_model=list[TopicResponse])
async def get_topics(
    repo: RepoDep,
    user_id: CurrentUserIdDep,
):
    user = await repo.users.get_user_by_id(user_id=user_id)

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found",
        )

    rows = await repo.topics.get_topics(language_id=user.language_id)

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
