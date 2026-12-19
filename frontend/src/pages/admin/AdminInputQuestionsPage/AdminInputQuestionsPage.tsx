import "./AdminInputQuestionsPage.scss"
import { useNavigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackButton from "@/components/BackButton/BackButton"
import PageTitle from "@/components/PageTitle/PageTitle"
import NotFound from "@/pages/NotFound/NotFound"
import { isQuestionPurpose } from "@/constants/questions"

function AdminInputQuestionsPage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { topicId, purpose } = useParams()

  if (!isQuestionPurpose(purpose)) {
    return <NotFound />
  }

  return (
    <main className="admin-input-questions">
      <PageTitle size={24} className="admin-input-questions__title">
        {t(`pages.admin.purposes.${purpose}`)} · {t("pages.admin.kinds.input")}
      </PageTitle>

      <p className="admin-input-questions__hint">{t("pages.admin.inputSoon")}</p>

      <BackButton onClick={() => navigate(`/admin/topics/${topicId}`)} />
    </main>
  )
}

export default AdminInputQuestionsPage
