import classNames from "classnames"
import { Topic } from "@/types/topics"
import "./TopicMark.scss"

interface TopicMarkProps {
    topic: Topic
    className?: string
}

/**
 * The topic's own logo: "-s" with the dash dimmed, so the grammar part stands out.
 */
const TopicMark = ({ topic, className }: TopicMarkProps) => {
    return (
        <span className={classNames("topic-mark", className)}>
            {topic.mark.split(/([-/])/).filter(Boolean).map((part, i) => (
                <span key={i} className={classNames({ "topic-mark__joint": part === "-" || part === "/" })}>
                    {part}
                </span>
            ))}
        </span>
    )
}

export default TopicMark
