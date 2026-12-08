// Run with: node --experimental-strip-types --import ./tests/alias-loader.mjs --test tests/hunter-inquiry.test.mjs
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { execFileSync } from "node:child_process"
import { fileURLToPath } from "node:url"
import {
  HUNTER_PROGRAM,
  HUNTER_SOURCE,
  buildHunterConfirmation,
  hunterAdminRows,
  isHunterEnrollmentOpen,
  validateHunterInquiry,
} from "../lib/hunter-inquiry.ts"
import { PROGRAMS, deliverLead, screenSubmission } from "../lib/lead-delivery.ts"
import { buildDiagnosticConfirmation } from "../lib/diagnostic-confirmation.ts"
import { setEmailTransportForTests, TEST_INBOX } from "../lib/email-sender.ts"

const valid = {
  studentName: "Sample Student",
  studentGrade: "Grade 6",
  parentName: "Sample Parent",
  parentEmail: "parent@example.com",
  parentPhone: "(347) 555-0100",
  comments: "",
  acknowledged: "true",
}
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8")

test("valid inquiry passes; every required field is enforced", () => {
  assert.deepEqual(validateHunterInquiry(valid), {})
  for (const field of ["studentName", "parentName", "parentEmail", "parentPhone"]) {
    assert.ok(validateHunterInquiry({ ...valid, [field]: "" })[field], `${field} required`)
  }
  assert.ok(validateHunterInquiry({ ...valid, studentGrade: "" }).studentGrade)
  assert.ok(validateHunterInquiry({ ...valid, studentGrade: "Grade 12" }).studentGrade)
  assert.ok(validateHunterInquiry({ ...valid, studentName: "12345" }).studentName)
  assert.ok(validateHunterInquiry({ ...valid, studentName: "A".repeat(121) }).studentName)
  assert.ok(validateHunterInquiry({ ...valid, comments: "x".repeat(2001) }).comments)
  assert.deepEqual(validateHunterInquiry({ ...valid, comments: "Is the class recorded?" }), {})
})

test("invalid email and phone numbers are rejected", () => {
  for (const email of ["parent", "parent@", "parent@example", "a b@example.com", "@example.com"]) {
    assert.ok(validateHunterInquiry({ ...valid, parentEmail: email }).parentEmail, email)
  }
  for (const phone of ["555-0100", "123", "347-555-01OO", "1234567890123456", "<script>3475550100"]) {
    assert.ok(validateHunterInquiry({ ...valid, parentPhone: phone }).parentPhone, phone)
  }
  for (const phone of ["3475550100", "+1 347 555 0100", "347.555.0100"]) {
    assert.equal(validateHunterInquiry({ ...valid, parentPhone: phone }).parentPhone, undefined, phone)
  }
})

test("acknowledgment is required", () => {
  assert.ok(validateHunterInquiry({ ...valid, acknowledged: "" }).acknowledged)
  assert.ok(validateHunterInquiry({ ...valid, acknowledged: "false" }).acknowledged)
})

