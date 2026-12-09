import type { Metadata } from "next"
import { ArrowUpRight, BookOpen, CalendarDays, CheckCircle2, Clock, Laptop, MessageSquare, PenLine, Target } from "lucide-react"
import { Breadcrumbs, JsonLd, Section } from "@/components/landing/primitives"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { BUSINESS, SITE_URL } from "@/lib/business"
import { absoluteUrl, baseOpenGraph } from "@/lib/seo"
import { connection } from "next/server"
import { HunterEnrollmentForm } from "@/components/landing/hunter-enrollment-form"
import {
  HUNTER_MOCK_EXAMS,
  HUNTER_MOCK_FORMAT,
  HUNTER_MOCK_REVIEW,
  HUNTER_OFFICIAL_EXAM,
  HUNTER_PRICES,
  availableMockExams,
  isHunterEnrollmentOpen,
  usd,
} from "@/lib/hunter-inquiry"

const ALL = HUNTER_MOCK_EXAMS.length
const P = HUNTER_PRICES

export const metadata: Metadata = {
  title: "Hunter College High School Entrance Exam Prep | AhmedPrep",
  description: `AhmedPrep Hunter prep. Phase 1 Final Intensive: live online December 26–31, 2026, 10 AM–1 PM ET, 18 hours, ${usd(P.phase1)}. Phase 2: eight mock exams with same-day live review, ${usd(P.mockWithPhase1)} each for verified Phase 1 students or ${usd(P.mockStandalone)} each standalone.`,
  alternates: { canonical: absoluteUrl("/hunter") },
  openGraph: {
    ...baseOpenGraph,
    url: absoluteUrl("/hunter"),
    title: "Hunter College High School Entrance Exam Prep | AhmedPrep",
    description: `Phase 1 Final Intensive, December 26–31 (${usd(P.phase1)}). Phase 2 mock exams January 2–24 with live Zoom review: ${usd(P.mockWithPhase1)} per exam for Phase 1 students, ${usd(P.mockStandalone)} standalone.`,
  },
}

const facts = [
  { icon: CalendarDays, value: "Dec 26–31", detail: "Phase 1 winter break intensive" },
  { icon: Clock, value: "10 AM–1 PM ET", detail: "18 live hours" },
  { icon: Laptop, value: "8 Mock Exams", detail: "Phase 2 · Jan 2–24, 2027" },
  { icon: Target, value: usd(P.phase1), detail: "Phase 1 tuition" },
]

const pricing = [
  { label: "Phase 1 Winter Break Final Intensive", value: usd(P.phase1) },
  { label: "Mock examination, verified Phase 1 student", value: `${usd(P.mockWithPhase1)} each` },
  { label: "Mock examination, standalone", value: `${usd(P.mockStandalone)} each` },
  { label: "All eight mock examinations, Phase 1 student", value: usd(P.mockWithPhase1 * ALL) },
  { label: "All eight mock examinations, standalone", value: usd(P.mockStandalone * ALL) },
  { label: "Phase 1 plus all eight mock examinations", value: usd(P.phase1 + P.mockWithPhase1 * ALL), strong: true },
]

const learning = [
  "Advanced Reading Comprehension",
  "No-calculator Math reasoning",
  "Timed Writing preparation",
  "Diagnostic skill analysis",
  "Practice tests and detailed review",
  "Mnemonics, traps, tactics, and test-day strategy",
  "Progress guidance based on actual weaknesses",
]

