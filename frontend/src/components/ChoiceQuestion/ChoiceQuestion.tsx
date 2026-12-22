import classNames from "classnames"
import { PracticeQuestion } from "@/types/questions"
import "./ChoiceQuestion.scss"

interface ChoiceQuestionProps {
    question: PracticeQuestion
    picked: string | null
    onPick: (option: string) => void
}


const ChoiceQuestion = ({ question, picked, onPick }: ChoiceQuestionProps) => {
    const [before, after] = question.template.split("[[1]]")
    const isLocked = picked !== null
    const isWrong = isLocked && picked !== question.answer

    return (
        <div>
            <p className="choice-question__sentence">
                {before}
                <span className={classNames("choice-question__gap", { "choice-question__gap--answer": isLocked })}>
                    {isLocked ? question.answer : "\u00a0"}
                </span>
                {after}
            </p>

            <div className="choice-question__options">
                {question.options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        className={classNames("choice-question__option", {
                            "choice-question__option--answer": isLocked && option === question.answer,
                            "choice-question__option--wrong": isWrong && option === picked,
                        })}
                        disabled={isLocked}
                        onClick={() => onPick(option)}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default ChoiceQuestion
