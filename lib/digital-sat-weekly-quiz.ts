export const DIGITAL_SAT_QUIZ_PATH = "/weekly-practice/digital-sat/quiz"
export const DIGITAL_SAT_QUIZ_MINUTES = 18
export const DIGITAL_SAT_SECTIONS = ["Reading & Writing", "Math"] as const
export const DIGITAL_SAT_CHOICE_LETTERS = ["A", "B", "C", "D"] as const

type Section = (typeof DIGITAL_SAT_SECTIONS)[number]
export type MathNode = {
  tag: "mrow" | "mi" | "mn" | "mo" | "mtext" | "mfrac" | "msup" | "msub" | "msqrt" | "mroot"
  children: readonly (string | MathNode)[]
}
export type QuizText = string | readonly (string | { math: MathNode })[]
type Four<T> = readonly [T, T, T, T]

export type DigitalSATQuestion = {
  id: string
  section: Section
  difficulty: "Hard"
  topic: string
  passage?: QuizText
  prompt: QuizText
  choices: Four<QuizText>
  correctIndex: 0 | 1 | 2 | 3
  explanation: readonly QuizText[]
  distractorAnalysis: Readonly<Partial<Record<0 | 1 | 2 | 3, QuizText>>>
  strategy: QuizText
}

export type DigitalSATEdition = {
  date: string
  reviewed: boolean
  questions: readonly DigitalSATQuestion[]
}

function hasText(text: QuizText | undefined): boolean {
  return typeof text === "string" ? text.trim().length > 0 : !!text?.some((part) => typeof part !== "string" || part.trim())
}

function validDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  const parsed = new Date(date + "T00:00:00Z")
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date
}

export function isReadyEdition(edition: DigitalSATEdition) {
  const { questions } = edition
  return edition.reviewed === true
    && validDate(edition.date)
    && questions.length === 10
    && new Set(questions.map((question) => question.id)).size === 10
    && DIGITAL_SAT_SECTIONS.every((section) => questions.filter((question) => question.section === section).length === 5)
    && questions.every((question) =>
      question.id.trim() && question.topic.trim() && question.difficulty === "Hard"
      && hasText(question.prompt) && question.choices.length === 4 && question.choices.every(hasText)
      && new Set(question.choices.map((choice) => JSON.stringify(choice))).size === 4
      && Number.isInteger(question.correctIndex) && question.correctIndex >= 0 && question.correctIndex < 4
      && question.explanation.length > 0 && question.explanation.every(hasText) && hasText(question.strategy)
      && question.choices.every((_, index) => index === question.correctIndex
        || hasText(question.distractorAnalysis[index as 0 | 1 | 2 | 3]))
    )
}

export function getPublishedDigitalSATEditionList(editions: readonly DigitalSATEdition[], now = new Date()) {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/New_York" }).format(now)
  const seen = new Set<string>()
  const duplicates = new Set<string>()
  for (const edition of editions) {
    if (seen.has(edition.date)) duplicates.add(edition.date)
    seen.add(edition.date)
  }
  return editions.filter((edition) => edition.date <= today && !duplicates.has(edition.date) && isReadyEdition(edition))
    .sort((left, right) => right.date.localeCompare(left.date))
}

export function formatDigitalSATEditionDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"))
}

export type DigitalSATAnswers = Readonly<Record<string, number | undefined>>

export function scoreDigitalSATAttempt(edition: DigitalSATEdition, answers: DigitalSATAnswers) {
  const answered = edition.questions.filter(({ id, choices }) => {
    const index = answers[id]
    return index !== undefined && Number.isInteger(index) && index >= 0 && index < choices.length
  }).length
  if (answered !== edition.questions.length || answered === 0) return { answered, score: null }

  const correct = edition.questions.filter(({ id, correctIndex }) => answers[id] === correctIndex)
  return {
    answered,
    score: {
      correct: correct.length,
      percentage: Math.round(100 * correct.length / answered),
      sections: DIGITAL_SAT_SECTIONS.map((section) => ({
        section,
        correct: correct.filter((question) => question.section === section).length,
        total: edition.questions.filter((question) => question.section === section).length,
      })),
    },
  }
}

export function digitalSATSecondsRemaining(deadline: number, now: number) {
  return Math.max(0, Math.ceil((deadline - now) / 1000))
}
