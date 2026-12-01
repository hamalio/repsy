import classNames from "classnames"
import "./TextField.scss"

interface TextFieldProps {
    label: string
    value: string
    onChange: (value: string) => void
    placeholder?: string
    maxLength?: number
    hint?: string
    className?: string
}

const TextField = ({ label, value, onChange, placeholder, maxLength, hint, className }: TextFieldProps) => {
    return (
        <label className={classNames("text-field", className)}>
            <span className="text-field__label">{label}</span>
            <input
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
