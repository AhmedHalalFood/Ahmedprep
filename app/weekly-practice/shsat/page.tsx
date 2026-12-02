import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Breadcrumbs, JsonLd } from "@/components/landing/primitives"
import { DiagnosticCta, FeaturedPractice, PracticeArchive } from "@/components/weekly-practice/practice-question"
import { PracticeSectionNav } from "@/components/weekly-practice/practice-section-nav"
import { SHSATQuizPromo } from "@/components/weekly-practice/shsat-quiz-promo"
import { absoluteUrl, baseOpenGraph, webPageSchema } from "@/lib/seo"
import { PRACTICE_SECTIONS, WEEKLY_PRACTICE_PATH, getCurrentPractice, getPracticeArchive } from "@/lib/weekly-practice"

const SECTION = PRACTICE_SECTIONS.SHSAT
const TITLE = "Free SHSAT Weekly Practice | AhmedPrep"
const DESCRIPTION =
  "Free weekly SHSAT practice from AhmedPrep: a 10-question Math and ELA quiz plus an archive of past questions with answers, explanations and strategies."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(SECTION.path) },
  openGraph: { ...baseOpenGraph, title: TITLE, description: DESCRIPTION, url: absoluteUrl(SECTION.path) },
}

export const revalidate = 3600

export default function SHSATPracticePage() {
  const current = getCurrentPractice(undefined, "SHSAT")
  const archive = getPracticeArchive("SHSAT")

  return (
    <>
      <JsonLd data={webPageSchema({ path: SECTION.path, name: TITLE, description: DESCRIPTION })} />
      <Breadcrumbs
        items={[
          { label: "Weekly Practice", href: WEEKLY_PRACTICE_PATH },
          { label: "SHSAT", href: SECTION.path },
        ]}
      />

      <section aria-labelledby="shsat-practice-title" className="border-b border-line bg-white py-14 md:py-20">
        <div className="container max-w-3xl">
          <p className="eyebrow blue">Free weekly practice · SHSAT</p>
          <h1
            id="shsat-practice-title"
            className="mt-3 text-balance text-4xl font-extrabold leading-tight tracking-tight text-navy md:text-5xl"
          >
            {SECTION.title}
          </h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-subtle">
            Take the full 10-question SHSAT quiz, then work through past SHSAT questions of the week with answers,
            explanations and strategies.
          </p>
        </div>
      </section>

      <PracticeSectionNav active="SHSAT" />

      <section aria-labelledby="shsat-quiz-title" className="bg-warm py-14">
        <div className="container flex max-w-3xl flex-col gap-6">
          <SHSATQuizPromo headingId="shsat-quiz-title" />
          {current ? (
            <FeaturedPractice q={current} location="weekly_practice_shsat_page" />
          ) : (
            <>
              <DiagnosticCta tracking={{ test_type: "SHSAT", week: "archive" }} />
              <Link href={SECTION.programHref} className="text-link self-start">
                {SECTION.programLabel} <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </>
          )}
        </div>
      </section>

      <section aria-labelledby="shsat-archive-title" className="scroll-mt-24 bg-white py-14">
        <div className="container flex max-w-3xl flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 id="shsat-archive-title" className="text-balance text-3xl font-extrabold tracking-tight text-navy">
              SHSAT Practice Archive
            </h2>
            <p className="leading-relaxed text-subtle">Past SHSAT questions of the week, newest first.</p>
          </div>
          <PracticeArchive items={archive} location="weekly_practice_shsat_archive" />
          <p className="leading-relaxed text-ink">
            Want a full set?{" "}
            <Link href="/shsat-practice-tests" className="font-bold text-brand underline-offset-4 hover:underline">
              Explore free SHSAT practice tests
            </Link>{" "}
            or{" "}
            <Link href="/resources" className="font-bold text-brand underline-offset-4 hover:underline">
              browse free practice guides
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}
