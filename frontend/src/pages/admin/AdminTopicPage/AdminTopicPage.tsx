import "./AdminTopicPage.scss"
import { useNavigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackButton from "@/components/BackButton/BackButton"
import Button from "@/components/Button/Button"
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner"
import PageTitle from "@/components/PageTitle/PageTitle"
import SectionTitle from "@/components/SectionTitle/SectionTitle"
import { useAdminQuestionsQuery } from "@/hooks/useAdminQuestionsQuery"
import { useAdminTopicsQuery } from "@/hooks/useAdminTopicsQuery"
import { useDefaultOptionsQuery } from "@/hooks/useDefaultOptionsQuery"
import { AdminQuestion } from "@/types/questions"
import { getTelegramUserData } from "@/utils/telegram"

function AdminTopicPage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const topicId = Number(useParams().topicId)
  const { initData } = getTelegramUserData()
  const { data: topics, isLoading: isTopicsLoading } = useAdminTopicsQuery(initData)
  const { data: questions, isLoading, isError } = useAdminQuestionsQuery(initData, topicId)
  const { data: defaultOptions, isLoading: isOptionsLoading } = useDefaultOptionsQuery(initData, topicId)

  if (isTopicsLoading || isLoading || isOptionsLoading) {
    return <LoadingSpinner />
  }

  const topic = topics?.find((topic) => topic.topic_id === topicId)

  // the sentence with the correct answer in place of [[1]]
  const renderTemplate = (question: AdminQuestion) => {
    const [before, after] = question.template.split("[[1]]")

    return (
      <>
        {before}
        <span className="admin-topic__answer">{question.answer}</span>
        {after}
      </>
    )
  }

  const renderQuestions = () => {
    if (isError) {
      return <p className="admin-topic__error">{t("pages.admin.errors.loadQuestions")}</p>
    }

    if (!questions?.length) {
      return <p className="admin-topic__empty">{t("pages.admin.noQuestions")}</p>
    }

    return (
      <ul className="admin-topic__questions">
        {questions.map((question) => (
          <li key={question.question_id} className="admin-topic__question">
            <p>{renderTemplate(question)}</p>
            <p className="admin-topic__meta">
              {t(`pages.admin.purposes.${question.purpose}`)} · {t(`pages.admin.kinds.${question.kind}`)}
            </p>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <main className="admin-topic">
      <PageTitle size={24} className="admin-topic__title">
        {topic?.title ?? topic?.slug}
      </PageTitle>

      <section className="admin-topic__section">
        <SectionTitle>{t("pages.admin.defaultOptions")}</SectionTitle>
        {defaultOptions?.length ? (
          <p className="admin-topic__options">
            {defaultOptions.map((option) => option.content).join(" · ")}
          </p>
        ) : (
          <button
            type="button"
            className="admin-topic__add"
            onClick={() => navigate(`/admin/topics/${topicId}/default-options/new`)}
          >
            {t("pages.admin.addDefaultOptions")}
          </button>
        )}
      </section>

      <SectionTitle count={questions?.length}>{t("pages.admin.questions")}</SectionTitle>
      {renderQuestions()}

      <div className="admin-topic__actions">
        <Button variant="accent" onClick={() => navigate(`/admin/topics/${topicId}/questions/new`)}>
          {t("pages.admin.newQuestion")}
        </Button>
      </div>

      <BackButton onClick={() => navigate("/admin")} />
    </main>
  )
}

export default AdminTopicPage
