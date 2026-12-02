"use client"
import { useState } from "react"
import type { SatQuestion } from "@/lib/weekly-sat-math"

function numeric(s: string) {
  const t = s.trim().replaceAll("−", "-")
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(t)) return NaN
  const [a,b] = t.split("/").map(Number)
  return b === undefined ? a : b === 0 ? NaN : a/b
}
export function WeeklySatQuiz({ questions }: { questions: SatQuestion[] }) {
  const [answers,setAnswers] = useState<Record<number,string>>({})
  const [submitted,setSubmitted] = useState(false)
  const correct = (i:number) => {
    const q = questions[i]
    return q.options ? answers[i] === q.answer : Math.abs(numeric(answers[i] || "") - numeric(q.answer)) < 1e-9
  }
  const score = questions.filter((_,i)=>correct(i)).length
  return <div className="space-y-4">
    <p className="text-sm text-subtle">{Object.values(answers).filter(a=>a.trim()).length}/{questions.length} answered · Suggested time: 20 minutes</p>
    {submitted && <section role="status" className="rounded-xl border border-line bg-warm p-4"><h2 className="text-xl font-extrabold text-navy">Your result: {score}/{questions.length} ({Math.round(score / questions.length * 100)}%)</h2><p className="text-sm">Review each explanation below. This practice score is not an official SAT score prediction.</p></section>}
    {questions.map((q,i)=><fieldset key={i} className="min-w-0 rounded-xl border border-line bg-white p-4">
      <legend className="px-2 text-xs font-bold text-brand">Question {i+1} · {q.domain}</legend>
      <p className="mb-3 font-semibold text-navy">{q.prompt}</p>
      {q.options ? <div className="grid gap-2 sm:grid-cols-2">{q.options.map((o,j)=><label key={o} className="flex min-h-11 items-center gap-2 rounded-md border border-line p-2"><input type="radio" name={"q"+i} checked={answers[i]===o} disabled={submitted} onChange={()=>setAnswers(a=>({...a,[i]:o}))}/>{String.fromCharCode(65+j)}. {o}</label>)}</div> : <label className="block text-sm">Enter a number or fraction<input className="mt-1 block w-full max-w-xs rounded-md border border-line p-2" value={answers[i]||""} disabled={submitted} onChange={e=>setAnswers(a=>({...a,[i]:e.target.value}))}/></label>}
      {submitted && <div className="mt-3 space-y-2 border-t border-line pt-3 text-sm"><p className="font-bold">{correct(i)?"Correct":"Incorrect"} · Answer: {q.answer}</p><p>{q.solution}</p><p><strong>Strategy:</strong> {q.tip}</p></div>}
    </fieldset>)}
    {submitted ? <button type="button" className="button button-outline" onClick={()=>{setAnswers({});setSubmitted(false)}}>Try again</button> : <button type="button" className="button button-gold disabled:opacity-50" disabled={!questions.every((q,i)=>q.options ? q.options.includes(answers[i] || "") : Number.isFinite(numeric(answers[i] || "")))} onClick={()=>setSubmitted(true)}>Submit and grade</button>}
  </div>
}
