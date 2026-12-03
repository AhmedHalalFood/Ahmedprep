export const SAT_MATH_PATH = "/resources/digital-sat-math-practice"
export const SAT_MATH_CHALLENGE_PATH = `${SAT_MATH_PATH}#weekly-challenge`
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

type QuestionContent = {
  id: string
  section: Section
  difficulty: "Hard"
  topic: string
  passage?: QuizText
  prompt: QuizText
  explanation: readonly QuizText[]
  strategy: QuizText
}

export type DigitalSATQuestion = QuestionContent & {
  format?: "choice"
  choices: Four<QuizText>
  correctIndex: 0 | 1 | 2 | 3
  distractorAnalysis: Readonly<Partial<Record<0 | 1 | 2 | 3, QuizText>>>
}

export const SAT_MATH_DOMAINS = [
  "Algebra", "Advanced Math", "Problem-Solving and Data Analysis", "Geometry and Trigonometry",
] as const

type MathContent = {
  section: "Math"
  domain: (typeof SAT_MATH_DOMAINS)[number]
  trap: QuizText
  mnemonic: QuizText
  desmos: { input: readonly string[]; result: QuizText }
}
type StudentResponse = QuestionContent & {
  format: "response"
  accepted: readonly [string, ...string[]]
  answer: QuizText
}
export type SATMathQuestion = (DigitalSATQuestion | StudentResponse) & MathContent

export type SATMathEdition = {
  kind: "math"
  date: string
  approval: { reviewer: string } | null
  questions: readonly SATMathQuestion[]
}

export type DigitalSATEdition = SATMathEdition | {
  kind?: "mixed"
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
  if (!validDate(edition.date) || questions.length !== 10
    || new Set(questions.map(({ id }) => id)).size !== 10) return false

  if (edition.kind === "math") {
    if (!edition.approval?.reviewer.trim()
      || new Date(edition.date + "T00:00:00Z").getUTCDay() !== 1
      || !SAT_MATH_DOMAINS.every((domain) => edition.questions.some((question) => question.domain === domain))
      || !edition.questions.every((question) =>
        question.section === "Math" && SAT_MATH_DOMAINS.includes(question.domain) && hasText(question.trap)
        && hasText(question.mnemonic) && !!question.desmos?.input.length
        && question.desmos.input.every((line) => line.trim()) && hasText(question.desmos.result))
      || !edition.questions.some((question) => question.format === "response")
      || !edition.questions.some((question) => question.format !== "response")) return false
  } else if (edition.reviewed !== true
    || !DIGITAL_SAT_SECTIONS.every((section) => questions.filter((question) => question.section === section).length === 5)) {
    return false
  }

  return questions.every((question) => {
    if (!question.id.trim() || !question.topic.trim() || question.difficulty !== "Hard"
      || !hasText(question.prompt) || !question.explanation.length
      || !question.explanation.every(hasText) || !hasText(question.strategy)) return false
    if (question.format === "response") {
      return edition.kind === "math" && question.accepted.length > 0
        && question.accepted.every((answer) => parseResponse(answer) !== null) && hasText(question.answer)
    }
    return question.choices.length === 4 && question.choices.every(hasText)
      && new Set(question.choices.map((choice) => JSON.stringify(choice))).size === 4
      && Number.isInteger(question.correctIndex) && question.correctIndex >= 0 && question.correctIndex < 4
      && question.choices.every((_, index) => index === question.correctIndex
        || hasText(question.distractorAnalysis[index as 0 | 1 | 2 | 3]))
  })
}

export function getPublishedDigitalSATEditionList(editions: readonly DigitalSATEdition[], now = new Date()) {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/New_York" }).format(now)
  const seen = new Set<string>()
  const duplicates = new Set<string>()
  for (const edition of editions) {
    const key = `${edition.kind ?? "mixed"}:${edition.date}`
    if (seen.has(key)) duplicates.add(key)
    seen.add(key)
  }
  return editions.filter((edition) => edition.date <= today && !duplicates.has(`${edition.kind ?? "mixed"}:${edition.date}`) && isReadyEdition(edition))
    .sort((left, right) => right.date.localeCompare(left.date))
}

export function formatDigitalSATEditionDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"))
}

export type DigitalSATAnswers = Readonly<Record<string, number | string | undefined>>

function parseResponse(value: string): [bigint, bigint] | null {
  const text = value.trim().replaceAll("−", "-")
  if (text.length > 40) return null
  const fraction = text.match(/^([+-]?\d+)\s*\/\s*(\d+)$/)
  if (fraction) {
    const denominator = BigInt(fraction[2])
    return denominator === BigInt(0) ? null : [BigInt(fraction[1]), denominator]
  }
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null
  const decimals = text.split(".")[1]?.length ?? 0
  return [BigInt(text.replace(".", "")), BigInt("1" + "0".repeat(decimals))]
}

type Question = DigitalSATEdition["questions"][number]

function hasAnswer(question: Question, answer: DigitalSATAnswers[string]) {
  if (question.format === "response") return typeof answer === "string" && parseResponse(answer) !== null
  return typeof answer === "number" && Number.isInteger(answer) && answer >= 0 && answer < question.choices.length
}

export function isDigitalSATAnswerCorrect(question: Question, answer: DigitalSATAnswers[string]) {
  if (question.format !== "response") return answer === question.correctIndex
  const actual = typeof answer === "string" ? parseResponse(answer) : null
  if (!actual) return false
  return question.accepted.some((candidate) => {
    const expected = parseResponse(candidate)
    return expected !== null && actual[0] * expected[1] === expected[0] * actual[1]
  })
}

export function scoreDigitalSATAttempt(edition: DigitalSATEdition, answers: DigitalSATAnswers) {
  const answered = edition.questions.filter((question) => hasAnswer(question, answers[question.id])).length
  if (answered !== edition.questions.length || answered === 0) return { answered, score: null }

  const correct = edition.questions.filter((question) => isDigitalSATAnswerCorrect(question, answers[question.id]))
  const mathOnly = edition.kind === "math"
  return {
    answered,
    score: {
      correct: correct.length,
      percentage: Math.round(100 * correct.length / answered),
      sections: (mathOnly ? SAT_MATH_DOMAINS : DIGITAL_SAT_SECTIONS).map((section) => ({
        section,
        correct: correct.filter((question) => (mathOnly && "domain" in question ? question.domain : question.section) === section).length,
        total: edition.questions.filter((question) => (mathOnly && "domain" in question ? question.domain : question.section) === section).length,
      })),
    },
  }
}

export function digitalSATSecondsRemaining(deadline: number, now: number) {
  return Math.max(0, Math.ceil((deadline - now) / 1000))
}
