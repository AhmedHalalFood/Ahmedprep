// Run with: node --experimental-strip-types --import ./tests/alias-loader.mjs --test tests/hunter-inquiry.test.mjs
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { execFileSync } from "node:child_process"
import { fileURLToPath } from "node:url"
import {
  HUNTER_MOCK_EXAMS,
  HUNTER_PRICES,
  HUNTER_PROGRAM,
  HUNTER_SOURCE,
  availableMockExams,
  buildHunterConfirmation,
  hunterAdminRows,
  hunterPayload,
  hunterQuote,
  isHunterEnrollmentOpen,
  remainingHunterSessions,
  hunterPhase1Tuition,
  isHunterInquiryOpen,
  isMockExamOpen,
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
  phase1: "true",
  mockExams: [],
  phase1Status: "",
}
const ALL_DATES = HUNTER_MOCK_EXAMS.map((e) => e.date)
const DEC_8 = new Date("2026-12-08T15:00:00Z")
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8")

test("approved tuition: $695 Phase 1, $100 verified Phase 1 mock, $249 standalone mock; eight dates Jan 2–24", () => {
  assert.deepEqual({ ...HUNTER_PRICES }, { phase1: 695, mockWithPhase1: 100, mockStandalone: 249, mockBundle: 199, mockBundleMinimum: 3 })
  assert.deepEqual(ALL_DATES, ["2027-01-02", "2027-01-03", "2027-01-09", "2027-01-10", "2027-01-16", "2027-01-17", "2027-01-23", "2027-01-24"])
  const sources = ["../lib/hunter-inquiry.ts", "../app/hunter/page.tsx", "../components/landing/hunter-promo.tsx", "../components/landing/hunter-enrollment-form.tsx"]
  for (const src of sources) assert.doesNotMatch(read(src), /\$795|Phase 2[^\n]*\$6\d\d/, src)
})

test("server quote covers every combination and is provisional whenever $100 is quoted", () => {
  const q = (phase1, mockExams, phase1Status = "") => hunterQuote({ phase1: phase1 ? "true" : "", mockExams, phase1Status }, DEC_8)
  assert.deepEqual([q(true, []).total, q(true, []).requiresVerification], [695, false])
  assert.deepEqual([q(true, ALL_DATES).total, q(true, ALL_DATES).examRate, q(true, ALL_DATES).requiresVerification], [1495, 100, true])
  assert.equal(q(true, ALL_DATES).standaloneFallbackTotal, 695 + 199 * 8)
  assert.deepEqual([q(false, ALL_DATES, "standalone").total, q(false, ALL_DATES, "standalone").requiresVerification], [1592, false])
  assert.deepEqual([q(false, ALL_DATES, "existing").total, q(false, ALL_DATES, "existing").requiresVerification], [800, true])
  assert.equal(q(false, ALL_DATES.slice(0, 2), "existing").rateBasis, "phase1-existing")
  assert.equal(q(false, ["2027-01-02"], "standalone").total, 249)
  // Unrecognized status never earns the discount.
  assert.equal(q(false, ["2027-01-02"], "verified").examRate, 249)
})

test("client-sent amounts are ignored: route stores only the server-computed quote", () => {
  const route = read("../app/api/hunter-inquiry/route.ts")
  assert.match(route, /payload: hunterPayload\(input, now\)/)
  assert.doesNotMatch(route, /body\.(total|price|quote|examRate)/)
  const p = hunterPayload({ ...valid, mockExams: ["2027-01-09", "2027-01-02"] }, DEC_8)
  assert.equal(p.mockExams, "2027-01-02,2027-01-09")
  assert.equal(p.quoteTotal, "895")
  assert.equal(p.quoteStatus, "provisional-pending-verification")
  assert.equal(p.source, HUNTER_SOURCE)
  for (const [k, v] of Object.entries(p)) assert.equal(typeof v, "string", k)
})

test("program and Phase 1 status selection rules", () => {
  assert.ok(validateHunterInquiry({ ...valid, phase1: "" }, DEC_8).phase1, "something must be selected")
  assert.ok(validateHunterInquiry({ ...valid, phase1: "", mockExams: ["2027-01-02"] }, DEC_8).phase1Status, "status required without Phase 1")
  assert.deepEqual(validateHunterInquiry({ ...valid, phase1: "", mockExams: ["2027-01-02"], phase1Status: "standalone" }, DEC_8), {})
  assert.deepEqual(validateHunterInquiry({ ...valid, mockExams: ALL_DATES }, DEC_8), {})
  assert.ok(validateHunterInquiry({ ...valid, mockExams: ["2027-01-04"] }, DEC_8).mockExams, "unknown date")
  assert.ok(validateHunterInquiry({ ...valid, mockExams: ["2027-01-02", "2027-01-02"] }, DEC_8).mockExams, "duplicate date")
})

