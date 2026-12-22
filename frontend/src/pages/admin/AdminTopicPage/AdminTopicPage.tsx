import "./AdminTopicPage.scss"
import classNames from "classnames"
import { useNavigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackButton from "@/components/BackButton/BackButton"
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner"
import PageTitle from "@/components/PageTitle/PageTitle"
import SectionTitle from "@/components/SectionTitle/SectionTitle"
import { QUESTION_KINDS, QUESTION_PURPOSES } from "@/constants/questions"
import { useAdminTopicsQuery } from "@/hooks/useAdminTopicsQuery"
import { useDefaultOptionsQuery } from "@/hooks/useDefaultOptionsQuery"
import { useQuestionCountsQuery } from "@/hooks/useQuestionCountsQuery"
import { QuestionPurpose } from "@/types/questions"
import { getTelegramUserData } from "@/utils/telegram"

function AdminTopicPage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const topicId = Number(useParams().topicId)
  const { initData } = getTelegramUserData()
  const { data: topics, isLoading: isTopicsLoading } = useAdminTopicsQuery(initData)
  const { data: counts, isLoading, isError } = useQuestionCountsQuery(initData, topicId)
  const { data: defaultOptions, isLoading: isOptionsLoading } = useDefaultOptionsQuery(initData, topicId)

  if (isTopicsLoading || isLoading || isOptionsLoading) {
    return <LoadingSpinner />
  }

  const topic = topics?.find((topic) => topic.topic_id === topicId)
  // all test questions of a topic are of one kind
  const testKind = counts?.find((group) => group.purpose === "test")?.kind

  const renderGroups = (purpose: QuestionPurpose) => {
    const kinds = purpose === "test" && testKind ? [testKind] : QUESTION_KINDS

    return (
      <div className="admin-topic__groups">
        {kinds.map((kind) => {
          const count = counts?.find((group) => group.purpose === purpose && group.kind === kind)?.count ?? 0

          return (
            <button
              key={kind}
              type="button"
              className={classNames("admin-topic__group", { "admin-topic__group--empty": !count })}
              onClick={() => navigate(`/admin/topics/${topicId}/${purpose}/${kind}`)}
            >
              <span className="admin-topic__group-head">
                <span className="admin-topic__count">{count}</span>
                <span className="admin-topic__arrow">→</span>
              </span>
              <span className="admin-topic__kind">{t(`pages.admin.kinds.${kind}`)}</span>
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <main className="admin-topic">
      <header className="admin-topic__header">
        <span className="admin-topic__mark">{topic?.mark}</span>
        <PageTitle size={24}>{topic?.title ?? topic?.slug}</PageTitle>
      </header>

      <section className="admin-topic__section">
        <SectionTitle>{t("pages.admin.theory")}</SectionTitle>
        <div className="admin-topic__options">
          <button
            type="button"
            className="admin-topic__option admin-topic__option--add"
            onClick={() => navigate(`/admin/topics/${topicId}/theory/new`)}
          >
            {t("pages.admin.addTheory")}
          </button>
        </div>
      </section>

      <section className="admin-topic__section">
        <SectionTitle>{t("pages.admin.defaultOptions")}</SectionTitle>
        <div className="admin-topic__options">
          {defaultOptions?.length ? (
            defaultOptions.map((option) => (
              <span key={option.option_id} className="admin-topic__option">{option.content}</span>
            ))
          ) : (
            <button
              type="button"
              className="admin-topic__option admin-topic__option--add"
              onClick={() => navigate(`/admin/topics/${topicId}/default-options/new`)}
            >
              {t("pages.admin.addDefaultOptions")}
            </button>
          )}
        </div>
      </section>

      {isError ? (
        <p className="admin-topic__error">{t("pages.admin.errors.loadQuestions")}</p>
      ) : (
        QUESTION_PURPOSES.map((purpose) => (
          <section key={purpose} className="admin-topic__section">
            <SectionTitle>{t(`pages.admin.purposes.${purpose}`)}</SectionTitle>
            {renderGroups(purpose)}
            {purpose === "test" && !testKind && (
              <p className="admin-topic__hint">{t("pages.admin.testKindHint")}</p>
            )}
          </section>
        ))
      )}

      <BackButton onClick={() => navigate("/admin")} />
    </main>
  )
}

export default AdminTopicPage
