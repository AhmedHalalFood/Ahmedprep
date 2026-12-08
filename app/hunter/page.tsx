import type { Metadata } from "next"
import { ArrowUpRight, BookOpen, CalendarDays, CheckCircle2, Clock, Laptop, MessageSquare, PenLine, Target } from "lucide-react"
import { Breadcrumbs, JsonLd, Section } from "@/components/landing/primitives"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { BUSINESS, SITE_URL } from "@/lib/business"
import { absoluteUrl, baseOpenGraph } from "@/lib/seo"
import { connection } from "next/server"
import { HunterEnrollmentForm } from "@/components/landing/hunter-enrollment-form"
import { isHunterEnrollmentOpen } from "@/lib/hunter-inquiry"

export const metadata: Metadata = {
  title: "Hunter College High School Entrance Exam Prep | AhmedPrep",
  description:
    "AhmedPrep Hunter College High School Final Intensive: live online December 26–31, 2026, 10 AM–1 PM ET. 18 hours of advanced Reading, Math, and Writing preparation. Tuition $695.",
  alternates: { canonical: absoluteUrl("/hunter") },
  openGraph: {
    ...baseOpenGraph,
    url: absoluteUrl("/hunter"),
    title: "Hunter College High School Entrance Exam Prep | AhmedPrep",
    description:
      "Live online Hunter Final Intensive, December 26–31. Advanced Reading, Math, Writing, diagnostics, practice, and strategy. Tuition $695.",
  },
}

const facts = [
  { icon: CalendarDays, value: "Dec 26–31", detail: "Winter break intensive" },
  { icon: Clock, value: "10 AM–1 PM ET", detail: "18 live hours" },
  { icon: Laptop, value: "Live Online", detail: "Join from anywhere in NYC" },
  { icon: Target, value: "$695", detail: "Total tuition" },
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
  const enrollmentOpen = isHunterEnrollmentOpen()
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
        eyebrow="Hunter Final Intensive"
        title="Six focused days. One clear goal."
        intro="Use winter break for concentrated preparation before the January entrance exam."
      >
        <div className="rounded-2xl border border-gold/40 bg-cream p-6 sm:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <p className="text-3xl font-black text-navy">$695</p>
              <p className="mt-1 font-semibold text-ink">Total tuition</p>
              <p className="mt-4 text-sm leading-relaxed text-subtle">
                December 26–31, 2026 · 10:00 AM–1:00 PM ET · Live Online · 18 Hours · Reading · Math · Writing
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

      <HunterEnrollmentForm open={enrollmentOpen} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: "AhmedPrep Hunter College High School Final Intensive",
          description: "Live online Hunter entrance exam preparation covering Reading, Math, Writing, diagnostics, practice, and strategy.",
          provider: { "@type": "EducationalOrganization", name: "AhmedPrep", url: SITE_URL },
          offers: { "@type": "Offer", price: "695", priceCurrency: "USD", url: absoluteUrl("/hunter") },
        }}
      />
    </>
  )
}
