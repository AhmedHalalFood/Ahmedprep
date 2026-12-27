import { diagnosticAccess } from "./diagnostic/access"
import heroActions from "./hero-actions.module.css"
import { SOURCES } from "@/lib/official-sources"
import type { Metadata } from "next"
import Link from "next/link"
import { HUNTER_CHALLENGE_PATH } from "@/lib/hunter-weekly-challenge"
import { getPublishedHunterEditions } from "@/lib/hunter-weekly-challenge-editions"
import { ArrowUpRight, BookOpen, Mail, MessageSquare, PenLine, Phone, Target } from "lucide-react"
import { Breadcrumbs, JsonLd } from "@/components/landing/primitives"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { BUSINESS, SITE_URL } from "@/lib/business"
import { absoluteUrl, baseOpenGraph } from "@/lib/seo"
import { connection } from "next/server"
import { HunterEnrollmentForm } from "@/components/landing/hunter-enrollment-form"
import { HunterSyllabusButtons, HunterSyllabusSection } from "@/components/landing/hunter-syllabus"
import {
  HUNTER_MOCK_EXAMS,
  HUNTER_MOCK_DAY,
  HUNTER_MOCK_CLOCK_RULE,
  HUNTER_OFFICIAL_EXAM,
  HUNTER_PRICES,
  availableMockExams,
  isHunterEnrollmentOpen,
  remainingHunterSessions,
  hunterPhase1Tuition,
  usd,
} from "@/lib/hunter-inquiry"

const diagnosticMessage = "Please send me the free Hunter diagnostic. Thank you!"
const diagnosticBody = encodeURIComponent(diagnosticMessage)

// Set both server variables only after owner approval. RSVPs go to the business SMS line.
const masterclassSchedule = process.env.HUNTER_MASTERCLASS_APPROVED === "true"
  ? process.env.HUNTER_MASTERCLASS_SCHEDULE?.trim()
  : undefined

const ALL = HUNTER_MOCK_EXAMS.length
const P = HUNTER_PRICES

export const metadata: Metadata = {
  title: "Hunter College High School Test Prep NYC",
  description: "Prepare for the January 27, 2027 Hunter entrance exam with live online winter break classes, eight full-length practice tests and same-day Zoom review.",
  alternates: { canonical: absoluteUrl("/hunter") },
  openGraph: {
    ...baseOpenGraph,
    url: absoluteUrl("/hunter"),
    title: "Hunter College High School Test Prep NYC | AhmedPrep",
    description: `Phase 1 Final Intensive, December 26–31 (original full tuition ${usd(P.phase1)}, prorated for rolling enrollment). Phase 2 mock exams January 2–24 with live Zoom review: ${usd(P.mockWithPhase1)} per exam for verified original Phase 1 students, ${usd(P.mockStandalone)} standalone or ${usd(P.mockBundle)} for three or more upcoming tests booked together.`,
  },
}

const pricing = [
  { label: "Phase 1 Winter Break Final Intensive (original full tuition)", value: usd(P.phase1) },
  { label: "Practice test · Verified Phase 1 student", value: `${usd(P.mockWithPhase1)} each` },
  { label: "Practice test · Standalone student", value: `${usd(P.mockStandalone)} each` },
  { label: "All eight tests · Verified original Phase 1 student (full schedule)", value: usd(P.mockWithPhase1 * ALL) },
  { label: "Phase 1 plus all eight mock examinations", value: usd(P.phase1 + P.mockWithPhase1 * ALL), strong: true },
]

