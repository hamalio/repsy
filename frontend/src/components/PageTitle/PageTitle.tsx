import classNames from "classnames"
import { ReactNode } from "react"
import "./PageTitle.scss"

interface PageTitleProps {
    children: ReactNode
    size?: number // font size in px
    className?: string
}

/**
 * Main heading of a page. Margins come from the parent through className.
 */
const PageTitle = ({ children, size = 26, className }: PageTitleProps) => {
    return (
        <h1 className={classNames("page-title", className)} style={{ fontSize: size }}>
            {children}
        </h1>
    )
}

export default PageTitle
