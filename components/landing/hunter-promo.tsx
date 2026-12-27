import { ArrowRight } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { HunterSyllabusButtons } from "@/components/landing/hunter-syllabus"
import { EVENTS } from "@/lib/analytics"
import { HUNTER_PRICES, isHunterInquiryOpen, remainingHunterSessions, hunterPhase1Tuition, availableMockExams, usd } from "@/lib/hunter-inquiry"

export function HunterPromo() {
  const now = new Date()
  const sessions = remainingHunterSessions(now).length
  const bundleAvailable = availableMockExams(now).length >= HUNTER_PRICES.mockBundleMinimum
  return (
    <aside aria-label="Hunter College High School Final Intensive" className="border-b border-gold/45 bg-[#FFF9EA]">
      <div className="container py-4 md:py-5">
        <div className="rounded-xl border border-gold/40 bg-white p-4 sm:p-5">
          <div className="min-w-0">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wide text-[#145A96]">January entrance exam</span>
              {isHunterInquiryOpen(now) && (
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#85D6AE] bg-[#DCFCE7] px-2.5 py-1 text-xs font-bold text-[#11603A]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#159957]" aria-hidden="true" />
                  Rolling enrollment open
                </span>
              )}
            </div>
            <h2 className="mt-2 text-balance text-xl font-bold leading-tight tracking-tight text-navy sm:text-2xl">
              Hunter College High School Prep
            </h2>
              </div>
              <TrackedLink
                href="/hunter"
                event={EVENTS.hunterPromoClick}
                eventProps={{ location: "home_hunter_promo" }}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-bold text-navy transition-colors hover:bg-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:w-auto sm:shrink-0"
              >
                Explore Hunter Prep
                <ArrowRight size={18} strokeWidth={2.3} aria-hidden="true" />
              </TrackedLink>
            </div>
            <div className="mt-3 grid items-stretch gap-3 md:grid-cols-2">
              <div className="min-w-0 flex flex-col rounded-lg border border-line bg-[#FFF9EA] p-3 sm:p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#52677B]">Phase 1 · Dec 26–31</p>
                    <p className="mt-1 text-sm font-bold leading-snug text-navy">Winter Break Intensive</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-xl font-bold leading-tight tabular-nums text-navy">{sessions ? usd(hunterPhase1Tuition(sessions)) : usd(HUNTER_PRICES.phase1)}</p>
                    <p className="text-xs text-[#52677B]">{sessions === 0 ? "Original tuition" : sessions < 6 ? "Prorated tuition" : "Tuition"}</p>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-snug text-[#294B6B]">Live online · 10 AM–1 PM ET · {sessions ? `${sessions * 3} hours remaining` : "18 hours (enrollment closed)"}</p>
                <p className="mt-1 pb-3 text-xs leading-relaxed text-[#52677B]">Reading, Math &amp; Writing</p>
                <p className="pb-3 text-xs font-semibold text-navy">{sessions ? "Join upcoming sessions · Prorated tuition available" : "Phase 1 enrollment closed"}</p>
                <div className="mt-auto border-t border-line pt-3">
                  <HunterSyllabusButtons tone="light" location="home_hunter_phase1_card" />
                </div>
              </div>
              <div className="min-w-0 flex flex-col rounded-lg border border-line bg-[#F2F7FC] p-3 sm:p-4">
                <p className="text-xs font-bold text-[#52677B]">Phase 2 · Jan 2–24</p>
                <p className="mt-1 text-sm font-bold leading-snug text-navy">January Practice Test Academy</p>
                <p className="mt-2 pb-3 text-sm leading-snug text-[#294B6B]">8 mock exams · Same-day live Zoom review</p>
                <div className="mt-auto grid gap-2 border-t border-line pt-3 sm:grid-cols-2">
                  <div className="min-w-0 rounded-md border border-line bg-white px-3 py-2">
                    <p className="text-base font-bold tabular-nums text-navy">{usd(HUNTER_PRICES.mockWithPhase1)}/test</p>
                    <p className="text-xs leading-snug text-[#52677B]">Verified, fully paid original $695 Phase 1 students</p>
                  </div>
                  <div className="min-w-0 rounded-md border border-line bg-white px-3 py-2">
                    <p className="text-base font-bold tabular-nums text-navy">{usd(HUNTER_PRICES.mockStandalone)}/test</p>
                    <p className="text-xs leading-snug text-[#52677B]">Standalone enrollment</p>
                  </div>
                  {bundleAvailable && (
                    <div className="rounded-md border border-gold/60 bg-cream px-3 py-2 sm:col-span-2">
                      <p className="text-base font-bold tabular-nums text-navy">{usd(HUNTER_PRICES.mockBundle)}/test · Special offer</p>
                      <p className="text-xs leading-snug text-[#52677B]">Book 3 or more upcoming tests together · Save $50/test</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
