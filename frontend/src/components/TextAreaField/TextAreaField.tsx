import classNames from "classnames"
import { MutableRefObject, useLayoutEffect, useRef } from "react"
import "./TextAreaField.scss"

interface TextAreaFieldProps {
    value: string
    onChange: (value: string) => void
    placeholder?: string
    maxLength?: number
    rows?: number // the least height; the field grows with the text
    hint?: string
    className?: string
    // access to the textarea itself, e.g. to read the cursor position
    textareaRef?: MutableRefObject<HTMLTextAreaElement | null>
}

const TextAreaField = ({
    value, onChange, placeholder, maxLength, rows, hint, className, textareaRef,
}: TextAreaFieldProps) => {
    const ownRef = useRef<HTMLTextAreaElement | null>(null)
    const ref = textareaRef ?? ownRef

    useLayoutEffect(() => {
        const textarea = ref.current
        if (!textarea) return

        const { scrollY } = window

        // fit the height to the text: reset the old one, then set text height + borders
        textarea.style.height = "auto"
        textarea.style.height = `${textarea.scrollHeight + textarea.offsetHeight - textarea.clientHeight}px`

        // the reset shortens the page for a moment, which can move the scroll
        window.scrollTo({ top: scrollY, behavior: "instant" })
    }, [ref, value])

    return (
        <div className={classNames("text-area-field", className)}>
            <textarea
                ref={ref}
                className="text-area-field__input"
                rows={rows}
                value={value}
                placeholder={placeholder}
                maxLength={maxLength}
                onChange={(e) => onChange(e.target.value)}
            />
            {hint && <span className="text-area-field__hint">{hint}</span>}
        </div>
    )
}

export default TextAreaField
