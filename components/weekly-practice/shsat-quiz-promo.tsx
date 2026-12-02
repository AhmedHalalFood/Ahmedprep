import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SHSAT_QUIZ_PATH } from "@/lib/weekly-practice"

export function SHSATQuizPromo({ headingId }: { headingId: string }) {
  return (
    <div className="rounded-xl border border-gold bg-white p-5 sm:p-6">
      <p className="text-xs font-extrabold uppercase tracking-wider text-brand">Free SHSAT challenge</p>
      <h3 id={headingId} className="mt-1 text-balance text-xl font-extrabold text-navy">
        Ready for 10 challenging SHSAT questions?
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink">
        Complete all 10 Math and ELA questions before unlocking the score, answer key, worked explanations and tips.
      </p>
      <Link href={SHSAT_QUIZ_PATH} className="button button-gold mt-4">
        Take the full weekly SHSAT quiz <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </div>
  )
}
