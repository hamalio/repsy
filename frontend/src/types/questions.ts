import { QuestionKind } from "@/types/topics"

export type QuestionPurpose = "practice" | "test"

export type AdminQuestion = {
  question_id: number
  template: string // sentence with [[n]] in place of blanks
  explanation: string
  answer: string // correct option of a choice question
}

export type PracticeQuestion = {
  template: string
  options: string[]
  answer: string
  explanation: string
}

export type QuestionCount = {
  purpose: QuestionPurpose
  kind: QuestionKind
  count: number
}

export type AdminOption = {
  option_id: number
  content: string
}

type QuestionBase = {
  purpose: QuestionPurpose
  template: string
  explanation: string
}

// either an option of the topic's default set, or a new set for this question
export type ChoiceQuestionCreate =
  | QuestionBase & { correct_option_id: number }
  | QuestionBase & { options: string[], correct_index: number }
