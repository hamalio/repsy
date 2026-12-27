import "./PracticePage.scss"
import axios from "axios"
import classNames from "classnames"
import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackButton from "@/components/BackButton/BackButton"
import Button from "@/components/Button/Button"
import ChoiceQuestion from "@/components/ChoiceQuestion/ChoiceQuestion"
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage"
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner"
import PageTitle from "@/components/PageTitle/PageTitle"
import TopicMark from "@/components/TopicMark/TopicMark"
import NotFound from "@/pages/NotFound/NotFound"
import { usePracticeQuestionsQuery } from "@/hooks/usePracticeQuestionsQuery"
import { useAnswerQuestionMutation } from "@/hooks/useAnswerQuestionMutation"
import { useTopicsQuery } from "@/hooks/useTopicsQuery"
import { getTelegramUserData } from "@/utils/telegram"

function PracticePage() {
  const { slug = "" } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { initData } = getTelegramUserData()
  const { data: topics } = useTopicsQuery(initData)
  const { data: questions = [], isLoading, isFetching, error, refetch } = usePracticeQuestionsQuery(initData, slug)
  const {
    mutate: answerQuestion,
    data: result,
    isError: isAnswerError,
    reset: resetAnswer,
  } = useAnswerQuestionMutation(initData)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)

  const topic = topics?.find((topic) => topic.slug === slug)

  const goToTopic = () => navigate(`/topics/${slug}`)

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (axios.isAxiosError(error) && error.response?.status === 404) {
    return <NotFound />
  }

  if (error) {
    return (
      <main className="practice-page">
        <ErrorMessage title={t("pages.practice.loadError")} onRetry={() => refetch()} />
        <BackButton onClick={goToTopic} />
      </main>
    )
  }

  const renderEyebrow = () => (
    <p className="practice-page__eyebrow">
      {topic && <TopicMark topic={topic} className="practice-page__mark" />}
      {t("pages.topic.training.title")}
    </p>
  )

  if (!questions.length) {
    return (
      <main className="practice-page">
        <header className="practice-page__header">
          {renderEyebrow()}
          <PageTitle>{topic?.title ?? slug}</PageTitle>
        </header>

        <div className="practice-page__empty">
          <h2 className="practice-page__empty-title">{t("pages.practice.empty.title")}</h2>
          <p className="practice-page__empty-text">{t("pages.practice.empty.text")}</p>
          <Button variant="accent" onClick={goToTopic}>{t("pages.practice.toTopic")}</Button>
        </div>

        <BackButton onClick={goToTopic} />
      </main>
    )
  }

  const isFinished = index === questions.length

  const showNext = () => {
    setIndex(index + 1)
    setPicked(null)
    resetAnswer()
  }

  const restart = async () => {
    await refetch()
    setIndex(0)
  }

  if (isFinished) {
    return (
      <main className="practice-page">
        <header className="practice-page__header">
          {renderEyebrow()}
          <PageTitle>{t("pages.practice.finished")}</PageTitle>
        </header>

        <div className="practice-page__actions">
          <Button variant="accent" disabled={isFetching} onClick={restart}>{t("pages.practice.again")}</Button>
          <Button onClick={goToTopic}>{t("pages.practice.toTopic")}</Button>
        </div>

        <BackButton onClick={goToTopic} />
      </main>
    )
  }

  const question = questions[index]

  const pick = (optionId: number) => {
    setPicked(optionId)
    answerQuestion(
      { questionId: question.question_id, optionId },
      { onError: () => setPicked(null) },
    )
  }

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
              key={item.question_id}
              className={classNames("practice-page__step", {
                "practice-page__step--done": i < index || (i === index && picked !== null),
              })}
            />
          ))}
        </div>
      </header>

      <ChoiceQuestion
        question={question}
        picked={picked}
        correctOptionId={result?.correct_option_id ?? null}
        onPick={pick}
      />

      {isAnswerError && <p className="practice-page__explanation">{t("pages.practice.answerError")}</p>}

      {result && (
        <>
          <div>
            <p className={classNames("practice-page__verdict", result.is_correct ? "practice-page__verdict--correct" : "practice-page__verdict--wrong")}>
              {result.is_correct ? t("pages.practice.correct") : t("pages.practice.wrong")}
            </p>
            <p className="practice-page__explanation">{result.explanation}</p>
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
