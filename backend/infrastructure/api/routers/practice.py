from collections import defaultdict
import logging

from fastapi import APIRouter, HTTPException

from infrastructure.api.dependencies import CurrentUserIdDep, RepoDep
from infrastructure.api.types import (
    PracticeAnswerCreate,
    PracticeAnswerResponse,
    PracticeQuestionResponse,
)
from infrastructure.database.models import QuestionPurpose


router = APIRouter(tags=["Practice"])

PRACTICE_ROUND_SIZE = 10


@router.get("/topics/{slug}/practice", response_model=list[PracticeQuestionResponse])
async def get_practice_questions(
    slug: str,
    repo: RepoDep,
    user_id: CurrentUserIdDep,
):
    topic = await repo.topics.get_topic_by_slug(slug=slug)

    if topic is None:
        raise HTTPException(
            status_code=404,
            detail="Topic not found",
        )

    rows = await repo.questions.get_practice_questions(
        topic_id=topic.topic_id,
        user_id=user_id,
        limit=PRACTICE_ROUND_SIZE,
    )

    if not rows:
        return []

    options = await repo.questions.get_options_by_sets(
        option_set_ids={option_set_id for _, option_set_id in rows},
    )

    options_by_set = defaultdict(list)
    for option in options:
        options_by_set[option.option_set_id].append({
            "option_id": option.option_id,
            "content": option.content,
        })

    return [
        {
            "question_id": question.question_id,
            "template": question.template,
            "options": options_by_set[option_set_id],
        }
        for question, option_set_id in rows
    ]


@router.post("/questions/{question_id}/answer", response_model=PracticeAnswerResponse)
async def answer_practice_question(
    question_id: int,
    answer: PracticeAnswerCreate,
    repo: RepoDep,
    user_id: CurrentUserIdDep,
):
    row = await repo.questions.get_choice_question(question_id=question_id)

    if row is None or row.Question.purpose != QuestionPurpose.PRACTICE:
        raise HTTPException(
            status_code=404,
            detail="Question not found",
        )

    question, correct_option_id = row
    is_correct = answer.option_id == correct_option_id

    if is_correct:
        await repo.solved_questions.mark_question_solved(user_id=user_id, question_id=question_id)

    return {
        "is_correct": is_correct,
        "correct_option_id": correct_option_id,
        "explanation": question.explanation,
    }
