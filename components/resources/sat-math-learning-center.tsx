import type { ReactNode } from "react"
import Link from "next/link"
import localFont from "next/font/local"
import { connection } from "next/server"
import { ArrowUpRight, ChartLine, ChevronDown, ClipboardList, FileText } from "lucide-react"
import { PdfViewLink } from "@/components/pdf-view-link"
import { DigitalSATWeeklyQuiz } from "@/components/weekly-practice/digital-sat-weekly-quiz"
import { formatDigitalSATEditionDate, getPublishedDigitalSATEditionList, isReadyEdition, SAT_MATH_DOMAINS, SAT_MATH_CHALLENGE_PATH, SAT_MATH_PATH } from "@/lib/digital-sat-weekly-quiz"
import { SATDesmosMasteryAcademy } from "@/components/resources/sat-desmos-mastery-academy"
import { academyTechniques } from "@/lib/sat-desmos-curriculum"
import { satMathEditions } from "@/lib/sat-math-editions"

import { desmosPublicationApproval, getPublishedDesmosStudentPublications } from "@/lib/sat-desmos-publications"

const lato = localFont({
  src: [
    { path: "../../styles/fonts/lato-Regular.woff2", weight: "400" },
    { path: "../../styles/fonts/lato-Bold.woff2", weight: "700" },
    { path: "../../styles/fonts/lato-Black.woff2", weight: "900" },
  ],
  display: "swap",
})

const resourceCardClass = "flex min-w-0 flex-col gap-2 rounded-md border border-line bg-white p-3 sm:p-4"
const resourceTitleClass = "text-base font-bold leading-snug text-navy sm:text-lg"
const resourceActionClass = "inline-flex min-h-11 items-center justify-center rounded-sm border border-navy/40 px-3 py-1 text-center text-sm font-bold text-navy hover:bg-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
const disclosureClass = "group rounded-md border border-line bg-white px-3 open:pb-3 sm:px-4"
const summaryClass = "flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 py-2 font-bold leading-snug text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden"
const desmosPdfPath = (filename: string) => `/resources/desmos/${filename}`

type Props = {
  searchParams: Promise<{ edition?: string | string[] }>
  children: ReactNode
  enrollment: ReactNode
  resources: ReactNode
}

