// Run with: node --experimental-strip-types --import ./tests/alias-loader.mjs --test tests/diagnostic-date-and-transport.test.mjs
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { isRealCalendarDate, isValidPreferredDate, todayInBusinessTimeZone } from "../lib/preferred-date.ts"
import { buildDiagnosticConfirmation } from "../lib/diagnostic-confirmation.ts"
import { TRANSPORT_EXCEPTION, deliverLead, sendAdminAlert, sendConfirmationEmail } from "../lib/lead-delivery.ts"
import { setEmailTransportForTests } from "../lib/email-sender.ts"

test("impossible calendar dates are rejected", () => {
  for (const value of ["2026-02-31", "2026-02-29", "2026-04-31", "2026-13-01", "2026-00-10", "2026-12-00", "2026-12-32", "2026-1-05", "12/20/2026", ""]) {
    assert.equal(isRealCalendarDate(value), false, value)
  }
  for (const value of ["2026-12-20", "2028-02-29", "2027-01-31"]) assert.equal(isRealCalendarDate(value), true, value)
})

test("past dates are rejected using the New York calendar day", () => {
  // 04:30 UTC on Dec 7 is still Dec 6 in New York.
  const lateEveningInNewYork = new Date("2026-12-07T04:30:00Z")
  assert.equal(todayInBusinessTimeZone(lateEveningInNewYork), "2026-12-06")
  assert.equal(isValidPreferredDate("2026-12-06", lateEveningInNewYork), true)
  assert.equal(isValidPreferredDate("2026-12-07", lateEveningInNewYork), true)
  assert.equal(isValidPreferredDate("2026-12-05", lateEveningInNewYork), false)
  assert.equal(isValidPreferredDate("2025-12-20", lateEveningInNewYork), false)
  assert.equal(isValidPreferredDate("2027-02-30", lateEveningInNewYork), false)
})

test("the diagnostic route and form both use the shared date rules", () => {
  const route = readFileSync(new URL("../app/api/diagnostic/route.ts", import.meta.url), "utf8")
  assert.match(route, /isValidPreferredDate\(data\.preferredDate\)/)
  assert.doesNotMatch(route, /Date\.parse/)
  const form = readFileSync(new URL("../components/diagnostic-form.tsx", import.meta.url), "utf8")
  assert.match(form, /isRealCalendarDate\(d\.preferredDate\)/)
  assert.match(form, /todayInBusinessTimeZone\(\)/)
})

const sample = { parentName: "Sample Parent", parentEmail: "parent@example.com", studentName: "Sample Student", program: "SHSAT", preferredDate: "2026-12-20" }

async function withFakeTransport(behaviour, run) {
  const keys = ["VERCEL_ENV", "RESEND_API_KEY", "RESEND_EMAIL_DOMAIN"]
  const saved = Object.fromEntries(keys.map((k) => [k, process.env[k]]))
  const sends = []
  process.env.VERCEL_ENV = "production"
  process.env.RESEND_API_KEY = "re_fake_test_key"
  process.env.RESEND_EMAIL_DOMAIN = "ahmedprep.com"
  setEmailTransportForTests(() => ({
    send: async (payload, options) => {
      sends.push({ payload, options })
      return behaviour(sends.length, payload)
    },
  }))
  try {
    return await run(sends)
  } finally {
    setEmailTransportForTests(null)
    for (const k of keys) {
      if (saved[k] === undefined) delete process.env[k]
      else process.env[k] = saved[k]
    }
  }
}

const diagnosticLead = (events, persisted = { label: "lead_submissions #42" }) => ({
  scope: "diagnostic",
  fromLocalPart: "diagnostics",
  heading: "New AhmedPrep Diagnostic Request",
  subject: "New AhmedPrep Diagnostic Request",
  replyTo: sample.parentEmail,
  rows: [["Parent", sample.parentName]],
  confirmation: buildDiagnosticConfirmation(sample),
  persisted,
  onDelivery: async (event) => void events.push(event),
})

test("a thrown admin send keeps the saved request and records the failure", async () => {
  await withFakeTransport(
    () => {
      throw new Error("socket hang up")
    },
    async (sends) => {
      const events = []
      const res = await deliverLead(diagnosticLead(events))
      const body = await res.json()
      assert.equal(res.status, 200)
      assert.deepEqual(body, { success: true, duplicate: false, saved: true, notified: false, confirmation: "failed" })
      assert.deepEqual(events[0], { stage: "admin", ok: false, error: TRANSPORT_EXCEPTION })
      assert.equal(events[1].stage, "confirmation")
      assert.equal(events[1].status, "failed")
      assert.match(events[1].error, /transport_exception/)
      // The notification, then the "saved but not notified" alert; the parent confirmation is never attempted.
      assert.equal(sends.length, 2)
      assert.match(sends[1].payload.subject, /ACTION NEEDED/)
      assert.ok(sends.every((s) => !s.payload.to.includes(sample.parentEmail)))
    },
  )
})

test("a thrown confirmation send is recorded as failed and AhmedPrep is alerted", async () => {
  await withFakeTransport(
    (n) => {
      if (n === 2) throw new TypeError("fetch failed")
      return { data: { id: `fake_${n}` }, error: null }
    },
    async (sends) => {
      const events = []
      const res = await deliverLead(diagnosticLead(events))
      const body = await res.json()
      assert.equal(body.success, true)
      assert.equal(body.confirmation, "failed")
      assert.deepEqual(events[0], { stage: "admin", ok: true })
      assert.deepEqual(events[1], { stage: "confirmation", status: "failed", error: "confirmation: transport_exception" })
      assert.equal(sends.length, 3)
      assert.match(sends[2].payload.subject, /ACTION NEEDED: confirmation email not delivered/)
      assert.match(sends[2].payload.text, /transport_exception/)
    },
  )
})

test("a thrown failure alert does not break the response", async () => {
  await withFakeTransport(
    (n) => {
      if (n === 1) return { data: { id: "fake_1" }, error: null }
      throw new Error("network down")
    },
    async (sends) => {
      const events = []
      const res = await deliverLead(diagnosticLead(events))
      assert.equal((await res.json()).confirmation, "failed")
      assert.equal(sends.length, 3)
      assert.equal(events.at(-1).status, "failed")
    },
  )
})

test("an unsaved lead returns a delivery error instead of an unhandled exception", async () => {
  await withFakeTransport(
    () => {
      throw new Error("boom")
    },
    async () => {
      const events = []
      const res = await deliverLead(diagnosticLead(events, null))
      assert.equal(res.status, 502)
      assert.deepEqual(events, [{ stage: "admin", ok: false, error: TRANSPORT_EXCEPTION }])
    },
  )
})

test("standalone alert and admin confirmation resend report a thrown send as a failure", async () => {
  await withFakeTransport(
    () => {
      throw new Error("boom")
    },
    async () => {
      const alerted = await sendAdminAlert({ scope: "diagnostic", fromLocalPart: "diagnostics", subject: "s", text: "t", replyTo: sample.parentEmail, idempotencyKey: "k" })
      assert.equal(alerted, false)
      const resent = await sendConfirmationEmail(buildDiagnosticConfirmation(sample), "diagnostics", "k2")
      assert.deepEqual(resent, { ok: false, error: TRANSPORT_EXCEPTION })
    },
  )
})
