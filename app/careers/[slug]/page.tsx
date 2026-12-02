import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { absoluteUrl, baseOpenGraph } from "@/lib/seo"
import {
  ASSIGNMENT_TYPE,
  CAREERS_PATH,
  CAREERS_SEASON,
  CAREER_OPENINGS,
  type ClassSegment,
  careerPath,
  getCareerOpening,
} from "@/lib/careers"
import { ApplicationsNotice } from "@/components/careers/applications-notice"
import { HiringProcess, TeachingDates } from "@/components/careers/careers-sections"
import { Breadcrumbs } from "@/components/landing/primitives"

export const dynamicParams = false

export function generateStaticParams() {
  return CAREER_OPENINGS.map(({ slug }) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const opening = getCareerOpening((await params).slug)
  if (!opening) return {}
  const url = absoluteUrl(careerPath(opening.slug))
  return {
    title: `${opening.title} | Careers at AhmedPrep`,
    description: `${CAREERS_SEASON} ${opening.summary}`,
    alternates: { canonical: url },
    openGraph: { ...baseOpenGraph, url },
  }
}

function ListBlock({ id, title, items }: { id: string; title: string; items: string[] }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-2xl font-extrabold text-navy">
        {title}
      </h2>
      <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-subtle">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

function ClassStructure({ segments }: { segments: ClassSegment[] }) {
  const totalHours = segments.reduce((sum, { minutes }) => sum + minutes, 0) / 60
  return (
    <section aria-labelledby="class-structure" className="flex flex-col gap-3">
      <h2 id="class-structure" className="text-2xl font-extrabold text-navy">
        Three-hour class structure
      </h2>
      <p className="leading-relaxed text-subtle">Every {totalHours}-hour session follows this required structure:</p>
      <ol className="flex flex-col border border-line bg-white">
        {segments.map(({ minutes, subject }) => (
          <li key={subject} className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3 last:border-0">
            <span className="font-semibold text-navy">{subject}</span>
            <span className="shrink-0 font-bold tabular-nums text-navy">{minutes} minutes</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default async function CareerOpeningPage({ params }: Props) {
  const opening = getCareerOpening((await params).slug)
  if (!opening) notFound()

  const facts = [
    ["Role", `${ASSIGNMENT_TYPE}, ${opening.employmentType.toLowerCase()}`],
    ["Format", opening.format],
    ["Location", opening.location],
    ["Schedule", opening.schedule],
    ["Teaching window", opening.teachingWindow],
    ["Class size", "Up to 12 students"],
  ]

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Careers", href: CAREERS_PATH },
          { label: opening.title, href: careerPath(opening.slug) },
        ]}
      />
      <div className="bg-site-canvas py-12 md:py-16">
        <div className="container grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start">
          <article aria-labelledby="opening-title" className="flex flex-col gap-10">
            <header className="flex flex-col gap-4">
              <p className="eyebrow blue">
                {ASSIGNMENT_TYPE} · {opening.employmentType} · {opening.format}
              </p>
              <h1 id="opening-title" className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-navy md:text-5xl">
                {opening.title}
              </h1>
              <p className="text-pretty text-lg leading-relaxed text-subtle">{opening.summary}</p>
            </header>
            <TeachingDates opening={opening} />
            <ClassStructure segments={opening.classStructure} />
            <ListBlock id="responsibilities" title="Responsibilities" items={opening.responsibilities} />
            <ListBlock id="qualifications" title="Qualifications" items={opening.qualifications} />
            <section aria-labelledby="hiring-process" className="flex flex-col gap-3">
              <h2 id="hiring-process" className="text-2xl font-extrabold text-navy">
                How hiring works
              </h2>
              <HiringProcess />
            </section>
          </article>
          <aside aria-label="Role summary" className="flex flex-col gap-4 border border-line bg-white p-5 lg:sticky lg:top-6">
            <dl className="flex flex-col gap-3">
              {facts.map(([term, detail]) => (
                <div key={term} className="flex flex-col gap-0.5 border-b border-line pb-2.5 last:border-0 last:pb-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-subtle">{term}</dt>
                  <dd className="font-semibold text-navy">{detail}</dd>
                </div>
              ))}
            </dl>
            <ApplicationsNotice />
          </aside>
        </div>
        <div className="container mt-10 flex flex-wrap gap-x-6 gap-y-2">
          <Link href={CAREERS_PATH} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand hover:underline">
            <ChevronLeft size={16} aria-hidden="true" />
            All openings
          </Link>
          <Link
            href={`${CAREERS_PATH}#careers-faq`}
            className="inline-flex min-h-11 items-center font-semibold text-brand hover:underline"
          >
            Instructor FAQ
          </Link>
        </div>
      </div>
    </>
  )
}
