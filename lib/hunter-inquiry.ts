import type { Confirmation } from "@/lib/lead-delivery"
import { BUSINESS, SITE_URL } from "@/lib/business"
import { nyCalendarDate } from "@/lib/program-retirement"

/** Shared by the /hunter form (client) and /api/hunter-inquiry (server). Contains no server-only code. */
export const HUNTER_PROGRAM = "Hunter Final Intensive"
export const HUNTER_PROGRAM_NAME = "AhmedPrep Hunter College High School Final Intensive"
export const HUNTER_SOURCE = "hunter-final-intensive-dec-2026"
export const HUNTER_DATES = "December 26–31, 2026"
export const HUNTER_TIME = "10 AM–1 PM Eastern, daily"
export const HUNTER_FORMAT = "Live online instruction"
export const HUNTER_HOURS = "Six days, 18 instructional hours"
export const HUNTER_SUBJECTS = "Reading comprehension, no-calculator Mathematics and Writing"
export const HUNTER_OFFICIAL_EXAM = "January 27, 2027"

/** Approved tuition (owner correction). Every quote is computed from these on the server. */
export const HUNTER_PRICES = { phase1: 695, mockWithPhase1: 100, mockFirst: 199, mockStandalone: 249, mockBundle: 149, mockBundleMinimum: 3 } as const

export const HUNTER_PHASE2_NAME = "AhmedPrep Hunter Phase 2 Mock Examinations"
export const HUNTER_MOCK_DAY = {
  available: "9 AM",
  latestStart: "1 PM",
  submitBy: "4 PM",
  review: "7–8 PM",
} as const
export const HUNTER_MOCK_CLOCK_RULE =
  "Once you start the test, GradeCam will not allow you to stop the clock, so you must finish the test in one sitting."
export const HUNTER_MOCK_START_RULE =
  `The practice test will be available by ${HUNTER_MOCK_DAY.available} Eastern. You must start no later than ${HUNTER_MOCK_DAY.latestStart} Eastern to allow the full three hours for completion.`
export const HUNTER_MOCK_SUBMIT_RULE =
  `Submit your completed test by ${HUNTER_MOCK_DAY.submitBy} Eastern.`
export const HUNTER_MOCK_FORMAT =
  `Three-hour practice test at home. ${HUNTER_MOCK_START_RULE} ${HUNTER_MOCK_CLOCK_RULE} ${HUNTER_MOCK_SUBMIT_RULE}`
export const HUNTER_MOCK_REVIEW = `One-hour same-day live Zoom review, ${HUNTER_MOCK_DAY.review} Eastern`

export const HUNTER_MOCK_EXAMS = [
  { date: "2027-01-02", label: "Saturday, January 2, 2027", short: "Sat, Jan 2" },
  { date: "2027-01-03", label: "Sunday, January 3, 2027", short: "Sun, Jan 3" },
  { date: "2027-01-09", label: "Saturday, January 9, 2027", short: "Sat, Jan 9" },
  { date: "2027-01-10", label: "Sunday, January 10, 2027", short: "Sun, Jan 10" },
  { date: "2027-01-16", label: "Saturday, January 16, 2027", short: "Sat, Jan 16" },
  { date: "2027-01-17", label: "Sunday, January 17, 2027", short: "Sun, Jan 17" },
  { date: "2027-01-23", label: "Saturday, January 23, 2027", short: "Sat, Jan 23" },
  { date: "2027-01-24", label: "Sunday, January 24, 2027", short: "Sun, Jan 24" },
] as const
export type HunterMockExam = (typeof HUNTER_MOCK_EXAMS)[number]

export const HUNTER_STATUS =
  "Inquiry only. No seat reserved, no discount authorized, no payment taken. Contact the family about registration and payment."
export const HUNTER_ACKNOWLEDGMENT =
  "I understand that this inquiry does not reserve a seat, confirm enrollment or authorize a discount, and that any quoted tuition is provisional until approved by AhmedPrep."

