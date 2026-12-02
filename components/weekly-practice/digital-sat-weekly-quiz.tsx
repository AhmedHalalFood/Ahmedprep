"use client"

import { createElement, Fragment, useEffect, useRef, useState } from "react"
import {
  DIGITAL_SAT_CHOICE_LETTERS,
  DIGITAL_SAT_QUIZ_MINUTES,
  digitalSATSecondsRemaining,
  scoreDigitalSATAttempt,
  type DigitalSATAnswers,
  type DigitalSATEdition,
  type MathNode,
  type QuizText,
} from "@/lib/digital-sat-weekly-quiz"

function renderMath(node: MathNode): React.ReactElement {
  return createElement(node.tag, null, ...node.children.map((child) => typeof child === "string" ? child : renderMath(child)))
}

function Content({ text }: { text: QuizText }) {
  if (typeof text === "string") return text
  return text.map((part, index) => (
    <Fragment key={index}>
      {typeof part === "string" ? part : createElement("math", null, renderMath(part.math))}
    </Fragment>
  ))
}

const duration = DIGITAL_SAT_QUIZ_MINUTES * 60

export function DigitalSATWeeklyQuiz({ edition }: { edition: DigitalSATEdition }) {
  const [answers, setAnswers] = useState<DigitalSATAnswers>({})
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

  function reset() {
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
            <p className="text-sm font-bold text-navy">Hard Digital SAT · Math and Reading &amp; Writing</p>
            <p className="mt-1 text-sm text-ink">5 Math + 5 Reading &amp; Writing · Suggested time: {DIGITAL_SAT_QUIZ_MINUTES} minutes</p>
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
        <section aria-labelledby="digital-sat-score" className="rounded-xl border-2 border-gold bg-white p-5 sm:p-7">
          <p className="text-xs font-extrabold uppercase tracking-widest text-brand">Your results</p>
          <h2 ref={results} tabIndex={-1} id="digital-sat-score" className="mt-2 scroll-mt-24 text-3xl font-extrabold text-navy">
            {score.correct} / {total} correct ({score.percentage}%)
          </h2>
          <ul className="mt-2 flex flex-wrap gap-x-4 font-semibold text-ink">
            {score.sections.map(({ section, correct, total: sectionTotal }) => (
              <li key={section}>{section}: {correct} / {sectionTotal}</li>
            ))}
          </ul>
          <button type="button" onClick={reset} className="button button-outline mt-4">Retake this challenge</button>
        </section>
      )}

      <form onSubmit={(event) => { event.preventDefault(); if (score) setSubmitted(true) }}>
        <ol className="space-y-5">
          {edition.questions.map((question, index) => (
            <li key={question.id} className="rounded-xl border border-line bg-white p-5 sm:p-6">
              <fieldset disabled={submitted} className="min-w-0" aria-describedby={`sat-prompt-${index}`}>
                <legend className="text-xs font-extrabold uppercase tracking-wider text-brand">
                  Question {index + 1} · {question.section} · {question.topic}
                </legend>
                <div id={`sat-prompt-${index}`}>
                  {question.passage && (
                    <blockquote className="mt-3 whitespace-pre-wrap rounded-lg border-l-4 border-brand bg-warm p-4 text-sm leading-relaxed text-ink">
                      <Content text={question.passage} />
                    </blockquote>
                  )}
                  <p className="mt-3 font-bold leading-relaxed text-navy"><Content text={question.prompt} /></p>
                </div>
                <div className="mt-4 space-y-2">
                  {question.choices.map((choice, choiceIndex) => {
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
                        <span className="min-w-0"><strong className="mr-2">{DIGITAL_SAT_CHOICE_LETTERS[choiceIndex]}.</strong><Content text={choice} /></span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>
              {submitted && (
                <div className="mt-5 space-y-3 border-t border-line pt-4 text-sm leading-relaxed text-ink">
                  <p className="font-extrabold text-navy">
                    {answers[question.id] === question.correctIndex ? "Correct" : "Review needed"} · Answer: {DIGITAL_SAT_CHOICE_LETTERS[question.correctIndex]}
                  </p>
                  {question.explanation.map((paragraph, paragraphIndex) => <p key={paragraphIndex}><Content text={paragraph} /></p>)}
                  <div>
                    <p className="font-bold text-navy">Why the other choices are incorrect</p>
                    <ul className="mt-1 space-y-1">
                      {DIGITAL_SAT_CHOICE_LETTERS.map((letter, choiceIndex) => {
                        if (choiceIndex === question.correctIndex) return null
                        const analysis = question.distractorAnalysis[choiceIndex as 0 | 1 | 2 | 3]
                        return analysis && <li key={letter}><strong>{letter}. </strong><Content text={analysis} /></li>
                      })}
                    </ul>
                  </div>
                  <p className="rounded-lg border-l-4 border-gold bg-warm p-3 text-navy"><strong>AhmedPrep strategy: </strong><Content text={question.strategy} /></p>
                </div>
              )}
            </li>
          ))}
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
