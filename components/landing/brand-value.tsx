import { Check } from "lucide-react"
import { BrandMotto } from "@/components/brand-motto"
import { BRAND_MISSION, BRAND_OUTCOME_NOTE, BRAND_VALUE_POINTS } from "@/lib/brand"

export function BrandValue({ showMotto = false }: { showMotto?: boolean }) {
  return (
    <section aria-labelledby="brand-value-title" className="border-b border-line bg-paper">
      <div className="container grid gap-8 py-10 md:py-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        <div className="flex flex-col gap-4">
          <p className="eyebrow">Our educational mission</p>
          <h2 id="brand-value-title" className="text-balance text-2xl font-extrabold leading-tight text-navy md:text-3xl">
            Exceptional SHSAT and Digital SAT preparation, at tuition families can plan for
          </h2>
          {showMotto ? <BrandMotto /> : null}
          <p className="max-w-xl text-pretty text-sm leading-relaxed text-subtle md:text-base">{BRAND_MISSION}</p>
          <p className="text-xs leading-relaxed text-subtle">{BRAND_OUTCOME_NOTE}</p>
        </div>
        <ul className="grid content-start gap-x-6 gap-y-3 border-t-2 border-gold pt-6 sm:grid-cols-2 lg:border-l-2 lg:border-t-0 lg:pl-10 lg:pt-1">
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
