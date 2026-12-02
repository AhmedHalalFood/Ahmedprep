import { ArrowUpRight } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { getCurrentPractice, practicePathFor } from "@/lib/weekly-practice"

/** Compact homepage teaser. Pages using it should revalidate so it rolls over when a new week publishes. */
export function WeeklyPracticeCard({ location }: { location: string }) {
  const practice = getCurrentPractice()
  if (!practice) return null
  return (
    <section aria-labelledby="weekly-practice-card-title" className="bg-white py-8">
      <div className="container">
        <div className="flex flex-col gap-5 border border-line border-t-4 border-t-gold p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-3xl flex-col gap-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-deep">This Week&apos;s Free Practice</p>
            <h2 id="weekly-practice-card-title" className="text-pretty text-xl font-extrabold leading-snug text-navy">
              {practice.teaser?.heading ?? `${practice.testType} Question of the Week`}
            </h2>
            <p className="text-pretty leading-relaxed text-ink">{practice.teaser?.text ?? practice.question}</p>
          </div>
          <TrackedLink
            href={practicePathFor(practice.testType)}
            event={EVENTS.weeklyPracticeAnswerClick}
            eventProps={{ location, test_type: practice.testType, week: practice.publishedDate }}
            className="button button-outline button-lg shrink-0 justify-center"
          >
            See Answer &amp; Explanation <ArrowUpRight size={17} aria-hidden="true" />
          </TrackedLink>
        </div>
      </div>
    </section>
  )
}
