from sqlalchemy.dialects.postgresql import insert

from infrastructure.database.models import SolvedQuestion
from infrastructure.database.repo.base import BaseRepo


class SolvedQuestionsRepo(BaseRepo):
    async def mark_question_solved(self, user_id: int, question_id: int):
        stmt = (
            insert(SolvedQuestion)
            .values(user_id=user_id, question_id=question_id)
            .on_conflict_do_nothing()
        )
        await self.session.execute(stmt)
        await self.session.commit()
