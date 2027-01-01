import { ArrowRight } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { availableMockExams, HUNTER_PRICES, usd } from "@/lib/hunter-inquiry"

export function HunterPromo() {
  const upcoming = availableMockExams().length
  if (!upcoming) return null
  const bundleAvailable = upcoming >= HUNTER_PRICES.mockBundleMinimum

  return (
    <aside aria-labelledby="hunter-promo-title" className="border-b border-gold/45 bg-[#FFF9EA]">
      <div className="container py-4 md:py-5">
        <div className="flex flex-col gap-4 rounded-xl border border-gold/40 bg-white p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#85D6AE] bg-[#DCFCE7] px-3 py-1 text-sm font-bold leading-tight text-[#11603A]">
              <span className="size-2 shrink-0 rounded-full bg-[#159957]" aria-hidden="true" />
              Rolling enrollment open
            </div>
            <h2 id="hunter-promo-title" className="text-balance text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
              Hunter January Practice Test Academy
            </h2>
            <p className="mt-2 text-base leading-snug text-navy">January 2–24, 2027 · Full mock exams with same-day live Zoom review</p>
            {bundleAvailable && (
              <p className="mt-3 text-lg font-bold leading-snug text-navy">Book 3 or more practice tests for {usd(HUNTER_PRICES.mockBundle)} per test.</p>
            )}
            <p className="mt-1 text-base font-semibold leading-snug text-navy">First standalone test: {usd(HUNTER_PRICES.mockFirst)}.</p>
          </div>
          <TrackedLink
            href="/hunter#enroll"
            event={EVENTS.hunterPromoClick}
            eventProps={{ location: "home_hunter_promo" }}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 text-center text-base font-bold text-navy transition-colors hover:bg-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:w-auto md:shrink-0"
          >
            Choose Your Test Dates
            <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
          </TrackedLink>
        </div>
      </div>
    </aside>
  )
}
