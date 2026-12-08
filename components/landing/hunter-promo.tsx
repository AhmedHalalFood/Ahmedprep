import { ArrowRight, BookOpenCheck } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"

export function HunterPromo() {
  return (
    <aside aria-label="Hunter College High School Final Intensive" className="border-b border-gold/40 bg-[#FFF8E7]">
      <div className="container flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 rounded-lg bg-navy p-2 text-gold" aria-hidden="true">
            <BookOpenCheck size={20} />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-brand">New · Hunter Final Intensive</p>
            <p className="mt-1 text-sm font-bold leading-relaxed text-navy md:text-base">
              Dec 26–31 · Live Online · 10 AM–1 PM ET · 18 Hours · Reading, Math &amp; Writing · Tuition $695
            </p>
          </div>
        </div>
        <TrackedLink
          href="/hunter"
          event={EVENTS.hunterPromoClick}
          eventProps={{ location: "home_hunter_promo" }}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 font-extrabold text-navy underline underline-offset-4"
        >
          Explore Hunter Prep <ArrowRight size={16} aria-hidden="true" />
        </TrackedLink>
      </div>
    </aside>
  )
}
