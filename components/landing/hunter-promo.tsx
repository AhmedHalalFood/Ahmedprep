import { ArrowRight, BookOpenCheck, CalendarDays, Clock3, Laptop2 } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"

export function HunterPromo() {
  return (
    <aside aria-label="Hunter College High School Final Intensive" className="border-b border-gold/50 bg-[#FFF8E7]">
      <div className="container grid gap-4 py-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy text-gold shadow-sm" aria-hidden="true">
            <BookOpenCheck size={22} strokeWidth={2} />
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="inline-flex shrink-0 rounded-full bg-gold px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-navy shadow-sm">
                New
              </span>
              <p className="text-[0.95rem] font-black uppercase tracking-[0.025em] text-[#145A96] md:text-base">
                Hunter College High School Entrance Exam Prep
              </p>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-extrabold text-navy md:text-[0.98rem]">
              <span className="whitespace-nowrap">Hunter Final Intensive</span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CalendarDays size={15} className="text-brand" aria-hidden="true" />
                Dec 26–31
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Laptop2 size={15} className="text-brand" aria-hidden="true" />
                Live Online
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Clock3 size={15} className="text-brand" aria-hidden="true" />
                10 AM–1 PM ET · 18 Hours
              </span>
              <span className="whitespace-nowrap">Reading, Math &amp; Writing</span>
              <span className="inline-flex shrink-0 whitespace-nowrap rounded-md bg-white px-2.5 py-1 font-black text-navy ring-1 ring-inset ring-gold/70">
                Tuition $695
              </span>
            </div>
          </div>
        </div>

        <TrackedLink
          href="/hunter"
          event={EVENTS.hunterPromoClick}
          eventProps={{ location: "home_hunter_promo" }}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-navy/15 bg-white px-4 py-2.5 font-black text-navy shadow-sm transition-colors hover:bg-[#FFFDF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        >
          Explore Hunter Prep <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
        </TrackedLink>
      </div>
    </aside>
  )
}
