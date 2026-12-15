import classNames from "classnames"
import { Fragment, useRef } from "react"
import { useTranslation } from "react-i18next"
import TextField from "@/components/TextField/TextField"
import { BLANK, countBlanks, splitByBlanks } from "@/utils/template"
import "./SentenceField.scss"

interface SentenceFieldProps {
    label: string
    value: string
    onChange: (value: string) => void
    maxBlanks: number
    // shown in the blank of the preview
    answer?: string
    placeholder?: string
    maxLength?: number
    hint?: string
    className?: string
}

const SentenceField = ({
    label, value, onChange, maxBlanks, answer, placeholder, maxLength, hint, className,
}: SentenceFieldProps) => {
    const { t } = useTranslation()
    const inputRef = useRef<HTMLInputElement>(null)

    const insertBlank = () => {
        const input = inputRef.current
        const start = input?.selectionStart ?? value.length
        const end = input?.selectionEnd ?? value.length
        const cursor = start + BLANK.length

        onChange(value.slice(0, start) + BLANK + value.slice(end))

        // put the cursor after the blank once React renders the new value
        requestAnimationFrame(() => {
            input?.focus()
            input?.setSelectionRange(cursor, cursor)
        })
    }

    const renderPreview = () => {
        const blanks = countBlanks(value)

        if (blanks === 0) {
            return <p className="sentence-field__error">{t("common.sentenceField.noBlank")}</p>
        }

        if (blanks > maxBlanks) {
            return <p className="sentence-field__error">{t("common.sentenceField.tooManyBlanks", { max: maxBlanks })}</p>
        }

        return (
            <p className="sentence-field__preview">
                {splitByBlanks(value).map((part, index) => (
                    <Fragment key={index}>
                        {index > 0 && <span className="sentence-field__blank">{answer || BLANK}</span>}
                        {part}
                    </Fragment>
                ))}
            </p>
        )
    }

    return (
        <div className={classNames("sentence-field", className)}>
            <span className="sentence-field__label">{label}</span>

            <div className="sentence-field__row">
                <TextField
                    className="sentence-field__input"
                    inputRef={inputRef}
                    value={value}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    onChange={onChange}
                />
                <button
                    type="button"
                    className="sentence-field__insert"
                    // keep the focus in the input, so the mobile keyboard stays open
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={insertBlank}
                >
                    {BLANK}
                </button>
            </div>

            {hint && <span className="sentence-field__hint">{hint}</span>}
            {value && renderPreview()}
        </div>
    )
}

export default SentenceField
