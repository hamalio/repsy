import classNames from "classnames"
import Markdown from "react-markdown"
import "./TheoryContent.scss"

interface TheoryContentProps {
    markdown: string
    className?: string
}

const TheoryContent = ({ markdown, className }: TheoryContentProps) => {
    return (
        <div className={classNames("theory-content", className)}>
            <Markdown>{markdown}</Markdown>
        </div>
    )
}

export default TheoryContent
