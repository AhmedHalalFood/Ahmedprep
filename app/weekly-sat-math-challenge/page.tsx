import type { Metadata } from "next"
import Link from "next/link"
import { WeeklySatQuiz } from "@/components/resources/weekly-sat-quiz"
import { releasedSatWeeks, nextSatWeek } from "@/lib/weekly-sat-schedule"
import { pilotQuestions } from "@/lib/weekly-sat-math"

export const dynamic = "force-dynamic"
export const metadata: Metadata = { title: "Digital SAT Math Challenge | AhmedPrep", robots: { index: false, follow: false } }

const lessons = [
  { title: "Intersections", input: ["y=3x+7", "y=2x+15"], result: "The graphs meet at (8, 31). The solution is x = 8.", tip: "Graph both sides when equations are complicated. For simple linear equations, subtract first." },
  { title: "Roots & vertices", input: ["y=x^2-8x+12"], result: "Zeros: 2 and 6. Vertex: (4, -4).", tip: "Roots cross or touch the x-axis. The vertex gives the minimum or maximum." },
  { title: "Linear regression", input: ["Table: x_1 = 1, 3, 5; y_1 = 5, 11, 17", "y_1 ~ m x_1 + b"], result: "m = 3 and b = 2; the model is y = 3x + 2.", tip: "Use the tilde for regression, not an equals sign." },
  { title: "Circles", input: ["(x-3)^2+(y+2)^2=25"], result: "Center (3, -2), radius 5.", tip: "Reverse the signs inside the parentheses; take the square root of the right side." },
  { title: "Exponential models", input: ["y=200(1.15)^x", "y=400"], result: "The intersection occurs at x approximately 4.96.", tip: "Growth uses 1 + rate. For whole-year questions, check the required rounding direction." },
  { title: "Verify an answer", input: ["f(x)=x^2-5x+6", "f(2)", "f(3)"], result: "Both outputs are zero.", tip: "Check by substitution. A rounded graph reading is not always an exact answer." },
]

export default async function Page({ searchParams }: { searchParams: Promise<{ week?: string; demo?: string }> }) {
  const { week, demo } = await searchParams
  const now = new Date()
  const released = releasedSatWeeks(now)
  const latest = released[released.length - 1]
  const selected = week ? released.find(set => String(set.week) === week) : latest
  const next = nextSatWeek(now)
  const isPreview = process.env.VERCEL_ENV === "preview"
  const showDemo = isPreview && demo === "1"
  return (
    <section className="container space-y-4 py-6">
      <div className="rounded-xl bg-navy p-5 text-white sm:p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-gold">AhmedPrep · Free SAT practice</p>
        <h1 className="mt-1 text-3xl font-extrabold text-white!">Digital SAT Math Challenge</h1>
        <p className="mt-2 text-sm text-white">10 questions · 20 minutes suggested · Instant grading</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {isPreview && <Link className="button button-gold" href="/weekly-sat-math-challenge?demo=1#quiz">Try demonstration quiz</Link>}
          {latest && <Link className="button button-gold" href="/weekly-sat-math-challenge#quiz">Start current challenge</Link>}
          <a className="inline-flex min-h-11 items-center rounded-md border border-white px-3 text-sm font-bold text-white!" href="https://www.desmos.com/testing/collegeboard/graphing" target="_blank" rel="noreferrer">Open SAT Desmos (new tab)</a>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-4">
          <section id="quiz" className="scroll-mt-6 space-y-3">
            {showDemo ? <><h2 className="text-xl font-extrabold text-navy">Preview demonstration</h2><p className="text-sm">Owner testing only. Uses the first draft set; the release calendar is unchanged.</p><WeeklySatQuiz key="demo" questions={pilotQuestions}/></> : selected ? <><h2 className="text-xl font-extrabold text-navy">Week {selected.week} · {selected.releaseDate}</h2><WeeklySatQuiz key={selected.week} questions={selected.questions}/></> : <p role="status" className="rounded-lg border border-line bg-white p-4">{week ? "This set is not available." : "The first challenge is undergoing academic review."}</p>}
          </section>
          <section className="space-y-3" aria-labelledby="desmos-title">
            <h2 id="desmos-title" className="text-xl font-extrabold text-navy">Desmos Strategy Academy</h2>
            <p className="text-sm text-subtle">What to type, what to look for, and when to use it.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {lessons.map(lesson => <details key={lesson.title} className="rounded-lg border border-line bg-white p-3"><summary className="cursor-pointer font-bold text-navy">{lesson.title}</summary><div className="mt-3 space-y-2 text-sm"><p className="font-bold">Enter in Desmos:</p>{lesson.input.map(line => <code key={line} className="block break-words rounded bg-warm p-2">{line}</code>)}<p><strong>Result:</strong> {lesson.result}</p><p><strong>Strategy:</strong> {lesson.tip}</p></div></details>)}
            </div>
          </section>
        </div>
        <aside className="space-y-3">
          <div className="rounded-lg border border-line bg-white p-4">
            <h2 className="font-extrabold text-navy">Weekly releases</h2>
            {next ? <p className="mt-2 text-sm">Next: <time dateTime={next.releaseDate}>{next.releaseDate}</time><br/>Monday, midnight ET</p> : <p className="mt-2 text-sm">No additional approved releases are scheduled.</p>}
          </div>
          <nav aria-label="Weekly challenge archive" className="rounded-lg border border-line bg-white p-4">
            <h2 className="font-extrabold text-navy">Challenge archive</h2>
            {released.length ? <ul className="mt-2 space-y-1">{[...released].reverse().map(set => <li key={set.week}><Link className="inline-flex min-h-11 items-center text-sm font-bold text-brand underline" aria-current={!showDemo && selected?.week === set.week ? "page" : undefined} href={"/weekly-sat-math-challenge?week=" + set.week + "#quiz"}>Week {set.week} · {set.releaseDate}</Link></li>)}</ul> : <p className="mt-2 text-sm">Released sets will appear here.</p>}
          </nav>
          <p className="text-xs leading-relaxed text-subtle">Independent SAT-style practice. Not affiliated with College Board. Practice scores do not predict official SAT scores.</p>
        </aside>
      </div>
    </section>
  )
}
