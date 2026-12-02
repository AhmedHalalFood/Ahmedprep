import { pilotQuestions, type SatQuestion } from "./weekly-sat-math"
import { additionalWeeks } from "./weekly-sat-math-bank"

export const WEEKLY_SAT_START = "2026-12-07"
const DAY = 86_400_000
// Add a week number only after documented academic approval of its exact content.
const academicallyApprovedWeeks: ReadonlySet<number> = new Set<number>()
const bank = [{ week: 1, questions: pilotQuestions }, ...additionalWeeks]
export type SatWeek = { week: number; questions: SatQuestion[]; releaseDate: string; academicallyApproved: boolean }
export const weeklySatSets: SatWeek[] = bank.map(set => ({
  ...set,
  academicallyApproved: academicallyApprovedWeeks.has(set.week),
  releaseDate: new Date(Date.parse(WEEKLY_SAT_START + "T00:00:00Z") + (set.week - 1) * 7 * DAY).toISOString().slice(0, 10),
}))
export function nyDate(now: Date): string {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now)
  const get = (type: string) => parts.find(part => part.type === type)?.value
  return get("year") + "-" + get("month") + "-" + get("day")
}
export function releasedSatWeeks(now: Date): SatWeek[] {
  const today = nyDate(now)
  return weeklySatSets.filter(set => set.academicallyApproved && set.releaseDate <= today)
}
export function currentSatWeek(now: Date): SatWeek | undefined {
  return releasedSatWeeks(now).at(-1)
}
export function nextSatWeek(now: Date): SatWeek | undefined {
  return weeklySatSets.find(set => set.academicallyApproved && set.releaseDate > nyDate(now))
}
