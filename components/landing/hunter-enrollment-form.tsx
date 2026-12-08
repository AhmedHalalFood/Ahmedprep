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
  HUNTER_TIME,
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
}

type Received = { parentEmail: string; confirmationSent: boolean }

const newSubmissionId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : ""

export function HunterEnrollmentForm({ open }: { open: boolean }) {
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
            Hunter Final Intensive enrollment inquiry
          </h2>
          <p className="text-pretty leading-relaxed text-subtle">
            For parents and guardians. Tariq Ahmed will contact you personally about registration and payment.
          </p>
          <dl className="grid gap-3 rounded-xl border border-gold/45 bg-cream p-5 text-sm sm:grid-cols-2 lg:grid-cols-1">
            <Fact label="Dates" value={HUNTER_DATES} />
            <Fact label="Schedule" value={HUNTER_TIME} />
            <Fact label="Format" value="Live online · 6 days · 18 hours" />
            <Fact label="Subjects" value="Reading · No-calculator Math · Writing" />
            <Fact label="Total tuition" value="$695" strong />
          </dl>
        </div>

        {open ? <InquiryForm /> : <ClosedPanel />}
      </div>
    </section>
  )
}

function InquiryForm() {
  const [fields, setFields] = useState(EMPTY)
  const [errors, setErrors] = useState<HunterInquiryErrors>({})
  const [formError, setFormError] = useState("")
  const [busy, setBusy] = useState(false)
  const [received, setReceived] = useState<Received | null>(null)
  const startedAt = useRef<number | null>(null)
  const submissionId = useRef<string | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const set = (key: keyof HunterInquiryInput, value: string) => {
    if (startedAt.current === null) {
      startedAt.current = Date.now()
      trackEvent(EVENTS.hunterInquiryStarted, { location: "hunter_form" })
    }
    // An edited form is a new submission; retries of an unchanged form reuse the id so they are not duplicated.
    submissionId.current = null
    setFields((f) => ({ ...f, [key]: value }))
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const website = (new FormData(event.currentTarget).get("website") as string) ?? ""
    const found = validateHunterInquiry(fields)
    setErrors(found)
    setFormError("")
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`hunter-${first}`)?.focus()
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
      trackEvent(EVENTS.hunterInquirySubmitted, { location: "hunter_form", grade: fields.studentGrade })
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
          Tariq Ahmed will contact you personally about registration and payment. Your inquiry does not reserve or confirm a seat.
        </p>
        <p className="text-sm leading-relaxed text-subtle">
          {received.confirmationSent
            ? `A confirmation email was sent to ${received.parentEmail}.`
            : `Your confirmation email may be delayed. Questions? Call or text ${BUSINESS.phoneDisplay}.`}
        </p>
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      aria-labelledby="hunter-form-title"
      aria-describedby={formError ? "hunter-form-error" : undefined}
      className="relative flex flex-col gap-5 rounded-2xl border border-line bg-paper p-5 shadow-sm sm:p-7"
    >
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="hunter-website">Leave this field empty</label>
        <input id="hunter-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <h3 id="hunter-form-title" className="text-xl font-extrabold text-navy">
        Request Hunter enrollment
      </h3>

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

function ClosedPanel() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-paper p-6 md:p-8">
      <h3 className="text-xl font-extrabold text-navy">Enrollment inquiries have closed</h3>
      <p className="leading-relaxed text-ink">
        The Hunter Final Intensive begins December 26. For questions, call or text{" "}
        <a href={BUSINESS.phoneHref} className="font-bold text-navy underline">
          {BUSINESS.phoneDisplay}
        </a>
        .
      </p>
    </div>
  )
}

function Fact({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-xs font-bold uppercase tracking-wider text-subtle">{label}</dt>
      <dd className={strong ? "text-2xl font-black text-navy" : "font-bold text-navy"}>{value}</dd>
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
