import { Check } from "lucide-react"
import { BrandMotto } from "@/components/brand-motto"
import { BRAND_MISSION, BRAND_OUTCOME_NOTE, BRAND_VALUE_POINTS } from "@/lib/brand"

export function BrandValue({ showMotto = false }: { showMotto?: boolean }) {
  return (
    <section aria-labelledby="brand-value-title" className="border-b border-line bg-paper">
      <div className="container grid gap-4 py-5 md:py-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
        <div className="flex flex-col gap-2">
          <p className="eyebrow">Our educational mission</p>
          <h2 id="brand-value-title" className="text-balance text-xl font-extrabold leading-tight text-navy md:text-2xl">
            Why families choose AhmedPrep
          </h2>
          {showMotto ? <BrandMotto /> : null}
          <p className="max-w-xl text-pretty text-sm leading-relaxed text-subtle">{BRAND_MISSION}</p>
          <p className="text-xs leading-relaxed text-subtle">{BRAND_OUTCOME_NOTE}</p>
        </div>
        <ul className="grid content-start gap-x-4 gap-y-2 border-t border-line pt-3 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          {BRAND_VALUE_POINTS.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm font-semibold leading-relaxed text-ink">
              <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-burgundy" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
