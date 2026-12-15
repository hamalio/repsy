import classNames from "classnames"
import { Ref } from "react"
import "./TextField.scss"

interface TextFieldProps {
    label?: string
    value: string
    onChange: (value: string) => void
    placeholder?: string
    maxLength?: number
    hint?: string
    className?: string
    // access to the input itself, e.g. to read the cursor position
    inputRef?: Ref<HTMLInputElement>
}

const TextField = ({ label, value, onChange, placeholder, maxLength, hint, className, inputRef }: TextFieldProps) => {
    return (
        <label className={classNames("text-field", className)}>
            {label && <span className="text-field__label">{label}</span>}
            <input
                ref={inputRef}
                className="text-field__input"
                value={value}
                placeholder={placeholder}
                maxLength={maxLength}
                onChange={(e) => onChange(e.target.value)}
            />
            {hint && <span className="text-field__hint">{hint}</span>}
        </label>
    )
}

export default TextField
