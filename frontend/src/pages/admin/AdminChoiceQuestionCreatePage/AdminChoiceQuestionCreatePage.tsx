import "./AdminChoiceQuestionCreatePage.scss"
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
import NotFound from "@/pages/NotFound/NotFound"
import { isQuestionPurpose } from "@/constants/questions"
import { useCreateChoiceQuestionMutation } from "@/hooks/useCreateChoiceQuestionMutation"
import { useDefaultOptionsQuery } from "@/hooks/useDefaultOptionsQuery"
import { getTelegramUserData } from "@/utils/telegram"
import { toTemplate } from "@/utils/template"

function AdminChoiceQuestionCreatePage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const params = useParams()
  const topicId = Number(params.topicId)
  const { purpose } = params
  const { initData } = getTelegramUserData()
  const { data: defaultOptions, isLoading } = useDefaultOptionsQuery(initData, topicId)
  const { mutate: createQuestion, isPending, error, reset } = useCreateChoiceQuestionMutation(initData, topicId)

  // with ___ in place of the blank; turned into [[1]] when sent
  const [sentence, setSentence] = useState("")
  const [explanation, setExplanation] = useState("")
  // the topic's default set: only the correct option is picked
  const [correctOptionId, setCorrectOptionId] = useState("")
  // no default set: the admin writes the options
  const [options, setOptions] = useState(["", ""])
  const [correctIndex, setCorrectIndex] = useState(0)

  if (!isQuestionPurpose(purpose)) {
    return <NotFound />
  }

  if (isLoading) {
    return <LoadingSpinner />
  }

  const hasDefaultSet = !!defaultOptions?.length
  const listPath = `/admin/topics/${topicId}/${purpose}/choice`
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
      { onSuccess: () => navigate(listPath) },
    )
  }

  const renderOptions = () => {
    if (hasDefaultSet) {
      return (
        <SegmentedControl
          className="admin-choice-question-create__field"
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
        className="admin-choice-question-create__field"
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
    <main className="admin-choice-question-create">
      <p className="admin-choice-question-create__group">
        {t(`pages.admin.purposes.${purpose}`)} · {t("pages.admin.kinds.choice")}
      </p>
      <PageTitle size={24} className="admin-choice-question-create__title">{t("pages.admin.newQuestion")}</PageTitle>

      <SentenceField
        className="admin-choice-question-create__field"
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
        className="admin-choice-question-create__field"
        label={t("pages.admin.explanation")}
        value={explanation}
        placeholder="Перед голосним звуком — an."
        maxLength={100}
        onChange={(value) => { reset(); setExplanation(value) }}
      />

      {error && <p className="admin-choice-question-create__error">{getErrorText()}</p>}

      <div className="admin-choice-question-create__actions">
        <Button variant="accent" disabled={isPending} onClick={handleSubmit}>
          {t("pages.admin.create")}
        </Button>
      </div>

      <BackButton onClick={() => navigate(listPath)} />
    </main>
  )
}

export default AdminChoiceQuestionCreatePage
