import type { Metadata } from "next"
import Link from "next/link"
import { WeeklySatQuiz } from "@/components/resources/weekly-sat-quiz"
import { releasedSatWeeks, nextSatWeek } from "@/lib/weekly-sat-schedule"

export const dynamic = "force-dynamic"
export const metadata: Metadata = { title: "Digital SAT Math Challenge | AhmedPrep", robots: { index: false, follow: false } }

export default async function Page({ searchParams }: { searchParams: Promise<{ week?: string }> }) {
  const { week } = await searchParams
  const now = new Date()
  const released = releasedSatWeeks(now)
  const latest = released[released.length - 1]
  const selected = week ? released.find(set => String(set.week) === week) : latest
  const next = nextSatWeek(now)
  return (
    <section className="container py-6">
      <div className="mx-auto max-w-3xl space-y-4">
        <p className="text-xs font-bold uppercase tracking-wider text-brand">AhmedPrep · Free practice · Preview</p>
        <h1 className="text-3xl font-extrabold text-navy">Digital SAT Math Challenge</h1>
        <p className="text-sm text-subtle">10 questions · 20 minutes suggested · Instant grading</p>
        <p className="text-xs text-subtle">Independent SAT-style practice. Not affiliated with College Board. Practice scores are not official SAT scores.</p>
        <a className="inline-flex min-h-11 items-center font-bold text-brand underline" href="https://www.desmos.com/testing/collegeboard/graphing" target="_blank" rel="noreferrer">Open SAT-version Desmos calculator (new tab)</a>
        {next && <p className="text-sm">Next scheduled set: <time dateTime={next.releaseDate}>{next.releaseDate}</time> · Monday, midnight ET</p>}
        {!next && <p className="text-sm">All prepared sets are available. Additional sets require academic review.</p>}
        {selected ? (
          <>
            <h2 className="text-xl font-extrabold text-navy">Week {selected.week} · {selected.releaseDate}</h2>
            <WeeklySatQuiz key={selected.week} questions={selected.questions}/>
          </>
        ) : <p role="status">{week ? "This set is not available." : "The first scheduled set is not yet released."} {latest && <Link className="font-bold underline" href="/weekly-sat-math-challenge">Open current set</Link>}</p>}
        <nav aria-label="Weekly challenge archive" className="space-y-2 rounded-xl border border-line p-4">
          <h2 className="text-xl font-extrabold text-navy">Challenge archive</h2>
          {released.length ? <ul className="flex flex-wrap gap-3">{[...released].reverse().map(set => <li key={set.week}><Link className="inline-flex min-h-11 items-center font-bold text-brand underline" aria-current={selected?.week === set.week ? "page" : undefined} href={"/weekly-sat-math-challenge?week=" + set.week}>Week {set.week} · {set.releaseDate}</Link></li>)}</ul> : <p className="text-sm">Released sets will appear here.</p>}
        </nav>
        <section className="space-y-2 rounded-xl border border-line p-4">
          <h2 className="text-xl font-extrabold text-navy">Desmos strategy toolkit</h2>
          <p><strong>Intersections:</strong> Graph both sides of an equation as separate functions. Read the x-coordinate where they meet.</p>
          <p><strong>Zeros:</strong> Graph a polynomial and inspect its x-intercepts.</p>
          <p><strong>Regression:</strong> Enter data in a table, then type <code>y_1 ~ m x_1 + b</code> to fit a linear model.</p>
          <p><strong>Check:</strong> Confirm exact values algebraically when a graph gives rounded decimals.</p>
        </section>
      </div>
    </section>
  )
}
