import type { Metadata } from "next"
import { Breadcrumbs, JsonLd } from "@/components/landing/primitives"
import {
  FeaturedPractice,
  PracticeArchive,
  PracticeHero,
  PracticeNav,
  ShsatQuizCard,
} from "@/components/weekly-practice/practice-blocks"
import { absoluteUrl, baseOpenGraph, webPageSchema } from "@/lib/seo"
import { WEEKLY_PRACTICE_PATH, WEEKLY_PRACTICE_SHSAT_PATH, getPracticeSplit } from "@/lib/weekly-practice"

const TITLE = "Free Weekly SHSAT Practice & 10-Question Quiz | AhmedPrep"
const DESCRIPTION =
  "Free weekly SHSAT practice from AhmedPrep: take the 10-question Math and ELA quiz and review archived SHSAT questions with explanations and strategies."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(WEEKLY_PRACTICE_SHSAT_PATH) },
  openGraph: { ...baseOpenGraph, title: TITLE, description: DESCRIPTION, url: absoluteUrl(WEEKLY_PRACTICE_SHSAT_PATH) },
}

export const revalidate = 3600

export default function ShsatWeeklyPracticePage() {
  const { featured, archive } = getPracticeSplit("SHSAT")
  return (
    <>
      <JsonLd data={webPageSchema({ path: WEEKLY_PRACTICE_SHSAT_PATH, name: TITLE, description: DESCRIPTION })} />
      <Breadcrumbs
        items={[
          { label: "Weekly Practice", href: WEEKLY_PRACTICE_PATH },
          { label: "SHSAT", href: WEEKLY_PRACTICE_SHSAT_PATH },
        ]}
      />
      <PracticeHero
        id="shsat-practice-title"
        eyebrow="SHSAT weekly practice"
        title="SHSAT Weekly Practice"
        intro="Take the full 10-question quiz, then review earlier SHSAT questions in the archive."
      />
      <PracticeNav current={WEEKLY_PRACTICE_SHSAT_PATH} />
      <section className="bg-warm py-14">
        <div className="container flex max-w-3xl flex-col gap-6">
          <ShsatQuizCard />
          {featured && <FeaturedPractice q={featured} location="weekly_practice_shsat" />}
        </div>
      </section>
      <PracticeArchive testType="SHSAT" items={archive} />
    </>
  )
}
