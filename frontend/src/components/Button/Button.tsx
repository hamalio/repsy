import classNames from "classnames"
import { ReactNode } from "react"
import "./Button.scss"

interface ButtonProps {
    children: ReactNode
    variant?: "primary" | "accent" | "link"
    disabled?: boolean
    onClick?: () => void
}

const Button = ({ children, variant = "primary", disabled, onClick }: ButtonProps) => {
    return (
        <button
            type="button"
            className={classNames("button", `button--${variant}`)}
            disabled={disabled}
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default Button
