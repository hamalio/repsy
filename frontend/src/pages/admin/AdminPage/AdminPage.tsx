import "./AdminPage.scss"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import Button from "@/components/Button/Button"
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner"
import PageTitle from "@/components/PageTitle/PageTitle"
import SectionTitle from "@/components/SectionTitle/SectionTitle"
import { useAdminTopicsQuery } from "@/hooks/useAdminTopicsQuery"
import { getTelegramUserData } from "@/utils/telegram"

function AdminPage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { initData } = getTelegramUserData()
  const { data: topics, isLoading, isError } = useAdminTopicsQuery(initData)

  if (isLoading) {
    return <LoadingSpinner />
  }

  const renderTopics = () => {
    if (isError) {
      return <p className="admin-page__error">{t("pages.admin.errors.loadTopics")}</p>
    }

    if (!topics?.length) {
      return <p className="admin-page__empty">{t("pages.admin.noTopics")}</p>
    }

    return (
      <ul className="admin-page__topics">
        {topics.map((topic) => (
          <li
            key={topic.topic_id}
            className="admin-page__topic"
            onClick={() => navigate(`/admin/topics/${topic.topic_id}`)}
          >
            <span className="admin-page__position">{String(topic.position).padStart(2, "0")}</span>
            <span className="admin-page__mark">{topic.mark}</span>

            <div>
              <p className="admin-page__topic-title">{topic.title ?? topic.slug}</p>
              <p className="admin-page__meta">{topic.slug}</p>
            </div>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <main className="admin-page">
      <PageTitle size={24} className="admin-page__title">{t("pages.admin.title")}</PageTitle>

      <section>
        <SectionTitle count={topics?.length}>{t("pages.admin.grammar")}</SectionTitle>
        {renderTopics()}
      </section>

      <div className="admin-page__actions">
        <Button variant="accent" onClick={() => navigate("/admin/topics/new")}>
          {t("pages.admin.newTopic")}
        </Button>
      </div>
    </main>
  )
}

export default AdminPage