test("enrollment closes at midnight Eastern on December 26, 2026", () => {
  assert.equal(isHunterEnrollmentOpen(new Date("2026-12-08T15:00:00Z")), true)
  assert.equal(isHunterEnrollmentOpen(new Date("2026-12-26T04:59:59Z")), true) // 11:59:59 PM ET Dec 25
  assert.equal(isHunterEnrollmentOpen(new Date("2026-12-26T05:00:00Z")), false) // 12:00 AM ET Dec 26
  assert.equal(isHunterEnrollmentOpen(new Date("2027-01-15T12:00:00Z")), false)
  assert.match(read("../app/api/hunter-inquiry/route.ts"), /if \(!isHunterEnrollmentOpen\(\)\)[\s\S]*fail\(410/)
})

test("honeypot, fill-time and rate-limit protection reject spam", () => {
  const req = (ip) => new Request("https://ahmedprep.com/api/hunter-inquiry", { method: "POST", headers: { "x-forwarded-for": ip } })
  assert.equal(screenSubmission(req("10.0.0.1"), { website: "spam.example", elapsedMs: 9000 }, "hunter-test")?.status, 400)
  assert.equal(screenSubmission(req("10.0.0.2"), { elapsedMs: 200 }, "hunter-test")?.status, 400)
  assert.equal(screenSubmission(req("10.0.0.3"), {}, "hunter-test")?.status, 400)
  const statuses = Array.from({ length: 12 }, () => screenSubmission(req("10.0.0.9"), { elapsedMs: 9000 }, "hunter-test")?.status ?? 200)
  assert.equal(statuses[0], 200)
  assert.ok(statuses.includes(429), "rate limit eventually returns 429")
})

test("route reuses the contact lead pipeline with Hunter identifiers and leaves the shared allowlist untouched", () => {
  const route = read("../app/api/hunter-inquiry/route.ts")
  assert.match(route, /saveAndDeliverLead\(/)
  assert.match(route, /formType: "contact"/)
  assert.match(route, /program: HUNTER_PROGRAM/)
  assert.match(route, /source: HUNTER_SOURCE/)
  assert.match(route, /screenSubmission\(request, body, "hunter-inquiry"\)/)
  assert.equal(HUNTER_PROGRAM, "Hunter Final Intensive")
  assert.equal(HUNTER_SOURCE, "hunter-final-intensive-dec-2026")
  assert.deepEqual([...PROGRAMS].sort(), ["Digital SAT", "SHSAT"])
})

test("admin rows include every submitted field, schedule, tuition and status", () => {
  const text = hunterAdminRows({ ...valid, comments: "Question here" }).map(([k, v]) => `${k}: ${v}`).join("\n")
  for (const needle of ["Sample Student", "Grade 6", "Sample Parent", "parent@example.com", "(347) 555-0100", "Question here",
    "December 26–31, 2026", "10 AM–1 PM Eastern", "Live online", "18 instructional hours", "$695", "Inquiry only"]) {
    assert.ok(text.includes(needle), needle)
  }
})

test("parent acknowledgment is personalized and never confirms a seat", () => {
  const c = buildHunterConfirmation(valid)
  assert.equal(c.subject, "AhmedPrep | Hunter Enrollment Inquiry Received")
  assert.equal(c.branding, "hunter")
  const body = c.paragraphs.join("\n")
  for (const needle of ["Dear Sample Parent", "Sample Student", "December 26–31, 2026", "10 AM–1 PM Eastern", "Live online",
    "18 instructional hours", "$695", "does not reserve or confirm a seat", "Warm regards,\nTariq Ahmed\nFounder & Instructor, AhmedPrep\n(347) 479-5020"]) {
    assert.ok(body.includes(needle), needle)
  }
  assert.equal(c.link.label, "Visit AhmedPrep.com")
})

async function runDelivery({ env = "production", failAt = 0, persisted = true } = {}) {
  const keys = ["VERCEL_ENV", "RESEND_API_KEY", "RESEND_EMAIL_DOMAIN"]
  const saved = Object.fromEntries(keys.map((k) => [k, process.env[k]]))
  const sends = []
  const events = []
  try {
    process.env.RESEND_API_KEY = "re_fake_test_key"
    process.env.RESEND_EMAIL_DOMAIN = "ahmedprep.com"
    process.env.VERCEL_ENV = env
    setEmailTransportForTests(() => ({ send: async (payload, options) => {
      sends.push({ payload, options })
      if (sends.length === failAt) return { data: null, error: { name: "validation_error", message: "test rejection" } }
      return { data: { id: "fake_" + sends.length }, error: null }
    } }))
    const response = await deliverLead({
      scope: "hunter-inquiry",
      fromLocalPart: "consultations",
      heading: "New Hunter Final Intensive Enrollment Inquiry",
      subject: "New Hunter Final Intensive Enrollment Inquiry",
      replyTo: valid.parentEmail,
      rows: hunterAdminRows(valid),
      confirmation: buildHunterConfirmation(valid),
      persisted: persisted ? { label: "lead_submissions #1" } : undefined,
      onDelivery: async (e) => { events.push(e) },
    })
    return { sends, events, json: await response.json(), status: response.status }
  } finally {
    setEmailTransportForTests(null)
    for (const k of keys) saved[k] === undefined ? delete process.env[k] : (process.env[k] = saved[k])
  }
}

test("production sends admin notification (Reply-To parent) then branded parent acknowledgment", async () => {
  const { sends, json, events } = await runDelivery()
  assert.equal(sends.length, 2)
  const [admin, parent] = sends.map((s) => s.payload)
  assert.equal(admin.subject, "New Hunter Final Intensive Enrollment Inquiry")
  assert.equal(admin.replyTo, valid.parentEmail)
  assert.notEqual(admin.to[0], valid.parentEmail)
  assert.equal(parent.subject, "AhmedPrep | Hunter Enrollment Inquiry Received")
  assert.deepEqual(parent.to, [valid.parentEmail])
  assert.match(parent.html, /width="64" height="64"/)
  assert.match(parent.html, /#A6192E/)
  assert.match(parent.html, /#0D2D4D/)
  assert.match(parent.html, /World-Class Prep at an Affordable Price\./)
  assert.match(parent.html, /Hunter College High School Final Intensive<\/p>/)
  assert.doesNotMatch(parent.html, /SHSAT &amp; Digital SAT Prep/)
  assert.match(parent.html, />Visit AhmedPrep\.com<\/a>/)
  assert.equal(json.confirmation, "sent")
  assert.deepEqual(events.map((e) => e.stage), ["admin", "confirmation"])
})

test("Preview redirects every message to the Resend test inbox", async () => {
  const { sends } = await runDelivery({ env: "preview" })
  assert.ok(sends.length >= 2)
  for (const { payload } of sends) assert.deepEqual(payload.to, [TEST_INBOX])
})

test("administrator delivery failure keeps the saved inquiry and skips the parent email", async () => {
  const { sends, json, events } = await runDelivery({ failAt: 1 })
  assert.equal(json.success, true)
  assert.equal(json.saved, true)
  assert.equal(json.notified, false)
  assert.equal(json.confirmation, "failed")
  assert.ok(!sends.some((s) => s.payload.subject === "AhmedPrep | Hunter Enrollment Inquiry Received"), "no parent email")
  assert.ok(sends.some((s) => /ACTION NEEDED/.test(s.payload.subject)), "admin alerted")
  assert.deepEqual(events[0], { stage: "admin", ok: false, error: "validation_error" })
})

test("parent email failure is reported honestly and alerts AhmedPrep", async () => {
  const { sends, json, events } = await runDelivery({ failAt: 2 })
  assert.equal(json.success, true)
  assert.equal(json.confirmation, "failed")
  assert.match(sends[2].payload.subject, /ACTION NEEDED: confirmation email not delivered/)
  assert.equal(events.at(-1).status, "failed")
})

test("diagnostic confirmation keeps its original footer", async () => {
  const keys = ["VERCEL_ENV", "RESEND_API_KEY", "RESEND_EMAIL_DOMAIN"]
  const saved = Object.fromEntries(keys.map((k) => [k, process.env[k]]))
  const sends = []
  try {
    Object.assign(process.env, { RESEND_API_KEY: "re_fake", RESEND_EMAIL_DOMAIN: "ahmedprep.com", VERCEL_ENV: "production" })
    setEmailTransportForTests(() => ({ send: async (payload) => { sends.push(payload); return { data: { id: "x" + sends.length }, error: null } } }))
    await deliverLead({ scope: "diagnostic", fromLocalPart: "consultations", heading: "h", subject: "s", replyTo: "p@example.com", rows: [["a", "b"]],
      confirmation: buildDiagnosticConfirmation({ parentName: "P", parentEmail: "p@example.com", studentName: "S", program: "SHSAT", preferredDate: "2026-12-13" }) })
    assert.match(sends[1].html, /AhmedPrep\.com · SHSAT &amp; Digital SAT Prep<\/p>/)
    assert.doesNotMatch(sends[1].html, /Hunter/)
  } finally {
    setEmailTransportForTests(null)
    for (const k of keys) saved[k] === undefined ? delete process.env[k] : (process.env[k] = saved[k])
  }
})

test("unreachable database returns 503 without sending the parent email; duplicates share one key", () => {
  const root = fileURLToPath(new URL("..", import.meta.url))
  const out = execFileSync(process.execPath, [
    "--conditions=react-server", "--experimental-strip-types", "--no-warnings", "--import", "./tests/alias-loader.mjs",
    "tests/hunter-inquiry-db-failure.child.mjs",
  ], {
    cwd: root,
    encoding: "utf8",
    timeout: 60000,
    env: { ...process.env, DATABASE_URL: "postgres://qa:qa@127.0.0.1:1/qa", VERCEL_ENV: "preview", RESEND_API_KEY: "re_fake", RESEND_EMAIL_DOMAIN: "ahmedprep.com" },
  })
  const result = JSON.parse(out.trim().split("\n").at(-1))
  assert.equal(result.status, 503)
  assert.equal(result.success, false)
  assert.equal(result.parentEmails, 0)
  assert.ok(result.alerts >= 1, "AhmedPrep alerted that the inquiry was not saved")
  assert.equal(result.sameKeyForRetry, true)
  assert.equal(result.differentKeyForNewForm, true)
})
