import "./AdminQuestionCreatePage.scss"
import axios from "axios"
import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackButton from "@/components/BackButton/BackButton"
import Button from "@/components/Button/Button"
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner"
import OptionsEditor from "@/components/OptionsEditor/OptionsEditor"
import PageTitle from "@/components/PageTitle/PageTitle"
import SegmentedControl from "@/components/SegmentedControl/SegmentedControl"
import SentenceField from "@/components/SentenceField/SentenceField"
import TextField from "@/components/TextField/TextField"
import { useAdminQuestionsQuery } from "@/hooks/useAdminQuestionsQuery"
import { useCreateChoiceQuestionMutation } from "@/hooks/useCreateChoiceQuestionMutation"
import { useDefaultOptionsQuery } from "@/hooks/useDefaultOptionsQuery"
import { QuestionPurpose } from "@/types/questions"
import { getTelegramUserData } from "@/utils/telegram"
import { toTemplate } from "@/utils/template"

const PURPOSES: QuestionPurpose[] = ["practice", "test"]

function AdminQuestionCreatePage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const topicId = Number(useParams().topicId)
  const { initData } = getTelegramUserData()
  const { data: questions, isLoading: isQuestionsLoading } = useAdminQuestionsQuery(initData, topicId)
  const { data: defaultOptions, isLoading: isOptionsLoading } = useDefaultOptionsQuery(initData, topicId)
  const { mutate: createQuestion, isPending, error, reset } = useCreateChoiceQuestionMutation(initData, topicId)

  const [purpose, setPurpose] = useState<QuestionPurpose>("practice")
  // with ___ in place of the blank; turned into [[1]] when sent
  const [sentence, setSentence] = useState("")
  const [explanation, setExplanation] = useState("")
  // the topic's default set: only the correct option is picked
  const [correctOptionId, setCorrectOptionId] = useState("")
  // no default set: the admin writes the options
  const [options, setOptions] = useState(["", ""])
  const [correctIndex, setCorrectIndex] = useState(0)

  if (isQuestionsLoading || isOptionsLoading) {
    return <LoadingSpinner />
  }

  const testQuestions = questions?.filter((question) => question.purpose === "test") ?? []
  const isTestAllowed = testQuestions.every((question) => question.kind === "choice")
  const hasDefaultSet = !!defaultOptions?.length
  const topicPath = `/admin/topics/${topicId}`
  const answer = hasDefaultSet
    ? defaultOptions.find((option) => String(option.option_id) === correctOptionId)?.content
    : options[correctIndex]

  const getErrorText = () => {
    const status = axios.isAxiosError(error) ? error.response?.status : undefined

    if (status === 404) return t("pages.admin.errors.topicNotFound")
    if (status === 403) return t("pages.admin.errors.forbidden")
    if (status === 400 || status === 422) return t("pages.admin.errors.invalidQuestion")
    return t("pages.admin.errors.createQuestion")
  }

  const handleSubmit = () => {
    const question = { purpose, template: toTemplate(sentence), explanation }

    createQuestion(
      hasDefaultSet
        ? { ...question, correct_option_id: Number(correctOptionId) }
        : { ...question, options, correct_index: correctIndex },
      { onSuccess: () => navigate(topicPath) },
    )
  }

  const renderOptions = () => {
    if (hasDefaultSet) {
      return (
        <SegmentedControl
          className="admin-question-create__field"
          label={t("pages.admin.options")}
          options={defaultOptions.map((option) => ({ value: String(option.option_id), label: option.content }))}
          value={correctOptionId}
          hint={t("pages.admin.defaultOptionsHint")}
          onChange={(value) => { reset(); setCorrectOptionId(value) }}
        />
      )
    }

    return (
      <OptionsEditor
        className="admin-question-create__field"
        label={t("pages.admin.options")}
        options={options}
        correctIndex={correctIndex}
        hint={t("pages.admin.optionsHint")}
        onChange={(value) => { reset(); setOptions(value) }}
        onCorrectIndexChange={(index) => { reset(); setCorrectIndex(index) }}
      />
    )
  }

  return (
    <main className="admin-question-create">
      <PageTitle size={24} className="admin-question-create__title">{t("pages.admin.newQuestion")}</PageTitle>

      <SegmentedControl
        className="admin-question-create__field"
        label={t("pages.admin.purpose")}
        options={PURPOSES.map((value) => ({
          value,
          label: t(`pages.admin.purposes.${value}`),
          disabled: value === "test" && !isTestAllowed,
        }))}
        value={purpose}
        hint={isTestAllowed ? undefined : t("pages.admin.testIsInput")}
        onChange={(value) => { reset(); setPurpose(value) }}
      />

      <SentenceField
        className="admin-question-create__field"
        label={t("pages.admin.template")}
        value={sentence}
        maxBlanks={1}
        answer={answer}
        placeholder="I saw ___ elephant at the zoo."
        maxLength={145} // a blank grows from ___ to [[1]] when sent
        hint={t("pages.admin.templateHint")}
        onChange={(value) => { reset(); setSentence(value) }}
      />

      {renderOptions()}

      <TextField
        className="admin-question-create__field"
        label={t("pages.admin.explanation")}
        value={explanation}
        placeholder="Перед голосним звуком — an."
        maxLength={100}
        onChange={(value) => { reset(); setExplanation(value) }}
      />

      {error && <p className="admin-question-create__error">{getErrorText()}</p>}

      <div className="admin-question-create__actions">
        <Button variant="accent" disabled={isPending} onClick={handleSubmit}>
          {t("pages.admin.create")}
        </Button>
      </div>

      <BackButton onClick={() => navigate(topicPath)} />
    </main>
  )
}

export default AdminQuestionCreatePage
