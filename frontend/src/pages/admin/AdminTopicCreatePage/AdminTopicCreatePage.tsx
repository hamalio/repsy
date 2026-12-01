import "./AdminTopicCreatePage.scss"
import axios from "axios"
import classNames from "classnames"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackButton from "@/components/BackButton/BackButton"
import Button from "@/components/Button/Button"
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner"
import PageTitle from "@/components/PageTitle/PageTitle"
import TextField from "@/components/TextField/TextField"
import { useCreateTopicMutation } from "@/hooks/useCreateTopicMutation"
import { useLanguagesQuery } from "@/hooks/useLanguagesQuery"
import { QuestionKind } from "@/types/topics"
import { getTelegramUserData } from "@/utils/telegram"

const TEST_KINDS: QuestionKind[] = ["input", "choice"]

function AdminTopicCreatePage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { initData } = getTelegramUserData()
  const { data: languages, isLoading } = useLanguagesQuery(initData)
  const { mutate: createTopic, isPending, error, reset } = useCreateTopicMutation(initData)

  const [slug, setSlug] = useState("")
  const [mark, setMark] = useState("")
  const [testKind, setTestKind] = useState<QuestionKind>("input")
  const [titles, setTitles] = useState<Record<string, string>>({})

  if (isLoading) {
    return <LoadingSpinner />
  }

  const getErrorText = () =>  {
    const status = axios.isAxiosError(error) ? error.response?.status : undefined

    if (status === 409) return t("pages.admin.errors.slugTaken")
    if (status === 403) return t("pages.admin.errors.forbidden")
    if (status === 400 || status === 422) return t("pages.admin.errors.invalid")
    return t("pages.admin.errors.unknown")
  }

  const handleSubmit = () => {
    createTopic(
      { slug, mark, test_kind: testKind, titles },
      { onSuccess: () => navigate("/admin") },
    )
  }

  return (
    <main className="admin-topic-create">
      <PageTitle size={24} className="admin-topic-create__title">{t("pages.admin.newTopic")}</PageTitle>

      <TextField
        className="admin-topic-create__field"
        label={t("pages.admin.slug")}
        value={slug}
        placeholder="present-simple"
        maxLength={64}
        hint={t("pages.admin.slugHint")}
        onChange={(value) => { reset(); setSlug(value) }}
      />

      <TextField
        className="admin-topic-create__field"
        label={t("pages.admin.mark")}
        value={mark}
        placeholder="-s"
        maxLength={8}
        onChange={(value) => { reset(); setMark(value) }}
      />

      <div className="admin-topic-create__field">
        <span className="admin-topic-create__label">{t("pages.admin.testKind")}</span>
        <div className="admin-topic-create__kinds">
          {TEST_KINDS.map((kind) => (
            <button
              key={kind}
              type="button"
              className={classNames("admin-topic-create__kind", {
                "admin-topic-create__kind--active": kind === testKind,
              })}
              onClick={() => { reset(); setTestKind(kind) }}
            >
              {t(`pages.admin.testKinds.${kind}`)}
            </button>
          ))}
        </div>
      </div>

      {languages?.map((language) => (
        <TextField
          key={language.code}
          className="admin-topic-create__field"
          label={t("pages.admin.topicTitle", { language: language.name })}
          value={titles[language.code] ?? ""}
          maxLength={64}
          onChange={(value) => { reset(); setTitles({ ...titles, [language.code]: value }) }}
        />
      ))}

      {error && <p className="admin-topic-create__error">{getErrorText()}</p>}

      <div className="admin-topic-create__actions">
        <Button disabled={isPending} onClick={handleSubmit}>
          {t("pages.admin.create")}
        </Button>
      </div>

      <BackButton onClick={() => navigate("/admin")} />
    </main>
  )
}

export default AdminTopicCreatePage
