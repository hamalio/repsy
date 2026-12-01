export type TopicProgress = {
  ease_factor: number
  interval_days: number
  repetitions: number
  next_review_at: string | null
  last_review_at: string | null
}

export type Topic = {
  id: number
  slug: string
  title: string
  position: number
  progress: TopicProgress | null // null = the user has not started the topic
}

export type QuestionKind = "choice" | "input"

export type AdminTopic = {
  topic_id: number
  slug: string
  position: number
  mark: string
  test_kind: QuestionKind
  title: string | null // null = no title in the admin's language
}

export type TopicCreate = {
  slug: string
  mark: string
  test_kind: QuestionKind
  titles: Record<string, string> // language code -> title
}

export type TopicStatus =
  | { kind: "new" }
  | { kind: "due", overdueDays: number }
  | { kind: "scheduled", inDays: number }
