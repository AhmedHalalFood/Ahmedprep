import { Check } from "lucide-react"
import { BrandMotto } from "@/components/brand-motto"
import { BRAND_OUTCOME_NOTE } from "@/lib/brand"

const BENEFITS = [
  "Exam-aligned curriculum",
  "Original practice materials",
  "Diagnostic-based instruction",
  "Individualized academic support",
  "Regular progress reports",
  "SHSAT pathway & SAT 1600 Challenge",
] as const

export function BrandValue({ showMotto = false }: { showMotto?: boolean }) {
  return (
    <section aria-labelledby="brand-value-title" className="border-b border-line bg-paper">
      <div className="container space-y-3 py-5 md:py-6">
        <h2 id="brand-value-title" className="text-xl font-extrabold leading-tight text-navy md:text-2xl">
          Why families choose AhmedPrep
        </h2>
        {showMotto ? <BrandMotto /> : null}
        <ul className="grid gap-x-5 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm font-semibold leading-relaxed text-ink">
              <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-burgundy" />
              {point}
            </li>
          ))}
        </ul>
        <p className="text-xs leading-relaxed text-subtle">{BRAND_OUTCOME_NOTE}</p>
      </div>
    </section>
  )
}