test("each mock exam closes at 12:00 AM Eastern on its date; Phase 1 stays open through its final session", () => {
  assert.equal(isMockExamOpen("2027-01-02", new Date("2027-01-02T04:59:59Z")), true) // 11:59:59 PM ET Jan 1
  assert.equal(isMockExamOpen("2027-01-02", new Date("2027-01-02T05:00:00Z")), false)
  assert.equal(availableMockExams(new Date("2027-01-10T12:00:00Z")).length, 4)
  const jan3 = new Date("2027-01-03T12:00:00Z")
  assert.ok(validateHunterInquiry({ ...valid, phase1: "", mockExams: ["2027-01-02"], phase1Status: "standalone" }, jan3).mockExams)
  assert.deepEqual(validateHunterInquiry({ ...valid, phase1: "", mockExams: ["2027-01-09"], phase1Status: "existing" }, jan3), {})
  assert.ok(validateHunterInquiry(valid, jan3).phase1, "Phase 1 closed after Dec 31")
  assert.equal(isHunterInquiryOpen(new Date("2027-01-24T04:59:59Z")), true)
  assert.equal(isHunterInquiryOpen(new Date("2027-01-24T05:00:00Z")), false)
})

test("valid inquiry passes; every required field is enforced", () => {
  assert.deepEqual(validateHunterInquiry(valid, DEC_8), {})
  for (const field of ["studentName", "parentName", "parentEmail", "parentPhone"]) {
    assert.ok(validateHunterInquiry({ ...valid, [field]: "" })[field], `${field} required`)
  }
  assert.ok(validateHunterInquiry({ ...valid, studentGrade: "" }).studentGrade)
  assert.ok(validateHunterInquiry({ ...valid, studentGrade: "Grade 12" }).studentGrade)
  assert.ok(validateHunterInquiry({ ...valid, studentName: "12345" }).studentName)
  assert.ok(validateHunterInquiry({ ...valid, studentName: "A".repeat(121) }).studentName)
  assert.ok(validateHunterInquiry({ ...valid, comments: "x".repeat(2001) }).comments)
  assert.deepEqual(validateHunterInquiry({ ...valid, comments: "Is the class recorded?" }, DEC_8), {})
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

test("Phase 1 rolling enrollment closes at the final session start", () => {
  assert.equal(isHunterEnrollmentOpen(new Date("2026-12-08T15:00:00Z")), true)
  assert.equal(isHunterEnrollmentOpen(new Date("2026-12-26T04:59:59Z")), true) // 11:59:59 PM ET Dec 25
  assert.equal(isHunterEnrollmentOpen(new Date("2026-12-26T05:00:00Z")), true)
  assert.equal(isHunterEnrollmentOpen(new Date("2026-12-31T14:59:59Z")), true)
  assert.equal(isHunterEnrollmentOpen(new Date("2026-12-31T15:00:00Z")), false)
  assert.equal(isHunterEnrollmentOpen(new Date("2027-01-15T12:00:00Z")), false)
  assert.match(read("../app/api/hunter-inquiry/route.ts"), /if \(!isHunterInquiryOpen\(now\)\)[\s\S]*fail\(410[\s\S]*validateHunterInquiry\(input, now\)/)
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
  assert.match(read("../lib/hunter-inquiry.ts"), /source: HUNTER_SOURCE/)
  assert.match(route, /screenSubmission\(request, body, "hunter-inquiry"\)/)
  assert.equal(HUNTER_PROGRAM, "Hunter Final Intensive")
  assert.equal(HUNTER_SOURCE, "hunter-final-intensive-dec-2026")
  assert.deepEqual([...PROGRAMS].sort(), ["Digital SAT", "SHSAT"])
})

test("admin rows include every field, selections, quote basis, verification action and status", () => {
  const rowsText = (input) => hunterAdminRows(input, DEC_8).map(([k, v]) => `${k}: ${v}`).join("\n")
  const text = rowsText({ ...valid, comments: "Question here", mockExams: ["2027-01-02", "2027-01-24"] })
  for (const needle of ["Sample Student", "Grade 6", "Sample Parent", "parent@example.com", "(347) 555-0100", "Question here",
    "2026-12-26", "$695", "Saturday, January 2, 2027", "Sunday, January 24, 2027", "2 × $100", "Provisional quote: $895",
    "If Phase 1 is not verified: $1,193", "must verify confirmed, fully paid original $695 Phase 1 enrollment", "Inquiry only", "no discount authorized"]) {
    assert.ok(text.includes(needle), needle)
  }
  const existing = rowsText({ ...valid, phase1: "", mockExams: ["2027-01-09"], phase1Status: "existing" })
  assert.match(existing, /Phase 1 Winter Break Final Intensive: Not requested/)
  assert.match(existing, /Not verified/)
  assert.match(existing, /Provisional quote: \$100/)
  const standalone = rowsText({ ...valid, phase1: "", mockExams: ["2027-01-09"], phase1Status: "standalone" })
  assert.match(standalone, /Provisional quote: \$249/)
  assert.doesNotMatch(standalone, /Action required/)
})

test("parent acknowledgment is personalized, provisional, and never confirms a seat or discount", () => {
  const c = buildHunterConfirmation({ ...valid, mockExams: ALL_DATES }, DEC_8)
  assert.equal(c.subject, "AhmedPrep | Hunter Enrollment Inquiry Received")
  assert.equal(c.branding, "hunter")
  const body = c.paragraphs.join("\n")
  for (const needle of ["Dear Sample Parent", "Sample Student", "2026-12-26", "10 AM–1 PM Eastern", "$695",
    "8 × $100 = $800", "Saturday, January 2, 2027", "available by 9 AM Eastern", "start no later than 1 PM Eastern", "allow the full three hours for completion", "GradeCam will not allow you to stop the clock", "one sitting", "Submit your completed test by 4 PM Eastern", "7–8 PM Eastern", "Provisional tuition quote: $1,495",
    "conditional until AhmedPrep confirms fully paid original $695 Phase 1 enrollment", "$199 per examination applies ($2,287)",
    "provisional until approved by AhmedPrep", "does not reserve or confirm a seat",
    "Warm regards,\nTariq Ahmed\nFounder & Instructor, AhmedPrep\n(347) 479-5020"]) {
    assert.ok(body.includes(needle), needle)
  }
  const standalone = buildHunterConfirmation({ ...valid, phase1: "", mockExams: ["2027-01-16"], phase1Status: "standalone" }).paragraphs.join("\n")
  assert.match(standalone, /1 × \$249 = \$249/)
  assert.doesNotMatch(standalone, /Phase 1 · Winter Break|\$100/)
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
      heading: "New Hunter Enrollment Inquiry",
      subject: "New Hunter Enrollment Inquiry",
      replyTo: valid.parentEmail,
      rows: hunterAdminRows(valid, DEC_8),
      confirmation: buildHunterConfirmation(valid, DEC_8),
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
  assert.equal(admin.subject, "New Hunter Enrollment Inquiry")
  assert.equal(admin.replyTo, valid.parentEmail)
  assert.notEqual(admin.to[0], valid.parentEmail)
  assert.equal(parent.subject, "AhmedPrep | Hunter Enrollment Inquiry Received")
  assert.deepEqual(parent.to, [valid.parentEmail])
  assert.match(parent.html, /width="64" height="64"/)
  assert.match(parent.html, /#A6192E/)
  assert.match(parent.html, /#0D2D4D/)
  assert.match(parent.html, /World-Class Prep at an Affordable Price\./)
  assert.match(parent.html, /Hunter College High School Preparation<\/p>/)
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

test("the sticky shortcut targets the Hunter form on the Hunter landing and diagnostic pages", () => {
  const bar = read("../components/mobile-cta-bar.tsx")
  assert.match(bar, /const isHunter = pathname === "\/hunter"/)
  assert.ok(bar.includes('pathname === "/hunter/diagnostic"'))
  assert.match(bar, /href=\{isHunter \? "\/hunter#enroll" : showEnrollment \? ENROLLMENT_2027.requestHref : "\/free-diagnostic"\}/)
  assert.match(read("../components/landing/hunter-enrollment-form.tsx"), /<section id="enroll"/)
})


test("rolling tuition, time boundaries and standalone volume incentive", () => {
  assert.deepEqual([6, 5, 4, 3, 2, 1, 0].map(hunterPhase1Tuition), [695, 579, 463, 348, 232, 116, 0])
  const before = new Date("2026-12-26T14:59:59Z")
  const after = new Date("2026-12-26T15:00:00Z")
  assert.equal(remainingHunterSessions(before).length, 6)
  assert.equal(remainingHunterSessions(after).length, 5)
  assert.deepEqual(validateHunterInquiry(valid, after), {})
  const late = hunterQuote({ ...valid, mockExams: ALL_DATES.slice(0, 3) }, after)
  assert.deepEqual([late.phase1Tuition, late.examRate, late.total, late.requiresVerification], [579, 199, 1176, false])
  const solo = (n, status = "standalone") => hunterQuote({ ...valid, phase1: "", phase1Status: status, mockExams: ALL_DATES.slice(0, n) }, after)
  assert.equal(solo(2).total, 498)
  assert.equal(solo(3).total, 597)
  assert.equal(solo(3, "existing").total, 300)
  assert.equal(solo(3, "existing").standaloneFallbackTotal, 597)
  assert.equal(hunterPayload({ ...valid, mockExams: ALL_DATES.slice(0, 3) }, after).quoteTotal, "1176")
  assert.match(buildHunterConfirmation({ ...valid, mockExams: ALL_DATES.slice(0, 3) }, after).paragraphs.join("\n"), /5 remaining sessions/)
  assert.match(hunterAdminRows({ ...valid, mockExams: ALL_DATES.slice(0, 3) }, after).map((r) => r.join(": ")).join("\n"), /Provisional quote: \$1,176/)
})
