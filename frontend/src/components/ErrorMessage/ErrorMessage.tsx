import classNames from "classnames"
import { useTranslation } from "react-i18next"
import Button from "@/components/Button/Button"
import "./ErrorMessage.scss"

interface ErrorMessageProps {
    title: string
    onRetry: () => void
    className?: string
}

const ErrorMessage = ({ title, onRetry, className }: ErrorMessageProps) => {
    const { t } = useTranslation()

    return (
        <div className={classNames("error-message", className)}>
            <h2 className="error-message__title">{title}</h2>
            <p className="error-message__text">{t("common.errorMessage.text")}</p>
            <Button variant="accent" onClick={onRetry}>{t("common.errorMessage.retry")}</Button>
        </div>
    )
}

export default ErrorMessage
