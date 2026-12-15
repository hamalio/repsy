import "./AdminDefaultOptionsCreatePage.scss"
import axios from "axios"
import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackButton from "@/components/BackButton/BackButton"
import Button from "@/components/Button/Button"
import OptionsEditor from "@/components/OptionsEditor/OptionsEditor"
import PageTitle from "@/components/PageTitle/PageTitle"
import { useCreateDefaultOptionsMutation } from "@/hooks/useCreateDefaultOptionsMutation"
import { getTelegramUserData } from "@/utils/telegram"

function AdminDefaultOptionsCreatePage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const topicId = Number(useParams().topicId)
  const { initData } = getTelegramUserData()
  const { mutate: createOptions, isPending, error, reset } = useCreateDefaultOptionsMutation(initData, topicId)

  const [options, setOptions] = useState(["", ""])
  const topicPath = `/admin/topics/${topicId}`

  const getErrorText = () => {
    const status = axios.isAxiosError(error) ? error.response?.status : undefined

    if (status === 409) return t("pages.admin.errors.defaultOptionsExist")
    if (status === 404) return t("pages.admin.errors.topicNotFound")
    if (status === 403) return t("pages.admin.errors.forbidden")
    if (status === 422) return t("pages.admin.errors.invalidOptions")
    return t("pages.admin.errors.createOptions")
  }

  return (
    <main className="admin-default-options">
      <PageTitle size={24} className="admin-default-options__title">
        {t("pages.admin.defaultOptions")}
      </PageTitle>

      <OptionsEditor
        className="admin-default-options__field"
        label={t("pages.admin.options")}
        options={options}
        hint={t("pages.admin.defaultOptionsCreateHint")}
        onChange={(value) => { reset(); setOptions(value) }}
      />

      {error && <p className="admin-default-options__error">{getErrorText()}</p>}

      <div className="admin-default-options__actions">
        <Button
          variant="accent"
          disabled={isPending}
          onClick={() => createOptions(options, { onSuccess: () => navigate(topicPath) })}
        >
          {t("pages.admin.create")}
        </Button>
      </div>

      <BackButton onClick={() => navigate(topicPath)} />
    </main>
  )
}

export default AdminDefaultOptionsCreatePage
