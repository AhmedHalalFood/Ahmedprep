import { ArrowRight, BookOpenCheck } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"

export function HunterPromo() {
  return (
    <aside aria-label="Hunter College High School Final Intensive" className="border-b border-gold/50 bg-[#FFF8E7]">
      <div className="container flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 rounded-lg bg-navy p-2 text-gold shadow-sm" aria-hidden="true">
            <BookOpenCheck size={20} />
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full bg-gold px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.12em] text-navy shadow-sm">
                New
              </span>
              <p className="text-sm font-extrabold uppercase tracking-wide text-[#145A96] md:text-base">
                Hunter College High School Entrance Exam Prep
              </p>
            </div>

            <p className="mt-1.5 text-sm font-extrabold leading-relaxed text-navy md:text-[1.05rem]">
              Hunter Final Intensive · Dec 26–31 · Live Online · 10 AM–1 PM ET · 18 Hours · Reading, Math &amp; Writing · Tuition $695
            </p>
          </div>
        </div>

        <TrackedLink
          href="/hunter"
          event={EVENTS.hunterPromoClick}
          eventProps={{ location: "home_hunter_promo" }}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-navy/15 bg-white/70 px-4 py-2 font-extrabold text-navy shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        >
          Explore Hunter Prep <ArrowRight size={17} aria-hidden="true" />
        </TrackedLink>
      </div>
    </aside>
  )
}
