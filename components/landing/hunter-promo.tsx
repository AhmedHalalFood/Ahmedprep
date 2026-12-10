import { ArrowRight, Download, Eye } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { HUNTER_PRICES, isHunterInquiryOpen, usd } from "@/lib/hunter-inquiry"

export function HunterPromo() {
  return (
    <aside aria-label="Hunter College High School Final Intensive" className="border-b border-gold/45 bg-[#FFF9EA]">
      <div className="container py-4 md:py-5">
        <div className="grid gap-3 rounded-xl border border-gold/40 bg-white p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <span className="text-xs font-bold uppercase tracking-wide text-[#145A96]">January entrance exam</span>
              {isHunterInquiryOpen() && (
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#85D6AE] bg-[#DCFCE7] px-2.5 py-1 text-xs font-bold text-[#11603A]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#159957]" aria-hidden="true" />
                  Now enrolling
                </span>
              )}
            </div>
            <h2 className="mt-2 text-balance text-xl font-bold leading-tight tracking-tight text-navy sm:text-2xl">
              Hunter College High School Prep
            </h2>
            <div className="mt-3 grid items-stretch gap-2 md:grid-cols-2">
              <div className="min-w-0 rounded-lg border border-line bg-[#FFF9EA] p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#52677B]">Phase 1 · Dec 26–31</p>
                    <p className="mt-1 text-sm font-bold leading-snug text-navy">Winter Break Intensive</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-xl font-bold leading-tight tabular-nums text-navy">{usd(HUNTER_PRICES.phase1)}</p>
                    <p className="text-xs text-[#52677B]">Tuition</p>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-snug text-[#294B6B]">Live online · 10 AM–1 PM ET · 18 hours</p>
                <p className="mt-1 text-xs leading-relaxed text-[#52677B]">Reading, Math &amp; Writing</p>
                <div className="mt-3 border-t border-line pt-3">
                  <p className="text-xs font-medium text-[#294B6B]">Explore our 6-day learning plan before enrolling.</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a href="/hunter/syllabus.pdf" target="_blank" rel="noopener noreferrer" aria-label="View Hunter Phase 1 parent syllabus PDF in a new tab" className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-[#145A96] bg-white px-3 py-2 text-xs font-bold text-[#145A96] hover:bg-[#EFF6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
                      <Eye size={15} aria-hidden="true" /> View syllabus
                    </a>
                    <a href="/hunter/syllabus.pdf?download=1" download="AhmedPrep_Hunter_Final_Intensive_2027_Parent_Syllabus.pdf" aria-label="Download Hunter Phase 1 parent syllabus PDF" className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-line bg-white px-3 py-2 text-xs font-bold text-navy hover:bg-[#EFF6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
                      <Download size={15} aria-hidden="true" /> Download PDF
                    </a>
                  </div>
                </div>
              </div>
              <div className="min-w-0 rounded-lg border border-line bg-[#FFF9EA] p-3">
                <p className="text-xs font-bold text-[#52677B]">Phase 2 · Jan 2–24</p>
                <p className="mt-1 text-sm font-bold leading-snug text-navy">January Practice Test Academy</p>
                <p className="mt-2 text-sm leading-snug text-[#294B6B]">8 mock exams · Same-day live Zoom review</p>
                <p className="mt-1 text-xs leading-relaxed text-[#52677B]">
                  <strong className="text-navy">{usd(HUNTER_PRICES.mockWithPhase1)}/test</strong> for verified, fully paid Phase 1 students ·{" "}
                  <strong className="text-navy">{usd(HUNTER_PRICES.mockStandalone)}/test</strong> standalone
                </p>
              </div>
            </div>
          </div>
          <TrackedLink
            href="/hunter"
            event={EVENTS.hunterPromoClick}
            eventProps={{ location: "home_hunter_promo" }}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-bold text-navy transition-colors hover:bg-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy lg:w-auto"
          >
            Explore Hunter Prep
            <ArrowRight size={18} strokeWidth={2.3} aria-hidden="true" />
          </TrackedLink>
        </div>
      </div>
    </aside>
  )
}
