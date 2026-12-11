import { Download, FileText } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"

export const HUNTER_SYLLABUS_HREF = "/syllabi/2027/Hunter%20Final%20Intensive%20syllabus.pdf"
const DOWNLOAD_NAME = "AhmedPrep_Hunter_Final_Intensive_2027_Parent_Syllabus.pdf"

const HIGHLIGHTS = [
  "December 26–31, 2026",
  "10:00 AM–1:00 PM ET",
  "18 hours of live online instruction",
  "282 original practice questions",
  "Six writing assignments",
  "Individual academic readiness assessment",
]

const BASE =
  "inline-flex min-h-11 w-full min-w-0 items-center justify-center gap-2 rounded-lg px-3 py-2 text-center text-sm font-bold leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"

const TONES = {
  navy: {
    view: `${BASE} bg-gold text-navy! hover:bg-[#f0c656] focus-visible:outline-gold`,
    download: `${BASE} border border-white/60 text-white! hover:bg-white/10 focus-visible:outline-gold`,
  },
  light: {
    view: `${BASE} bg-[#A6192E] text-white! hover:bg-[#8f1d2c] focus-visible:outline-[#A6192E]`,
    download: `${BASE} border-2 border-navy bg-white text-navy! hover:bg-cream focus-visible:outline-navy`,
  },
} as const

export function HunterSyllabusButtons({ tone, location }: { tone: keyof typeof TONES; location: string }) {
  const t = TONES[tone]
  return (
    <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
      <TrackedLink
        href={HUNTER_SYLLABUS_HREF}
        target="_blank"
        rel="noopener noreferrer"
        event={EVENTS.programCtaClick}
        eventProps={{ location, cta: "hunter_syllabus_view" }}
        aria-label="View Hunter Final Intensive syllabus (PDF), opens in new tab"
        className={t.view}
      >
        <FileText size={18} aria-hidden="true" className="shrink-0" />
        View syllabus
      </TrackedLink>
      <TrackedLink
        href={HUNTER_SYLLABUS_HREF}
        download={DOWNLOAD_NAME}
        event={EVENTS.programCtaClick}
        eventProps={{ location, cta: "hunter_syllabus_download" }}
        aria-label="Download Hunter Final Intensive syllabus PDF"
        className={t.download}
      >
        <Download size={18} aria-hidden="true" className="shrink-0" />
        Download PDF
      </TrackedLink>
    </div>
  )
}

export function HunterSyllabusSection() {
  return (
    <section id="hunter-syllabus" aria-labelledby="hunter-syllabus-title" className="scroll-mt-4 bg-site-canvas pb-8">
      <div className="container">
        <div className="flex flex-col gap-4 rounded-xl border border-line bg-white p-4 sm:p-5 md:flex-row md:items-center md:gap-8">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <p className="text-xs font-bold uppercase tracking-wide text-[#A6192E]">Phase 1 · Parent syllabus</p>
            <h2 id="hunter-syllabus-title" className="text-balance text-xl font-bold text-navy md:text-2xl">
              Hunter Final Intensive Syllabus
            </h2>
            <p className="text-pretty text-sm leading-relaxed text-subtle">
              Explore our comprehensive six-day curriculum, including advanced reading comprehension, mathematical reasoning, writing instruction, diagnostic assessments and individualized academic readiness evaluation.
            </p>
            <ul className="mt-1 grid grid-cols-1 gap-x-4 gap-y-1.5 text-sm text-ink sm:grid-cols-2" aria-label="Program highlights">
              {HIGHLIGHTS.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#A6192E]" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex w-full flex-col gap-2 md:w-80 md:shrink-0 lg:w-96">
            <HunterSyllabusButtons tone="light" location="hunter_syllabus_section" />
            <p className="text-xs leading-relaxed text-subtle">One-page PDF. Print from your browser&apos;s PDF viewer.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
