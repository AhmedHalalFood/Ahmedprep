"use client"

import { useState } from "react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"

export type Question = { prompt: string; choices: string[]; answer: number; why: string }

export function Diagnostic({ reading, math }: { reading: Question[]; math: Question[] }) {
  const [answers, setAnswers] = useState<FormData | null>(null)
  const groups = [reading, math]
  const scores = groups.map((questions, group) =>
    questions.filter((q, i) => answers?.get(group + "-" + i) === String(q.answer)).length
  )

  return (
    <form className="space-y-6" onChange={() => setAnswers(null)} onSubmit={(event) => {
      event.preventDefault()
      setAnswers(new FormData(event.currentTarget))
    }}>
      {groups.map((questions, group) => (
        <div key={group} className="space-y-5">
          {group === 1 && <h2 className="text-2xl font-bold text-navy">Math · No calculator</h2>}
          {questions.map((q, i) => (
            <fieldset key={i} className="min-w-0 border-b border-line pb-3">
              <legend className="font-bold text-navy">{group * reading.length + i + 1}. {q.prompt}</legend>
              {q.choices.map((choice, index) => (
                <label key={choice} className="flex min-h-11 cursor-pointer items-center gap-3 rounded px-2 py-2 hover:bg-cream">
                  <input className="size-4 shrink-0 accent-navy" type="radio" required name={group + "-" + i} value={index} />
                  {choice}
                </label>
              ))}
            </fieldset>
          ))}
        </div>
      ))}
      <button type="submit" className="button button-gold min-h-11">Check my answers</button>
      <div role="status" className="text-lg font-bold text-navy">
        {answers && `Reading ${scores[0]}/${reading.length} · Math ${scores[1]}/${math.length}`}
      </div>
      {answers && (
        <section className="space-y-4 rounded-lg bg-cream p-5">
          <h2 className="text-xl font-bold text-navy">Review your reasoning</h2>
          <p>For each missed reading question, find a line of evidence. For math, retry the problem before comparing steps.</p>
          {groups.flatMap((questions, group) => questions.map((q, i) => (
            <p key={q.prompt}>
              <strong>{group * reading.length + i + 1}. {answers.get(group + "-" + i) === String(q.answer) ? "Correct" : "Review"} · {q.choices[q.answer]}</strong>
              <br />{q.why}
            </p>
          )))}
          <TrackedLink href="/hunter#enroll" event={EVENTS.hunterEnrollClick} eventProps={{ location: "hunter_diagnostic" }} className="button button-gold min-h-11">
            Request Hunter enrollment
          </TrackedLink>
        </section>
      )}
    </form>
  )
}
