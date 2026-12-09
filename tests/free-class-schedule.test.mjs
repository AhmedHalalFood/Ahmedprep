// Run with: node --experimental-strip-types --import ./tests/alias-loader.mjs --test tests/*.test.mjs
import { test } from "node:test"
import assert from "node:assert/strict"
import {
  BIWEEKLY_2027_TIMES,
  SCHEDULE_2027_FIRST_SUNDAY,
  getSessionByDate,
  getUpcomingSundays,
  scheduleForDate,
  scheduleSummary,
} from "../lib/free-class.ts"

test("2026 weekly schedule runs through Dec 27, 2026", () => {
  assert.equal(scheduleForDate("2026-12-27"), "weekly_2026")
  assert.equal(getSessionByDate("2026-12-27", "shsat")?.timeLabel ?? getSessionByDate("2026-12-27", "digital_sat")?.timeLabel, "4:00–5:00 PM ET")
})

test("2027 schedule resumes January 31 and runs every other Sunday", () => {
  assert.equal(SCHEDULE_2027_FIRST_SUNDAY, "2027-01-31")
  for (const d of ["2027-01-31", "2027-02-14", "2027-02-28", "2027-03-14", "2027-06-20"]) assert.equal(scheduleForDate(d), "biweekly_2027", d)
  for (const d of ["2027-01-03", "2027-01-17", "2027-02-07", "2027-02-21", "2027-07-11"]) {
    assert.equal(scheduleForDate(d), null, d)
    assert.equal(getSessionByDate(d, "shsat"), undefined)
  }
})

test("2027 session times: SHSAT 6:00–6:45 PM ET, Digital SAT 7:00–7:45 PM ET", () => {
  assert.deepEqual([BIWEEKLY_2027_TIMES.shsat.start, BIWEEKLY_2027_TIMES.shsat.end], [18 * 60, 18 * 60 + 45])
  assert.deepEqual([BIWEEKLY_2027_TIMES.digital_sat.start, BIWEEKLY_2027_TIMES.digital_sat.end], [19 * 60, 19 * 60 + 45])
})

test("nothing is listed in late December 2026; from Jan 28 the list starts Jan 31, Feb 14", () => {
  assert.deepEqual(getUpcomingSundays(2, new Date("2026-12-26T15:00:00Z")), [])
  const days = getUpcomingSundays(2, new Date("2027-01-28T05:00:00Z"))
  assert.deepEqual(days.map((d) => d.isoDate), ["2027-01-31", "2027-02-14"])
})

test("after RSVPs open, the summary describes the every-other-Sunday 2027 schedule", () => {
  const summary = scheduleSummary(new Date("2027-01-28T15:00:00Z"))
  assert.equal(summary.paused, false)
  assert.equal(summary.cadence, "Every other Sunday through June 20, 2027")
})

test("historical 2026 registrations still rebuild their original session", () => {
  const s = getSessionByDate("2026-11-01", "shsat")
  assert.ok(s)
  assert.equal(s.schedule, "weekly_2026")
})
