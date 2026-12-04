import type { ReactNode } from "react"
import Link from "next/link"
import localFont from "next/font/local"
import { connection } from "next/server"
import { ArrowUpRight, ChartLine, ChevronDown, ClipboardList, Download } from "lucide-react"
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

const actionClass = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[0.5rem] px-3 text-center text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
const disclosureClass = "group border-t border-line px-1 open:pb-3"
const summaryClass = "flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 py-2 font-bold leading-snug text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy [&::-webkit-details-marker]:hidden"
const desmosPdfPath = (filename: string) => `/resources/desmos/${filename}`

function DocumentCover({ workbook }: { workbook: boolean }) {
  return (
    <svg viewBox="0 0 64 80" className="h-20 w-16 shrink-0 sm:h-24 sm:w-[4.8rem]" aria-hidden="true" fill="none">
      <rect x="1" y="1" width="62" height="78" rx="4" fill="white" stroke="#CBD7E1" />
      <path d="M10 12h20m-20 4h34" stroke="#A6192E" strokeWidth="1.5" />
      <path d="M10 23h43m-43 4h34m-34 38h43m-43 5h28" stroke="#0D2D4D" strokeWidth="1.5" />
      <rect x="10" y="33" width="43" height="26" rx="2" fill={workbook ? "#F8EECF" : "#ECF3F8"} />
      {workbook ? (
        <path d="M17 40h5v5h-5zm0 9h5v5h-5zm10-7h19m-19 9h19" stroke="#0D2D4D" strokeWidth="1.25" />
      ) : (
        <>
          <path d="M16 46h33m-16-10v20" stroke="#7992A8" />
          <path d="M17 40q15 27 31-2" stroke="#0D2D4D" strokeWidth="1.5" />
        </>
      )}
    </svg>
  )
}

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
      <header className="container max-w-4xl py-5 text-center sm:py-6">
        <div className="inline-block text-left text-[#A6192E]">
          <p className="text-lg leading-tight font-black">AhmedPrep</p>
          <p className="text-xs leading-snug font-bold">World-Class Prep at an Affordable Price.</p>
        </div>
        <div className="mx-auto my-2 h-px w-10 bg-gold" aria-hidden="true" />
        <h1 className="text-[1.65rem] leading-tight font-black tracking-tight text-navy sm:text-[2rem]">Math 800 Learning Center</h1>
        <p className="mt-0.5 text-sm text-subtle">Free Digital SAT Math practice</p>
      </header>

      <div className="container max-w-4xl space-y-5 sm:space-y-6">
        <div className="grid gap-3 sm:auto-rows-fr sm:grid-cols-2" aria-label="Primary Math 800 resources" role="group">
          <section aria-labelledby="challenge-card-heading" className="relative flex min-w-0 flex-col items-start gap-2 overflow-hidden rounded-2xl bg-[#0D2D4D] p-4 text-white sm:p-5">
            <svg viewBox="0 0 120 120" className="pointer-events-none absolute right-0 bottom-0 size-28 text-white/15 sm:size-36" aria-hidden="true" fill="none" stroke="currentColor">
              <circle cx="116" cy="108" r="34" /><circle cx="116" cy="108" r="54" /><circle cx="116" cy="108" r="75" />
              <path d="M29 108h87V18" />
            </svg>
            <ClipboardList size={20} aria-hidden="true" className="text-gold" />
            <h2 id="challenge-card-heading" className="text-lg leading-tight font-black sm:text-xl">Weekly Math Challenge</h2>
            <p className="text-sm leading-snug text-white/85">10 questions · Optional 18-minute timer</p>
            <p className="text-sm leading-snug font-bold text-gold">
              {selected ? (
                <>{selected.date === editions[0]?.date ? "Now open" : "Archived edition"} · <time dateTime={selected.date}>{formatDigitalSATEditionDate(selected.date)}</time></>
              ) : firstRelease ? (
                <>Opens <time dateTime={firstRelease.date}>{formatDigitalSATEditionDate(firstRelease.date)}</time> at midnight ET</>
              ) : edition === undefined ? "Awaiting academic approval" : "Edition unavailable"}
            </p>
            <a href="#weekly-challenge" className={actionClass + " relative mt-auto bg-gold text-navy! hover:bg-[#F4CD67] focus-visible:outline-white"}>
              {selected ? "Start challenge" : "View challenge"} <ArrowUpRight size={15} aria-hidden="true" className="shrink-0" />
            </a>
          </section>
          <section aria-labelledby="academy-card-heading" className="relative flex min-w-0 flex-col items-start gap-2 overflow-hidden rounded-2xl bg-[#EAF1F7] p-4 sm:p-5">
            <svg viewBox="0 0 120 120" className="pointer-events-none absolute right-0 bottom-0 size-28 text-[#ACC0D1]/65 sm:size-36" aria-hidden="true" fill="none" stroke="currentColor">
              <path d="M20 30h100M20 50h100M20 70h100M20 90h100M40 10v100m20-100v100m20-100v100m20-100v100" />
              <path d="M29 18q34 140 87 17" strokeWidth="2" />
            </svg>
            <ChartLine size={20} aria-hidden="true" className="text-navy" />
            <h2 id="academy-card-heading" className="relative text-lg leading-tight font-black text-navy sm:text-xl">Desmos Mastery Academy</h2>
            <p className="relative text-sm leading-snug text-ink">{academyTechniques.length} calculator techniques with worked examples.</p>
            <a href="#desmos-academy" className={actionClass + " relative mt-auto bg-[#0D2D4D] text-white! hover:bg-[#244E73]"}>
              Explore lessons <ArrowUpRight size={15} aria-hidden="true" className="shrink-0" />
            </a>
          </section>
        </div>

        <section id="desmos-printables" aria-labelledby="printables-heading" className="scroll-mt-24 border-t border-line pt-3 sm:pt-4">
          <h2 id="printables-heading" className="text-lg leading-tight font-black text-navy sm:text-xl">Free Printable Study Materials</h2>
          {studentPublications.length ? (
            <>
              <div className="mt-2 grid gap-2.5 sm:auto-rows-fr sm:grid-cols-2">
                {studentPublications.map(({ title, filename, pages }) => (
                  <section key={filename} aria-labelledby={filename + "-heading"} className="flex min-w-0 items-start gap-3 rounded-xl bg-[#F3F6F8] p-3 sm:p-4">
                    <DocumentCover workbook={filename.endsWith("workbook.pdf")} />
                    <div className="flex min-w-0 flex-1 flex-col self-stretch">
                      <h3 id={filename + "-heading"} aria-label={title} className="text-base leading-snug font-black text-navy">{title.replace(/^Digital SAT /, "")}</h3>
                      <p className="mt-0.5 text-xs text-subtle">{pages} pages · PDF</p>
                      <div className="mt-auto flex flex-wrap items-center gap-x-2 pt-1">
                        <PdfViewLink href={desmosPdfPath(filename)} label={`View PDF: ${title}`} className={actionClass + " bg-white text-navy hover:bg-[#EAF1F7]"}>
                          View PDF
                        </PdfViewLink>
                        <a href={desmosPdfPath(filename)} download aria-label={`Download PDF: ${title}`} className={actionClass + " text-navy hover:bg-white"}>
                          <Download size={14} className="shrink-0" aria-hidden="true" /> Download
                        </a>
                      </div>
                    </div>
                  </section>
                ))}
              </div>
              <p className="mt-1.5 text-xs leading-snug text-subtle">To print, open the PDF and choose Print in the viewer or device menu.</p>
            </>
          ) : (
            <p className="mt-2 text-sm text-subtle">The handbook and student workbook will be available after academic approval.</p>
          )}
        </section>

        <section id="weekly-challenge" aria-labelledby="weekly-math-heading" className="scroll-mt-24 border-t border-line pt-3 sm:pt-4">
          <h2 id="weekly-math-heading" className="text-lg font-black tracking-tight text-navy sm:text-xl">Challenge details</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink">Try multiple-choice and student-produced questions. Submit for a domain breakdown and worked solutions. Approved editions open Mondays at midnight Eastern.</p>
          {selected ? (
            <div className="mt-5 border-t border-line pt-4">
              <p className="mb-3 text-sm font-bold text-brand">
                Edition · <time dateTime={selected.date}>{formatDigitalSATEditionDate(selected.date)}</time>
              </p>
              <DigitalSATWeeklyQuiz key={selected.date} edition={selected} />
            </div>
          ) : (
            <p className="mt-2 rounded-lg bg-[#F8EECF] px-3 py-2 text-sm font-bold text-navy">
              {firstRelease ? (
                <>The first edition opens <time dateTime={firstRelease.date}>{formatDigitalSATEditionDate(firstRelease.date)}</time> at midnight Eastern Time.</>
              ) : edition === undefined ? "The first edition is awaiting academic approval." : "This edition is unavailable."}
            </p>
          )}
          <details className={disclosureClass + " mt-2"}>
            <summary className={summaryClass}>Previous quiz archive <ChevronDown size={16} className="shrink-0 group-open:rotate-180" aria-hidden="true" /></summary>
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

        <div aria-label="Supplementary Math resources" role="group">
          <details className={disclosureClass}>
            <summary className={summaryClass}>
              SAT Math domains
              <ChevronDown size={16} className="shrink-0 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <ul className="grid list-disc gap-x-6 gap-y-1 pt-1 pl-5 text-sm leading-snug text-ink sm:grid-cols-2">
              {SAT_MATH_DOMAINS.map((domain) => <li key={domain}>{domain}</li>)}
            </ul>
          </details>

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
        </div>

        {enrollment}
        <p className="px-1 text-sm leading-relaxed text-subtle">AhmedPrep creates independent practice and is not affiliated with College Board. Math 800 is a study goal.</p>
      </div>
    </article>
  )
}
