import type { Metadata } from "next"
import Link from "next/link"
import { HUNTER_CHALLENGE_PATH } from "@/lib/hunter-weekly-challenge"
import { getPublishedHunterEditions } from "@/lib/hunter-weekly-challenge-editions"
import { ArrowUpRight, BookOpen, Download, Eye, MessageSquare, PenLine, Target } from "lucide-react"
import { Breadcrumbs, JsonLd } from "@/components/landing/primitives"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { BUSINESS, SITE_URL } from "@/lib/business"
import { absoluteUrl, baseOpenGraph } from "@/lib/seo"
import { connection } from "next/server"
import { HunterEnrollmentForm } from "@/components/landing/hunter-enrollment-form"
import {
  HUNTER_MOCK_EXAMS,
  HUNTER_MOCK_DAY,
  HUNTER_MOCK_CLOCK_RULE,
  HUNTER_OFFICIAL_EXAM,
  HUNTER_PRICES,
  availableMockExams,
  isHunterEnrollmentOpen,
  usd,
} from "@/lib/hunter-inquiry"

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
    description: `Phase 1 Final Intensive, December 26–31 (${usd(P.phase1)}). Phase 2 mock exams January 2–24 with live Zoom review: ${usd(P.mockWithPhase1)} per exam for Phase 1 students, ${usd(P.mockStandalone)} standalone.`,
  },
}

const pricing = [
  { label: "Phase 1 Winter Break Final Intensive", value: usd(P.phase1) },
  { label: "Practice test · Verified Phase 1 student", value: `${usd(P.mockWithPhase1)} each` },
  { label: "Practice test · Standalone student", value: `${usd(P.mockStandalone)} each` },
  { label: "All eight tests · Verified Phase 1 student", value: usd(P.mockWithPhase1 * ALL) },
  { label: "Phase 1 plus all eight mock examinations", value: usd(P.phase1 + P.mockWithPhase1 * ALL), strong: true },
]

