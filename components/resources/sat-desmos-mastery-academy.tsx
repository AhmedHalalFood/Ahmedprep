"use client"

import { useState } from "react"
import { ArrowUpRight, ChevronDown, ClipboardCheck, Timer } from "lucide-react"
import { DigitalSATWeeklyQuiz, QuizContent } from "@/components/weekly-practice/digital-sat-weekly-quiz"
import { desmosMasteryAssessment, desmosSpeedDrills } from "@/lib/sat-desmos-assessments"
import { getAcademyLevels, techniqueDifficulty } from "@/lib/sat-desmos-curriculum"
import { desmosLessons, SAT_DESMOS_URL } from "@/lib/sat-math-desmos-lessons"
import { academyNotation, calculatorClipboardExpression } from "@/lib/sat-desmos-notation"

const levels = getAcademyLevels()
const disclosure = "flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-3 py-3 font-bold leading-snug text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden"
const activityButton = "flex min-h-12 items-center gap-2 rounded-[0.5rem] bg-white px-3 py-2 text-left text-sm font-bold text-navy hover:bg-[#F8EECF] aria-pressed:bg-[#F8EECF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
const chevron = "shrink-0 group-open:rotate-180"

function MathText({ text }: { text: string }) {
  return <QuizContent text={academyNotation(text)} />
}

function InputLines({ lines }: { lines: readonly string[] }) {
  const [notice, setNotice] = useState("")
  return (
    <div>
      <p className="font-bold text-navy">Calculator inputs</p>
      <ol className="mt-1 space-y-1">
        {lines.map((line, index) => (
          <li key={line} className="flex items-start gap-2 rounded border border-line bg-white px-2 py-1">
            <code className="min-w-0 flex-1 break-all py-1 text-navy">{line}</code>
            <button type="button" aria-label={`Copy expression ${index + 1}`} className="min-h-8 shrink-0 rounded px-1.5 text-xs font-bold text-brand underline focus-visible:outline-2"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(calculatorClipboardExpression(line))
                  setNotice(`Expression ${index + 1} copied.`)
                } catch {
                  setNotice("Select the expression to copy it manually.")
                }
              }}>Copy</button>
          </li>
        ))}
      </ol>
      <p role="status" className="mt-1 text-xs text-subtle">{notice}</p>
    </div>
  )
}

function Technique({ number, content, difficulty }: (typeof levels)[number]["lessons"][number]) {
  const [title, when, concept, example, inputs, steps, result, algebra, cue, trap, timing, first, second, legacyIndex] = content
  const legacy = legacyIndex === undefined ? undefined : desmosLessons[legacyIndex]
  return (
    <li className="min-w-0">
      <details className="group rounded-lg border border-line bg-white">
        <summary className={disclosure + " min-h-14 text-sm"}>
          <span className="flex min-w-0 items-center gap-2">
            <span className="min-w-7 shrink-0 rounded bg-navy px-1.5 py-1 text-center text-xs tabular-nums text-white">{number}</span>
            <span className="min-w-0 wrap-anywhere">{title}</span>
          </span>
          <ChevronDown size={16} className={chevron} aria-hidden="true" />
        </summary>
        <div className="space-y-3 border-t border-line p-3 text-sm leading-relaxed text-ink">
          <p className="text-xs font-bold text-brand">{difficulty}</p>
          <p><strong>When to use it. </strong>{when}</p>
          <p>{concept}</p>
          <p><strong>Worked example. </strong><MathText text={example} /></p>
          <InputLines lines={inputs} />
          <p><strong>Calculator steps. </strong>{steps}</p>
          <p><strong>Expected result. </strong>{result}</p>
          <p><strong>By hand. </strong>{algebra}</p>
          <p><strong>Proposed memory cue. </strong>{cue}</p>
          <p><strong>Exam trap. </strong>{trap}</p>
          <p><strong>Fastest reliable method. </strong>{timing}</p>
          <ol aria-label="Practice questions" className="space-y-2 border-t border-line pt-2">
            {[first, second].map(([prompt, solution], index) => (
              <li key={prompt}>
                <p><strong>Practice {index + 1}. </strong><MathText text={prompt} /></p>
                <details className="mt-1 rounded border border-line">
                  <summary className="cursor-pointer px-2 py-1 font-semibold text-navy">Show solution</summary>
                  <p className="px-2 pb-2"><MathText text={solution} /></p>
                </details>
              </li>
            ))}
          </ol>
          {legacy && (
            <details className="rounded border border-line bg-warm">
              <summary className="cursor-pointer px-2 py-2 font-bold text-navy">Foundation example · {legacy.title}</summary>
              <div className="space-y-2 px-2 pb-2">
                <p>{legacy.example}</p>
                <ol className="space-y-1">{legacy.input.map((line) => <li key={line}><code className="break-all">{line}</code></li>)}</ol>
                <p>{legacy.output}</p>
                <p><strong>Exam trap. </strong>{legacy.mistake}</p>
                <p><strong>Shortcut. </strong>{legacy.shortcut}</p>
              </div>
            </details>
          )}
        </div>
      </details>
    </li>
  )
}

