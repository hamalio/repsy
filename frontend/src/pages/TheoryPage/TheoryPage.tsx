import "./TheoryPage.scss"
import { useNavigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackButton from "@/components/BackButton/BackButton"
import PageTitle from "@/components/PageTitle/PageTitle"
import TheoryContent from "@/components/TheoryContent/TheoryContent"
import TopicMark from "@/components/TopicMark/TopicMark"
import NotFound from "@/pages/NotFound/NotFound"
import { ARTICLES } from "@/constants/articles"
import { THEORY } from "@/constants/theory"

function TheoryPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()

  const theory = THEORY[ARTICLES.slug]
  if (slug !== ARTICLES.slug || !theory) {
    return <NotFound />
  }

  return (
    <main className="theory-page">
      <header>
        <p className="theory-page__eyebrow">
          <TopicMark topic={ARTICLES} className="theory-page__mark" />
          {t("pages.theory.label")}
        </p>
        <PageTitle className="theory-page__title">{ARTICLES.title}</PageTitle>
      </header>

      <TheoryContent markdown={theory} />

      <BackButton onClick={() => navigate(`/topics/${ARTICLES.slug}`)} />
    </main>
  )
}

export default TheoryPage
