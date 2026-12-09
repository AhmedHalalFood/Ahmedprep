"use client"

import { useRef, useState, type FormEvent, type ReactNode } from "react"
import { CheckCircle2, Loader2 } from "lucide-react"
import { BUSINESS } from "@/lib/business"
import { EVENTS, trackEvent } from "@/lib/analytics"
import {
  HUNTER_ACKNOWLEDGMENT,
  HUNTER_DATES,
  HUNTER_GRADES,
  HUNTER_LIMITS,
  HUNTER_MOCK_EXAMS,
  HUNTER_PRICES,
  HUNTER_TIME,
  hunterQuote,
  usd,
  validateHunterInquiry,
  type HunterInquiryErrors,
  type HunterInquiryInput,
} from "@/lib/hunter-inquiry"

const EMPTY: HunterInquiryInput = {
  studentName: "",
  studentGrade: "",
  parentName: "",
  parentEmail: "",
  parentPhone: "",
  comments: "",
  acknowledged: "",
  phase1: "",
  mockExams: [],
  phase1Status: "",
}

type Received = { parentEmail: string; confirmationSent: boolean }
type Availability = { phase1Open: boolean; openExamDates: string[] }

const FOCUS_TARGET: Partial<Record<keyof HunterInquiryInput, string>> = {
  phase1: "hunter-programs",
  mockExams: "hunter-programs",
  phase1Status: "hunter-phase1Status",
}

const newSubmissionId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : ""

export function HunterEnrollmentForm({ phase1Open, openExamDates }: Availability) {
  const open = phase1Open || openExamDates.length > 0
  return (
    <section id="enroll" aria-labelledby="hunter-enroll-title" className="scroll-mt-4 bg-warm py-12 md:py-16">
      <div className="container grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
        <div className="flex flex-col gap-4">
          {open && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#85D6AE] bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#11603A]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#159957]" aria-hidden="true" />
              Now Enrolling
            </span>
          )}
          <h2 id="hunter-enroll-title" className="text-balance text-3xl font-extrabold tracking-tight text-navy md:text-4xl">
            Hunter enrollment inquiry
          </h2>
          <p className="text-pretty leading-relaxed text-subtle">
            For parents and guardians. Choose Phase 1, individual Phase 2 mock examinations, or both. Tariq Ahmed will contact you
            personally about registration and payment.
          </p>
          <dl className="grid gap-3 rounded-xl border border-gold/45 bg-cream p-5 text-sm sm:grid-cols-2 lg:grid-cols-1">
            <Fact label="Phase 1 · Final Intensive" value={`${HUNTER_DATES} · ${usd(HUNTER_PRICES.phase1)}`} />
            <Fact label="Phase 1 schedule" value={`${HUNTER_TIME} · live online · 18 hours`} />
            <Fact label="Phase 2 · Mock examinations" value="Eight dates, January 2–24, 2027" />
            <Fact
              label="Per mock examination"
              value={`${usd(HUNTER_PRICES.mockWithPhase1)} verified Phase 1 · ${usd(HUNTER_PRICES.mockStandalone)} standalone`}
            />
          </dl>
        </div>

        {open ? <InquiryForm phase1Open={phase1Open} openExamDates={openExamDates} /> : <ClosedPanel />}
      </div>
    </section>
  )
}

