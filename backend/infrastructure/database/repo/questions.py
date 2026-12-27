from sqlalchemy import func, select
from sqlalchemy.dialects.postgresql import insert

from infrastructure.database.models import (
    ChoiceAnswer,
    Option,
    OptionSet,
    Question,
    QuestionKind,
    QuestionPurpose,
    SolvedQuestion,
    TopicDefaultOptionSet,
)
from infrastructure.database.repo.base import BaseRepo


class QuestionsRepo(BaseRepo):
    async def get_choice_question(self, question_id: int):
        stmt = (
            select(Question, ChoiceAnswer.correct_option_id)
            .join(ChoiceAnswer, ChoiceAnswer.question_id == Question.question_id)
            .where(Question.question_id == question_id)
        )
        result = await self.session.execute(stmt)
        return result.one_or_none()

    async def get_practice_questions(self, topic_id: int, user_id: int, limit: int):
        stmt = (
            select(Question, Option.option_set_id)
            .join(ChoiceAnswer, ChoiceAnswer.question_id == Question.question_id)
            .join(Option, Option.option_id == ChoiceAnswer.correct_option_id)
            .outerjoin(
                SolvedQuestion,
                (SolvedQuestion.question_id == Question.question_id)
                & (SolvedQuestion.user_id == user_id),
            )
            .where(
                Question.topic_id == topic_id,
                Question.purpose == QuestionPurpose.PRACTICE,
                Question.kind == QuestionKind.CHOICE,
                Question.is_active,
            )
            .order_by(SolvedQuestion.question_id.is_not(None), func.random())
            .limit(limit)
        )
        result = await self.session.execute(stmt)
        return result.all()

    async def get_options_by_sets(self, option_set_ids: set[int]):
        stmt = (
            select(Option)
            .where(Option.option_set_id.in_(option_set_ids))
            .order_by(Option.position)
        )
        result = await self.session.execute(stmt)
        return result.scalars().all()

    async def get_choice_questions(self, topic_id: int, purpose: QuestionPurpose):
        stmt = (
            select(Question, Option.content)
            .join(ChoiceAnswer, ChoiceAnswer.question_id == Question.question_id)
            .join(Option, Option.option_id == ChoiceAnswer.correct_option_id)
            .where(
                Question.topic_id == topic_id,
                Question.purpose == purpose,
                Question.kind == QuestionKind.CHOICE,
            )
            .order_by(Question.question_id)
        )
        result = await self.session.execute(stmt)
        return result.all()

    async def get_question_counts(self, topic_id: int):
        stmt = (
            select(Question.purpose, Question.kind, func.count())
            .where(Question.topic_id == topic_id)
            .group_by(Question.purpose, Question.kind)
        )
        result = await self.session.execute(stmt)
        return result.all()

    async def get_test_kind(self, topic_id: int):
        stmt = (
            select(Question.kind)
            .where(
                Question.topic_id == topic_id,
                Question.purpose == QuestionPurpose.TEST,
            ).limit(1)
        )
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()

    async def get_default_options(self, topic_id: int):
        stmt = (
            select(Option)
            .join(
                TopicDefaultOptionSet,
                TopicDefaultOptionSet.option_set_id == Option.option_set_id,
            )
            .where(TopicDefaultOptionSet.topic_id == topic_id)
            .order_by(Option.position)
        )
        result = await self.session.execute(stmt)
        return result.scalars().all()

    async def create_option_set(self, contents: list[str]) -> list[Option]:
        option_set_stmt = insert(OptionSet).returning(OptionSet.option_set_id)
        option_set_id = (await self.session.execute(option_set_stmt)).scalar_one()

        options = [
            Option(option_set_id=option_set_id, content=content, position=position)
            for position, content in enumerate(contents)
        ]
        self.session.add_all(options)
        await self.session.flush()

        return options

    async def create_default_option_set(self, topic_id: int, contents: list[str]) -> list[Option]:
        options = await self.create_option_set(contents=contents)

        await self.session.execute(
            insert(TopicDefaultOptionSet).values(
                topic_id=topic_id,
                option_set_id=options[0].option_set_id,
            )
        )

        await self.session.commit()
        return options

    async def create_choice_question(
        self,
        topic_id: int,
        purpose: QuestionPurpose,
        template: str,
        explanation: str,
        correct_option_id: int,
    ):
        question_stmt = (
            insert(Question)
            .values(
                topic_id=topic_id,
                kind=QuestionKind.CHOICE,
                purpose=purpose,
                template=template,
                explanation=explanation,
            ).returning(Question)
        )
        question = (await self.session.execute(question_stmt)).scalar_one()

        await self.session.execute(
            insert(ChoiceAnswer).values(
                question_id=question.question_id,
                correct_option_id=correct_option_id,
            )
        )

        await self.session.commit()
        return question
