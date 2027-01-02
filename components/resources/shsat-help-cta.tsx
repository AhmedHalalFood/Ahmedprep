import { ArrowRight } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"

export function ShsatHelpCta({ location }: { location: string }) {
  return (
    <section aria-labelledby="shsat-help-title" className="mt-8 rounded-xl border border-[#CAD8E6] bg-[#F7FAFD] p-5 sm:p-6">
      <h2 id="shsat-help-title" className="text-xl font-extrabold leading-tight text-navy md:text-2xl">
        Free SHSAT Practice Test 1
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink md:text-base">
        100 questions, 180 minutes, and step-by-step answer explanations.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <a href="/shsat-practice/test-1.html" className="button button-gold min-h-11 justify-center">
          Start the Free Test <ArrowRight size={16} aria-hidden="true" />
        </a>
        <TrackedLink href="/free-diagnostic" event={EVENTS.diagnosticCtaClick} eventProps={{ location }} className="inline-flex min-h-11 items-center font-bold text-navy underline underline-offset-4">
          Book a Free Diagnostic
        </TrackedLink>
      </div>
    </section>
  )
}
