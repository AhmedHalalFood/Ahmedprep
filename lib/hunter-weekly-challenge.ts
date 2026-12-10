export const HUNTER_CHALLENGE_PATH = "/weekly-practice/hunter"
export const HUNTER_CHALLENGE_MINUTES = 20
export const HUNTER_LAUNCH_DATE = "2026-12-14"
export const HUNTER_SECTIONS = ["Reading", "Math"] as const
export type HunterTrapezoid = { kind: "trapezoid"; bottom: number; top: number; height: number }
export type HunterQuestion = {
  id: string
  section: typeof HUNTER_SECTIONS[number]
  difficulty: "Moderate–advanced" | "Hard" | "Very hard"
  topic: string
  prompt: string
  choices: readonly [string, string, string, string, string]
  correctIndex: number
  explanation: string
  analysis: readonly [string, string, string, string, string]
  strategy: string
  diagram?: "square" | HunterTrapezoid
}
export type HunterEdition = {
  date: string
  approval: { reviewer: string } | null
  passageTitle: string
  passage: readonly string[]
  questions: readonly HunterQuestion[]
}
export function isReadyHunterEdition(e: HunterEdition) {
  const d = new Date(e.date + "T00:00:00Z")
  return /^\d{4}-\d{2}-\d{2}$/.test(e.date) && Number.isFinite(d.getTime())
    && d.toISOString().slice(0,10) === e.date && d.getUTCDay() === 1
    && !!e.approval?.reviewer.trim() && !!e.passageTitle.trim() && e.passage.length > 0
    && e.passage.every(p => !!p.trim()) && e.questions.length === 10
    && new Set(e.questions.map(q => q.id)).size === 10
    && HUNTER_SECTIONS.every(s => e.questions.filter(q => q.section === s).length === 5)
    && e.questions.every(q => !!q.id.trim() && !!q.topic.trim() && !!q.prompt.trim()
      && ["Moderate–advanced","Hard","Very hard"].includes(q.difficulty)
      && q.choices.length === 5 && q.choices.every(c => !!c.trim()) && new Set(q.choices).size === 5
      && Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 5
      && !!q.explanation.trim() && q.analysis.length === 5 && q.analysis.every(a => !!a.trim())
      && !!q.strategy.trim()
      && (q.diagram === undefined || q.diagram === "square" || (q.diagram.kind === "trapezoid"
        && [q.diagram.bottom,q.diagram.top,q.diagram.height].every(v => Number.isFinite(v) && v > 0)
        && q.diagram.bottom > q.diagram.top)))
}
export function publishedHunterEditions(editions: readonly HunterEdition[], now = new Date()) {
  const today = new Intl.DateTimeFormat("sv-SE", {timeZone:"America/New_York"}).format(now)
  return editions.filter(e => e.date <= today && isReadyHunterEdition(e)
    && editions.filter(other => other.date === e.date).length === 1)
    .sort((a,b) => b.date.localeCompare(a.date))
}
export function formatHunterDate(date: string) {
  return new Intl.DateTimeFormat("en-US",{dateStyle:"long",timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"))
}
export function scoreHunterAttempt(e: HunterEdition, answers: Readonly<Record<string,number|undefined>>) {
  const answered=e.questions.filter(q => Number.isInteger(answers[q.id]) && answers[q.id]! >= 0 && answers[q.id]! < 5).length
  if(answered !== 10) return {answered,score:null}
  const correct=e.questions.filter(q=>answers[q.id]===q.correctIndex)
  return {answered,score:{correct:correct.length,percentage:correct.length*10,sections:HUNTER_SECTIONS.map(section=>({section,correct:correct.filter(q=>q.section===section).length,total:5}))}}
}
