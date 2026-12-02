import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Breadcrumbs } from "@/components/landing/primitives"
import { DigitalSATWeeklyQuiz } from "@/components/weekly-practice/digital-sat-weekly-quiz"
import { DIGITAL_SAT_QUIZ_PATH, formatDigitalSATEditionDate } from "@/lib/digital-sat-weekly-quiz"
import { getPublishedDigitalSATEditions } from "@/lib/digital-sat-weekly-quiz-editions"
import { absoluteUrl } from "@/lib/seo"
import { WEEKLY_PRACTICE_DIGITAL_SAT_PATH, WEEKLY_PRACTICE_PATH } from "@/lib/weekly-practice"

export const dynamic = "force-dynamic"

type Props = { params: Promise<{ edition: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { edition } = await params
  if (!getPublishedDigitalSATEditions().some(({ date }) => date === edition)) notFound()
  return {
    title: `Weekly Digital SAT Challenge · ${formatDigitalSATEditionDate(edition)}`,
    alternates: { canonical: absoluteUrl(`${DIGITAL_SAT_QUIZ_PATH}/${edition}`) },
  }
}

export default async function DigitalSATQuizEditionPage({ params }: Props) {
  const { edition } = await params
  const editions = getPublishedDigitalSATEditions()
  const selected = editions.find(({ date }) => date === edition)
  if (!selected) notFound()
  const archive = editions.slice(1)

  return (
    <>
      <Breadcrumbs items={[
        { label: "Weekly Practice", href: WEEKLY_PRACTICE_PATH },
        { label: "Digital SAT", href: WEEKLY_PRACTICE_DIGITAL_SAT_PATH },
        { label: "Weekly Digital SAT Challenge", href: DIGITAL_SAT_QUIZ_PATH },
      ]} />
      <section className="bg-site-canvas py-8 md:py-12">
        <div className="container max-w-3xl space-y-6">
          <header>
            <p className="eyebrow blue">Digital SAT weekly practice</p>
            <h1 className="mt-2 text-balance text-4xl font-extrabold tracking-tight text-navy md:text-5xl">Weekly Digital SAT Challenge</h1>
            <p className="mt-3 font-semibold text-ink">
              Edition for <time dateTime={edition}>{formatDigitalSATEditionDate(edition)}</time>
            </p>
          </header>
          {archive.length > 0 && (
            <nav aria-label="Digital SAT quiz editions" className="rounded-xl border border-line bg-white p-4 sm:p-5">
              <h2 className="font-extrabold text-navy">Quiz editions</h2>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                {editions.map(({ date }, index) => (
                  <li key={date}>
                    <Link href={`${DIGITAL_SAT_QUIZ_PATH}/${date}`} aria-current={date === edition ? "page" : undefined}
                      className="text-link">
                      {formatDigitalSATEditionDate(date)}{index === 0 ? " (latest)" : ""}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <DigitalSATWeeklyQuiz key={edition} edition={selected} />
        </div>
      </section>
    </>
  )
}