function Activities() {
  const [active, setActive] = useState<"mastery" | "drill">()
  return (
    <div className="mt-3 rounded-xl bg-[#EAF1F7] p-3">
      <h3 className="font-black text-navy">Practice and assessment</h3>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <button type="button" aria-pressed={active === "drill"} onClick={() => setActive("drill")} className={activityButton}>
          <Timer size={17} className="shrink-0" aria-hidden="true" />
          <span>Speed Drills <span className="block text-xs font-normal text-subtle">6 questions</span></span>
        </button>
        <button type="button" aria-pressed={active === "mastery"} onClick={() => setActive("mastery")} className={activityButton}>
          <ClipboardCheck size={17} className="shrink-0" aria-hidden="true" />
          <span>Mastery Assessment <span className="block text-xs font-normal text-subtle">20 questions</span></span>
        </button>
      </div>
      <div hidden={active !== "drill"} className="mt-3">
        <p className="mb-2 text-sm text-subtle">Try direct algebra first when it looks faster. Compare methods in the worked solutions. Optional five-minute timer.</p>
        <DigitalSATWeeklyQuiz edition={desmosSpeedDrills} activity={{ id: "desmos-drill", title: "Desmos speed drills", minutes: 5 }} />
      </div>
      <div hidden={active !== "mastery"} className="mt-3">
        <p className="mb-2 text-sm text-subtle">Enter exact values unless the question asks for rounding. Optional 35-minute timer.</p>
        <DigitalSATWeeklyQuiz edition={desmosMasteryAssessment} activity={{ id: "desmos-mastery", title: "Desmos mastery assessment", minutes: 35 }} />
      </div>
    </div>
  )
}

