"use client"

import { useState, useRef } from "react"
import { HUNTER_CHALLENGE_MINUTES, scoreHunterAttempt, type HunterEdition } from "@/lib/hunter-weekly-challenge"

const LETTERS = ["A","B","C","D","E"] as const

function SquareDiagram() {
  return (
    <figure className="my-4 max-w-xs">
      <svg viewBox="0 0 300 282" role="img" aria-label="Square ABCD, A bottom left, B bottom right, C top right, D top left. E on AB 8 cm from A, F on BC 6 cm from B. AF and DE intersect at P. Triangle EPF shaded." className="h-auto w-full text-navy">
        <rect x="30" y="20" width="216" height="216" fill="none" stroke="currentColor" strokeWidth="1.5"/>
        <polygon points="174,236 138,182 246,128" fill="#E8B839" fillOpacity="0.35"/>
        <path d="M30 236 L246 128 M30 20 L174 236" stroke="currentColor" strokeWidth="1.8" fill="none"/>
        <path d="M174 236 L246 128" stroke="#A6192E" strokeWidth="1.8"/>
        {[[30,236],[246,236],[246,20],[30,20],[174,236],[246,128],[138,182]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="3" fill="currentColor"/>)}
        <g fill="currentColor" fontSize="13" fontWeight="600">
          <text x="16" y="252">A</text><text x="251" y="252">B</text><text x="251" y="18">C</text><text x="15" y="18">D</text><text x="170" y="252">E</text><text x="252" y="131">F</text><text x="120" y="177">P</text>
        </g>
        <g fill="currentColor" fontSize="12"><text x="102" y="268" textAnchor="middle">8 cm</text><text x="252" y="187">6 cm</text><text x="138" y="14" textAnchor="middle">12 cm</text></g>
      </svg>
      <figcaption className="text-xs text-subtle">Triangle EPF is shaded. Diagram not required for solving.</figcaption>
    </figure>
  )
}

function TrapezoidDiagram({ bottom, top, height }: { bottom: number; top: number; height: number }) {
  const scale = Math.min(240 / bottom, 180 / height)
  const a = [160-bottom*scale/2, 24+height*scale]
  const b = [160+bottom*scale/2, a[1]]
  const c = [160+top*scale/2, 24]
  const d = [160-top*scale/2, 24]
  const p = [160, a[1]-height*scale*bottom/(bottom+top)]
  const point = (v: number[]) => v.join(",")
  return (
    <figure className="my-4 max-w-xs">
      <svg viewBox="0 0 320 248" role="img" aria-label={`Trapezoid ABCD with parallel bases AB ${bottom} cm and DC ${top} cm, height ${height} cm. Diagonals AC and BD meet at P. Triangle BCP shaded.`} className="h-auto w-full text-navy">
        <polygon points={[a,b,c,d].map(point).join(" ")} fill="none" stroke="currentColor" strokeWidth="1.5"/>
        <polygon points={[b,c,p].map(point).join(" ")} fill="#E8B839" fillOpacity="0.35"/>
        <path d={`M${point(a)} L${point(c)} M${point(b)} L${point(d)}`} stroke="currentColor" strokeWidth="1.8" fill="none"/>
        <path d={`M${point(d)} V${a[1]} M${d[0]} ${a[1]-9} h9 v9`} stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" fill="none"/>
        {[a,b,c,d,p].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="3" fill="currentColor"/>)}
        <g fill="currentColor" fontSize="13" fontWeight="600">
          <text x={a[0]-14} y={a[1]+15}>A</text><text x={b[0]+5} y={b[1]+15}>B</text>
          <text x={c[0]+5} y={c[1]-5}>C</text><text x={d[0]-14} y={d[1]-5}>D</text>
          <text x={p[0]+9} y={p[1]-5}>P</text>
        </g>
        <g fill="currentColor" fontSize="12" textAnchor="middle">
          <text x="160" y="16">{top} cm</text>
          <text x="160" y={a[1]+23}>{bottom} cm</text>
          <text x={d[0]-8} y={(a[1]+d[1])/2} transform={`rotate(-90 ${d[0]-8} ${(a[1]+d[1])/2})`}>{height} cm</text>
        </g>
      </svg>
      <figcaption className="text-xs text-subtle">Triangle BCP is shaded. Diagram not required for solving.</figcaption>
    </figure>
  )
}

