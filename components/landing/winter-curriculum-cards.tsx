import { ArrowRight, FileText } from "lucide-react"
import { BrandMotto } from "@/components/brand-motto"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { MAX_CLASS_SIZE } from "@/lib/cohorts-2027"

const PROGRAMS = [
  {
    id: "shsat",
    eyebrow: "SHSAT · Math + ELA",
    title: "Winter SHSAT Foundation",
    description:
      "Builds core SHSAT Math and ELA skills step by step. Your child starts with a diagnostic, then works through increasingly challenging exam-style questions, with regular progress updates for parents.",
    syllabusHref: "/syllabi/2027/Winter%20SHSAT%20syllabus.pdf",
    syllabusButton: "Winter SHSAT Syllabus (PDF)",
    curriculumButton: "Explore Winter SHSAT Curriculum",
    curriculumHref: "/shsat-prep#shsat-pathway",
    curriculumCta: "winter_shsat_curriculum",
    syllabusCta: "winter_shsat_syllabus_pdf",
    card: "border-blue-200 bg-blue-50",
    stat: "border-blue-200",
    accent: "text-[#174D7C]",
    secondary: "border-blue-300 hover:bg-blue-100",
  },
  {
    id: "sat",
    eyebrow: "Digital SAT · Math + Reading & Writing",
    title: "Winter Digital SAT Mastery",
    description:
      "Integrated Math and Reading & Writing built around the Digital SAT format. Students start with a diagnostic, then build through timed practice toward the 1600 Challenge, with clear progress reporting for parents.",
    syllabusHref: "/syllabi/2027/Winter%20Digital%20SAT%20syllabus.pdf",
    syllabusButton: "Winter Digital SAT Syllabus (PDF)",
    curriculumButton: "Explore Winter Digital SAT Curriculum",
    curriculumHref: "/digital-sat-prep#sat-mastery",
    curriculumCta: "winter_sat_curriculum",
    syllabusCta: "winter_sat_syllabus_pdf",
    card: "border-emerald-200 bg-emerald-50",
    stat: "border-emerald-200",
    accent: "text-[#086347]",
    secondary: "border-emerald-300 hover:bg-emerald-100",
  },
] as const

const FACTS = [
  { value: "72", label: "instructional hours" },
  { value: "12", label: "weeks of structured learning" },
  { value: String(MAX_CLASS_SIZE), label: "students max per cohort" },
] as const

export function WinterCurriculumCards() {
  return (
    <section className="mt-6 flex flex-col gap-5 border-t border-line pt-6" aria-labelledby="winter-syllabus-heading">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-extrabold uppercase tracking-widest text-brand">Explore our academic curriculum</p>
        <h3 id="winter-syllabus-heading" className="text-balance text-xl font-extrabold text-navy md:text-2xl">
          See what your child will learn this Winter
        </h3>
        <BrandMotto size="sm" />
        <p className="max-w-3xl text-pretty text-sm leading-relaxed text-subtle">
          Each program includes a parent syllabus to download and a curriculum page with its learning goals.
        </p>
      </div>

      <ul className="grid gap-4 lg:grid-cols-2 lg:grid-rows-[auto_auto_auto]">
        {PROGRAMS.map((p) => (
          <li key={p.id} className={`flex flex-col gap-5 rounded-2xl border p-5 shadow-sm sm:p-6 lg:row-span-3 lg:grid lg:grid-rows-subgrid ${p.card}`}>
            <div className="flex flex-col gap-2">
              <p className={`text-xs font-extrabold uppercase tracking-widest ${p.accent}`}>{p.eyebrow}</p>
              <h4 className="text-balance text-xl font-extrabold leading-tight text-navy">{p.title}</h4>
              <p className="text-pretty text-sm leading-relaxed text-ink">{p.description}</p>
            </div>

            <dl className="grid grid-cols-3 gap-2">
              {FACTS.map((f) => (
                <div key={f.label} className={`flex flex-col-reverse justify-end gap-1 rounded-xl border bg-card px-3 py-3 ${p.stat}`}>
                  <dt className="text-xs font-semibold leading-snug text-subtle">{f.label}</dt>
                  <dd className="text-2xl font-extrabold leading-none text-navy">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex w-full flex-col gap-2 lg:self-end">
              <TrackedLink
                href={p.syllabusHref}
                target="_blank"
                rel="noopener noreferrer"
                event={EVENTS.programCtaClick}
                eventProps={{ location: "home_programs_preview", cta: p.syllabusCta }}
                aria-label={`${p.syllabusButton}, opens in new tab`}
                className="inline-flex min-h-16 sm:min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3 text-center text-sm leading-tight sm:leading-snug font-extrabold text-primary-foreground! shadow-sm transition-colors hover:bg-brand hover:text-primary-foreground! focus-visible:bg-brand focus-visible:text-primary-foreground! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <FileText size={18} aria-hidden="true" className="shrink-0 text-current" />
                {p.syllabusButton}
              </TrackedLink>
              <TrackedLink
                href={p.curriculumHref}
                event={EVENTS.programCtaClick}
                eventProps={{ location: "home_programs_preview", cta: p.curriculumCta }}
                className={`inline-flex min-h-16 sm:min-h-12 w-full items-center justify-center gap-2 rounded-lg border bg-card px-4 py-3 text-center text-sm leading-tight sm:leading-snug font-extrabold text-navy! transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${p.secondary}`}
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
