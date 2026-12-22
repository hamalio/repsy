import classNames from "classnames"
import "./SegmentedControl.scss"

interface SegmentedOption<T extends string> {
    value: T
    label: string
    disabled?: boolean
}

interface SegmentedControlProps<T extends string> {
    label?: string
    options: SegmentedOption<T>[]
    value: T
    onChange: (value: T) => void
    hint?: string
    className?: string
}

const SegmentedControl = <T extends string>({
    label, options, value, onChange, hint, className,
}: SegmentedControlProps<T>) => {
    return (
        <div className={classNames("segmented-control", className)}>
            {label && <span className="segmented-control__label">{label}</span>}
            <div className="segmented-control__options">
                {options.map((option) => (
                    <button
                        key={option.value}
                        type="button"
                        className={classNames("segmented-control__option", {
                            "segmented-control__option--active": option.value === value,
                        })}
                        disabled={option.disabled}
                        onClick={() => onChange(option.value)}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
            {hint && <span className="segmented-control__hint">{hint}</span>}
        </div>
    )
}

export default SegmentedControl
