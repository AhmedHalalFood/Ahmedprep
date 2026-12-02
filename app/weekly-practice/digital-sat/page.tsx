import type { Metadata } from "next"
import { Breadcrumbs, JsonLd } from "@/components/landing/primitives"
import { FeaturedPractice, PracticeArchive, PracticeHero, PracticeNav } from "@/components/weekly-practice/practice-blocks"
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
      <section className="bg-warm py-14">
        <div className="container max-w-3xl">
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
