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
            <h2 id="hunter-promo-title" className="text-balance text-xl font-bold leading-tight tracking-tight text-navy sm:text-2xl">
              Hunter January Practice Test Academy
            </h2>
            <p className="mt-1 text-sm text-[#294B6B]">January 2–24 · Full mock exam and same-day live Zoom review with every test</p>
            {bundleAvailable && (
              <p className="mt-2 font-bold text-navy">Book 3 or more practice tests for {usd(HUNTER_PRICES.mockBundle)} per test.</p>
            )}
            <p className="mt-1 text-sm text-[#294B6B]">Start with your first test for {usd(HUNTER_PRICES.mockFirst)}.</p>
          </div>
          <TrackedLink
            href="/hunter#enroll"
            event={EVENTS.hunterPromoClick}
            eventProps={{ location: "home_hunter_promo" }}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-bold text-navy transition-colors hover:bg-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:w-auto md:shrink-0"
          >
            Choose Your Test Dates
            <ArrowRight size={18} strokeWidth={2.3} aria-hidden="true" />
          </TrackedLink>
        </div>
      </div>
    </aside>
  )
}
