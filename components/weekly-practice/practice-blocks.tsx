import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { AnswerReveal } from "@/components/weekly-practice/answer-reveal"
import { WeeklyPracticeViewTracker } from "@/components/weekly-practice/weekly-practice-view-tracker"
import { EVENTS } from "@/lib/analytics"
import { CLASS_TYPES, FREE_CLASS, getNextClass, getUpcomingClasses, rsvpHref, scheduleSummary } from "@/lib/free-class"
import {
  CHOICE_LETTERS,
  WEEKLY_PRACTICE_DIGITAL_SAT_PATH,
  WEEKLY_PRACTICE_PATH,
  WEEKLY_PRACTICE_SHSAT_PATH,
  formatPracticeDate,
  practiceSlugFor,
  type PracticeChallenge,
  type WeeklyPracticeQuestion,
  type WeeklyPracticeTest,
} from "@/lib/weekly-practice"

export const PROGRAMS = {
  SHSAT: { href: "/shsat-prep", label: "Explore the AhmedPrep SHSAT program", classType: "shsat" },
  "Digital SAT": { href: "/digital-sat-prep", label: "Explore the AhmedPrep Digital SAT program", classType: "digital_sat" },
} as const

function letterFor(choices: string[] | undefined, answer: string) {
  const index = choices?.indexOf(answer) ?? -1
  return index >= 0 ? `${CHOICE_LETTERS[index]}. ${answer}` : answer
}

function Choices({ choices }: { choices?: string[] }) {
  if (!choices) return <p className="mt-3 text-sm italic text-subtle">Grid-in: no answer choices.</p>
  return (
    <ol className="mt-4 flex flex-col gap-2" aria-label="Answer choices">
      {choices.map((choice, c) => (
        <li key={choice} className="flex gap-3 leading-relaxed text-ink">
          <span className="font-extrabold text-navy" aria-hidden="true">
            {CHOICE_LETTERS[c]}.
          </span>
          <span>
            <span className="sr-only">Choice {CHOICE_LETTERS[c]}: </span>
            {choice}
          </span>
        </li>
      ))}
    </ol>
  )
}

function Explanation({ q }: { q: WeeklyPracticeQuestion }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-bold text-navy">Correct answer: {letterFor(q.choices, q.correctAnswer)}</p>
      {q.explanation.map((e) => (
        <p key={e.slice(0, 40)} className="leading-relaxed text-ink">
          {e}
        </p>
      ))}
      <div className="mt-2 flex flex-col gap-2 border-l-4 border-gold bg-warm p-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-gold-deep">{q.testType} Strategy Tip</h3>
        <p className="leading-relaxed text-ink">{q.strategy}</p>
        {q.strategyPrompt && <p className="font-semibold leading-relaxed text-navy">{q.strategyPrompt}</p>}
        {q.strategyExample && (
          <dl className="flex flex-col gap-1 leading-relaxed text-ink">
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-extrabold text-navy">Expected:</dt>
              <dd>{q.strategyExample.expected}</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-extrabold text-navy">Instead:</dt>
              <dd>{q.strategyExample.instead}</dd>
            </div>
            <p className="mt-1 font-semibold text-navy">{q.strategyExample.conclusion}</p>
          </dl>
        )}
      </div>
    </div>
  )
}

function Meta({ q }: { q: WeeklyPracticeQuestion }) {
  return (
    <p className="text-xs font-extrabold uppercase tracking-wider text-brand">
      {q.label ?? `${q.testType} · ${q.topic}`} <span className="text-subtle">· </span>
      <time dateTime={q.publishedDate} className="text-subtle">
        {formatPracticeDate(q.publishedDate)}
      </time>
    </p>
  )
}

function nextClassFor(q: WeeklyPracticeQuestion) {
  const type = PROGRAMS[q.testType].classType
  const next = getNextClass()
  const session = getUpcomingClasses(6).find((c) => c.type === type) ?? next
  if (!session) return undefined
  const isThisSunday = session.isoDate === next?.isoDate
  return { session, when: isThisSunday ? `this Sunday, ${session.compactLabel},` : `on Sunday, ${session.compactLabel},` }
}

