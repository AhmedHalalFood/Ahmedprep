import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Breadcrumbs, JsonLd } from "@/components/landing/primitives"
import { FeaturedPractice, PracticeArchive, PracticeHero, PracticeNav } from "@/components/weekly-practice/practice-blocks"
import { DIGITAL_SAT_QUIZ_PATH, SAT_MATH_CHALLENGE_PATH } from "@/lib/digital-sat-weekly-quiz"
import { getPublishedDigitalSATEditions } from "@/lib/digital-sat-weekly-quiz-editions"
import { absoluteUrl, baseOpenGraph, webPageSchema } from "@/lib/seo"
import { WEEKLY_PRACTICE_DIGITAL_SAT_PATH, WEEKLY_PRACTICE_PATH, getPracticeSplit } from "@/lib/weekly-practice"

const TITLE = "Free Digital SAT Reading & Writing Practice | AhmedPrep"
const DESCRIPTION =
  "Free weekly Digital SAT Reading & Writing practice from AhmedPrep: a transition words question with answer choices, a full explanation and exam strategy."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(WEEKLY_PRACTICE_DIGITAL_SAT_PATH) },
  openGraph: { ...baseOpenGraph, title: TITLE, description: DESCRIPTION, url: absoluteUrl(WEEKLY_PRACTICE_DIGITAL_SAT_PATH) },
}

export const revalidate = 3600

export default function DigitalSatWeeklyPracticePage() {
  const { featured, archive } = getPracticeSplit("Digital SAT")
  const hasQuiz = getPublishedDigitalSATEditions().length > 0
  return (
    <>
      <JsonLd data={webPageSchema({ path: WEEKLY_PRACTICE_DIGITAL_SAT_PATH, name: TITLE, description: DESCRIPTION })} />
      <Breadcrumbs
        items={[
          { label: "Weekly Practice", href: WEEKLY_PRACTICE_PATH },
          { label: "Digital SAT", href: WEEKLY_PRACTICE_DIGITAL_SAT_PATH },
        ]}
      />
      <PracticeHero
        id="digital-sat-practice-title"
        eyebrow="Digital SAT weekly practice"
        title="Digital SAT Reading & Writing Practice"
        intro="Try this week's question, then reveal the answer, explanation and exam strategy."
      />
      <PracticeNav current={WEEKLY_PRACTICE_DIGITAL_SAT_PATH} />
      {hasQuiz && (
        <section aria-labelledby="digital-sat-quiz-card" className="bg-warm pt-8">
          <div className="container max-w-3xl">
            <div className="rounded-xl border border-gold bg-white p-5 sm:p-6">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand">Free Digital SAT challenge</p>
              <h2 id="digital-sat-quiz-card" className="mt-1 text-xl font-extrabold text-navy">Ready for 10 challenging Digital SAT questions?</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                Complete all 10 Math and Reading &amp; Writing questions before unlocking your score, answer key, worked explanations and expert SAT strategies.
              </p>
              <Link href={DIGITAL_SAT_QUIZ_PATH} className="button button-gold mt-4">
                Take the full weekly Digital SAT quiz <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}
      <section className="bg-warm py-14">
        <div className="container max-w-3xl">
          <Link href={SAT_MATH_CHALLENGE_PATH} className="text-link mb-6">
            Digital SAT Math Challenge <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          {featured ? (
            <FeaturedPractice q={featured} location="weekly_practice_digital_sat" />
          ) : (
            <p className="border border-line bg-white p-6 font-semibold text-navy">
              The next Digital SAT question is being prepared. Check again soon.
            </p>
          )}
        </div>
      </section>
      <PracticeArchive testType="Digital SAT" items={archive} />
    </>
  )
}
