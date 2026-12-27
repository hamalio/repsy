from infrastructure.database.repo.base import BaseRepo
from infrastructure.database.repo.questions import QuestionsRepo
from infrastructure.database.repo.solved_questions import SolvedQuestionsRepo
from infrastructure.database.repo.topics import TopicsRepo
from infrastructure.database.repo.users import UsersRepo

class RequestsRepo(BaseRepo):
    @property
    def users(self) -> UsersRepo:
        return UsersRepo(self.session)

    @property
    def topics(self) -> TopicsRepo:
        return TopicsRepo(self.session)

    @property
    def questions(self) -> QuestionsRepo:
        return QuestionsRepo(self.session)

    @property
    def solved_questions(self) -> SolvedQuestionsRepo:
        return SolvedQuestionsRepo(self.session)
    