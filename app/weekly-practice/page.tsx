import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Breadcrumbs, JsonLd } from "@/components/landing/primitives"
import { FeaturedPractice, PracticeHero, PracticeNav, ShsatQuizCard } from "@/components/weekly-practice/practice-blocks"
import { DIGITAL_SAT_QUIZ_PATH, SAT_MATH_CHALLENGE_PATH } from "@/lib/digital-sat-weekly-quiz"
import { getPublishedDigitalSATEditions } from "@/lib/digital-sat-weekly-quiz-editions"
import { absoluteUrl, baseOpenGraph, webPageSchema } from "@/lib/seo"
import {
  WEEKLY_PRACTICE_DIGITAL_SAT_PATH,
  WEEKLY_PRACTICE_PATH,
  WEEKLY_PRACTICE_SHSAT_PATH,
  getPracticeSplit,
} from "@/lib/weekly-practice"

const TITLE = "Free SHSAT, Digital SAT & Hunter Practice | AhmedPrep"
const DESCRIPTION =
  "Try free weekly SHSAT, Digital SAT and Hunter practice questions from AhmedPrep with answers, explanations and test-taking strategies."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(WEEKLY_PRACTICE_PATH) },
  openGraph: { ...baseOpenGraph, title: TITLE, description: DESCRIPTION, url: absoluteUrl(WEEKLY_PRACTICE_PATH) },
}

// Hourly so a newly scheduled question and the next Sunday class go live on time.
export const revalidate = 3600

function ArchiveLink({ href, label, count }: { href: string; label: string; count: number }) {
  if (count === 0) return null
  return (
    <Link href={href} className="text-link self-start">
      {label} ({count}) <ArrowUpRight size={15} aria-hidden="true" />
    </Link>
  )
}

export default function WeeklyPracticePage() {
  const digitalSat = getPracticeSplit("Digital SAT")
  const shsat = getPracticeSplit("SHSAT")
  const hasDigitalSATQuiz = getPublishedDigitalSATEditions().length > 0

  return (
    <>
      <JsonLd data={webPageSchema({ path: WEEKLY_PRACTICE_PATH, name: TITLE, description: DESCRIPTION })} />
      <Breadcrumbs items={[{ label: "Weekly Practice", href: WEEKLY_PRACTICE_PATH }]} />

      <PracticeHero
        id="weekly-practice-title"
        eyebrow="Free weekly practice"
        title="AhmedPrep Weekly Practice"
        intro="Choose your test below. Try Digital SAT, SHSAT or Hunter challenges each week, then review the answer, explanation and strategy."
      />
      <PracticeNav current={WEEKLY_PRACTICE_PATH} />
      <section aria-labelledby="hunter-weekly-card" className="bg-white py-6">
        <div className="container max-w-3xl"><div className="rounded-xl border border-gold bg-cream p-5">
          <h2 id="hunter-weekly-card" className="text-xl font-extrabold text-navy">Free Hunter Weekly Challenge</h2>
          <p className="mt-2 text-ink">Five advanced reading and five no-calculator math questions, with instant scoring and detailed explanations.</p>
          <Link href="/weekly-practice/hunter" className="text-link mt-3">Explore Hunter practice <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div></div>
      </section>

      <section id="digital-sat" aria-labelledby="digital-sat-section-title" className="scroll-mt-24 bg-warm py-14">
        <div className="container flex max-w-3xl flex-col gap-6">
          <header className="flex flex-col gap-2">
            <p className="eyebrow blue">Digital SAT practice</p>
            <h2 id="digital-sat-section-title" className="text-balance text-3xl font-extrabold tracking-tight text-navy">
              This Week&apos;s Digital SAT Question
            </h2>
          </header>
          {hasDigitalSATQuiz && (
            <Link href={DIGITAL_SAT_QUIZ_PATH} className="text-link self-start">
              Take the full weekly Digital SAT quiz <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          )}
          <Link href={SAT_MATH_CHALLENGE_PATH} className="text-link">Digital SAT Math Challenge</Link>
          {digitalSat.featured ? (
            <FeaturedPractice q={digitalSat.featured} location="weekly_practice" />
          ) : (
            <p className="border border-line bg-white p-6 font-semibold text-navy">
              The next Digital SAT question is being prepared. Check again soon.
            </p>
          )}
          <ArchiveLink href={`${WEEKLY_PRACTICE_DIGITAL_SAT_PATH}#digital-sat-archive-title`} label="Browse previous Digital SAT questions" count={digitalSat.archive.length} />
        </div>
      </section>

      <section id="shsat" aria-labelledby="shsat-section-title" className="scroll-mt-24 border-t border-line bg-white py-14">
        <div className="container flex max-w-3xl flex-col gap-6">
          <header className="flex flex-col gap-2">
            <p className="eyebrow blue">SHSAT practice</p>
            <h2 id="shsat-section-title" className="text-balance text-3xl font-extrabold tracking-tight text-navy">
              Weekly SHSAT Challenge
            </h2>
          </header>
          <ShsatQuizCard />
          {shsat.featured && <FeaturedPractice q={shsat.featured} location="weekly_practice_shsat" />}
          <ArchiveLink href={`${WEEKLY_PRACTICE_SHSAT_PATH}#shsat-archive-title`} label="Browse archived SHSAT questions" count={shsat.archive.length} />
          <p className="leading-relaxed text-ink">
            Want a full set?{" "}
            <Link href="/resources#practice-tests" className="font-bold text-brand underline-offset-4 hover:underline">
              Browse free SHSAT practice guides
            </Link>{" "}
            or{" "}
            <Link href="/shsat-practice-tests" className="font-bold text-brand underline-offset-4 hover:underline">
              explore free SHSAT practice tests
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}
