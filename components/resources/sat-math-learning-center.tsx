import type { ReactNode } from "react"
import Link from "next/link"
import { connection } from "next/server"
import { ArrowUpRight } from "lucide-react"
import { DigitalSATWeeklyQuiz } from "@/components/weekly-practice/digital-sat-weekly-quiz"
import { formatDigitalSATEditionDate, getPublishedDigitalSATEditionList, isReadyEdition, SAT_MATH_DOMAINS, SAT_MATH_CHALLENGE_PATH, SAT_MATH_PATH } from "@/lib/digital-sat-weekly-quiz"
import { desmosLessons, SAT_DESMOS_URL } from "@/lib/sat-math-desmos-lessons"
import { satMathEditions } from "@/lib/sat-math-editions"

type Props = {
  searchParams: Promise<{ edition?: string | string[] }>
  children: ReactNode
  enrollment: ReactNode
}

export async function SATMathLearningCenter({ searchParams, children, enrollment }: Props) {
  await connection()
  const { edition } = await searchParams
  const editions = getPublishedDigitalSATEditionList(satMathEditions)
  const selected = edition === undefined ? editions[0] : editions.find(({ date }) => date === edition)

  const firstRelease = edition === undefined && !selected
    ? satMathEditions.filter(isReadyEdition).sort((a, b) => a.date.localeCompare(b.date))[0]
    : undefined

  return (
    <article className="bg-site-canvas pb-10">
      <header className="border-b-4 border-gold bg-navy py-8 text-white sm:py-11">
        <div className="container max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">AhmedPrep · Digital SAT Math practice</p>
          <h1 className="mt-2 max-w-3xl text-balance text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Digital SAT Math 800 Learning Center</h1>
          <p className="mt-3 max-w-xl leading-relaxed text-white/90">Practice across all four Math domains, study worked solutions, and learn when Desmos can save you time.</p>
          <nav aria-label="Learning center sections" className="mt-5 flex flex-wrap gap-3">
            <a href="#weekly-challenge" className="button button-gold">Weekly challenge</a>
            <a href="#desmos-academy" className="button border border-white/50 text-white hover:bg-white/10">Desmos academy</a>
          </nav>
        </div>
      </header>

      <div className="container max-w-4xl space-y-5 pt-5 sm:space-y-6 sm:pt-6">
        <section id="weekly-challenge" aria-labelledby="weekly-math-heading" className="scroll-mt-24 rounded-xl border border-line bg-white p-4 sm:p-6">
          <p className="text-xs font-extrabold uppercase tracking-widest text-brand">10 questions · Optional 18-minute timer</p>
          <h2 id="weekly-math-heading" className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Weekly Math 800 Challenge</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink">Try challenging multiple-choice and student-produced questions. Get a breakdown by domain and worked solutions after submission. Approved editions release Mondays at midnight Eastern Time.</p>
          <ul className="mt-3 grid gap-x-4 gap-y-1 text-sm font-semibold text-navy sm:grid-cols-2">
            {SAT_MATH_DOMAINS.map((domain) => <li key={domain}>{domain}</li>)}
          </ul>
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
          <div className="mt-4 space-y-2">
            {desmosLessons.map(({ title, example, input, output, mistake, shortcut }) => (
              <details key={title} className="rounded-lg border border-line bg-warm px-3 open:pb-4 sm:px-4">
                <summary className="cursor-pointer py-3 font-bold leading-snug text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">{title}</summary>
                <div className="space-y-3 border-t border-line pt-3 text-sm leading-relaxed text-ink">
                  <p><strong>Worked example. </strong>{example}</p>
                  <div>
                    <p className="font-bold text-navy">Calculator input</p>
                    <ol className="mt-1 space-y-1">
                      {input.map((line) => <li key={line}><code className="block whitespace-pre-wrap break-words rounded border border-line bg-white px-2.5 py-1.5 text-navy">{line}</code></li>)}
                    </ol>
                  </div>
                  <p><strong>Expected output. </strong>{output}</p>
                  <p><strong>Common mistake. </strong>{mistake}</p>
                  <p><strong>Time-saving strategy. </strong>{shortcut}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <details className="rounded-xl border border-line bg-white px-4 open:pb-5 sm:px-6">
          <summary className="cursor-pointer py-4 text-lg font-extrabold text-navy">More Digital SAT Math examples and study tips</summary>
          {children}
        </details>
        <p className="text-sm text-subtle">AhmedPrep creates independent practice and is not affiliated with College Board. Math 800 is a study goal.</p>
        {enrollment}
      </div>
    </article>
  )
}
