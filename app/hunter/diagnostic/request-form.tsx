"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import styles from "./request-form.module.css"
import { consent, fields, grades, keys, optional, received } from "@/lib/hunter-request"

const input = "mt-1 min-h-12 w-full min-w-0 rounded-md border border-slate-500 bg-white px-3 py-2 text-base font-normal text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"

export function RequestForm() {
  const started = useRef(0)
  const notice = useRef<HTMLDivElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  useEffect(() => { started.current = Date.now() }, [])
  useEffect(() => { if (success || error) notice.current?.focus() }, [success, error])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const data = new FormData(event.currentTarget)
    if (Date.now() - started.current < 1500) {
      setError("Please review your details, then submit again.")
      return
    }
    setBusy(true)
    setError("")
    try {
      const response = await fetch("/api/hunter-diagnostic", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), consent: data.has("consent"), elapsedMs: Date.now() - started.current }),
        signal: AbortSignal.timeout(25000),
      })
      const result = await response.json()
      if (!response.ok || !result.success) {
        setError(response.status === 429 ? "Too many attempts. Please wait 10 minutes and try again." : result.error || "Please review the form and try again.")
        return
      }
      setSuccess([received, result.duplicate && "We already have this request. No additional request was created.",
        result.confirmation !== "sent" && "Your request is saved, but the confirmation email may be delayed. You do not need to resubmit."].filter(Boolean).join(" "))
    } catch {
      setError("We couldn’t confirm receipt. Retry with the same information or contact AhmedPrep.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="min-w-0 rounded-xl border border-line bg-white p-4 text-navy md:p-7">
      <h2 className="text-2xl font-bold">{success ? "Request received" : "Parent request form"}</h2>
      {success ? <div ref={notice} tabIndex={-1} role="status" className="mt-4 leading-7">{success}</div> : (
        <form onSubmit={submit} method="post" action="/api/hunter-diagnostic">
          <p className="mt-2 text-sm">All fields are required unless marked optional.</p>
          <input hidden name="website" autoComplete="off" tabIndex={-1} />
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {keys.map(key => {
              const [label, maxLength] = fields[key]
              const multiline = key === "experience" || key === "comments"
              const props = { name: key, required: !optional.has(key), className: input }
              return (
                <label key={key} className={`min-w-0 text-sm font-bold ${multiline ? "md:col-span-2" : ""}`}>
                  {label}{optional.has(key) && " (optional)"}
                  {key === "grade" ? (
                    <select {...props} defaultValue="">
                      <option value="" disabled>Select grade</option>
                      {grades.map(grade => <option key={grade}>{grade}</option>)}
                    </select>
                  ) : multiline ? <textarea {...props} rows={3} maxLength={maxLength} /> : (
                    <input {...props} maxLength={maxLength}
                      type={key === "email" ? "email" : key === "phone" ? "tel" : "text"}
                      autoComplete={key === "parentName" ? "name" : key === "email" ? "email" : key === "phone" ? "tel" : "off"} />
                  )}
                </label>
              )
            })}
          </div>
          <div className="my-5 flex items-start gap-3 text-sm leading-6">
            <input id="parent-consent" type="checkbox" required name="consent" className="mt-1 size-5 shrink-0 accent-[#A6192E]" />
            <div>
              <label htmlFor="parent-consent"><strong>Parent consent and privacy acknowledgment. </strong>{consent}</label>
              <a href="/hunter/diagnostic/privacy" target="_blank" rel="noopener noreferrer"
                className={styles.policyLink}>
                Privacy Policy<span aria-hidden="true"> ↗</span><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          {error && <div ref={notice} tabIndex={-1} role="alert" className="mb-4 font-bold text-[#A6192E]">{error}</div>}
          <button type="submit" disabled={busy} className="min-h-12 w-full rounded-lg bg-[#A6192E] px-4 py-3 font-bold text-white hover:underline disabled:opacity-70">
            {busy ? "Sending…" : "Request Free Hunter Diagnostic"}
          </button>
        </form>
      )}
    </section>
  )
}