export async function SATMathLearningCenter({ searchParams, children, enrollment, resources }: Props) {
  await connection()
  const { edition } = await searchParams
  const studentPublications = getPublishedDesmosStudentPublications()
  const editions = getPublishedDigitalSATEditionList(satMathEditions)
  const selected = edition === undefined ? editions[0] : editions.find(({ date }) => date === edition)

  const firstRelease = edition === undefined && !selected
    ? satMathEditions.filter(isReadyEdition).sort((a, b) => a.date.localeCompare(b.date))[0]
    : undefined

  return (
    <article className={`${lato.className} bg-white pb-10 [--color-brand:#A6192E] [--navy:#0D2D4D]`}>
      <header className="border-b border-[#A6192E]! bg-white">
        <div className="container flex max-w-4xl flex-col gap-2 py-2.5 sm:grid sm:grid-cols-2 sm:items-center sm:gap-x-3 sm:py-3">
          <div className="text-[#A6192E]">
            <p className="text-lg leading-tight font-black">AhmedPrep</p>
            <p className="text-xs leading-snug font-bold">World-Class Prep at an Affordable Price.</p>
          </div>
          <div className="min-w-0">
            <h1 className="text-[1.375rem] leading-tight font-black tracking-tight text-navy sm:text-[1.625rem]">Math 800 Learning Center</h1>
            <p className="text-sm leading-snug text-ink">Free Digital SAT Math practice</p>
          </div>
        </div>
      </header>

      <div className="container max-w-4xl space-y-3 pt-3 sm:space-y-4 sm:pt-4">
        <div id="desmos-printables" className="grid scroll-mt-24 gap-2.5 sm:auto-rows-fr sm:grid-cols-2 sm:gap-3">
          <section aria-labelledby="challenge-card-heading" className={resourceCardClass}>
            <div className="flex items-start gap-2">
              <ClipboardList size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
              <h2 id="challenge-card-heading" className={resourceTitleClass}>Weekly Math Challenge</h2>
            </div>
            <div className="space-y-1 text-sm leading-snug text-ink">
              <p>10 questions · Optional 18-minute timer</p>
              <p className="font-bold text-brand">
                {selected ? (
                  <>{selected.date === editions[0]?.date ? "Now open" : "Archived edition"} · <time dateTime={selected.date}>{formatDigitalSATEditionDate(selected.date)}</time></>
                ) : firstRelease ? (
                  <>Opens <time dateTime={firstRelease.date}>{formatDigitalSATEditionDate(firstRelease.date)}</time> at midnight ET</>
                ) : edition === undefined ? "Awaiting academic approval" : "Edition unavailable"}
              </p>
            </div>
            <div className="mt-auto pt-1">
              <a href="#weekly-challenge" className={resourceActionClass}>
                {selected ? "Start challenge" : "View challenge"} <ArrowUpRight size={14} aria-hidden="true" className="ml-1 shrink-0" />
              </a>
            </div>
          </section>
          <section aria-labelledby="academy-card-heading" className={resourceCardClass}>
            <div className="flex items-start gap-2">
              <ChartLine size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
              <h2 id="academy-card-heading" className={resourceTitleClass}>Desmos Mastery Academy</h2>
            </div>
            <p className="text-sm leading-snug text-ink">{academyTechniques.length} calculator techniques with shortcuts and worked examples.</p>
            <div className="mt-auto pt-1">
              <a href="#desmos-academy" className={resourceActionClass}>
                Explore lessons <ArrowUpRight size={14} aria-hidden="true" className="ml-1 shrink-0" />
              </a>
            </div>
          </section>
          {studentPublications.map(({ title, filename, pages }) => (
            <section key={filename} aria-labelledby={filename + "-heading"} className={resourceCardClass}>
              <div className="flex items-start gap-2">
                <FileText size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                <h2 id={filename + "-heading"} className={resourceTitleClass}>{title}</h2>
              </div>
              <p className="text-sm leading-snug text-ink">{pages} pages · Free printable PDF</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-1">
                <PdfViewLink href={desmosPdfPath(filename)} label={`View PDF: ${title}`} className={resourceActionClass}>
                  View PDF
                </PdfViewLink>
                <a href={desmosPdfPath(filename)} download aria-label={`Download PDF: ${title}`} className={resourceActionClass}>
                  Download
                </a>
              </div>
            </section>
          ))}
        </div>

        {studentPublications.length ? (
          <p className="px-1 text-sm leading-snug text-subtle"><strong>Print:</strong> Open the PDF and choose Print in the viewer or your device’s share menu.</p>
        ) : (
          <p className="px-1 text-sm text-subtle">The handbook and student workbook will be available here after academic approval.</p>
        )}

        <details className={disclosureClass}>
          <summary className={summaryClass}>
            SAT Math domains
            <ChevronDown size={16} className="shrink-0 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ul className="grid list-disc gap-x-6 gap-y-1 border-t border-line pt-2 pl-5 text-sm leading-snug text-ink sm:grid-cols-2">
            {SAT_MATH_DOMAINS.map((domain) => <li key={domain}>{domain}</li>)}
          </ul>
        </details>

        <section id="weekly-challenge" aria-labelledby="weekly-math-heading" className="scroll-mt-24 rounded-md border border-line bg-white p-3 sm:p-4">
          <h2 id="weekly-math-heading" className="text-lg font-black tracking-tight text-navy sm:text-xl">Weekly Math 800 Challenge</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink">Try challenging multiple-choice and student-produced questions. Get a breakdown by domain and worked solutions after submission. Approved editions release Mondays at midnight Eastern Time.</p>
          {selected ? (
            <div className="mt-5 border-t border-line pt-4">
              <p className="mb-3 text-sm font-bold text-brand">
                Edition · <time dateTime={selected.date}>{formatDigitalSATEditionDate(selected.date)}</time>
              </p>
              <DigitalSATWeeklyQuiz key={selected.date} edition={selected} />
            </div>
          ) : (
            <p className="mt-4 rounded-lg border-l-4 border-gold bg-warm p-3 text-sm font-semibold text-navy">
              {firstRelease ? (
                <>The first edition opens <time dateTime={firstRelease.date}>{formatDigitalSATEditionDate(firstRelease.date)}</time> at midnight Eastern Time.</>
              ) : edition === undefined ? "The first edition is awaiting academic approval." : "This edition is unavailable."}
            </p>
          )}
          <details className="mt-4 rounded-lg border border-line px-3 open:pb-3">
            <summary className="cursor-pointer py-3 font-bold leading-snug text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">Previous quiz archive</summary>
            {editions.length < 2 ? <p className="text-sm text-subtle">Past editions will appear here after their release.</p> : (
              <ul className="space-y-2 text-sm">
                {editions.map(({ date }, index) => (
                  <li key={date}>
                    <Link href={index === 0 ? SAT_MATH_CHALLENGE_PATH : `${SAT_MATH_PATH}?edition=${date}#weekly-challenge`}
                      aria-current={selected?.date === date ? "page" : undefined} className="text-link">
                      {formatDigitalSATEditionDate(date)}{index === 0 ? " (latest)" : ""}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </details>
        </section>

        <SATDesmosMasteryAcademy reviewer={desmosPublicationApproval?.reviewer} />

        <details className={disclosureClass}>
          <summary className={summaryClass}>
            Additional Math Examples &amp; Study Tips
            <ChevronDown size={18} className="shrink-0 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="divide-y divide-line border-t border-line">{children}</div>
        </details>

        <details className={disclosureClass}>
          <summary className={summaryClass}>
            More Digital SAT Resources
            <ChevronDown size={18} className="shrink-0 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="space-y-3 border-t border-line pt-3">{resources}</div>
        </details>

        {enrollment}
        <p className="px-1 text-sm leading-relaxed text-subtle">AhmedPrep creates independent practice and is not affiliated with College Board. Math 800 is a study goal.</p>
      </div>
    </article>
  )
}