export default async function HunterPage() {
  await connection()
  const challengeAvailable = getPublishedHunterEditions().length > 0
  const phase1Open = isHunterEnrollmentOpen()
  const openExamDates = availableMockExams().map((e) => e.date)
  return (
    <>
      <Breadcrumbs items={[{ label: "Hunter Prep", href: "/hunter" }]} />

      <section aria-labelledby="hunter-title" className="bg-navy text-white">
        <div className="container py-8 md:py-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="eyebrow gold">Hunter College High School Entrance Exam Prep</p>
            {(phase1Open || openExamDates.length > 0) && (
              <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#11603A]">Now enrolling</span>
            )}
          </div>
          <h1 id="hunter-title" className="mt-2 text-[1.75rem] font-bold leading-tight tracking-tight text-white md:text-[2.25rem]">
            Hunter Entrance Exam Preparation
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-white/85 md:text-base">
            Advanced Reading, no-calculator Math and timed Writing. Entrance exam: {HUNTER_OFFICIAL_EXAM}.
          </p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <article className="min-w-0 rounded-lg border border-white/25 bg-white/5 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-gold">Phase 1{!phase1Open && " · Closed"}</p>
              <h2 className="mt-1 text-lg font-bold text-white">Winter Break Intensive</h2>
              <p className="mt-1 text-2xl font-bold tabular-nums text-white">{usd(P.phase1)}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/85">Dec 26–31, 2026 · 10 AM–1 PM ET daily</p>
              <p className="text-sm leading-relaxed text-white/85">18 hours of live online instruction</p>
              <p className="mt-3 text-xs font-medium text-white/90">See exactly what students learn during the six-day intensive.</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a href="/hunter/syllabus.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-gold bg-gold px-3 py-2 text-sm font-bold text-navy hover:bg-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  <Eye size={16} aria-hidden="true" /> View Phase 1 syllabus
                </a>
                <a href="/hunter/syllabus.pdf?download=1" download="AhmedPrep_Hunter_Final_Intensive_2027_Parent_Syllabus.pdf" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/60 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  <Download size={16} aria-hidden="true" /> Download PDF
                </a>
              </div>
            </article>
            <article className="min-w-0 rounded-lg border border-white/25 bg-white/5 p-4">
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
                The {usd(P.mockWithPhase1)} rate requires verified, fully paid Phase 1 enrollment.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/85">Jan 2–24, 2027 · Eight weekend practice tests</p>
              <p className="text-sm leading-relaxed text-white/85">Includes a three-hour test and one-hour live review.</p>
            </article>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <TrackedLink href="#enroll" event={EVENTS.hunterEnrollClick} eventProps={{ location: "hunter_hero", cta: "enroll" }} className="button button-gold min-h-11">
              Request Hunter Enrollment <ArrowUpRight size={16} aria-hidden="true" />
            </TrackedLink>
            <TrackedLink href={BUSINESS.smsHref} event={EVENTS.textClick} eventProps={{ location: "hunter_hero" }} className="button button-outline min-h-11">
              Text AhmedPrep <MessageSquare size={16} aria-hidden="true" />
            </TrackedLink>
            <a href="#hunter-challenge" className="button button-outline min-h-11">Free Hunter Challenge <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <p className="mt-4 border-t border-white/20 pt-3 text-sm font-semibold text-gold">Diagnose. Teach. Practice. Correct. Master.</p>
        </div>
      </section>

      <section id="hunter-challenge" aria-labelledby="hunter-challenge-title" className="scroll-mt-4 border-b border-line bg-cream py-6">
        <div className="container">
          <p className="eyebrow blue">Free academic resources</p>
          <h2 id="hunter-challenge-title" className="mt-1 text-xl font-bold text-navy md:text-2xl">Free Hunter Weekly Challenge</h2>
          <p className="mt-2 text-sm leading-relaxed text-subtle">10 original questions, five advanced Reading and five no-calculator Math, with detailed explanations after submission. Free, no registration required.</p>
          {!challengeAvailable && <p className="mt-2 text-sm font-semibold text-navy">First edition launches December 14, 2026, at midnight Eastern.</p>}
          <Link href={HUNTER_CHALLENGE_PATH} className="button button-gold mt-3">{challengeAvailable ? "Take the free Hunter challenge" : "Explore the Hunter challenge"} <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section aria-labelledby="hunter-skills-title" className="bg-site-canvas py-8">
        <div className="container">
          <h2 id="hunter-skills-title" className="text-xl font-bold text-navy md:text-2xl">Academic preparation</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              { icon: BookOpen, title: "Reading", detail: "Inference, tone, structure, vocabulary, character motivation, evidence and distractor analysis." },
              { icon: Target, title: "Mathematics", detail: "Ratios, number theory, geometry, patterns, counting, probability and multi-step no-calculator reasoning." },
              { icon: PenLine, title: "Writing", detail: "Timed planning, organization, originality, clarity and feedback using the AhmedPrep writing rubric." },
            ].map(({ icon: Icon, title, detail }) => (
              <article key={title} className="rounded-lg border border-line bg-white p-4">
                <h3 className="flex items-center gap-2 text-base font-bold text-navy"><Icon size={18} className="text-brand" aria-hidden="true" />{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-subtle">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="hunter-tuition-title" className="bg-site-canvas pb-8">
        <div className="container">
          <div className="grid items-stretch gap-4 lg:grid-cols-2 lg:gap-6">
            <div className="flex min-w-0 flex-col gap-4 rounded-xl border border-line bg-white p-4 sm:p-5">
              <header className="flex flex-col gap-1 border-b border-line pb-3">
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
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-lg border border-gold/40 bg-cream px-4 py-3">
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="text-xs font-bold uppercase tracking-wide text-navy">Complete program</p>
                  <p className="text-sm text-ink">Phase 1 + all eight practice tests</p>
                </div>
                <p className="text-2xl font-bold tabular-nums text-navy">{usd(P.phase1 + P.mockWithPhase1 * ALL)}</p>
              </div>
              <p className="text-xs leading-relaxed text-subtle">All quotes are provisional. The discounted rate requires AhmedPrep verification of confirmed, fully paid Phase 1 enrollment.</p>
            </div>
            <div className="flex min-w-0 flex-col gap-4 rounded-xl border border-line bg-white p-4 sm:p-5">
              <header className="flex flex-col gap-1 border-b border-line pb-3">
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
                  <div key={label} className="flex min-w-0 flex-col gap-1 bg-cream px-3 py-2.5">
                    <dt className="text-xs text-subtle">{label}</dt>
                    <dd className="text-base font-bold tabular-nums text-navy">{time}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-col gap-2">
                <p className="text-sm font-bold text-navy">January 2027 · Test dates</p>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Mock examination dates">
                  {HUNTER_MOCK_EXAMS.map((e) => (
                    <li key={e.date} className="rounded border border-line px-2 py-2 text-center text-xs font-semibold text-navy">{e.short}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-md border border-line bg-site-canvas px-3 py-3 text-sm leading-relaxed text-subtle">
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
            { "@type": "Offer", name: "Phase 1 Winter Break Final Intensive", price: String(P.phase1), priceCurrency: "USD", url: absoluteUrl("/hunter") },
            {
              "@type": "Offer",
              name: "Phase 2 mock examination (verified Phase 1 students)",
              description: "Per examination. Requires verified, fully paid Phase 1 enrollment.",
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
          ],
        }}
      />
    </>
  )
}
