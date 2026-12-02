import type { Metadata } from "next"
import { Breadcrumbs, JsonLd } from "@/components/landing/primitives"
import { FeaturedPractice, PracticeArchive } from "@/components/weekly-practice/practice-question"
import { PracticeSectionNav } from "@/components/weekly-practice/practice-section-nav"
import { absoluteUrl, baseOpenGraph, webPageSchema } from "@/lib/seo"
import { PRACTICE_SECTIONS, WEEKLY_PRACTICE_PATH, getCurrentPractice, getPracticeArchive } from "@/lib/weekly-practice"

const SECTION = PRACTICE_SECTIONS["Digital SAT"]
const TITLE = "Free Digital SAT Weekly Practice | AhmedPrep"
const DESCRIPTION =
  "Free weekly Digital SAT Reading & Writing and Math practice from AhmedPrep, with hidden answers, detailed explanations and exam strategies."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(SECTION.path) },
  openGraph: { ...baseOpenGraph, title: TITLE, description: DESCRIPTION, url: absoluteUrl(SECTION.path) },
}

export const revalidate = 3600

export default function DigitalSATPracticePage() {
  const current = getCurrentPractice(undefined, "Digital SAT")
  const archive = getPracticeArchive("Digital SAT")

  return (
    <>
      <JsonLd data={webPageSchema({ path: SECTION.path, name: TITLE, description: DESCRIPTION })} />
      <Breadcrumbs
        items={[
          { label: "Weekly Practice", href: WEEKLY_PRACTICE_PATH },
          { label: "Digital SAT", href: SECTION.path },
        ]}
      />

      <section aria-labelledby="dsat-practice-title" className="border-b border-line bg-white py-14 md:py-20">
        <div className="container max-w-3xl">
          <p className="eyebrow blue">Free weekly practice · Digital SAT</p>
          <h1
            id="dsat-practice-title"
            className="mt-3 text-balance text-4xl font-extrabold leading-tight tracking-tight text-navy md:text-5xl"
          >
            {SECTION.title}
          </h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-subtle">
            One Digital SAT question each week. Answer it first, then reveal the explanation and the strategy to use on
            test day.
          </p>
        </div>
      </section>

      <PracticeSectionNav active="Digital SAT" />

      <section aria-labelledby="dsat-current-title" className="bg-warm py-14">
        <div className="container flex max-w-3xl flex-col gap-6">
          <h2 id="dsat-current-title" className="sr-only">
            This week&apos;s Digital SAT question
          </h2>
          {current ? (
            <FeaturedPractice q={current} location="weekly_practice_dsat_page" />
          ) : (
            <p className="leading-relaxed text-ink">A new Digital SAT question is coming soon.</p>
          )}
        </div>
      </section>

      <section aria-labelledby="dsat-archive-title" className="bg-white py-14">
        <div className="container flex max-w-3xl flex-col gap-6">
          <h2 id="dsat-archive-title" className="text-balance text-3xl font-extrabold tracking-tight text-navy">
            Digital SAT Practice Archive
          </h2>
          <PracticeArchive items={archive} location="weekly_practice_dsat_archive" />
        </div>
      </section>
    </>
  )
}
