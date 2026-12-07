// Shared by the diagnostic form and its API route so both agree on what "today" means.
// AhmedPrep is in Astoria, so the calendar day is taken in New York time.
const BUSINESS_TIME_ZONE = "America/New_York"

/** Today's date as YYYY-MM-DD in New York time. */
export function todayInBusinessTimeZone(now: Date = new Date()) {
  return now.toLocaleDateString("en-CA", { timeZone: BUSINESS_TIME_ZONE })
}

/** True only for a real calendar date (no Feb 30, no month 13) written as YYYY-MM-DD. */
export function isRealCalendarDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return false
  const [year, month, day] = match.slice(1).map(Number)
  const parsed = new Date(Date.UTC(year, month - 1, day))
  return parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day
}

/** A preferred date must be a real calendar date that is today or later in New York time. */
export function isValidPreferredDate(value: string, now: Date = new Date()) {
  return isRealCalendarDate(value) && value >= todayInBusinessTimeZone(now)
}