export function HunterQuiz({ edition }: { edition: HunterEdition }) {
  const [answers,setAnswers] = useState<Record<string,number>>({})
  const [submitted,setSubmitted] = useState(false)
  const resultsRef = useRef<HTMLDivElement>(null)
  const startRef = useRef<HTMLHeadingElement>(null)
  const {answered,score} = scoreHunterAttempt(edition,answers)
  function submit() {
    if (!score) return
    setSubmitted(true)
    requestAnimationFrame(()=>resultsRef.current?.focus())
  }
  function reset() {
    setAnswers({})
    setSubmitted(false)
    requestAnimationFrame(()=>startRef.current?.focus())
  }
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-line bg-white p-5">
        <h2 ref={startRef} tabIndex={-1} className="text-xl font-extrabold text-navy">Student instructions</h2>
        <p className="mt-2 leading-relaxed text-ink">Choose one answer for every question. Suggested time: {HUNTER_CHALLENGE_MINUTES} minutes. No calculator. There is no enforced time limit. Answers and explanations appear after submission.</p>
        <p className="mt-3 text-sm font-bold text-navy" aria-live="polite">{answered} of 10 answered</p>
        <progress className="mt-2 h-2 w-full accent-navy" value={answered} max={10} aria-label="Questions answered"/>
      </div>
      {submitted && score && (
        <div ref={resultsRef} tabIndex={-1} className="rounded-xl border border-gold bg-white p-5" aria-live="polite">
          <h2 className="text-xl font-extrabold text-navy">Your results</h2>
          <p className="mt-2 text-3xl font-extrabold text-navy">{score.correct}/10 · {score.percentage}%</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {score.sections.map(s=><div key={s.section} className="rounded-lg bg-cream p-3"><p className="text-sm font-bold text-navy">{s.section}</p><p className="text-xl font-extrabold text-navy">{s.correct}/{s.total}</p></div>)}
          </div>
          <p className="mt-3 text-sm text-subtle">Practice scores are not official Hunter admission predictions. Review the explanations below.</p>
          <button type="button" onClick={reset} className="button button-outline mt-4">Retake challenge</button>
        </div>
      )}
      <article className="rounded-xl border border-line bg-white p-5 sm:p-8">
        <p className="eyebrow blue">Part I · Advanced reading comprehension</p>
        <h2 className="mt-2 text-2xl font-extrabold text-navy">{edition.passageTitle}</h2>
        <p className="mt-1 text-sm italic text-subtle">An original AhmedPrep literary passage</p>
        <div className="mt-5 space-y-4 leading-relaxed text-ink">{edition.passage.map((p,i)=><p key={i}>{p}</p>)}</div>
      </article>
      {edition.questions.map((q,i)=>(
        <div key={q.id}>
          {i===5 && <h2 className="mb-4 text-2xl font-extrabold text-navy">Part II · No-calculator mathematics</h2>}
          <fieldset disabled={submitted} className="min-w-0 rounded-xl border border-line bg-white p-5 sm:p-6">
            <legend className="px-2 font-extrabold text-navy">Question {i+1}</legend>
            <p className="mb-2 text-xs font-semibold text-subtle">{q.topic} · {q.difficulty}</p>
            <p className="font-semibold leading-relaxed text-navy">{q.prompt}</p>
            {q.diagram==="square" && <SquareDiagram/>}
            {q.diagram && typeof q.diagram==="object" && q.diagram.kind==="trapezoid" && <TrapezoidDiagram {...q.diagram}/>}
            <div className="mt-4 flex flex-col gap-2">
              {q.choices.map((choice,j)=>(
                <label key={j} className={"flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border p-3 leading-relaxed text-ink "+(answers[q.id]===j?"border-navy bg-cream":"border-line")}>
                  <input type="radio" name={q.id} value={j} checked={answers[q.id]===j} onChange={()=>setAnswers(a=>({...a,[q.id]:j}))} className="mt-1 shrink-0 accent-navy"/>
                  <span><strong className="text-navy">{LETTERS[j]}.</strong> {choice}</span>
                </label>
              ))}
            </div>
            {submitted && <div className="mt-5 space-y-3 border-t border-line pt-4 text-sm leading-relaxed text-ink">
              <p className="font-extrabold text-navy">{answers[q.id]===q.correctIndex?"Correct":"Incorrect"} · Answer: {LETTERS[q.correctIndex]}. {q.choices[q.correctIndex]}</p>
              <p>{q.explanation}</p>
              <h3 className="font-bold text-navy">Answer choice analysis</h3>
              <ul className="space-y-2">{q.analysis.map((a,j)=><li key={j}><strong>{LETTERS[j]}.</strong> {a}</li>)}</ul>
              <div className="border-l-4 border-gold bg-cream p-3"><h3 className="font-bold text-navy">AhmedPrep exam strategy</h3><p className="mt-1">{q.strategy}</p></div>
            </div>}
          </fieldset>
        </div>
      ))}
      {!submitted && <div className="rounded-xl border border-line bg-white p-5">
        <p className="mb-3 text-sm text-subtle">{answered===10?"All questions answered. Ready to check your work.":`Answer all questions to unlock results (${answered}/10).`}</p>
        <button type="button" onClick={submit} disabled={!score} className="button button-gold w-full disabled:cursor-not-allowed disabled:opacity-50">Submit challenge and review results</button>
      </div>}
    </div>
  )
}