/** A Phase 1 session may be requested until its 10 AM Eastern start (15:00 UTC in December).
 * Late enrollment covers only remaining full sessions. */
export const HUNTER_PHASE1_DATES = ["2026-12-26", "2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31"] as const
export const remainingHunterSessions = (now: Date = new Date()) =>
  HUNTER_PHASE1_DATES.filter((date) => now.getTime() < Date.parse(date + "T15:00:00Z"))
export const hunterPhase1Tuition = (count: number) =>
  Math.round(HUNTER_PRICES.phase1 * count / HUNTER_PHASE1_DATES.length)
export const hunterStandaloneRate = (count: number) =>
  count >= HUNTER_PRICES.mockBundleMinimum ? HUNTER_PRICES.mockBundle : HUNTER_PRICES.mockStandalone
export const isHunterEnrollmentOpen = (now: Date = new Date()) => remainingHunterSessions(now).length > 0

/** Each mock examination closes at 12:00 AM Eastern at the beginning of its examination date. */
export const isMockExamOpen = (date: string, now: Date = new Date()) => nyCalendarDate(now) < date
export const availableMockExams = (now: Date = new Date()) => HUNTER_MOCK_EXAMS.filter((e) => isMockExamOpen(e.date, now))
export const isHunterInquiryOpen = (now: Date = new Date()) => isHunterEnrollmentOpen(now) || availableMockExams(now).length > 0

export const HUNTER_GRADES = ["Grade 5", "Grade 6", "Grade 7", "Other"] as const
export const HUNTER_PHASE1_STATUSES = ["existing", "standalone"] as const

export type HunterInquiryInput = {
  studentName: string
  studentGrade: string
  parentName: string
  parentEmail: string
  parentPhone: string
  comments: string
  acknowledged: string
  /** "true" when Phase 1 (Winter Break Final Intensive) is requested on this form. */
  phase1: string
  /** Selected mock examination dates (YYYY-MM-DD). */
  mockExams: string[]
  /** Required when mock exams are selected without Phase 1: "existing" (requests $100 rate) or "standalone". */
  phase1Status: string
}
export type HunterInquiryErrors = Partial<Record<keyof HunterInquiryInput, string>>

export const HUNTER_LIMITS = { name: 120, email: 200, phone: 30, comments: 2000 } as const

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NAME = /\p{L}/u

export function validateHunterInquiry(input: HunterInquiryInput, now: Date = new Date()): HunterInquiryErrors {
  const errors: HunterInquiryErrors = {}
  const wantsPhase1 = input.phase1 === "true"
  const known = new Set<string>(HUNTER_MOCK_EXAMS.map((e) => e.date))

  if (!wantsPhase1 && input.mockExams.length === 0) errors.phase1 = "Select Phase 1, at least one mock examination, or both."
  else if (wantsPhase1 && !isHunterEnrollmentOpen(now)) errors.phase1 = "Phase 1 registration has closed; no upcoming sessions remain."

  if (input.mockExams.length > HUNTER_MOCK_EXAMS.length || new Set(input.mockExams).size !== input.mockExams.length) {
    errors.mockExams = "Select each mock examination date only once."
  } else if (input.mockExams.some((d) => !known.has(d))) {
    errors.mockExams = "One or more selected examination dates are not offered."
  } else if (input.mockExams.some((d) => !isMockExamOpen(d, now))) {
    errors.mockExams = "One or more selected examination dates have passed. Please choose an upcoming date."
  }

  if (!wantsPhase1 && input.mockExams.length > 0 && !(HUNTER_PHASE1_STATUSES as readonly string[]).includes(input.phase1Status)) {
    errors.phase1Status = "Tell us whether your student is already enrolled in Phase 1."
  }

  if (!input.studentName.trim() || !NAME.test(input.studentName)) errors.studentName = "Enter the student's full name."
  else if (input.studentName.length > HUNTER_LIMITS.name) errors.studentName = "Name is too long."
  if (!(HUNTER_GRADES as readonly string[]).includes(input.studentGrade)) errors.studentGrade = "Select the student's current grade."
  if (!input.parentName.trim() || !NAME.test(input.parentName)) errors.parentName = "Enter the parent or guardian's full name."
  else if (input.parentName.length > HUNTER_LIMITS.name) errors.parentName = "Name is too long."
  if (!EMAIL.test(input.parentEmail.trim()) || input.parentEmail.length > HUNTER_LIMITS.email) errors.parentEmail = "Enter a valid email address."
  const digits = input.parentPhone.replace(/\D/g, "")
  if (digits.length < 10 || digits.length > 15 || /[^\d\s()+.\-]/.test(input.parentPhone)) errors.parentPhone = "Enter a valid phone number, including area code."
  if (input.comments.length > HUNTER_LIMITS.comments) errors.comments = "Please keep comments under 2,000 characters."
  if (input.acknowledged !== "true") errors.acknowledged = "Please confirm that an inquiry does not confirm enrollment or authorize a discount."
  return errors
}