function SundayClassCta({ q, tracking }: { q: WeeklyPracticeQuestion; tracking: { test_type: string; week: string } }) {
  const next = nextClassFor(q)
  if (!next) {
    const summary = scheduleSummary()
    if (!summary.paused) return null
    return (
      <div className="flex flex-col gap-4 border border-line bg-white p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex flex-col gap-2">
          <h3 className="text-pretty text-xl font-extrabold leading-snug text-navy">Want More {q.testType} Practice?</h3>
          <p className="leading-relaxed text-ink">{summary.upcomingChange}</p>
        </div>
        <TrackedLink
          href={FREE_CLASS.path}
          event={EVENTS.weeklyPracticeSundayCta}
          eventProps={{ location: "weekly_practice", class_date: "paused", ...tracking }}
          className="button button-outline shrink-0 justify-center"
        >
          See Free Sunday Class Updates <ArrowUpRight size={17} aria-hidden="true" />
        </TrackedLink>
      </div>
    )
  }
  const { session, when } = next
  return (
    <div className="flex flex-col gap-4 border border-line bg-white p-6 md:flex-row md:items-center md:justify-between md:p-8">
      <div className="flex flex-col gap-2">
        <h3 className="text-pretty text-xl font-extrabold leading-snug text-navy">Want More {q.testType} Practice?</h3>
        <p className="leading-relaxed text-ink">
          Join AhmedPrep&apos;s {CLASS_TYPES[session.type].title} {when} from {session.timeLabel}. Practice {q.testType}-style
          questions, learn test-taking strategies and review common traps live.
        </p>
      </div>
      <TrackedLink
        href={rsvpHref(session)}
        event={EVENTS.weeklyPracticeSundayCta}
        eventProps={{ location: "weekly_practice", class_type: session.type, class_date: session.isoDate, ...tracking }}
        className="button button-gold button-lg shrink-0 justify-center"
      >
        Reserve My Free Seat <ArrowUpRight size={17} aria-hidden="true" />
      </TrackedLink>
    </div>
  )
}

function DiagnosticCta({ tracking }: { tracking: { test_type: string; week: string } }) {
  return (
    <div className="flex flex-col gap-4 border border-line bg-white p-6 md:flex-row md:items-center md:justify-between md:p-8">
      <div className="flex flex-col gap-2">
        <h3 className="text-pretty text-lg font-extrabold leading-snug text-navy">Need a personalized study plan?</h3>
        <p className="leading-relaxed text-ink">
          Take the Free AhmedPrep Diagnostic to identify strengths, weaknesses and priority areas.
        </p>
      </div>
      <TrackedLink
        href="/free-diagnostic"
        event={EVENTS.weeklyPracticeDiagnosticCta}
        eventProps={{ location: "weekly_practice", ...tracking }}
        className="button button-outline button-lg shrink-0 justify-center"
      >
        Book a Free Diagnostic <ArrowUpRight size={17} aria-hidden="true" />
      </TrackedLink>
    </div>
  )
}

function QuickChallenge({
  challenge,
  tracking,
}: {
  challenge: PracticeChallenge
  tracking: { location: string; test_type: WeeklyPracticeTest; week: string }
}) {
  return (
    <>
      <p className="mt-3 font-semibold leading-relaxed text-navy">{challenge.question}</p>
      <Choices choices={challenge.choices} />
      <div className="mt-5">
        <AnswerReveal label="Show Answer" trackingProps={tracking}>
          <p className="font-bold text-navy">Correct answer: {letterFor(challenge.choices, challenge.correctAnswer)}</p>
        </AnswerReveal>
      </div>
    </>
  )
}

/** Full featured question with hidden answer, quick challenge and CTAs. */
export function FeaturedPractice({ q, location }: { q: WeeklyPracticeQuestion; location: string }) {
  const tracking = { test_type: q.testType, week: q.publishedDate }
  const slug = practiceSlugFor(q.testType)
  const program = PROGRAMS[q.testType]

  return (
    <div className="flex flex-col gap-6">
      <WeeklyPracticeViewTracker testType={q.testType} week={q.publishedDate} />
      <article aria-labelledby={`${slug}-featured-title`} className="border border-line border-t-4 border-t-gold bg-white p-6 md:p-8">
        <Meta q={q} />
        <h3 id={`${slug}-featured-title`} className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-navy md:text-3xl">
          {q.heading ?? `${q.testType} Question of the Week`}
        </h3>
        {q.image && (
          <Image
            src={q.image.src}
            alt={q.image.alt}
            width={q.image.width}
            height={q.image.height}
            sizes="(min-width: 768px) 704px, 100vw"
            priority
            className="mt-5 h-auto w-full border border-line"
          />
        )}
        {q.stem && (
          <blockquote className="mt-5 border-l-4 border-brand bg-brand-soft p-4 text-pretty text-lg leading-relaxed text-navy">
            {q.stem}
          </blockquote>
        )}
        <p className="mt-5 text-pretty text-lg font-semibold leading-relaxed text-navy">{q.question}</p>
        <Choices choices={q.choices} />
        <div className="mt-6 border-t border-line pt-6">
          <AnswerReveal trackingProps={{ location: `${location}_main`, ...tracking }}>
            <Explanation q={q} />
          </AnswerReveal>
        </div>
      </article>

      {q.challenge && (
        <article aria-labelledby={`${slug}-challenge-title`} className="border border-line bg-white p-6 md:p-8">
          <h3 id={`${slug}-challenge-title`} className="text-xl font-extrabold tracking-tight text-navy">
            Try This Quick Challenge
          </h3>
          <QuickChallenge challenge={q.challenge} tracking={{ location: `${location}_challenge`, ...tracking }} />
        </article>
      )}

      <SundayClassCta q={q} tracking={tracking} />
      <DiagnosticCta tracking={tracking} />

      <Link href={program.href} className="text-link self-start">
        {program.label} <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </div>
  )
}

