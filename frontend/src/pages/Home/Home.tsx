import "./Home.scss"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import AppHeader from "@/components/AppHeader/AppHeader"
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage"
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner"
import TopicRow from "@/components/TopicRow/TopicRow"
import SectionTitle from "@/components/SectionTitle/SectionTitle"
import { useCurrentUserQuery } from "@/hooks/useCurrentUserQuery"
import { useTopicsQuery } from "@/hooks/useTopicsQuery"
import { getTelegramUserData } from "@/utils/telegram"

function Home() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { initData } = getTelegramUserData()
  const { data: user } = useCurrentUserQuery(initData)
  const { data: topics, isLoading, isError, refetch } = useTopicsQuery(initData)

  const renderTopics = () => {
    if (isLoading) {
      return <LoadingSpinner />
    }

    if (isError) {
      return (
        <ErrorMessage
          className="home__error"
          title={t("pages.home.loadTopicsError")}
          onRetry={() => refetch()}
        />
      )
    }

    if (!topics?.length) {
      return (
        <div className="home__empty">
          <p className="home__empty-title">{t("pages.home.noTopics")}</p>
          <p className="home__empty-text">{t("pages.home.noTopicsText")}</p>
        </div>
      )
    }

    return (
      <div className="home__topics">
        {topics.map((topic) => (
          <TopicRow
            key={topic.topic_id}
            topic={topic}
            onClick={() => navigate(`/topics/${topic.slug}`)}
          />
        ))}
      </div>
    )
  }

  const renderContent = () => {
    const firstName = user?.full_name.split(" ")[0]

    return (
      <>
        <section className="home__intro">
          {firstName && <p className="home__greeting">{t("pages.home.greeting", { name: firstName })}</p>}
          {/*<h1 className="home__headline">
            {focus.kind === "due" && (
              <>
                Сьогодні <span className="home__count">{focus.queued + 1}</span> підходи
              </>
            )}
            {focus.kind === "rest" && <>Сьогодні вихідний</>}
          </h1> */}
        </section>

        {/*<TodayCard focus={focus} /> */}

         {/*<WarmUp /> */}

         {/*<WeekStrip now={now} /> */}

        <section>
          <SectionTitle count={topics?.length}>{t("pages.home.program")}</SectionTitle>
          {renderTopics()}
        </section>
      </>
    )
  }

  return (
    <main className="home">
      <AppHeader user={user} />
      {renderContent()}
    </main>
  )
}

export default Home
