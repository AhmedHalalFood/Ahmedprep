import { ArrowRight, FileText } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { MAX_CLASS_SIZE } from "@/lib/cohorts-2027"

const PROGRAMS = [
  {
    id: "shsat",
    eyebrow: "SHSAT · Math + ELA",
    title: "Winter SHSAT Foundation",
    description:
      "Build strong Math and ELA skills through diagnostic-based teaching, challenging practice and regular progress updates.",
    syllabusHref: "/syllabi/2027/Winter%20SHSAT%20syllabus.pdf",
    syllabusButton: "Winter SHSAT Syllabus (PDF)",
    curriculumButton: "Explore Winter SHSAT Curriculum",
    curriculumHref: "/shsat-prep#shsat-pathway",
    curriculumCta: "winter_shsat_curriculum",
    syllabusCta: "winter_shsat_syllabus_pdf",
    card: "border-blue-200 bg-blue-50",
    accent: "text-[#174D7C]",
    secondary: "border-blue-300 hover:bg-blue-100",
  },
  {
    id: "sat",
    eyebrow: "Digital SAT · Math + Reading & Writing",
    title: "Winter Digital SAT Mastery",
    description:
      "Build Math and Reading & Writing skills through diagnostic-based teaching, timed practice and the 1600 Challenge.",
    syllabusHref: "/syllabi/2027/Winter%20Digital%20SAT%20syllabus.pdf",
    syllabusButton: "Winter Digital SAT Syllabus (PDF)",
    curriculumButton: "Explore Winter Digital SAT Curriculum",
    curriculumHref: "/digital-sat-prep#sat-mastery",
    curriculumCta: "winter_sat_curriculum",
    syllabusCta: "winter_sat_syllabus_pdf",
    card: "border-emerald-200 bg-emerald-50",
    accent: "text-[#086347]",
    secondary: "border-emerald-300 hover:bg-emerald-100",
  },
] as const

export function WinterCurriculumCards() {
  return (
    <section className="mt-5 flex flex-col gap-3 border-t border-line pt-5" aria-labelledby="winter-syllabus-heading">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-extrabold uppercase tracking-widest text-brand">Explore our academic curriculum</p>
        <h3 id="winter-syllabus-heading" className="text-balance text-xl font-extrabold text-navy md:text-2xl">
          See what your child will learn
        </h3>
        <p className="max-w-3xl text-pretty text-sm leading-relaxed text-subtle">
          Explore our weekly academic plans, learning goals and parent syllabi.
        </p>
      </div>

      <ul className="grid gap-3 md:grid-cols-2">
        {PROGRAMS.map((p) => (
          <li key={p.id} className={`flex h-full min-w-0 flex-col gap-3 rounded-xl border p-4 sm:p-5 ${p.card}`}>
            <div className="flex flex-col gap-2">
              <p className={`text-xs font-extrabold uppercase tracking-widest ${p.accent}`}>{p.eyebrow}</p>
              <h4 className="text-balance text-lg font-extrabold leading-tight text-navy">{p.title}</h4>
              <p className="text-pretty text-sm leading-relaxed text-ink">{p.description}</p>
            </div>

            <p className="text-xs font-semibold leading-relaxed text-navy">72 hours · 12 weeks · Maximum {MAX_CLASS_SIZE} students</p>

            <div className="mt-auto flex w-full flex-col gap-1.5">
              <TrackedLink
                href={p.syllabusHref}
                target="_blank"
                rel="noopener noreferrer"
                event={EVENTS.programCtaClick}
                eventProps={{ location: "home_programs_preview", cta: p.syllabusCta }}
                aria-label={`${p.syllabusButton}, opens in new tab`}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-navy px-3 py-2 text-center text-sm leading-snug font-extrabold text-white! transition-colors hover:bg-brand hover:text-white! focus-visible:bg-brand focus-visible:text-white! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <FileText size={18} aria-hidden="true" className="shrink-0 text-current" />
                {p.syllabusButton}
              </TrackedLink>
              <TrackedLink
                href={p.curriculumHref}
                event={EVENTS.programCtaClick}
                eventProps={{ location: "home_programs_preview", cta: p.curriculumCta }}
                className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-2 py-2 text-center text-sm leading-snug font-bold text-navy! underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${p.secondary}`}
              >
                {p.curriculumButton}
                <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
              </TrackedLink>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