export default async function HunterPage() {
  await connection()
  const phase1Open = isHunterEnrollmentOpen()
  const openExamDates = availableMockExams().map((e) => e.date)
  return (
    <>
      <Breadcrumbs items={[{ label: "Hunter Prep", href: "/hunter" }]} />

      <section className="bg-navy text-white">
        <div className="container grid gap-8 py-14 md:py-18 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <p className="eyebrow gold">Hunter College High School Entrance Exam Prep</p>
            <h1 className="mt-3 max-w-3xl text-balance text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
              Hunter Final Intensive
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-white/85">
              Focused, advanced preparation for serious Hunter applicants. AhmedPrep teaches the test through hard original practice,
              precise explanations, strategy, error analysis, and repeated review.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {facts.map(({ icon: Icon, value, detail }) => (
                <div key={value} className="rounded-xl border border-white/20 bg-white/5 p-4">
                  <Icon size={20} className="text-gold" aria-hidden="true" />
                  <p className="mt-2 text-xl font-extrabold text-white">{value}</p>
                  <p className="text-sm text-white/70">{detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href="#enroll"
                event={EVENTS.hunterEnrollClick}
                eventProps={{ location: "hunter_hero", cta: "enroll" }}
                className="button button-gold button-lg"
              >
                Enroll in Hunter Intensive <ArrowUpRight size={17} aria-hidden="true" />
              </TrackedLink>
              <TrackedLink
                href={BUSINESS.smsHref}
                event={EVENTS.textClick}
                eventProps={{ location: "hunter_hero" }}
                className="button button-outline button-lg"
              >
                Text AhmedPrep <MessageSquare size={17} aria-hidden="true" />
              </TrackedLink>
            </div>
          </div>

          <aside className="rounded-2xl border border-gold/45 bg-cream p-6 text-navy shadow-xl sm:p-7">
            <p className="text-xs font-extrabold uppercase tracking-wider text-brand">AhmedPrep Way of Learning</p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy">Diagnose. Teach. Practice. Correct. Master.</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              Every missed question becomes a lesson. Students learn why the correct answer works, why the distractors fail, and how to
              recognize the same trap next time.
            </p>
            <ul className="mt-5 space-y-2">
              {learning.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-ink">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#087850]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <Section
        eyebrow="What students prepare for"
        title="Reading, Math, and Writing under real test pressure"
        intro="AhmedPrep’s Hunter preparation is built around hard reasoning, precise reading, efficient no-calculator problem solving, and clear timed writing."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-line bg-white p-6">
            <BookOpen className="text-brand" aria-hidden="true" />
            <h3 className="mt-3 text-xl font-extrabold text-navy">Reading</h3>
            <p className="mt-2 text-sm leading-relaxed text-subtle">
              Inference, tone, structure, vocabulary in context, character motivation, evidence, and difficult distractor analysis.
            </p>
          </article>
          <article className="rounded-xl border border-line bg-white p-6">
            <Target className="text-brand" aria-hidden="true" />
            <h3 className="mt-3 text-xl font-extrabold text-navy">Math</h3>
            <p className="mt-2 text-sm leading-relaxed text-subtle">
              Ratios, number theory, geometry, patterns, counting, probability, algebraic reasoning, and multi-step no-calculator problems.
            </p>
          </article>
          <article className="rounded-xl border border-line bg-white p-6">
            <PenLine className="text-brand" aria-hidden="true" />
            <h3 className="mt-3 text-xl font-extrabold text-navy">Writing</h3>
            <p className="mt-2 text-sm leading-relaxed text-subtle">
              Timed planning, organization, originality, detail, clarity, and direct feedback using the AhmedPrep writing rubric.
            </p>
          </article>
        </div>
      </Section>

      <Section
        tone="navy"
        eyebrow="Free Hunter Challenge"
        title="See how your student thinks before enrolling"
        intro="A free AhmedPrep Hunter Challenge is being prepared with original advanced Reading and Math questions, detailed explanations, and a readiness report."
      >
        <div className="rounded-xl border border-white/20 bg-white/5 p-6">
          <p className="text-lg font-extrabold text-white">Coming next: 10-question AhmedPrep Hunter Challenge</p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
            Five advanced Reading questions and five difficult Math questions. No calculator. Full explanations after submission.
          </p>
        </div>
      </Section>

      <Section
        eyebrow="Phase 1 · Phase 2"
        title="Intensive instruction, then full-length practice"
        intro={`Phase 1 uses winter break for concentrated instruction. Phase 2 adds timed mock examinations before the official entrance examination on ${HUNTER_OFFICIAL_EXAM}.`}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <article className="flex flex-col gap-2 rounded-xl border border-line bg-white p-6">
            <p className="text-xs font-extrabold uppercase tracking-wider text-brand">Phase 1 · Winter Break Final Intensive</p>
            <p className="text-3xl font-black text-navy">{usd(P.phase1)}</p>
            <p className="text-sm leading-relaxed text-subtle">
              December 26–31, 2026 · 10:00 AM–1:00 PM ET · Live Online · 18 Hours · Reading · Math · Writing
            </p>
          </article>
          <article className="flex flex-col gap-2 rounded-xl border border-line bg-white p-6">
            <p className="text-xs font-extrabold uppercase tracking-wider text-brand">Phase 2 · Mock Examinations</p>
            <p className="text-3xl font-black text-navy">
              {usd(P.mockWithPhase1)} <span className="text-base font-bold text-subtle">or {usd(P.mockStandalone)} per exam</span>
            </p>
            <p className="text-sm leading-relaxed text-subtle">
              {HUNTER_MOCK_FORMAT} {HUNTER_MOCK_REVIEW}. Choose individual dates or all eight.
            </p>
            <ul className="mt-1 flex flex-wrap gap-1.5" aria-label="Mock examination dates">
              {HUNTER_MOCK_EXAMS.map((e) => (
                <li key={e.date} className="rounded-md border border-line px-2 py-1 text-xs font-bold text-navy">
                  {e.short}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-4 rounded-2xl border border-gold/40 bg-cream p-6 sm:p-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              <h3 className="text-xl font-extrabold text-navy">Tuition</h3>
              <dl className="flex flex-col divide-y divide-gold/30 text-sm">
                {pricing.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4 py-2">
                    <dt className={row.strong ? "font-extrabold text-navy" : "text-ink"}>{row.label}</dt>
                    <dd className={`whitespace-nowrap ${row.strong ? "text-xl font-black" : "font-bold"} text-navy`}>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs leading-relaxed text-subtle">
                Each mock examination includes the one-hour live review. The {usd(P.mockWithPhase1)} rate requires confirmed, fully paid
                Phase 1 enrollment, verified by AhmedPrep. All quotes are provisional until approved.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-3">
              <TrackedLink
                href="#enroll"
                event={EVENTS.hunterEnrollClick}
                eventProps={{ location: "hunter_bottom", cta: "enroll" }}
                className="button button-gold"
              >
                Enroll in Hunter Intensive <ArrowUpRight size={16} aria-hidden="true" />
              </TrackedLink>
              <TrackedLink
                href={BUSINESS.phoneHref}
                event={EVENTS.phoneClick}
                eventProps={{ location: "hunter_bottom" }}
                className="button button-outline"
              >
                Call {BUSINESS.phoneDisplay}
              </TrackedLink>
            </div>
          </div>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-subtle">
          AhmedPrep is an independent tutoring provider and is not affiliated with or endorsed by Hunter College High School.
        </p>
      </Section>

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
