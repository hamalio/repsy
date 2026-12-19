import { QuestionPurpose } from "@/types/questions"
import { QuestionKind } from "@/types/topics"

export const QUESTION_PURPOSES: QuestionPurpose[] = ["practice", "test"]
export const QUESTION_KINDS: QuestionKind[] = ["choice", "input"]

export const isQuestionPurpose = (value: string | undefined): value is QuestionPurpose =>
  QUESTION_PURPOSES.includes(value as QuestionPurpose)
