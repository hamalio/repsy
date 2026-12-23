import "./AdminTheoryCreatePage.scss"
import { useCallback, useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"
import BackButton from "@/components/BackButton/BackButton"
import Button from "@/components/Button/Button"
import PageTitle from "@/components/PageTitle/PageTitle"
import SegmentedControl from "@/components/SegmentedControl/SegmentedControl"
import TextAreaField from "@/components/TextAreaField/TextAreaField"
import TheoryContent from "@/components/TheoryContent/TheoryContent"
import { useAdminTopicsQuery } from "@/hooks/useAdminTopicsQuery"
import { highlight, insertExample, insertHeading, insertStep, MarkdownEdit } from "@/utils/markdownEditing"
import { confirmAction, enableClosingConfirmation, getTelegramUserData } from "@/utils/telegram"

type Mode = "edit" | "preview"

const MODES: Mode[] = ["edit", "preview"]

const TOOLS: { key: string, edit: MarkdownEdit }[] = [
  { key: "heading", edit: insertHeading },
  { key: "example", edit: insertExample },
  { key: "step", edit: insertStep },
  { key: "highlight", edit: highlight },
]

// TODO: save the theory once the API serves it
function AdminTheoryCreatePage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const topicId = Number(useParams().topicId)
  const { initData } = getTelegramUserData()
  const { data: topics } = useAdminTopicsQuery(initData)

  const [mode, setMode] = useState<Mode>("edit")
  const [markdown, setMarkdown] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  const topic = topics?.find((topic) => topic.topic_id === topicId)
  const topicPath = `/admin/topics/${topicId}`
  const hasText = !!markdown.trim()

  // nothing is saved yet, so leaving would lose the text
  useEffect(() => {
    if (!hasText) return
    return enableClosingConfirmation()
  }, [hasText])

  const goBack = useCallback(async () => {
    if (hasText && !(await confirmAction(t("pages.admin.theoryLeaveConfirm")))) return
    navigate(topicPath)
  }, [hasText, navigate, t, topicPath])

  // applies a button's edit at the cursor, or at the end if the field is not focused
  const applyEdit = (edit: MarkdownEdit) => {
    const textarea = textareaRef.current
    const isFocused = !!textarea && textarea === document.activeElement
    const start = isFocused ? textarea.selectionStart : markdown.length
    const end = isFocused ? textarea.selectionEnd : markdown.length
    const { text, cursor } = edit(markdown, start, end)

    setMarkdown(text)

    // put the cursor in place once React renders the new value
    requestAnimationFrame(() => {
      textarea?.focus()
      textarea?.setSelectionRange(cursor, cursor)
    })
  }

  const renderContent = () => {
    if (mode === "edit") {
      return (
        <TextAreaField
          className="admin-theory-create__field"
          textareaRef={textareaRef}
          value={markdown}
          placeholder={t("pages.admin.theoryPlaceholder")}
          maxLength={10000}
          rows={12}
          hint={t("pages.admin.theoryHint")}
          onChange={setMarkdown}
        />
      )
    }

    return markdown.trim()
      ? <TheoryContent className="admin-theory-create__preview" markdown={markdown} />
      : <p className="admin-theory-create__empty">{t("pages.admin.theoryEmpty")}</p>
  }

  return (
    <main className="admin-theory-create">
      <p className="admin-theory-create__topic">{topic?.title ?? topic?.slug}</p>
      <PageTitle size={24} className="admin-theory-create__title">{t("pages.admin.newTheory")}</PageTitle>

      <div className="admin-theory-create__bar">
        <SegmentedControl
          options={MODES.map((value) => ({ value, label: t(`pages.admin.theoryModes.${value}`) }))}
          value={mode}
          onChange={setMode}
        />

        {mode === "edit" && (
          <div className="admin-theory-create__tools">
            {TOOLS.map(({ key, edit }) => (
              <button
                key={key}
                type="button"
                className="admin-theory-create__tool"
                // keep the focus in the field, so the mobile keyboard stays open
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => applyEdit(edit)}
              >
                {t(`pages.admin.theoryTools.${key}`)}
              </button>
            ))}
          </div>
        )}
      </div>

      {renderContent()}

      <p className="admin-theory-create__hint">{t("pages.admin.theorySaveSoon")}</p>

      <div className="admin-theory-create__actions">
        <Button variant="accent" disabled>{t("pages.admin.create")}</Button>
      </div>

      <BackButton onClick={goBack} />
    </main>
  )
}

export default AdminTheoryCreatePage
