import classNames from "classnames"
import { useTranslation } from "react-i18next"
import TextField from "@/components/TextField/TextField"
import "./OptionsEditor.scss"

const MIN_OPTIONS = 2
const MAX_OPTIONS = 8

interface OptionsEditorProps {
    label: string
    options: string[]
    onChange: (options: string[]) => void
    // without it there are no ✓ buttons: a default set has no correct option
    correctIndex?: number
    onCorrectIndexChange?: (index: number) => void
    hint?: string
    className?: string
}

const OptionsEditor = ({
    label, options, onChange, correctIndex, onCorrectIndexChange, hint, className,
}: OptionsEditorProps) => {
    const { t } = useTranslation()

    const changeOption = (index: number, value: string) => {
        onChange(options.map((option, i) => (i === index ? value : option)))
    }

    const removeOption = (index: number) => {
        onChange(options.filter((_, i) => i !== index))

        // keep the mark on the same option after the list shifts
        if (correctIndex === undefined || !onCorrectIndexChange) return
        if (index < correctIndex) onCorrectIndexChange(correctIndex - 1)
        if (index === correctIndex) onCorrectIndexChange(0)
    }

    return (
        <div className={classNames("options-editor", className)}>
            <span className="options-editor__label">{label}</span>

            {options.map((option, index) => (
                <div key={index} className="options-editor__option">
                    <TextField
                        className="options-editor__input"
                        value={option}
                        maxLength={64}
                        onChange={(value) => changeOption(index, value)}
                    />
                    {correctIndex !== undefined && (
                        <button
                            type="button"
                            className={classNames("options-editor__icon", {
                                "options-editor__icon--active": index === correctIndex,
                            })}
                            onClick={() => onCorrectIndexChange?.(index)}
                        >
                            ✓
                        </button>
                    )}
                    {options.length > MIN_OPTIONS && (
                        <button
                            type="button"
                            className="options-editor__icon"
                            onClick={() => removeOption(index)}
                        >
                            ×
                        </button>
                    )}
                </div>
            ))}

            {hint && <span className="options-editor__hint">{hint}</span>}

            {options.length < MAX_OPTIONS && (
                <button type="button" className="options-editor__add" onClick={() => onChange([...options, ""])}>
                    {t("common.optionsEditor.add")}
                </button>
            )}
        </div>
    )
}

export default OptionsEditor
