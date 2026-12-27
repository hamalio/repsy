import classNames from "classnames"
import { PracticeQuestion } from "@/types/questions"
import "./ChoiceQuestion.scss"

interface ChoiceQuestionProps {
    question: PracticeQuestion
    picked: number | null
    correctOptionId: number | null
    onPick: (optionId: number) => void
}


const ChoiceQuestion = ({ question, picked, correctOptionId, onPick }: ChoiceQuestionProps) => {
    const [before, after] = question.template.split("[[1]]")
    const answer = question.options.find((option) => option.option_id === correctOptionId)
    const isWrong = correctOptionId !== null && picked !== correctOptionId

    return (
        <div>
            <p className="choice-question__sentence">
                {before}
                <span className={classNames("choice-question__gap", { "choice-question__gap--answer": answer })}>
                    {answer ? answer.content : "\u00a0"}
                </span>
                {after}
            </p>

            <div className="choice-question__options">
                {question.options.map((option) => (
                    <button
                        key={option.option_id}
                        type="button"
                        className={classNames("choice-question__option", {
                            "choice-question__option--picked": option.option_id === picked,
                            "choice-question__option--answer": option.option_id === correctOptionId,
                            "choice-question__option--wrong": isWrong && option.option_id === picked,
                        })}
                        disabled={picked !== null}
                        onClick={() => onPick(option.option_id)}
                    >
                        {option.content}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default ChoiceQuestion
