import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Breadcrumbs, JsonLd } from "@/components/landing/primitives"
import { FeaturedPractice } from "@/components/weekly-practice/practice-question"
import { PracticeSectionNav } from "@/components/weekly-practice/practice-section-nav"
import { SHSATQuizPromo } from "@/components/weekly-practice/shsat-quiz-promo"
import { absoluteUrl, baseOpenGraph, webPageSchema } from "@/lib/seo"
import {
  PRACTICE_SECTIONS,
  WEEKLY_PRACTICE_PATH,
  formatPracticeDate,
  getCurrentPractice,
  getPracticeArchive,
} from "@/lib/weekly-practice"

const TITLE = "Free SHSAT & Digital SAT Practice | AhmedPrep"
const DESCRIPTION =
  "Try free weekly SHSAT and Digital SAT practice questions from AhmedPrep with answers, explanations and test-taking strategies."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(WEEKLY_PRACTICE_PATH) },
  openGraph: { ...baseOpenGraph, title: TITLE, description: DESCRIPTION, url: absoluteUrl(WEEKLY_PRACTICE_PATH) },
}

// Hourly so a newly scheduled question and the next Sunday class go live on time.
export const revalidate = 3600

export default function WeeklyPracticePage() {
  const dsat = getCurrentPractice(undefined, "Digital SAT")
  const shsatArchive = getPracticeArchive("SHSAT")
  const latestShsat = shsatArchive[0]

  return (
    <>
      <JsonLd data={webPageSchema({ path: WEEKLY_PRACTICE_PATH, name: TITLE, description: DESCRIPTION })} />
      <Breadcrumbs items={[{ label: "Weekly Practice", href: WEEKLY_PRACTICE_PATH }]} />

      <section aria-labelledby="weekly-practice-title" className="border-b border-line bg-white py-14 md:py-20">
        <div className="container max-w-3xl">
          <p className="eyebrow blue">Free weekly practice</p>
          <h1
            id="weekly-practice-title"
            className="mt-3 text-balance text-4xl font-extrabold leading-tight tracking-tight text-navy md:text-5xl"
          >
            AhmedPrep Weekly Practice
          </h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-subtle">
            Separate weekly practice for SHSAT and Digital SAT students. Try the question first, then reveal the answer,
            explanation and exam strategy.
          </p>
        </div>
      </section>

      <PracticeSectionNav active="all" />

      <section aria-labelledby="dsat-section-title" className="border-b border-line bg-warm py-14">
        <div className="container flex max-w-3xl flex-col gap-6">
          <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-gold-deep">This week · Digital SAT</p>
              <h2 id="dsat-section-title" className="text-balance text-3xl font-extrabold tracking-tight text-navy">
                Digital SAT Practice
              </h2>
            </div>
            <Link href={PRACTICE_SECTIONS["Digital SAT"].path} className="text-link shrink-0">
              All Digital SAT practice <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </header>
          {dsat ? (
            <FeaturedPractice q={dsat} location="weekly_practice_dsat" />
          ) : (
            <p className="leading-relaxed text-ink">A new Digital SAT question is coming soon.</p>
          )}
        </div>
      </section>

      <section aria-labelledby="shsat-section-title" className="bg-white py-14">
        <div className="container flex max-w-3xl flex-col gap-6">
          <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-gold-deep">SHSAT</p>
              <h2 id="shsat-section-title" className="text-balance text-3xl font-extrabold tracking-tight text-navy">
                SHSAT Practice
              </h2>
            </div>
            <Link href={PRACTICE_SECTIONS.SHSAT.path} className="text-link shrink-0">
              All SHSAT practice <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </header>
          <SHSATQuizPromo headingId="hub-shsat-quiz-title" />
          {latestShsat && (
            <div className="flex flex-col gap-2 border border-line bg-white p-5 md:p-6">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand">SHSAT question archive</p>
              <p className="leading-relaxed text-ink">
                Past SHSAT questions of the week, including the{" "}
                <time dateTime={latestShsat.publishedDate}>{formatPracticeDate(latestShsat.publishedDate)}</time>{" "}
                {latestShsat.topic.toLowerCase()} question, are saved with their answers and explanations.
              </p>
              <Link href={`${PRACTICE_SECTIONS.SHSAT.path}#shsat-archive-title`} className="text-link self-start">
                Browse the SHSAT archive <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
