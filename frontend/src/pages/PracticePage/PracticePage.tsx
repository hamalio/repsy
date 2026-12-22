import "./PracticePage.scss"
import classNames from "classnames"
import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackButton from "@/components/BackButton/BackButton"
import Button from "@/components/Button/Button"
import ChoiceQuestion from "@/components/ChoiceQuestion/ChoiceQuestion"
import PageTitle from "@/components/PageTitle/PageTitle"
import TopicMark from "@/components/TopicMark/TopicMark"
import NotFound from "@/pages/NotFound/NotFound"
import { PRACTICE } from "@/constants/practice"
import { useTopicsQuery } from "@/hooks/useTopicsQuery"
import { getTelegramUserData } from "@/utils/telegram"

const ROUND_SIZE = 10

function PracticePage() {
  const { slug = "" } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { initData } = getTelegramUserData()
  const { data: topics } = useTopicsQuery(initData)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)

  const questions = (PRACTICE[slug] ?? []).slice(0, ROUND_SIZE)

  if (!questions.length) {
    return <NotFound />
  }

  const topic = topics?.find((topic) => topic.slug === slug)
  const isFinished = index === questions.length

  const goToTopic = () => navigate(`/topics/${slug}`)

  const showNext = () => {
    setIndex(index + 1)
    setPicked(null)
  }

  const restart = () => setIndex(0)

  const renderEyebrow = () => (
    <p className="practice-page__eyebrow">
      {topic && <TopicMark topic={topic} className="practice-page__mark" />}
      {t("pages.topic.training.title")}
    </p>
  )

  if (isFinished) {
    return (
      <main className="practice-page">
        <header className="practice-page__header">
          {renderEyebrow()}
          <PageTitle>{t("pages.practice.finished")}</PageTitle>
        </header>

        <div className="practice-page__actions">
          <Button variant="accent" onClick={restart}>{t("pages.practice.again")}</Button>
          <Button onClick={goToTopic}>{t("pages.practice.toTopic")}</Button>
        </div>

        <BackButton onClick={goToTopic} />
      </main>
    )
  }

  const question = questions[index]
  const isCorrect = picked === question.answer

  return (
    <main className="practice-page">
      <header className="practice-page__header">
        <div className="practice-page__top">
          {renderEyebrow()}
          <span className="practice-page__count">{index + 1} / {questions.length}</span>
        </div>

        <div className="practice-page__progress">
          {questions.map((item, i) => (
            <span
              key={item.template}
              className={classNames("practice-page__step", {
                "practice-page__step--done": i < index || (i === index && picked !== null),
              })}
            />
          ))}
        </div>
      </header>

      <ChoiceQuestion question={question} picked={picked} onPick={setPicked} />

      {picked !== null && (
        <>
          <div>
            <p className={classNames("practice-page__verdict", isCorrect ? "practice-page__verdict--correct" : "practice-page__verdict--wrong")}>
              {isCorrect ? t("pages.practice.correct") : t("pages.practice.wrong")}
            </p>
            <p className="practice-page__explanation">{question.explanation}</p>
          </div>

          <div className="practice-page__actions">
            <Button variant="accent" onClick={showNext}>{t("pages.practice.next")}</Button>
          </div>
        </>
      )}

      <BackButton onClick={goToTopic} />
    </main>
  )
}

export default PracticePage
