import { ArrowRight, CheckCircle2 } from "lucide-react"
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
            <h2 id="hunter-promo-title" className="text-balance text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
              Hunter January Practice Test Academy
            </h2>
            <p className="mt-2 text-base leading-snug text-navy">January 2–24 · Full mock exam and same-day live Zoom review with every test</p>
            {bundleAvailable && (
              <p className="mt-3 text-lg font-extrabold leading-snug text-navy sm:text-xl">Book 3 or more practice tests for {usd(HUNTER_PRICES.mockBundle)} per test.</p>
            )}
            <p className="mt-1 text-base font-semibold leading-snug text-navy">Start with your first test for {usd(HUNTER_PRICES.mockFirst)}.</p>
          </div>
          <TrackedLink
            href="/hunter#enroll"
            event={EVENTS.hunterPromoClick}
            eventProps={{ location: "home_hunter_promo" }}
            className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-lg bg-[#11603A] px-5 py-3 text-left text-white transition-colors hover:bg-[#0C4B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:w-auto md:shrink-0"
          >
            <CheckCircle2 size={20} className="shrink-0" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-base font-extrabold">Enrollment open</span>
              <span className="text-sm font-semibold">Choose your test dates</span>
            </span>
            <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
          </TrackedLink>
        </div>
      </div>
    </aside>
  )
}