export type HunterRateBasis = "none" | "phase1-same-form" | "phase1-existing" | "standalone" | "standalone-bundle"
export type HunterQuote = {
  phase1: boolean
  phase1Tuition: number
  phase1Sessions: number
  phase1Dates: string[]
  examCount: number
  examRate: number
  rateBasis: HunterRateBasis
  mockTotal: number
  total: number
  /** True whenever the $100 Phase 1 rate is quoted: it is conditional until AhmedPrep verifies Phase 1 enrollment. */
  requiresVerification: boolean
  /** Total if Phase 1 eligibility is not verified (mock exams at the applicable standalone rate). */
  standaloneFallbackTotal: number
  standaloneRate: number
  firstTestOffer: boolean
  standaloneSubtotal: number
}

/** Authoritative pricing. The server ignores any client-supplied amounts and recomputes from selections. */
export function hunterQuote(input: Pick<HunterInquiryInput, "phase1" | "mockExams" | "phase1Status">, now: Date = new Date()): HunterQuote {
  const phase1 = input.phase1 === "true"
  const phase1Dates = phase1 ? remainingHunterSessions(now) : []
  const phase1Sessions = phase1Dates.length
  const examCount = input.mockExams.length
  const standaloneRate = hunterStandaloneRate(examCount)
  const standaloneBasis = examCount >= HUNTER_PRICES.mockBundleMinimum ? "standalone-bundle" : "standalone"
  const rateBasis: HunterRateBasis =
    examCount === 0 ? "none" : phase1 && phase1Sessions === HUNTER_PHASE1_DATES.length ? "phase1-same-form" : !phase1 && input.phase1Status === "existing" ? "phase1-existing" : standaloneBasis
  const examRate = rateBasis === "none" ? 0 : rateBasis === "standalone" || rateBasis === "standalone-bundle" ? standaloneRate : HUNTER_PRICES.mockWithPhase1
  const phase1Tuition = hunterPhase1Tuition(phase1Sessions)
  const firstTestOffer = examCount > 0 && standaloneBasis === "standalone"
  const standaloneSubtotal = standaloneRate * examCount - (firstTestOffer ? HUNTER_PRICES.mockStandalone - HUNTER_PRICES.mockFirst : 0)
  const mockTotal = rateBasis === "standalone" || rateBasis === "standalone-bundle" ? standaloneSubtotal : examRate * examCount
  return {
    phase1,
    phase1Tuition,
    phase1Sessions,
    phase1Dates,
    examCount,
    examRate,
    rateBasis,
    mockTotal,
    total: phase1Tuition + mockTotal,
    requiresVerification: rateBasis === "phase1-same-form" || rateBasis === "phase1-existing",
    standaloneFallbackTotal: phase1Tuition + standaloneSubtotal,
    standaloneRate,
    firstTestOffer,
    standaloneSubtotal,
  }
}

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`

const RATE_BASIS_TEXT: Record<HunterRateBasis, string> = {
  none: "No mock examinations selected",
  "phase1-same-form": `${usd(HUNTER_PRICES.mockWithPhase1)} per examination, provisional: Phase 1 requested on this form. Conditional on confirmed, fully paid original $695 Phase 1 enrollment.`,
  "phase1-existing": `${usd(HUNTER_PRICES.mockWithPhase1)} per examination, provisional: family states existing Phase 1 enrollment. Not verified; requires confirmation of fully paid original $695 Phase 1 enrollment.`,
  standalone: `${usd(HUNTER_PRICES.mockFirst)} first test, subject to eligibility. Additional standalone tests are ${usd(HUNTER_PRICES.mockStandalone)} each.`,
  "standalone-bundle": `${usd(HUNTER_PRICES.mockBundle)} per examination (three or more standalone exams requested together)`,
}
export const hunterRateBasisText = (basis: HunterRateBasis) => RATE_BASIS_TEXT[basis]

export const mockExamLabels = (dates: string[]) =>
  HUNTER_MOCK_EXAMS.filter((e) => dates.includes(e.date)).map((e) => e.label)

/**
 * Database payload: selections plus the server-computed quote, flattened to strings because the shared
 * lead_submissions pipeline (payload jsonb + idempotency key) stores Record<string, string>.
 */
export function hunterPayload(input: HunterInquiryInput, now: Date = new Date()): Record<string, string> {
  const q = hunterQuote(input, now)
  return {
    source: HUNTER_SOURCE,
    program: HUNTER_PROGRAM,
    studentName: input.studentName,
    studentGrade: input.studentGrade,
    parentName: input.parentName,
    parentEmail: input.parentEmail,
    parentPhone: input.parentPhone,
    comments: input.comments,
    acknowledged: input.acknowledged,
    phase1: q.phase1 ? "true" : "false",
    mockExams: HUNTER_MOCK_EXAMS.filter((e) => input.mockExams.includes(e.date)).map((e) => e.date).join(","),
    phase1Status: q.phase1 ? "same-form" : input.phase1Status,
    quoteCurrency: "USD",
    quotePhase1Tuition: String(q.phase1Tuition),
    quotePhase1Sessions: String(q.phase1Sessions),
    quotePhase1Dates: q.phase1Dates.join(","),
    quoteExamCount: String(q.examCount),
    quoteExamRate: String(q.rateBasis === "standalone" && q.examCount === 1 ? HUNTER_PRICES.mockFirst : q.examRate),
    quoteRateBasis: q.rateBasis,
    quoteMockTotal: String(q.mockTotal),
    quoteTotal: String(q.total),
    quoteStandaloneFallbackTotal: String(q.standaloneFallbackTotal),
    quoteStatus: q.requiresVerification ? "provisional-pending-verification" : "provisional",
  }
}

export function hunterAdminRows(input: HunterInquiryInput, now: Date = new Date()): [string, string][] {
  const q = hunterQuote(input, now)
  const exams = mockExamLabels(input.mockExams)
  const rows: [string, string][] = [
    ["Student name", input.studentName],
    ["Current grade", input.studentGrade],
    ["Parent / guardian", input.parentName],
    ["Parent email", input.parentEmail],
    ["Parent phone", input.parentPhone],
    ["Questions or comments", input.comments || "None"],
    ["Acknowledgment", "Confirmed: an inquiry does not reserve a seat, confirm enrollment or authorize a discount"],
    ["Phase 1 Winter Break Final Intensive", q.phase1 ? `Requested · ${usd(q.phase1Tuition)} · ${q.phase1Sessions} remaining sessions (${q.phase1Dates.join(", ")}) · ${HUNTER_TIME}` : "Not requested"],
    ["Phase 2 mock examinations", exams.length ? `${exams.length} selected:\n${exams.join("\n")}` : "None selected"],
  ]
  if (q.examCount) {
    rows.push(
      ["Phase 1 status (parent-stated)", q.phase1 ? "Requesting Phase 1 on this form" : input.phase1Status === "existing" ? "Says student is already enrolled in Phase 1" : "Standalone"],
      ["Mock examination rate", hunterRateBasisText(q.rateBasis)],
      ["Mock examination subtotal", usd(q.mockTotal)],
    )
  }
  rows.push(["Provisional quote", usd(q.total)])
  if (q.requiresVerification) {
    rows.push(
      ["If Phase 1 is not verified", `${usd(q.standaloneFallbackTotal)} if eligible for the first-test offer, where applicable`],
      ["Action required", "Tariq Ahmed must verify confirmed, fully paid original $695 Phase 1 enrollment before approving the $100 rate."],
    )
  }
  rows.push(["Status", HUNTER_STATUS])
  return rows
}

/** Parent acknowledgment, using the approved institutional letterhead with Hunter-specific wording and footer. */
export function buildHunterConfirmation(input: HunterInquiryInput, now: Date = new Date()): Confirmation {
  const q = hunterQuote(input, now)
  const exams = mockExamLabels(input.mockExams)
  const lines: string[] = []
  if (q.phase1) {
    lines.push(
      `Phase 1 · Winter Break Final Intensive: ${usd(q.phase1Tuition)}\n${q.phase1Sessions} remaining sessions (${q.phase1Dates.join(", ")}) · ${HUNTER_TIME}\n${HUNTER_FORMAT} · ${q.phase1Sessions * 3} instructional hours\n${HUNTER_SUBJECTS}`,
    )
  }
  if (q.examCount) {
    lines.push(
      `Phase 2 · Mock examinations (${q.examCount} selected, ${usd(q.mockTotal)}):\n${exams.join("\n")}\n${HUNTER_MOCK_FORMAT}\n${HUNTER_MOCK_REVIEW}, on each examination date.`,
    )
  }
  lines.push(`Provisional tuition quote: ${usd(q.total)}`)

  const conditions = [
    q.requiresVerification
      ? `The ${usd(HUNTER_PRICES.mockWithPhase1)} mock examination rate is for verified Phase 1 students and is conditional until AhmedPrep confirms fully paid original $695 Phase 1 enrollment. If Phase 1 enrollment cannot be verified, the applicable standalone pricing will be confirmed by AhmedPrep.`
      : "",
    q.rateBasis === "standalone" ? `The ${usd(HUNTER_PRICES.mockFirst)} first-test offer is available once per student and subject to confirmation. Additional standalone tests are ${usd(HUNTER_PRICES.mockStandalone)} each.` : "",
    "This quote is provisional until approved by AhmedPrep. Your inquiry does not reserve or confirm a seat, and no payment is due until we speak.",
  ].filter(Boolean)

  return {
    to: input.parentEmail,
    subject: "AhmedPrep | Hunter Enrollment Inquiry Received",
    heading: "Hunter enrollment inquiry received",
    branding: "hunter",
    paragraphs: [
      `Dear ${input.parentName},`,
      `Thank you for your interest in AhmedPrep Hunter College High School preparation. We have received your enrollment inquiry for ${input.studentName}.`,
      lines.join("\n\n"),
      `I will contact you personally regarding registration and payment. ${conditions.join(" ")}`,
      `Questions? Reply to this email or call or text ${BUSINESS.phoneDisplay}.`,
      `Warm regards,\nTariq Ahmed\nFounder & Instructor, AhmedPrep\n${BUSINESS.phoneDisplay}`,
    ],
    link: { label: "Visit AhmedPrep.com", href: SITE_URL, afterParagraph: 5 },
  }
}