/** Past questions for one test, each with its own hidden answer. */
export function PracticeArchive({ testType, items }: { testType: WeeklyPracticeTest; items: WeeklyPracticeQuestion[] }) {
  const slug = practiceSlugFor(testType)
  if (items.length === 0) return null
  return (
    <section aria-labelledby={`${slug}-archive-title`} className="bg-white py-14">
      <div className="container flex max-w-3xl flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="eyebrow blue">{testType} archive</p>
          <h2 id={`${slug}-archive-title`} className="scroll-mt-24 text-balance text-3xl font-extrabold tracking-tight text-navy">
            Previous {testType} Practice Questions
          </h2>
        </div>
        <ol className="flex flex-col gap-5">
          {items.map((q) => (
            <li key={q.publishedDate} className="border border-line bg-white p-5 md:p-6">
              <Meta q={q} />
              {q.stem && <p className="mt-2 leading-relaxed text-ink">{q.stem}</p>}
              <p className="mt-2 font-semibold leading-relaxed text-navy">{q.question}</p>
              <Choices choices={q.choices} />
              <div className="mt-5 border-t border-line pt-4">
                <AnswerReveal trackingProps={{ location: "weekly_practice_previous", test_type: q.testType, week: q.publishedDate }}>
                  <Explanation q={q} />
                </AnswerReveal>
              </div>
              {q.challenge && (
                <div className="mt-5 border-t border-line pt-4">
                  <h3 className="text-xl font-extrabold tracking-tight text-navy">Try This Quick Challenge</h3>
                  <QuickChallenge
                    challenge={q.challenge}
                    tracking={{ location: "weekly_practice_previous_challenge", test_type: q.testType, week: q.publishedDate }}
                  />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** The preserved 10-question SHSAT quiz entry point. */
export function ShsatQuizCard() {
  return (
    <div className="rounded-xl border border-gold bg-white p-5 sm:p-6">
      <p className="text-xs font-extrabold uppercase tracking-wider text-brand">Free SHSAT challenge</p>
      <h3 className="mt-1 text-xl font-extrabold text-navy">Ready for 10 challenging SHSAT questions?</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink">
        Complete all 10 Math and ELA questions before unlocking the score, answer key, worked explanations and tips.
      </p>
      <Link href="/weekly-shsat-challenge" className="button button-gold mt-4">
        Take the full weekly SHSAT quiz <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </div>
  )
}

const NAV_ITEMS = [
  { href: WEEKLY_PRACTICE_PATH, label: "All Practice" },
  { href: WEEKLY_PRACTICE_SHSAT_PATH, label: "SHSAT" },
  { href: WEEKLY_PRACTICE_DIGITAL_SAT_PATH, label: "Digital SAT" },
  { href: "/weekly-practice/hunter", label: "Hunter" },
] as const

export function PracticeNav({ current }: { current: (typeof NAV_ITEMS)[number]["href"] }) {
  return (
    <nav aria-label="Weekly practice sections" className="border-b border-line bg-white">
      <div className="container max-w-3xl">
        <ul className="flex gap-1 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const active = item.href === current
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-12 items-center border-b-4 px-4 text-sm font-extrabold uppercase tracking-wider transition-colors ${
                    active ? "border-gold text-navy" : "border-transparent text-subtle hover:text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}

export function PracticeHero({ eyebrow, title, intro, id }: { eyebrow: string; title: string; intro: string; id: string }) {
  return (
    <section aria-labelledby={id} className="bg-white py-14 md:py-20">
      <div className="container max-w-3xl">
        <p className="eyebrow blue">{eyebrow}</p>
        <h1 id={id} className="mt-3 text-balance text-4xl font-extrabold leading-tight tracking-tight text-navy md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 text-pretty text-lg leading-relaxed text-subtle">{intro}</p>
      </div>
    </section>
  )
}
