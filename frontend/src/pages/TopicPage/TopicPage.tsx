import "./TopicPage.scss"
import classNames from "classnames"
import { useNavigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackButton from "@/components/BackButton/BackButton"
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage"
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner"
import PageTitle from "@/components/PageTitle/PageTitle"
import TopicMark from "@/components/TopicMark/TopicMark"
import NotFound from "@/pages/NotFound/NotFound"
import { PRACTICE } from "@/constants/practice"
import { THEORY } from "@/constants/theory"
import { useTopicsQuery } from "@/hooks/useTopicsQuery"
import { getTelegramUserData } from "@/utils/telegram"

function TopicPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { initData } = getTelegramUserData()
  const { data: topics, isLoading, isError, refetch } = useTopicsQuery(initData)

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (isError) {
    return (
      <main className="topic-page">
        <ErrorMessage title={t("pages.topic.loadError")} onRetry={() => refetch()} />
        <BackButton onClick={() => navigate("/")} />
      </main>
    )
  }

  const topic = topics?.find((topic) => topic.slug === slug)

  if (!topic) {
    return <NotFound />
  }

  const hasTheory = !!THEORY[topic.slug]
  const hasPractice = !!PRACTICE[topic.slug]

  const blocks = [
    {
      title: t("pages.topic.theory.title"),
      text: t("pages.topic.theory.text"),
      onClick: hasTheory ? () => navigate(`/topics/${topic.slug}/theory`) : undefined,
    },
    {
      title: t("pages.topic.training.title"),
      text: t("pages.topic.training.text"),
      onClick: hasPractice ? () => navigate(`/topics/${topic.slug}/practice`) : undefined,
    },
    {
      title: t("pages.topic.check.title"),
      text: t("pages.topic.check.text"),
    },
  ]

  return (
    <main className="topic-page">
      <header className="topic-page__header">
        <TopicMark topic={topic} className="topic-page__mark" />
        <PageTitle className="topic-page__title">{topic.title ?? topic.slug}</PageTitle>
      </header>

      <div className="topic-page__blocks">
        {blocks.map((block) => (
          <button
            key={block.title}
            type="button"
            className={classNames("topic-page__block", { "topic-page__block--soon": !block.onClick })}
            disabled={!block.onClick}
            onClick={block.onClick}
          >
            <span className="topic-page__block-body">
              <span className="topic-page__block-title">{block.title}</span>
              <span className="topic-page__block-text">{block.text}</span>
            </span>
            <span className="topic-page__block-action">{block.onClick ? "→" : t("pages.topic.soon")}</span>
          </button>
        ))}
      </div>

      <BackButton onClick={() => navigate("/")} />
    </main>
  )
}

export default TopicPage
