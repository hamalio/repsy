import "./AdminChoiceQuestionsPage.scss"
import { useNavigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackButton from "@/components/BackButton/BackButton"
import Button from "@/components/Button/Button"
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner"
import PageTitle from "@/components/PageTitle/PageTitle"
import SectionTitle from "@/components/SectionTitle/SectionTitle"
import NotFound from "@/pages/NotFound/NotFound"
import { isQuestionPurpose } from "@/constants/questions"
import { useAdminTopicsQuery } from "@/hooks/useAdminTopicsQuery"
import { useChoiceQuestionsQuery } from "@/hooks/useChoiceQuestionsQuery"
import { useQuestionCountsQuery } from "@/hooks/useQuestionCountsQuery"
import { AdminQuestion } from "@/types/questions"
import { getTelegramUserData } from "@/utils/telegram"

function AdminChoiceQuestionsPage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const params = useParams()
  const topicId = Number(params.topicId)
  const purpose = isQuestionPurpose(params.purpose) ? params.purpose : undefined
  const { initData } = getTelegramUserData()
  const { data: topics, isLoading: isTopicsLoading } = useAdminTopicsQuery(initData)
  const { data: questions = [], isLoading, isError } = useChoiceQuestionsQuery(initData, topicId, purpose)
  const { data: counts, isLoading: isCountsLoading } = useQuestionCountsQuery(initData, topicId)

  if (!purpose) {
    return <NotFound />
  }

  if (isTopicsLoading || isLoading || isCountsLoading) {
    return <LoadingSpinner />
  }

  const topic = topics?.find((topic) => topic.topic_id === topicId)
  const topicPath = `/admin/topics/${topicId}`
  const testKind = counts?.find((group) => group.purpose === "test")?.kind
  const isTestLocked = purpose === "test" && testKind === "input"

  // the sentence with the correct answer in place of [[1]]
  const renderTemplate = (question: AdminQuestion) => {
    const [before, after] = question.template.split("[[1]]")

    return (
      <>
        {before}
        <span className="admin-choice-questions__answer">{question.answer}</span>
        {after}
      </>
    )
  }

  const renderQuestions = () => {
    if (isError) {
      return <p className="admin-choice-questions__error">{t("pages.admin.errors.loadQuestions")}</p>
    }

    if (!questions.length) {
      return <p className="admin-choice-questions__empty">{t("pages.admin.noQuestions")}</p>
    }

    return (
      <ol className="admin-choice-questions__list">
        {questions.map((question, index) => (
          <li key={question.question_id} className="admin-choice-questions__question">
            <span className="admin-choice-questions__number">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="admin-choice-questions__sentence">{renderTemplate(question)}</p>
              <p className="admin-choice-questions__explanation">{question.explanation}</p>
            </div>
          </li>
        ))}
      </ol>
    )
  }

  return (
    <main className="admin-choice-questions">
      <p className="admin-choice-questions__topic">{topic?.title ?? topic?.slug}</p>
      <PageTitle size={24} className="admin-choice-questions__title">
        {t(`pages.admin.purposes.${purpose}`)} · {t("pages.admin.kinds.choice")}
      </PageTitle>

      <SectionTitle count={questions.length}>{t("pages.admin.questions")}</SectionTitle>
      {renderQuestions()}

      <div className="admin-choice-questions__actions">
        {isTestLocked ? (
          <p className="admin-choice-questions__hint">
            {t("pages.admin.testKindLocked", { kind: t("pages.admin.kinds.input") })}
          </p>
        ) : (
          <Button variant="accent" onClick={() => navigate(`${topicPath}/${purpose}/choice/new`)}>
            {t("pages.admin.newQuestion")}
          </Button>
        )}
      </div>

      <BackButton onClick={() => navigate(topicPath)} />
    </main>
  )
}

export default AdminChoiceQuestionsPage
