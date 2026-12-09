import { ArrowRight } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { HUNTER_PRICES, isHunterInquiryOpen, usd } from "@/lib/hunter-inquiry"

export function HunterPromo() {
  return (
    <aside aria-label="Hunter College High School Final Intensive" className="border-b border-gold/45 bg-[#FFF9EA]">
      <div className="container py-5 md:py-6">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-8">
          <div className="min-w-0 border-l-4 border-gold pl-4 sm:pl-5">
            <div className="flex flex-wrap items-center gap-2">
              {isHunterInquiryOpen() && (
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#85D6AE] bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#11603A]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#159957]" aria-hidden="true" />
                  Now Enrolling
                </span>
              )}
              <span className="text-xs font-extrabold uppercase tracking-[0.09em] text-[#145A96] sm:text-sm">
                Hunter Final Intensive
              </span>
            </div>

            <h2 className="mt-2 text-balance text-xl font-black leading-tight tracking-[-0.02em] text-navy sm:text-2xl">
              Hunter College High School Prep
            </h2>

            <p className="mt-1 text-sm font-bold leading-relaxed text-[#294B6B] sm:text-[0.98rem]">
              Final Intensive for the January Entrance Exam
            </p>

            <p className="mt-2 text-sm font-semibold leading-relaxed text-navy/85">
              Phase 1: Dec 26–31 · Live Online · 10 AM–1 PM ET · 18 Hours · Reading • Math • Writing
            </p>
            <p className="mt-1 text-sm font-semibold leading-relaxed text-navy/85">
              Phase 2: 8 mock exams, Jan 2–24 · Same-day live Zoom review · {usd(HUNTER_PRICES.mockWithPhase1)} per exam for Phase 1
              students, {usd(HUNTER_PRICES.mockStandalone)} standalone
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:justify-end">
            <div className="min-w-[150px] rounded-xl border border-gold/55 bg-white px-5 py-3 text-center shadow-sm">
              <p className="whitespace-nowrap text-3xl font-black leading-none tracking-[-0.03em] text-navy">{usd(HUNTER_PRICES.phase1)}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.08em] text-[#52677B]">Phase 1 Tuition</p>
            </div>

            <TrackedLink
              href="/hunter"
              event={EVENTS.hunterPromoClick}
              eventProps={{ location: "home_hunter_promo" }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-black text-navy shadow-sm transition-colors hover:bg-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              Explore Hunter Prep
              <ArrowRight size={18} strokeWidth={2.3} aria-hidden="true" />
            </TrackedLink>
          </div>
        </div>
      </div>
    </aside>
  )
}