export function SATDesmosMasteryAcademy({ reviewer }: { reviewer?: string }) {
  const [query, setQuery] = useState("")
  const [difficulty, setDifficulty] = useState("All levels")
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const matches = levels
    .map((level) => ({
      ...level,
      lessons: level.lessons.filter(({ number, difficulty: rating, content }) =>
        (difficulty === "All levels" || difficulty === rating) && terms.every((term) =>
          `${number} ${level.title} ${content[0]} ${content[1]} ${content[2]}`.toLowerCase().includes(term))),
    }))
    .filter(({ lessons }) => lessons.length > 0)
  const count = matches.reduce((total, level) => total + level.lessons.length, 0)

  return (
    <section id="desmos-academy" aria-labelledby="desmos-heading" className="scroll-mt-24 border-t border-line pt-3 sm:pt-4">
      <h2 id="desmos-heading" className="text-lg font-black tracking-tight text-navy sm:text-xl">Desmos Mastery Academy</h2>
      <p className="mt-1 text-sm text-subtle">{reviewer ? `Academically approved by ${reviewer}.` : "Expanded lessons and assessments are pending Mr. Ahmed’s academic review."}</p>
      <a href={SAT_DESMOS_URL} target="_blank" rel="noopener noreferrer" className="text-link mt-2 inline-flex min-h-10 items-center gap-2">
        Open the College Board testing version of Desmos <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>

      <div className="mt-4 grid gap-3 sm:grid-cols-[2fr_1fr]">
        <label className="min-w-0 text-sm font-bold text-navy">Search techniques
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try regression or circles"
            className="mt-1 block min-h-11 w-full rounded-lg border border-line bg-white px-3 text-sm font-normal text-ink" />
        </label>
        <label className="min-w-0 text-sm font-bold text-navy">Difficulty
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="mt-1 block min-h-11 w-full rounded-lg border border-line bg-white px-2 text-sm font-normal text-ink">
            {["All levels", ...new Set(techniqueDifficulty)].map((value) => <option key={value}>{value}</option>)}
          </select>
        </label>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-subtle">{count} {count === 1 ? "technique" : "techniques"}</p>
      <ol aria-label="Desmos mastery levels" className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map((level) => (
          <li key={level.title} className="min-w-0 [&:has(>details[open])]:col-span-full">
            <details className="group h-full rounded-xl bg-[#F3F6F8]" open={terms.length > 0 || undefined}>
              <summary className={disclosure + " min-h-16"}>
                <span className="flex min-w-0 items-center gap-2">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black tabular-nums text-navy">
                    <span className="sr-only">Level </span>{levels.findIndex(({ title }) => title === level.title) + 1}
                  </span>
                  <span className="min-w-0 text-sm">{level.title}<span className="block text-xs font-normal text-subtle">{level.lessons.length} techniques</span></span>
                </span>
                <ChevronDown size={16} className={chevron} aria-hidden="true" />
              </summary>
              <ol aria-label={level.title} className="grid items-start gap-2 border-t border-line p-2 md:grid-cols-2">
                {level.lessons.map((lesson) => <Technique key={lesson.number} {...lesson} />)}
              </ol>
            </details>
          </li>
        ))}
      </ol>
      <Activities />
      <details className="group mt-3 border-t border-line">
        <summary className={disclosure + " px-0"}>Quick reference and method comparisons <ChevronDown size={16} className={chevron} aria-hidden="true" /></summary>
        <dl className="grid gap-3 border-t border-line p-3 text-sm leading-relaxed sm:grid-cols-2">
          <div><dt className="font-bold text-navy">Type efficiently</dt><dd>Use /, ^, Enter and the right arrow. Group denominators and leave an exponent before adding terms.</dd></div>
          <div><dt className="font-bold text-navy">Solve or verify</dt><dd>Enter both equations separately, then read the relevant coordinate. Check roots and restrictions by hand.</dd></div>
          <div><dt className="font-bold text-navy">Fit a model</dt><dd>Enter paired data in a table. Use ~ and the exact table headers. Check residuals and the units.</dd></div>
          <div><dt className="font-bold text-navy">Choose a method</dt><dd>Use algebra for direct isolation and exact identities. Graph difficult crossings or reuse a function for many inputs.</dd></div>
          <div><dt className="font-bold text-navy">Check settings</dt><dd>Set the angle unit, widen the window as needed, and round only at the end.</dd></div>
          <div><dt className="font-bold text-navy">Practice for Bluebook</dt><dd>Use the testing calculator. Copy buttons are study aids on this page. On test day, type expressions and follow the calculator policy.</dd></div>
        </dl>
        <p className="px-3 pb-3 text-sm"><a className="underline" href="https://satsuite.collegeboard.org/sat/whats-on-the-test/math/calculator-use">College Board calculator policy</a></p>
      </details>
    </section>
  )
}
