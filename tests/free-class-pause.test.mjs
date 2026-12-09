// Run with: node --experimental-strip-types --import ./tests/alias-loader.mjs --test tests/*.test.mjs
// Every "now" below is a simulated instant; nothing here touches the database or sends email.
import { test } from "node:test"
import assert from "node:assert/strict"
import {
  BIWEEKLY_2027_TIMES,
  FREE_CLASS_PAUSE,
  PAUSE_ANNOUNCEMENT,
  RSVP_2027_OPENS,
  findUpcomingSession,
  getSessionByDate,
  getUpcomingSundays,
  isPausedClassDate,
  scheduleSummary,
} from "../lib/free-class.ts"

const PAUSE_START = new Date("2026-11-05T15:00:00Z")
const DEC_13_MIDNIGHT_ET = new Date("2026-12-13T05:00:00Z")
const JAN_27_LAST_MINUTE_ET = new Date("2027-01-28T04:59:00Z")
const JAN_28_MIDNIGHT_ET = new Date("2027-01-28T05:00:00Z")
const PROGRAMS = ["shsat", "digital_sat"]
const CANCELED = ["2026-11-08", "2026-11-22", "2026-12-27", "2027-01-03", "2027-01-10", "2027-01-24"]

test("suspension runs through January 27, 2027 and RSVPs reopen January 28", () => {
  assert.equal(FREE_CLASS_PAUSE.end, "2027-01-27")
  assert.equal(RSVP_2027_OPENS, "2027-01-28")
})

test("canceled dates, including Jan 10 and Jan 24, can never be booked", () => {
  for (const now of [PAUSE_START, DEC_13_MIDNIGHT_ET, new Date("2027-01-09T15:00:00Z"), JAN_28_MIDNIGHT_ET]) {
    for (const date of CANCELED) {
      for (const program of PROGRAMS) assert.equal(findUpcomingSession(date, program, 8, now), undefined, `${date} ${program}`)
    }
  }
})

test("nothing is bookable before 12:00 AM ET on January 28", () => {
  for (const now of [PAUSE_START, DEC_13_MIDNIGHT_ET, JAN_27_LAST_MINUTE_ET]) assert.deepEqual(getUpcomingSundays(8, now), [])
  for (const program of PROGRAMS) {
    assert.equal(findUpcomingSession("2027-01-31", program, 4, JAN_27_LAST_MINUTE_ET), undefined)
    assert.ok(findUpcomingSession("2027-01-31", program, 4, JAN_28_MIDNIGHT_ET))
    assert.ok(findUpcomingSession("2027-02-14", program, 4, JAN_28_MIDNIGHT_ET))
  }
})

test("January 31 carries the approved session times; Feb 7 is not a class date", () => {
  assert.equal(getSessionByDate("2027-01-31", "shsat")?.timeLabel, "6:00–6:45 PM ET")
  assert.equal(getSessionByDate("2027-01-31", "digital_sat")?.timeLabel, "7:00–7:45 PM ET")
  assert.equal(BIWEEKLY_2027_TIMES.shsat.label, "6:00–6:45 PM ET")
  assert.equal(BIWEEKLY_2027_TIMES.digital_sat.label, "7:00–7:45 PM ET")
  for (const program of PROGRAMS) {
    assert.equal(getSessionByDate("2027-02-07", program), undefined)
    assert.equal(findUpcomingSession("2027-02-07", program, 8, JAN_28_MIDNIGHT_ET), undefined)
  }
})

test("each class is a separate session, so each needs its own RSVP", () => {
  const [day] = getUpcomingSundays(1, JAN_28_MIDNIGHT_ET)
  assert.equal(day.isoDate, "2027-01-31")
  assert.deepEqual(day.sessions.map((s) => s.type), ["shsat", "digital_sat"])
})

test("historical registrations still rebuild, and canceled dates are flagged so admin resend is blocked", () => {
  assert.ok(getSessionByDate("2026-11-01", "shsat"))
  assert.equal(isPausedClassDate("2026-11-01"), false)
  for (const date of ["2026-11-08", "2026-11-22", "2027-01-10", "2027-01-24"]) {
    assert.ok(PROGRAMS.some((program) => getSessionByDate(date, program)), `${date} still rebuilds`)
    assert.equal(isPausedClassDate(date), true, date)
  }
  assert.equal(getSessionByDate("2027-01-10", "shsat")?.timeLabel, "6:00–6:45 PM ET")
  assert.equal(isPausedClassDate("2027-01-31"), false)
})

test("site summary shows the approved announcement until January 28 ET", () => {
  assert.equal(
    PAUSE_ANNOUNCEMENT,
    "Free Sunday SHSAT and Digital SAT classes are temporarily paused during our Hunter Final Intensive and January Mock Exam Academy. Classes resume Sunday, January 31, 2027.",
  )
  assert.equal(scheduleSummary(PAUSE_START).paused, true)
  assert.equal(scheduleSummary(new Date("2026-12-08T15:00:00Z")).paused, true)
  assert.equal(scheduleSummary(JAN_27_LAST_MINUTE_ET).paused, true)
  assert.equal(scheduleSummary(JAN_28_MIDNIGHT_ET).paused, false)
})
