import type { ReactNode } from "react"
import Link from "next/link"
import { connection } from "next/server"
import { ArrowUpRight, ChartLine, ChevronDown, ClipboardList } from "lucide-react"
import { DigitalSATWeeklyQuiz } from "@/components/weekly-practice/digital-sat-weekly-quiz"
import { formatDigitalSATEditionDate, getPublishedDigitalSATEditionList, isReadyEdition, SAT_MATH_DOMAINS, SAT_MATH_CHALLENGE_PATH, SAT_MATH_PATH } from "@/lib/digital-sat-weekly-quiz"
import { desmosLessons, SAT_DESMOS_URL } from "@/lib/sat-math-desmos-lessons"
import { satMathEditions } from "@/lib/sat-math-editions"

type Props = {
  searchParams: Promise<{ edition?: string | string[] }>
  children: ReactNode
  enrollment: ReactNode
  resources: ReactNode
}

export async function SATMathLearningCenter({ searchParams, children, enrollment, resources }: Props) {
  await connection()
  const { edition } = await searchParams
  const editions = getPublishedDigitalSATEditionList(satMathEditions)
  const selected = edition === undefined ? editions[0] : editions.find(({ date }) => date === edition)

  const firstRelease = edition === undefined && !selected
    ? satMathEditions.filter(isReadyEdition).sort((a, b) => a.date.localeCompare(b.date))[0]
    : undefined

  return (
    <article className="bg-site-canvas pb-10">
      <header className="border-b-4 border-gold bg-navy py-4 text-center text-white sm:py-6">
        <div className="container max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-widest text-gold">FREE DIGITAL SAT MATH PRACTICE</p>
          <h1 className="mt-1 text-balance text-[1.75rem] leading-tight font-extrabold tracking-tight text-white sm:text-4xl">Math 800 Learning Center</h1>
          <p className="mt-1 text-sm leading-5 text-white/90 sm:text-base">Practice smarter. Solve faster. Aim for 800.</p>
          <nav aria-label="Learning center sections" className="mt-3 flex flex-wrap justify-center gap-2">
            <a href="#weekly-challenge" className="button-gold inline-flex min-h-9 items-center rounded-md px-3 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm">Weekly Challenge</a>
            <a href="#desmos-academy" className="inline-flex min-h-9 items-center rounded-md border border-white/50 px-3 text-xs font-bold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm">Desmos Academy</a>
          </nav>
        </div>
      </header>

      <div className="container max-w-4xl space-y-4 pt-4 sm:space-y-5 sm:pt-5">
        <div className="grid gap-3 md:grid-cols-2">
          <section aria-labelledby="challenge-card-heading" className="flex min-w-0 flex-col rounded-xl border border-line border-t-2 border-t-gold bg-white p-4 sm:p-5">
            <div className="flex items-center gap-2.5">
              <ClipboardList size={20} aria-hidden="true" className="shrink-0 text-navy" />
              <h2 id="challenge-card-heading" className="text-lg font-extrabold text-navy">Weekly Challenge</h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink">10 challenging questions · Optional 18-minute timer</p>
            <p className="mt-2 mb-4 text-sm font-semibold leading-snug text-brand">
              {selected ? (
                <>{selected.date === editions[0]?.date ? "Now open" : "Archived edition"} · <time dateTime={selected.date}>{formatDigitalSATEditionDate(selected.date)}</time></>
              ) : firstRelease ? (
                <>Opens <time dateTime={firstRelease.date}>{formatDigitalSATEditionDate(firstRelease.date)}</time> at midnight ET</>
              ) : edition === undefined ? "Awaiting academic approval" : "Edition unavailable"}
            </p>
            <a href="#weekly-challenge" className="button button-gold mt-auto w-fit">
              {selected ? "Start challenge" : "View challenge"} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </section>
          <section aria-labelledby="academy-card-heading" className="flex min-w-0 flex-col rounded-xl border border-line border-t-2 border-t-navy bg-white p-4 sm:p-5">
            <div className="flex items-center gap-2.5">
              <ChartLine size={20} aria-hidden="true" className="shrink-0 text-navy" />
              <h2 id="academy-card-heading" className="text-lg font-extrabold text-navy">Desmos Academy</h2>
            </div>
            <p className="mt-2 mb-4 text-sm leading-relaxed text-ink">{desmosLessons.length} practical strategy lessons with shortcuts and worked examples.</p>
            <a href="#desmos-academy" className="button button-navy-outline mt-auto w-fit">
              Explore lessons <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </section>
        </div>

        <section aria-labelledby="sat-math-domains-heading" className="rounded-lg border border-line bg-warm px-3 py-2.5 sm:px-4">
          <h2 id="sat-math-domains-heading" className="text-xs font-bold uppercase tracking-wider text-navy">SAT Math domains</h2>
          <ul className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1 text-sm font-semibold leading-snug text-ink md:flex md:flex-wrap md:gap-x-5">
            {SAT_MATH_DOMAINS.map((domain) => (
              <li key={domain} className="flex items-baseline gap-1.5">
                <span className="relative -top-0.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                {domain}
              </li>
            ))}
          </ul>
        </section>

        <section id="weekly-challenge" aria-labelledby="weekly-math-heading" className="scroll-mt-24 rounded-xl border border-line bg-white p-4 sm:p-6">
          <h2 id="weekly-math-heading" className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Weekly Math 800 Challenge</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink">Try challenging multiple-choice and student-produced questions. Get a breakdown by domain and worked solutions after submission. Approved editions release Mondays at midnight Eastern Time.</p>
          {selected ? (
            <div className="mt-5 border-t border-line pt-4">
              <p className="mb-3 text-sm font-bold text-brand">
                Edition · <time dateTime={selected.date}>{formatDigitalSATEditionDate(selected.date)}</time>
              </p>
              <DigitalSATWeeklyQuiz key={selected.date} edition={selected} />
            </div>
          ) : (
            <p className="mt-4 rounded-lg border-l-4 border-gold bg-warm p-3 text-sm font-semibold text-navy">
              {firstRelease ? (
                <>The first edition opens <time dateTime={firstRelease.date}>{formatDigitalSATEditionDate(firstRelease.date)}</time> at midnight Eastern Time.</>
              ) : edition === undefined ? "The first edition is awaiting academic approval." : "This edition is unavailable."}
            </p>
          )}
          <details className="mt-4 rounded-lg border border-line px-3 open:pb-3">
            <summary className="cursor-pointer py-3 font-bold leading-snug text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">Previous quiz archive</summary>
            {editions.length < 2 ? <p className="text-sm text-subtle">Past editions will appear here after their release.</p> : (
              <ul className="space-y-2 text-sm">
                {editions.map(({ date }, index) => (
                  <li key={date}>
                    <Link href={index === 0 ? SAT_MATH_CHALLENGE_PATH : `${SAT_MATH_PATH}?edition=${date}#weekly-challenge`}
                      aria-current={selected?.date === date ? "page" : undefined} className="text-link">
                      {formatDigitalSATEditionDate(date)}{index === 0 ? " (latest)" : ""}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </details>
        </section>

        <section id="desmos-academy" aria-labelledby="desmos-heading" className="scroll-mt-24 rounded-xl border border-line bg-white p-4 sm:p-6">
          <h2 id="desmos-heading" className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Desmos Strategy Academy</h2>
          <a href={SAT_DESMOS_URL} target="_blank" rel="noopener noreferrer" className="text-link mt-2 inline-flex min-h-10 items-center gap-2">
            Open the College Board testing version of Desmos <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <ol aria-label="Desmos strategy lessons" className="mt-4 grid items-start gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {desmosLessons.map(({ title, example, input, output, mistake, shortcut }, index) => (
              <li key={title} className="min-w-0">
                <details className="group rounded-lg border border-line bg-warm">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-bold leading-snug text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                    <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-md bg-navy text-xs font-bold tabular-nums text-white">{index + 1}</span>
                    <span className="flex-1">{title}</span>
                    <ChevronDown size={16} className="shrink-0 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="space-y-2.5 border-t border-line px-3 py-3 text-sm leading-relaxed text-ink">
                    <p><strong>Worked example. </strong>{example}</p>
                    <div>
                      <p className="font-bold text-navy">Calculator input</p>
                      <ol className="mt-1 space-y-1">
                        {input.map((line) => <li key={line}><code className="block whitespace-pre-wrap break-words rounded border border-line bg-white px-2 py-1.5 text-navy">{line}</code></li>)}
                      </ol>
                    </div>
                    <p><strong>Expected output. </strong>{output}</p>
                    <p><strong>Common mistake. </strong>{mistake}</p>
                    <p><strong>Time-saving strategy. </strong>{shortcut}</p>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </section>

        <details className="group rounded-xl border border-line bg-white px-4 open:pb-4 sm:px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-lg font-extrabold leading-snug text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
            Additional Math Examples &amp; Study Tips
            <ChevronDown size={18} className="shrink-0 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="divide-y divide-line border-t border-line">{children}</div>
        </details>

        <details className="group rounded-xl border border-line bg-white px-4 open:pb-4 sm:px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-lg font-extrabold leading-snug text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
            More Digital SAT Resources
            <ChevronDown size={18} className="shrink-0 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="space-y-3 border-t border-line pt-3">{resources}</div>
        </details>

        {enrollment}
        <p className="px-1 text-sm leading-relaxed text-subtle">AhmedPrep creates independent practice and is not affiliated with College Board. Math 800 is a study goal.</p>
      </div>
    </article>
  )
}
