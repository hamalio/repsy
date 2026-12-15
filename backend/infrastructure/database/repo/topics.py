from sqlalchemy import func, select
from sqlalchemy.dialects.postgresql import insert

from infrastructure.database.models import Topic, TopicTranslation
from infrastructure.database.repo.base import BaseRepo


class TopicsRepo(BaseRepo):
    async def get_topics(self, language_id: int):
        stmt = (
            select(Topic, TopicTranslation.title)
            .outerjoin(
                TopicTranslation,
                (TopicTranslation.topic_id == Topic.topic_id)
                & (TopicTranslation.language_id == language_id),
            )
            .order_by(Topic.position)
        )
        result = await self.session.execute(stmt)
        return result.all()

    async def get_topic_by_id(self, topic_id: int):
        stmt = select(Topic).where(Topic.topic_id == topic_id)
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()

    async def get_topic_by_slug(self, slug: str):
        stmt = select(Topic).where(Topic.slug == slug)
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()

    async def create_topic(
        self,
        slug: str,
        mark: str,
        language_ids: dict[str, int],
        titles: dict[str, str],
    ):
        next_position = select(
            func.coalesce(func.max(Topic.position), 0) + 1
        ).scalar_subquery()

        insert_stmt = (
            insert(Topic)
            .values(
                slug=slug,
                position=next_position,
                mark=mark,
            ).returning(Topic)
        )
        result = await self.session.execute(insert_stmt)
        topic = result.scalar_one()

        self.session.add_all([
            TopicTranslation(
                topic_id=topic.topic_id,
                language_id=language_ids[code],
                title=title,
            )
            for code, title in titles.items()
        ])

        await self.session.commit()
        return topic