export default async function HunterPage() {
  await connection()
  const diagnosticVisible = diagnosticAccess() !== "hidden"
  const challengeAvailable = getPublishedHunterEditions().length > 0
  const now = new Date()
  const phase1Open = isHunterEnrollmentOpen(now)
  const sessions = remainingHunterSessions(now).length
  const phase1Price = hunterPhase1Tuition(sessions)
  const openExamDates = availableMockExams(now).map((e) => e.date)
  const bundleAvailable = openExamDates.length >= P.mockBundleMinimum
  return (
    <>
      <Breadcrumbs items={[{ label: "Hunter Prep", href: "/hunter" }]} />

      <section aria-labelledby="hunter-title" className="bg-navy text-white">
        <div className="container py-6 md:py-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="eyebrow gold">Hunter College High School Entrance Exam Prep</p>
            {(phase1Open || openExamDates.length > 0) && (
              <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#11603A]">Rolling enrollment open</span>
            )}
          </div>
          <h1 id="hunter-title" className="mt-2 text-[1.75rem] font-bold leading-tight tracking-tight text-white md:text-[2.25rem]">
            Hunter Entrance Exam Preparation
          </h1>
          {phase1Open && (
            <p className="mt-2 font-bold text-gold">Winter Intensive · Dec 26–31, 2026 · {usd(phase1Price)} for {sessions} remaining sessions</p>
          )}
          <div className={heroActions.primaryActions}>
            {(phase1Open || openExamDates.length > 0) && (
              <TrackedLink href="#enroll" event={EVENTS.hunterEnrollClick} eventProps={{ location: "hunter_hero", cta: "enroll" }} className="button button-gold min-h-11">
                Request Hunter Enrollment <ArrowUpRight size={16} aria-hidden="true" />
              </TrackedLink>
            )}
            <TrackedLink href="/hunter/diagnostic" event={EVENTS.diagnosticCtaClick}
              eventProps={{ location: "hunter_hero" }} className={`button min-h-11 ${heroActions.secondary}`}>
              Request a Free Hunter Diagnostic
            </TrackedLink>
          </div>
          <div className={heroActions.contactActions}>
            <TrackedLink href={BUSINESS.phoneHref} event={EVENTS.phoneClick} eventProps={{ location: "hunter_hero" }} className={heroActions.contactLink}>
              <Phone size={16} aria-hidden="true" /> Call {BUSINESS.phoneDisplay}
            </TrackedLink>
            <TrackedLink href={BUSINESS.smsHref} event={EVENTS.textClick} eventProps={{ location: "hunter_hero" }} className={heroActions.contactLink}>
              <MessageSquare size={16} aria-hidden="true" /> Text us
            </TrackedLink>
            <TrackedLink href={`mailto:${BUSINESS.email}?subject=Free%20Hunter%20Diagnostic&body=${diagnosticBody}`}
              event={EVENTS.diagnosticCtaClick} eventProps={{ location: "hunter_hero", cta: "email" }}
              className={heroActions.contactLink}>
              <Mail size={16} aria-hidden="true" /> Email {BUSINESS.email}
            </TrackedLink>
          </div>
          <div className={heroActions.resourceActions}>
            <Link href={HUNTER_CHALLENGE_PATH} className={heroActions.resourceLink}>Free Weekly Hunter Challenge</Link>
            {diagnosticVisible && (
              <TrackedLink href="/hunter/diagnostic/assessment" event={EVENTS.diagnosticCtaClick} eventProps={{ location: "hunter_quiz" }}
                className={heroActions.resourceLink}>
                Take the short preliminary Hunter diagnostic
              </TrackedLink>
            )}
          </div>
          <div className="mt-4 grid items-stretch gap-3 md:grid-cols-2">
            <article className="flex min-w-0 flex-col rounded-lg border border-white/25 bg-white/5 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-gold">Phase 1{!phase1Open && " · Closed"}</p>
              <h2 className="mt-1 text-lg font-bold text-white">Winter Break Intensive</h2>
              <p className="mt-1 text-2xl font-bold tabular-nums text-white">{usd(phase1Open ? phase1Price : P.phase1)}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/85">Dec 26–31, 2026 · 10 AM–1 PM ET daily</p>
              <p className="pb-3 text-sm leading-relaxed text-white/85">{phase1Open ? `${sessions * 3} hours of live online instruction remaining · Prorated tuition available` : "18 hours of live online instruction (enrollment closed)"}</p>
              <p className="pb-3 text-sm">Advanced reading comprehension, no-calculator math and timed writing.</p>
              <div className="mt-auto border-t border-white/20 pt-3">
                <HunterSyllabusButtons tone="navy" location="hunter_phase1_card" />
              </div>
            </article>
            <article className="flex min-w-0 flex-col rounded-lg border border-white/25 bg-white/5 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-gold">Phase 2{openExamDates.length === 0 && " · Closed"}</p>
              <h2 className="mt-1 text-lg font-bold text-white">January Hunter Practice Test Academy</h2>
              <dl className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="min-w-0">
                  <dt className="text-xs font-semibold text-white/85">Phase 1 students</dt>
                  <dd className="text-xl font-bold tabular-nums text-white">{usd(P.mockWithPhase1)} <span className="text-sm font-medium">per exam</span></dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs font-semibold text-white/85">Standalone students</dt>
                  <dd className="text-xl font-bold tabular-nums text-white">{usd(P.mockStandalone)} <span className="text-sm font-medium">per exam</span></dd>
                </div>
              </dl>
              <p className="mt-2 border-t border-white/20 pt-2 text-xs leading-relaxed text-white/85">
                The {usd(P.mockWithPhase1)} rate requires verified, fully paid original $695 Phase 1 enrollment.
              </p>
              {bundleAvailable && <p className="mt-2 rounded-md bg-gold px-3 py-2 text-sm font-bold text-navy">Special offer: {usd(P.mockBundle)}/test when booking 3 or more together · Save $50/test</p>}
              <p className="mt-2 text-sm leading-relaxed text-white/85">Jan 2–24, 2027 · Eight weekend practice tests</p>
              <p className="text-sm leading-relaxed text-white/85">Includes a three-hour test and one-hour live review.</p>
            </article>
          </div>
          <p className="mt-4 border-t border-white/20 pt-3 text-sm font-semibold text-gold">Diagnose. Teach. Practice. Correct. Master.</p>
        </div>
      </section>

      {masterclassSchedule && (
        <section aria-labelledby="masterclass-title" className="container py-5">
          <h2 id="masterclass-title" className="text-xl font-bold text-navy">Free Hunter masterclass</h2>
          <p className="my-2">{masterclassSchedule}</p>
          <TrackedLink href={BUSINESS.smsHref + "?body=" + encodeURIComponent("I’d like to RSVP for the free Hunter masterclass.")}
            event={EVENTS.textClick} eventProps={{ location: "hunter_masterclass" }} className="button button-gold min-h-11">
            RSVP by text
          </TrackedLink>
        </section>
      )}

      <section id="hunter-challenge" aria-labelledby="hunter-challenge-title" className="scroll-mt-4 border-b border-line bg-cream py-5">
        <div className="container flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
          <p className="eyebrow blue">Free academic resources</p>
          <h2 id="hunter-challenge-title" className="mt-1 text-xl font-bold text-navy md:text-2xl">Free Hunter Weekly Challenge</h2>
          <p className="mt-2 text-sm leading-relaxed text-subtle">10 original questions, five advanced Reading and five no-calculator Math, with detailed explanations after submission. Free, no registration required.</p>
          {!challengeAvailable && <p className="mt-2 text-sm font-semibold text-navy">First edition launches December 14, 2026, at midnight Eastern.</p>}
          </div>
          <Link href={HUNTER_CHALLENGE_PATH} className="button button-gold min-h-11 w-full text-center sm:w-auto lg:shrink-0">{challengeAvailable ? "Take the free Hunter challenge" : "Explore the Hunter challenge"} <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section aria-labelledby="hunter-skills-title" className="bg-site-canvas py-6">
        <div className="container">
          <h2 id="hunter-skills-title" className="text-xl font-bold text-navy md:text-2xl">Academic preparation</h2>
          <div className="mt-3 grid items-stretch gap-3 md:grid-cols-3">
            {[
              { icon: BookOpen, title: "Reading", detail: "Inference, tone, structure, vocabulary, character motivation, evidence and distractor analysis." },
              { icon: Target, title: "Mathematics", detail: "Ratios, number theory, geometry, patterns, counting, probability and multi-step no-calculator reasoning." },
              { icon: PenLine, title: "Writing", detail: "Timed planning, organization, originality, clarity and feedback using the AhmedPrep writing rubric." },
            ].map(({ icon: Icon, title, detail }) => (
              <article key={title} className="flex flex-col rounded-lg border border-line bg-white p-4">
                <h3 className="flex items-center gap-2 text-base font-bold text-navy"><Icon size={18} className="text-brand" aria-hidden="true" />{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-subtle">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="hunter-admissions" className="container pb-6 text-sm leading-relaxed">
        <h2 id="hunter-admissions" className="text-xl font-bold text-navy">Hunter admissions for fall 2027</h2>
        <p className="my-2">School application deadline (extended) · December 18, 2026. Entrance exam · {HUNTER_OFFICIAL_EXAM}.
          Apply separately through Ravenna. AhmedPrep enrollment does not register your child for the exam.</p>
        <p>For seventh-grade entry, sixth graders must meet Hunter’s schooling requirements, live full-time in NYC as their primary residence as of September 1, 2026, and meet qualifying test requirements.{" "}
          <a className="font-bold text-navy underline" href={SOURCES["hunter-eligibility-2027"].url}>Check official score thresholds, alternative pathways and application instructions</a>.
        </p>
      </section>

      <HunterSyllabusSection />

      <section aria-labelledby="hunter-tuition-title" className="bg-site-canvas pb-8">
        <div className="container">
          <div className="grid items-stretch gap-4 lg:grid-cols-2 lg:gap-4">
            <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-line bg-white p-4 sm:p-4">
              <header className="flex flex-col gap-1 border-b border-line pb-2">
                <h2 id="hunter-tuition-title" className="text-xl font-bold text-navy md:text-2xl">Tuition</h2>
                <p className="text-sm text-subtle">Choose Phase 1, practice tests, or both.</p>
              </header>
              <dl className="divide-y divide-line text-sm">
                {pricing.filter((row) => !row.strong).map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-3 py-2.5">
                    <dt className="min-w-0 text-ink">{row.label}</dt>
                    <dd className="shrink-0 whitespace-nowrap font-semibold tabular-nums text-navy">{row.value}</dd>
                  </div>
                ))}
              </dl>
              {phase1Open && <p className="text-sm font-semibold text-navy">Prorated Phase 1: {usd(phase1Price)} for {sessions} remaining sessions.</p>}
              {bundleAvailable && <p className="rounded-md bg-cream p-3 text-sm font-bold text-navy">Standalone special: {usd(P.mockBundle)}/test when booking 3 or more upcoming tests together.</p>}
              {sessions === 6 && openExamDates.length === ALL && <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-lg border border-gold/40 bg-cream px-4 py-3">
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="text-xs font-bold uppercase tracking-wide text-navy">Complete program</p>
                  <p className="text-sm text-ink">Phase 1 + all eight practice tests</p>
                </div>
                <p className="text-2xl font-bold tabular-nums text-navy">{usd(P.phase1 + P.mockWithPhase1 * ALL)}</p>
              </div>}
              <p className="text-xs leading-relaxed text-subtle">All quotes are provisional. The discounted rate requires AhmedPrep verification of confirmed, fully paid original $695 Phase 1 enrollment.</p>
            </div>
            <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-line bg-white p-4 sm:p-4">
              <header className="flex flex-col gap-1 border-b border-line pb-2">
                <h2 id="hunter-test-day" className="scroll-mt-4 text-xl font-bold text-navy md:text-2xl">Practice test schedule</h2>
                <p className="text-sm text-subtle">Three-hour test at home. All times Eastern.</p>
              </header>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-[#d8e0e7] text-sm">
                {[
                  { label: "Test available by", time: HUNTER_MOCK_DAY.available },
                  { label: "Start no later than", time: HUNTER_MOCK_DAY.latestStart },
                  { label: "Submit by", time: HUNTER_MOCK_DAY.submitBy },
                  { label: "Same-day Zoom review", time: HUNTER_MOCK_DAY.review },
                ].map(({ label, time }) => (
                  <div key={label} className="flex min-h-14 min-w-0 flex-col items-center justify-center gap-0.5 bg-cream px-2 py-2 text-center">
                    <dt className="text-xs text-subtle">{label}</dt>
                    <dd className="text-base font-bold tabular-nums text-navy">{time}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-col gap-2">
                <p className="text-sm font-bold text-navy">January 2027 · Test dates</p>
                <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4" aria-label="Mock examination dates">
                  {HUNTER_MOCK_EXAMS.map((e) => (
                    <li key={e.date} className="rounded border border-line px-2 py-1.5 text-center text-xs font-semibold text-navy">{e.short}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-md border border-line bg-site-canvas px-3 py-2 text-xs leading-relaxed text-subtle">
                <h3 className="font-bold text-navy">Test-day instructions</h3>
                <p className="mt-1">Start by the stated cutoff to allow the full three hours. {HUNTER_MOCK_CLOCK_RULE}</p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <TrackedLink href="#enroll" event={EVENTS.hunterEnrollClick} eventProps={{ location: "hunter_bottom", cta: "enroll" }} className="button button-gold min-h-11">
              Request Hunter Enrollment <ArrowUpRight size={16} aria-hidden="true" />
            </TrackedLink>
            <TrackedLink href={BUSINESS.phoneHref} event={EVENTS.phoneClick} eventProps={{ location: "hunter_bottom" }} className="button button-outline min-h-11">Call {BUSINESS.phoneDisplay}</TrackedLink>
          </div>
          <div className="pt-3">
            <p className="text-center text-xs leading-relaxed text-subtle">AhmedPrep is an independent tutoring provider and is not affiliated with or endorsed by Hunter College High School.</p>
          </div>
        </div>
      </section>

      <HunterEnrollmentForm phase1Open={phase1Open} openExamDates={openExamDates} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: "AhmedPrep Hunter College High School Preparation",
          description:
            "Live online Hunter entrance exam preparation: a Phase 1 winter break Final Intensive covering Reading, Math and Writing, and Phase 2 full-length mock examinations with same-day live review.",
          provider: { "@type": "EducationalOrganization", name: "AhmedPrep", url: SITE_URL },
          offers: [
            ...(phase1Open ? [{ "@type": "Offer", name: "Phase 1 Winter Break Final Intensive (remaining sessions)", price: String(phase1Price), priceCurrency: "USD", url: absoluteUrl("/hunter") }] : []),
            {
              "@type": "Offer",
              name: "Phase 2 mock examination (verified Phase 1 students)",
              description: "Per examination. Requires verified, fully paid original $695 Phase 1 enrollment.",
              price: String(P.mockWithPhase1),
              priceCurrency: "USD",
              url: absoluteUrl("/hunter"),
            },
            {
              "@type": "Offer",
              name: "Phase 2 mock examination (standalone)",
              description: "Per examination.",
              price: String(P.mockStandalone),
              priceCurrency: "USD",
              url: absoluteUrl("/hunter"),
            },
            ...(bundleAvailable ? [{ "@type": "Offer", name: "Phase 2 standalone bundle", description: "Per test when booking three or more upcoming tests together.", price: String(P.mockBundle), priceCurrency: "USD", url: absoluteUrl("/hunter") }] : []),
          ],
        }}
      />
    </>
  )
}
