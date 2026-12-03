"use client"

import { createElement, Fragment, useEffect, useRef, useState } from "react"
import {
  DIGITAL_SAT_CHOICE_LETTERS,
  DIGITAL_SAT_QUIZ_MINUTES,
  digitalSATSecondsRemaining,
  scoreDigitalSATAttempt,
  isDigitalSATAnswerCorrect,
  type DigitalSATAnswers,
  type DigitalSATEdition,
  type MathNode,
  type QuizText,
} from "@/lib/digital-sat-weekly-quiz"

function renderMath(node: MathNode): React.ReactElement {
  return createElement(node.tag, null, ...node.children.map((child) => typeof child === "string" ? child : renderMath(child)))
}

export function QuizContent({ text }: { text: QuizText }) {
  if (typeof text === "string") return text
  return text.map((part, index) => (
    <Fragment key={index}>
      {typeof part === "string" ? part : createElement("math", null, renderMath(part.math))}
    </Fragment>
  ))
}

type Props = { edition: DigitalSATEdition; activity?: { id: string; title: string; minutes: number } }

export function DigitalSATWeeklyQuiz({ edition, activity }: Props) {
  const minutes = activity?.minutes ?? DIGITAL_SAT_QUIZ_MINUTES
  const duration = minutes * 60
  const prefix = activity ? `${activity.id}-` : ""
  const scoreId = `${prefix}digital-sat-score`
  const domainId = `${prefix}sat-domain-performance`
  const [answers, setAnswers] = useState<DigitalSATAnswers>({})
  const mathOnly = edition.kind === "math"
  const [active, setActive] = useState(0)
  const [marked, setMarked] = useState<ReadonlySet<number>>(new Set())
  const questionHeading = useRef<HTMLLegendElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [deadline, setDeadline] = useState<number | null>(null)
  const [seconds, setSeconds] = useState(duration)
  const { answered, score } = scoreDigitalSATAttempt(edition, answers)
  const total = edition.questions.length
  const start = useRef<HTMLDivElement>(null)
  const results = useRef<HTMLHeadingElement>(null)
  const running = deadline !== null && seconds > 0 && !submitted

  useEffect(() => {
    if (!running || deadline === null) return
    const tick = () => setSeconds(digitalSATSecondsRemaining(deadline, Date.now()))
    const interval = window.setInterval(tick, 250)
    return () => window.clearInterval(interval)
  }, [deadline, running])

  useEffect(() => {
    if (submitted) results.current?.focus()
  }, [submitted])

  function toggleTimer() {
    if (running) {
      setSeconds(digitalSATSecondsRemaining(deadline!, Date.now()))
      setDeadline(null)
    } else {
      const remaining = seconds || duration
      setSeconds(remaining)
      setDeadline(Date.now() + remaining * 1000)
    }
  }

  function navigate(index: number) {
    setActive(index)
    requestAnimationFrame(() => questionHeading.current?.focus())
  }

  function toggleReview(index: number) {
    setMarked((previous) => {
      const next = new Set(previous)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  function reset() {
    setActive(0)
    setMarked(new Set())
    setAnswers({})
    setSubmitted(false)
    setDeadline(null)
    setSeconds(duration)
    start.current?.focus()
  }

  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`

  return (
    <div className="space-y-6">
      <div ref={start} tabIndex={-1} className="scroll-mt-24 rounded-xl border border-line bg-warm p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-navy">{activity?.title ?? (mathOnly ? "Math 800 Challenge" : "Hard Digital SAT · Math and Reading & Writing")}</p>
            <p className="mt-1 text-sm text-ink">{mathOnly ? `${total} Math questions · Four domains` : "5 Math + 5 Reading & Writing"} · Suggested time: {minutes} minutes</p>
          </div>
          <span aria-live="polite" className="rounded-lg border border-line bg-white px-3 py-2 text-sm font-extrabold text-navy">
            {submitted ? "Submitted" : `${answered} / ${total} answered`}
          </span>
        </div>
        <p className="mt-3 text-sm text-subtle">Complete every question to unlock your score, worked explanations and strategies. This is original AhmedPrep practice.</p>
        {!submitted && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" onClick={toggleTimer} className="button button-outline">
              {running ? "Pause timer" : seconds === 0 ? "Restart timer" : seconds < duration ? "Resume timer" : "Start optional timer"}
            </button>
            <span role="timer" aria-label="Time remaining" className="font-bold tabular-nums text-navy">{clock}</span>
            {seconds === 0 && <p role="status" className="text-sm text-ink">Time is up. You can keep working and submit when ready.</p>}
          </div>
        )}
      </div>

      {submitted && score && (
        <section aria-labelledby={scoreId} className="rounded-xl border-2 border-gold bg-white p-5 sm:p-7">
          <p className="text-xs font-extrabold uppercase tracking-widest text-brand">Your results</p>
          <h2 ref={results} tabIndex={-1} id={scoreId} className="mt-2 scroll-mt-24 text-3xl font-extrabold text-navy">
            {score.correct} / {total} correct ({score.percentage}%)
          </h2>
          {mathOnly ? (
            <section className="mt-4" aria-labelledby={domainId}>
              <h3 id={domainId} className="text-sm font-bold text-navy">Domain performance</h3>
              <ul className="mt-1 divide-y divide-line text-sm text-ink">
                {score.sections.map(({ section, correct, total: domainTotal }) => {
                  const firstMissed = edition.questions.findIndex((question) =>
                    question.domain === section && !isDigitalSATAnswerCorrect(question, answers[question.id]))
                  return (
                    <li key={section} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 py-2">
                      <span className="font-semibold">{section}</span>
                      <span className="text-right font-bold tabular-nums">{correct} / {domainTotal}<span className="sr-only"> correct</span></span>
                      {firstMissed >= 0 && (
                        <a href={`#${prefix}sat-review-${firstMissed + 1}`} className="text-link w-fit" aria-label={`Review question ${firstMissed + 1} in ${section}`}>
                          Review question {firstMissed + 1}
                        </a>
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>
          ) : (
            <ul className="mt-2 flex flex-wrap gap-x-4 font-semibold text-ink">
              {score.sections.map(({ section, correct, total: sectionTotal }) => (
                <li key={section}>{section}: {correct} / {sectionTotal}</li>
              ))}
            </ul>
          )}
          <button type="button" onClick={reset} className="button button-outline mt-4">Retake this challenge</button>
        </section>
      )}

      <form onSubmit={(event) => { event.preventDefault(); if (score) setSubmitted(true) }}>
        {mathOnly && !submitted && (
          <nav aria-label="Question navigation" className="mb-4 flex flex-wrap gap-2">
            {edition.questions.map(({ id }, index) => (
              <button key={id} type="button" onClick={() => navigate(index)}
                aria-current={active === index ? "step" : undefined}
                aria-label={`Question ${index + 1}${marked.has(index) ? ", marked for review" : ""}`}
                className={`min-h-10 min-w-10 rounded-md border px-2 font-bold ${active === index ? "border-navy bg-navy text-white" : "border-line bg-white text-navy"}`}>
                {index + 1}{marked.has(index) && <span aria-hidden="true"> ⚑</span>}
              </button>
            ))}
          </nav>
        )}
        <ol className="space-y-5">
          {edition.questions.map((question, index) => {
            if (mathOnly && !submitted && active !== index) return null
            return (
              <li key={question.id} id={submitted && mathOnly ? `${prefix}sat-review-${index + 1}` : undefined} tabIndex={submitted && mathOnly ? -1 : undefined} className="min-w-0 scroll-mt-24 rounded-xl border border-line bg-white p-3.5 sm:p-6">
                <fieldset disabled={submitted} className="min-w-0" aria-describedby={`${prefix}sat-prompt-${index}`}>
                  <legend ref={mathOnly && !submitted ? questionHeading : undefined} tabIndex={mathOnly ? -1 : undefined} className="text-xs font-extrabold uppercase tracking-wider text-brand">
                    Question {index + 1} · {"domain" in question ? question.domain : question.section} · {question.topic}
                  </legend>
                  <div id={`${prefix}sat-prompt-${index}`}>
                    {question.passage && (
                      <blockquote className="mt-3 whitespace-pre-wrap rounded-lg border-l-4 border-brand bg-warm p-4 text-sm leading-relaxed text-ink">
                        <QuizContent text={question.passage} />
                      </blockquote>
                    )}
                    <p className="mt-3 font-semibold leading-relaxed text-navy"><QuizContent text={question.prompt} /></p>
                  </div>
                  <div className="mt-4 space-y-2">
                    {question.format === "response" ? (
                      <label className="block text-sm font-bold text-navy">
                        Your answer
                        <input type="text" autoComplete="off" spellCheck={false} maxLength={40}
                          value={answers[question.id] ?? ""}
                          onChange={(event) => setAnswers((previous) => ({ ...previous, [question.id]: event.target.value }))}
                          aria-describedby={`${prefix}sat-format-${index}`}
                          className="mt-2 block w-full max-w-xs rounded-lg border border-line bg-white p-3 text-base" />
                        <span id={`${prefix}sat-format-${index}`} className="mt-2 block font-normal text-subtle">Enter a number such as −3, 0.75, or 3/4.</span>
                      </label>
                    ) : question.choices.map((choice, choiceIndex) => {
                      const selected = answers[question.id] === choiceIndex
                      const correct = submitted && choiceIndex === question.correctIndex
                      const wrong = submitted && selected && !correct
                      const color = correct ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                        : wrong ? "border-red-600 bg-red-50 text-red-900"
                          : selected ? "border-navy bg-blue-50 text-navy" : "border-line hover:bg-warm"
                      return (
                        <label key={choiceIndex} className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm leading-relaxed ${color}`}>
                          <input type="radio" name={`digital-sat-${question.id}`} checked={selected}
                            onChange={() => setAnswers((previous) => ({ ...previous, [question.id]: choiceIndex }))}
                            className="mt-1 size-4 shrink-0 accent-navy" />
                          <span className="min-w-0"><strong className="mr-2">{DIGITAL_SAT_CHOICE_LETTERS[choiceIndex]}.</strong><QuizContent text={choice} /></span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>
                {mathOnly && !submitted && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <button type="button" aria-pressed={marked.has(index)} onClick={() => toggleReview(index)}
                      className={`button ${marked.has(index) ? "button-gold" : "button-outline"}`}>Mark for review</button>
                    {index > 0 && <button type="button" className="button button-outline" onClick={() => navigate(index - 1)}>Previous</button>}
                    {index + 1 < total && <button type="button" className="button button-outline" onClick={() => navigate(index + 1)}>Next</button>}
                  </div>
                )}
                {submitted && (
                  <div className="mt-5 space-y-3 border-t border-line pt-4 text-sm leading-relaxed text-ink">
                    <p className="font-extrabold text-navy">
                      {isDigitalSATAnswerCorrect(question, answers[question.id]) ? "Correct" : "Review needed"} · Answer: {question.format === "response"
                        ? <QuizContent text={question.answer} />
                        : DIGITAL_SAT_CHOICE_LETTERS[question.correctIndex]}
                    </p>
                    {question.explanation.map((paragraph, paragraphIndex) => <p key={paragraphIndex}><QuizContent text={paragraph} /></p>)}
                    {question.format !== "response" && <div>
                      <p className="font-bold text-navy">Why the other choices are incorrect</p>
                      <ul className="mt-1 space-y-1">
                        {DIGITAL_SAT_CHOICE_LETTERS.map((letter, choiceIndex) => {
                          if (choiceIndex === question.correctIndex) return null
                          const analysis = question.distractorAnalysis[choiceIndex as 0 | 1 | 2 | 3]
                          return analysis && <li key={letter}><strong>{letter}. </strong><QuizContent text={analysis} /></li>
                        })}
                      </ul>
                    </div>}
                    {"trap" in question && (
                      <>
                        <p><strong>Common trap. </strong><QuizContent text={question.trap} /></p>
                        <p><strong>Memory cue. </strong><QuizContent text={question.mnemonic} /></p>
                        <p className="rounded-lg border-l-4 border-gold bg-warm p-3 text-navy"><strong>Fastest reliable method. </strong><QuizContent text={question.strategy} /></p>
                        <details className="rounded-lg border border-line px-3 open:pb-3">
                          <summary className="cursor-pointer py-2.5 font-bold text-navy">Verify with Desmos</summary>
                          <ol className="space-y-1">
                            {question.desmos.input.map((input) => (
                              <li key={input}><code className="block break-words rounded bg-warm px-2 py-1 text-navy">{input}</code></li>
                            ))}
                          </ol>
                          <p className="mt-2"><QuizContent text={question.desmos.result} /></p>
                        </details>
                      </>
                    )}
                    {!mathOnly && <p className="rounded-lg border-l-4 border-gold bg-warm p-3 text-navy"><strong>AhmedPrep strategy: </strong><QuizContent text={question.strategy} /></p>}
                  </div>
                )}
              </li>
            )
          })}
        </ol>
        {!submitted && (
          <div className="mt-6 rounded-xl border border-line bg-white p-5">
            <p className="mb-4 text-sm text-subtle">Answer all {total} questions to unlock your results.</p>
            <button type="submit" disabled={!score} className="button button-gold button-lg w-full justify-center disabled:cursor-not-allowed disabled:opacity-50">
              Submit all {total} answers and reveal solutions
            </button>
          </div>
        )}
      </form>
    </div>
  )
}
