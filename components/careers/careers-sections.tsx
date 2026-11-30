import { CalendarDays, Plus } from "lucide-react"
import {
  CAREERS_FAQ,
  HIRING_PROCESS_NOTE,
  HIRING_STEPS,
  MAKEUP_APPROVAL_NOTE,
  TEACHING_EXPERIENCE,
  type CareerOpening,
  makeupDatesFor,
} from "@/lib/careers"

export function TeachingExperience() {
  return (
    <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
      {TEACHING_EXPERIENCE.map(({ title, body }) => (
        <div key={title} className="flex flex-col gap-2 bg-white p-6">
          <h3 className="text-lg font-extrabold text-navy">{title}</h3>
          <p className="leading-relaxed text-subtle">{body}</p>
        </div>
      ))}
    </div>
  )
}

export function HiringProcess({ headingLevel = "h3" }: { headingLevel?: "h3" | "h4" }) {
  const StepHeading = headingLevel
  return (
    <div className="flex flex-col gap-4">
      <ol className="flex flex-col border border-line bg-white">
        {HIRING_STEPS.map(({ title, body }, index) => (
          <li key={title} className="flex items-start gap-4 border-b border-line p-4 last:border-0">
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center bg-navy text-sm font-bold tabular-nums text-gold"
            >
              {index + 1}
            </span>
            <div className="flex flex-col gap-1">
              <StepHeading className="font-bold text-navy">
                <span className="sr-only">Step {index + 1}: </span>
                {title}
              </StepHeading>
              <p className="leading-relaxed text-subtle">{body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-sm text-subtle">{HIRING_PROCESS_NOTE}</p>
    </div>
  )
}

export function CareersFaq() {
  return (
    <div className="max-w-3xl border-t border-line">
      {CAREERS_FAQ.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-bold text-navy marker:hidden [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus size={18} aria-hidden="true" className="shrink-0 text-brand transition-transform group-open:rotate-45" />
          </summary>
          <p className="pb-6 pr-10 leading-relaxed text-subtle">{item.a}</p>
        </details>
      ))}
    </div>
  )
}

export function TeachingDates({ opening }: { opening: CareerOpening }) {
  const makeups = makeupDatesFor(opening)
  return (
    <section aria-labelledby="teaching-dates" className="flex flex-col gap-3">
      <h2 id="teaching-dates" className="text-2xl font-extrabold text-navy">
        Teaching dates
      </h2>
      <div className="flex items-start gap-3 border border-line bg-white p-4">
        <CalendarDays size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-navy" />
        <div className="flex flex-col gap-0.5">
          <p className="font-bold text-navy">{opening.teachingWindow}</p>
          <p className="leading-relaxed text-subtle">{opening.schedule}</p>
        </div>
      </div>
      {makeups.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-navy">Provisional makeup dates</h3>
          <ul className="flex flex-col border border-dashed border-line bg-white">
            {makeups.map(({ label, time, approved }) => (
              <li
                key={label}
                className="flex flex-col gap-1 border-b border-dashed border-line px-4 py-3 last:border-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <span className="font-semibold text-navy">
                  {label}, {time}
                </span>
                {!approved && (
                  <span className="shrink-0 text-xs font-bold uppercase tracking-wider text-gold-deep">
                    {MAKEUP_APPROVAL_NOTE}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="text-sm text-subtle">
            Makeup sessions preserve instruction lost to holiday closures. Final dates will be confirmed before teaching
            begins.
          </p>
        </div>
      )}
    </section>
  )
}