function InquiryForm({ phase1Open, openExamDates }: Availability) {
  const [fields, setFields] = useState(EMPTY)
  const [errors, setErrors] = useState<HunterInquiryErrors>({})
  const [formError, setFormError] = useState("")
  const [busy, setBusy] = useState(false)
  const [received, setReceived] = useState<Received | null>(null)
  const startedAt = useRef<number | null>(null)
  const submissionId = useRef<string | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const quote = hunterQuote(fields)
  const needsStatus = fields.phase1 !== "true" && fields.mockExams.length > 0
  const allSelected = openExamDates.length > 0 && openExamDates.every((d) => fields.mockExams.includes(d))

  const update = (patch: Partial<HunterInquiryInput>, keys: (keyof HunterInquiryInput)[]) => {
    if (startedAt.current === null) {
      startedAt.current = Date.now()
      trackEvent(EVENTS.hunterInquiryStarted, { location: "hunter_form" })
    }
    // An edited form is a new submission; retries of an unchanged form reuse the id so they are not duplicated.
    submissionId.current = null
    setFields((f) => ({ ...f, ...patch }))
    setErrors((e) => (keys.some((k) => e[k]) ? { ...e, ...Object.fromEntries(keys.map((k) => [k, undefined])) } : e))
  }
  const set = (key: keyof HunterInquiryInput, value: string) => update({ [key]: value }, key === "phase1" ? ["phase1", "phase1Status"] : [key])
  const setExams = (dates: string[]) =>
    update({ mockExams: HUNTER_MOCK_EXAMS.map((e) => e.date).filter((d) => dates.includes(d)) }, ["phase1", "mockExams", "phase1Status"])
  const toggleExam = (date: string, on: boolean) =>
    setExams(on ? [...fields.mockExams, date] : fields.mockExams.filter((d) => d !== date))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const website = (new FormData(event.currentTarget).get("website") as string) ?? ""
    const found = validateHunterInquiry(fields)
    setErrors(found)
    setFormError("")
    const first = Object.keys(found)[0] as keyof HunterInquiryInput | undefined
    if (first) {
      document.getElementById(FOCUS_TARGET[first] ?? `hunter-${first}`)?.focus()
      return
    }
    submissionId.current ??= newSubmissionId()
    setBusy(true)
    try {
      const res = await fetch("/api/hunter-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          phase1Status: needsStatus ? fields.phase1Status : "",
          website,
          submissionId: submissionId.current,
          elapsedMs: Date.now() - (startedAt.current ?? Date.now()),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success !== true) {
        setErrors(data.errors ?? {})
        setFormError(
          res.status === 429
            ? `Too many attempts. Please call or text ${BUSINESS.phoneDisplay} and we will help right away.`
            : (data.error ?? `Something went wrong. Please try again or call or text ${BUSINESS.phoneDisplay}.`),
        )
        return
      }
      trackEvent(EVENTS.hunterInquirySubmitted, {
        location: "hunter_form",
        grade: fields.studentGrade,
        phase1: fields.phase1 === "true",
        mock_exams: fields.mockExams.length,
      })
      setReceived({ parentEmail: fields.parentEmail, confirmationSent: data.confirmation === "sent" })
      submissionId.current = null
      requestAnimationFrame(() => panelRef.current?.focus())
    } catch {
      setFormError(`We could not reach the server. Please try again or call or text ${BUSINESS.phoneDisplay}.`)
    } finally {
      setBusy(false)
    }
  }

  if (received) {
    return (
      <div
        ref={panelRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col gap-3 rounded-2xl border-2 border-gold bg-paper p-6 outline-none md:p-8"
      >
        <CheckCircle2 size={28} className="text-[#159957]" aria-hidden="true" />
        <h3 className="text-2xl font-extrabold text-navy">Thank you. Your inquiry was received.</h3>
        <p className="leading-relaxed text-ink">
          Tariq Ahmed will contact you personally about registration and payment. Your quote is provisional until approved by
          AhmedPrep, and your inquiry does not reserve or confirm a seat.
        </p>
        <p className="text-sm leading-relaxed text-subtle">
          {received.confirmationSent
            ? `A confirmation email was sent to ${received.parentEmail}.`
            : `Your confirmation email may be delayed. Questions? Call or text ${BUSINESS.phoneDisplay}.`}
        </p>
      </div>
    )
  }

  const programsError = errors.phase1 ?? errors.mockExams

  return (
    <form
      noValidate
      onSubmit={submit}
      aria-labelledby="hunter-form-title"
      aria-describedby={formError ? "hunter-form-error" : undefined}
      className="relative flex flex-col gap-6 rounded-2xl border border-line bg-paper p-5 shadow-sm sm:p-7"
    >
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="hunter-website">Leave this field empty</label>
        <input id="hunter-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <h3 id="hunter-form-title" className="text-xl font-extrabold text-navy">
        Request Hunter enrollment
      </h3>

      <fieldset
        id="hunter-programs"
        tabIndex={-1}
        aria-invalid={Boolean(programsError)}
        aria-describedby={programsError ? "hunter-programs-error" : undefined}
        className="flex flex-col gap-4 outline-none"
      >
        <legend className="mb-3 text-sm font-bold text-navy">Programs</legend>

        <label
          className={`flex items-start gap-3 rounded-xl border-2 p-4 ${fields.phase1 === "true" ? "border-navy bg-cream" : "border-line"} ${phase1Open ? "cursor-pointer" : "cursor-not-allowed opacity-60"}`}
        >
          <input
            id="hunter-phase1"
            type="checkbox"
            disabled={!phase1Open}
            checked={fields.phase1 === "true"}
            onChange={(e) => set("phase1", e.target.checked ? "true" : "")}
            className="mt-1 size-4 shrink-0 accent-navy"
          />
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="font-extrabold text-navy">Phase 1 · Winter Break Final Intensive</span>
              <span className="font-black text-navy">{usd(HUNTER_PRICES.phase1)}</span>
            </span>
            <span className="text-sm leading-relaxed text-subtle">
              {phase1Open ? `${HUNTER_DATES} · ${HUNTER_TIME} · Live online · 18 hours` : "Registration closed on December 26, 2026."}
            </span>
          </span>
        </label>

        <div className="flex flex-col gap-3 rounded-xl border-2 border-line p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <p className="font-extrabold text-navy">Phase 2 · Mock examinations</p>
              <p className="text-sm leading-relaxed text-subtle">
                Three-hour test at home, any start time, submitted by 4 PM ET. Live Zoom review 7–8 PM ET the same day.
              </p>
            </div>
            {openExamDates.length > 0 && (
              <button
                type="button"
                onClick={() => setExams(allSelected ? [] : openExamDates)}
                aria-pressed={allSelected}
                className="min-h-10 rounded-lg border-2 border-navy px-3 text-sm font-extrabold text-navy transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                {allSelected ? "Clear all" : `Select all ${openExamDates.length === HUNTER_MOCK_EXAMS.length ? "eight" : "available"}`}
              </button>
            )}
          </div>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Mock examination dates">
            {HUNTER_MOCK_EXAMS.map((exam) => {
              const available = openExamDates.includes(exam.date)
              const checked = fields.mockExams.includes(exam.date)
              return (
                <li key={exam.date}>
                  <label
                    className={`flex min-h-12 items-center gap-2 rounded-lg border-2 px-3 py-2 text-sm ${checked ? "border-navy bg-cream font-extrabold text-navy" : "border-line text-ink"} ${available ? "cursor-pointer" : "cursor-not-allowed opacity-50"}`}
                  >
                    <input
                      type="checkbox"
                      disabled={!available}
                      checked={checked}
                      onChange={(e) => toggleExam(exam.date, e.target.checked)}
                      aria-label={`${exam.label}${available ? "" : ", registration closed"}`}
                      className="size-4 shrink-0 accent-navy"
                    />
                    <span className="flex flex-col leading-tight">
                      <span>{exam.short}</span>
                      {!available && <span className="text-xs font-normal">Closed</span>}
                    </span>
                  </label>
                </li>
              )
            })}
          </ul>
          <p className="text-xs leading-relaxed text-subtle">
            Each date closes at 12:00 AM Eastern on the examination day. Later dates remain open, subject to availability.
          </p>
        </div>

        {programsError && (
          <p id="hunter-programs-error" className="text-sm font-semibold text-error">
            {programsError}
          </p>
        )}
      </fieldset>

      {needsStatus && (
        <fieldset
          aria-invalid={Boolean(errors.phase1Status)}
          aria-describedby={errors.phase1Status ? "hunter-phase1Status-error" : undefined}
          className="flex flex-col gap-2"
        >
          <legend className="mb-2 text-sm font-bold text-navy">Is your student already enrolled in Phase 1?</legend>
          <Radio
            id="hunter-phase1Status"
            checked={fields.phase1Status === "existing"}
            onChange={() => set("phase1Status", "existing")}
            title={`Yes, already enrolled in Phase 1 (${usd(HUNTER_PRICES.mockWithPhase1)} per examination)`}
            detail="Requires verification of confirmed, fully paid Phase 1 enrollment by AhmedPrep."
          />
          <Radio
            id="hunter-phase1Status-standalone"
            checked={fields.phase1Status === "standalone"}
            onChange={() => set("phase1Status", "standalone")}
            title={`No, standalone (${usd(HUNTER_PRICES.mockStandalone)} per examination)`}
          />
          {errors.phase1Status && (
            <p id="hunter-phase1Status-error" className="text-sm font-semibold text-error">
              {errors.phase1Status}
            </p>
          )}
        </fieldset>
      )}

      <QuotePanel quote={quote} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="hunter-studentName" label="Student's full name" error={errors.studentName}>
          <input id="hunter-studentName" autoComplete="off" maxLength={HUNTER_LIMITS.name} value={fields.studentName} onChange={(e) => set("studentName", e.target.value)} {...aria("studentName", errors)} className={inputClass(errors.studentName)} />
        </Field>
        <Field id="hunter-studentGrade" label="Current grade" error={errors.studentGrade}>
          <select id="hunter-studentGrade" value={fields.studentGrade} onChange={(e) => set("studentGrade", e.target.value)} {...aria("studentGrade", errors)} className={inputClass(errors.studentGrade)}>
            <option value="">Select grade</option>
            {HUNTER_GRADES.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </Field>
        <Field id="hunter-parentName" label="Parent/guardian's full name" error={errors.parentName} wide>
          <input id="hunter-parentName" autoComplete="name" maxLength={HUNTER_LIMITS.name} value={fields.parentName} onChange={(e) => set("parentName", e.target.value)} {...aria("parentName", errors)} className={inputClass(errors.parentName)} />
        </Field>
        <Field id="hunter-parentEmail" label="Parent's email address" error={errors.parentEmail}>
          <input id="hunter-parentEmail" type="email" autoComplete="email" maxLength={HUNTER_LIMITS.email} value={fields.parentEmail} onChange={(e) => set("parentEmail", e.target.value)} {...aria("parentEmail", errors)} className={inputClass(errors.parentEmail)} />
        </Field>
        <Field id="hunter-parentPhone" label="Parent's phone number" error={errors.parentPhone}>
          <input id="hunter-parentPhone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(347) 555-0123" maxLength={HUNTER_LIMITS.phone} value={fields.parentPhone} onChange={(e) => set("parentPhone", e.target.value)} {...aria("parentPhone", errors)} className={inputClass(errors.parentPhone)} />
        </Field>
        <Field id="hunter-comments" label="Additional questions or comments" optional error={errors.comments} wide>
          <textarea id="hunter-comments" rows={4} maxLength={HUNTER_LIMITS.comments} value={fields.comments} onChange={(e) => set("comments", e.target.value)} {...aria("comments", errors)} className={`${inputClass(errors.comments)} py-3`} />
        </Field>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="hunter-acknowledged" className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
          <input
            id="hunter-acknowledged"
            type="checkbox"
            checked={fields.acknowledged === "true"}
            onChange={(e) => set("acknowledged", e.target.checked ? "true" : "")}
            aria-required="true"
            {...aria("acknowledged", errors)}
            className="mt-1 size-4 shrink-0 accent-navy"
          />
          <span>
            {HUNTER_ACKNOWLEDGMENT} <span aria-hidden="true" className="text-error">*</span>
          </span>
        </label>
        {errors.acknowledged && (
          <p id="hunter-acknowledged-error" className="text-sm font-semibold text-error">
            {errors.acknowledged}
          </p>
        )}
      </div>

      {formError && (
        <p id="hunter-form-error" role="alert" className="rounded-lg bg-error-soft p-4 text-sm font-semibold text-error">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-gold px-8 text-base font-extrabold text-navy transition-colors hover:bg-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-70"
      >
        {busy && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
        {busy ? "Sending…" : "Request Hunter Enrollment"}
      </button>
      <p className="text-xs leading-relaxed text-subtle">
        All fields are required unless marked optional. Prefer the phone? Call or text{" "}
        <a href={BUSINESS.phoneHref} className="font-bold text-navy underline">
          {BUSINESS.phoneDisplay}
        </a>
        .
      </p>
    </form>
  )
}

function QuotePanel({ quote }: { quote: ReturnType<typeof hunterQuote> }) {
  const empty = !quote.phase1 && quote.examCount === 0
  return (
    <div aria-live="polite" className="flex flex-col gap-2 rounded-xl border border-gold/55 bg-cream p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-subtle">Provisional quote</p>
      {empty ? (
        <p className="text-sm text-subtle">Select Phase 1, mock examinations, or both to see tuition.</p>
      ) : (
        <>
          <dl className="flex flex-col gap-1 text-sm text-ink">
            {quote.phase1 && <QuoteLine label="Phase 1 Final Intensive" value={usd(quote.phase1Tuition)} />}
            {quote.examCount > 0 && (
              <QuoteLine
                label={`${quote.examCount} mock exam${quote.examCount === 1 ? "" : "s"} × ${usd(quote.examRate)}`}
                value={usd(quote.mockTotal)}
              />
            )}
          </dl>
          <div className="flex items-baseline justify-between gap-3 border-t border-gold/45 pt-2">
            <span className="font-extrabold text-navy">Total</span>
            <span className="text-2xl font-black text-navy">{usd(quote.total)}</span>
          </div>
          <p className="text-xs leading-relaxed text-subtle">
            {quote.requiresVerification
              ? `The ${usd(HUNTER_PRICES.mockWithPhase1)} rate is conditional until AhmedPrep verifies fully paid Phase 1 enrollment. Otherwise ${usd(HUNTER_PRICES.mockStandalone)} per examination applies (${usd(quote.standaloneFallbackTotal)}). `
              : ""}
            Final tuition is confirmed by AhmedPrep. No payment is collected online.
          </p>
        </>
      )}
    </div>
  )
}

function QuoteLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt>{label}</dt>
      <dd className="font-bold text-navy">{value}</dd>
    </div>
  )
}

function Radio({ id, checked, onChange, title, detail }: { id: string; checked: boolean; onChange: () => void; title: string; detail?: string }) {
  return (
    <label htmlFor={id} className={`flex cursor-pointer items-start gap-3 rounded-lg border-2 p-3 text-sm ${checked ? "border-navy bg-cream" : "border-line"}`}>
      <input id={id} type="radio" name="hunter-phase1Status" checked={checked} onChange={onChange} className="mt-1 size-4 shrink-0 accent-navy" />
      <span className="flex flex-col gap-0.5">
        <span className="font-bold text-navy">{title}</span>
        {detail && <span className="leading-relaxed text-subtle">{detail}</span>}
      </span>
    </label>
  )
}

function ClosedPanel() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-paper p-6 md:p-8">
      <h3 className="text-xl font-extrabold text-navy">Enrollment inquiries have closed</h3>
      <p className="leading-relaxed text-ink">
        All Phase 1 and Phase 2 registration dates have passed. For questions, call or text{" "}
        <a href={BUSINESS.phoneHref} className="font-bold text-navy underline">
          {BUSINESS.phoneDisplay}
        </a>
        .
      </p>
    </div>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-xs font-bold uppercase tracking-wider text-subtle">{label}</dt>
      <dd className="font-bold text-navy">{value}</dd>
    </div>
  )
}

function Field({
  id,
  label,
  error,
  wide = false,
  optional = false,
  children,
}: {
  id: string
  label: string
  error?: string
  wide?: boolean
  optional?: boolean
  children: ReactNode
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="text-sm font-bold text-navy">
        {label}
        {optional && <span className="font-normal text-subtle"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm font-semibold text-error">
          {error}
        </p>
      )}
    </div>
  )
}

const aria = (key: keyof HunterInquiryErrors, errors: HunterInquiryErrors) => ({
  "aria-invalid": Boolean(errors[key]),
  "aria-describedby": errors[key] ? `hunter-${key}-error` : undefined,
})

const inputClass = (error?: string) =>
  `min-h-12 w-full rounded-lg border-2 bg-paper px-4 text-base text-ink outline-none focus-visible:ring-2 focus-visible:ring-navy/25 ${error ? "border-error" : "border-line focus:border-navy"}`
