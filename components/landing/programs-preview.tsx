import { ArrowRight, Leaf, Snowflake, Sun, Sunset } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { MAX_CLASS_SIZE, TERMS_2027, cohortInquiryHref, cohortSchedule, priceFor, dollars, winterFoundingOfferActive } from "@/lib/cohorts-2027"
import { activeTerms } from "@/lib/program-retirement"
import { activeTermIds, isAnnualShsatOfferActive, isTermActive } from "@/lib/program-retirement"
import { programsHref } from "@/lib/program-finder"
import { WinterCurriculumCards } from "@/components/landing/winter-curriculum-cards"

const SEASONS = [
  {
    id: "winter" as const,
    title: "Winter 2027",
    detail: "12 weeks · 72 hours",
    note: "Digital SAT weekend: IN PERSON · Sat & Sun, 2–5 PM ET. SHSAT classes remain in person.",
    formats: "Digital SAT weekday: LIVE ONLINE · Tue & Thu, 6:30–9:30 PM ET",
    icon: Snowflake,
    tone: "border-[#B7D5E7] bg-[#E8F2FA] text-[#174D7C]",
  },
  {
    id: "spring" as const,
    title: "Spring 2027",
    detail: "12 weeks · 72 hours",
    note: "Weekday Digital SAT live online; weekend SHSAT & SAT in person",
    formats: "Digital SAT online Tue/Thu, 6:30–9:30 PM ET",
    icon: Leaf,
    tone: "border-[#A9D5C5] bg-[#E6F4ED] text-[#086347]",
  },
  {
    id: "summer" as const,
    title: "Summer 2027",
    detail: "8-week program",
    note: "SHSAT weekdays; Digital SAT weekends only",
    formats: "SHSAT 96 hours · Digital SAT 72 hours",
    icon: Sun,
    tone: "border-[#F0D991] bg-[#FFF4D6] text-[#865500]",
  },
  {
    id: "fall" as const,
    title: "Fall 2027",
    detail: "8-week intensives",
    note: "SHSAT final exam preparation; Digital SAT weekend intensive",
    formats: "SHSAT 96 hours · Digital SAT 72 hours",
    icon: Sunset,
    tone: "border-[#D3C6E6] bg-[#F4F0FA] text-[#593E83]",
  },
] as const

export function ProgramsPreview() {
  const active = activeTermIds()
  const currentTerms = activeTerms(TERMS_2027)
  const winterClasses = currentTerms.find((term) => term.id === "winter")?.cohorts ?? []
  const foundingOfferOpen = winterFoundingOfferActive()
  if (!active.length) return null
  return (
    <section id="programs-pricing" aria-labelledby="programs-pricing-title" className="scroll-mt-4 border-b border-line bg-site-canvas py-5 md:py-6">
      <div className="container rounded-2xl border border-line border-t-4 border-t-gold bg-white p-5 shadow-sm sm:p-6 md:p-7">
        <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="space-y-2">
            <p className="eyebrow blue">{winterClasses.length ? "Winter enrollment first · 2027 calendar below" : "Explore available 2027 classes"}</p>
            <h2 id="programs-pricing-title" className="text-balance text-2xl font-extrabold leading-tight text-navy md:text-3xl">
              {winterClasses.length ? "Choose your Winter class, then explore the year" : "Find a current SHSAT or Digital SAT class"}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-subtle">
              All SHSAT preparation cohorts meet in person at our Astoria, Queens classroom. Winter and Spring weekday Digital SAT classes are live online via Zoom; all other Digital SAT classes meet in person in Astoria. Maximum {MAX_CLASS_SIZE} students per class. Founder Tariq Ahmed leads AhmedPrep’s academic programs and personally teaches the Winter weekend cohorts; qualified AhmedPrep SHSAT and Digital SAT Instructors are planned to teach the Winter weekday classes in February–March 2027.
            </p>
          </div>
          <TrackedLink
            href="/programs-2027"
            event={EVENTS.programCtaClick}
            eventProps={{ location: "home_programs_preview", cta: "compare_all" }}
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-[#D8A326] bg-[#E9B83E] px-5 text-sm font-extrabold shadow-sm transition-colors hover:bg-[#F3CB61] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy" style={{ color: "#102F51" }}
          >
            <span style={{ color: "#102F51" }}>Compare programs & pricing</span> <ArrowRight size={17} aria-hidden="true" style={{ color: "#102F51" }} />
          </TrackedLink>
        </div>
        {winterClasses.length > 0 && (
          <div className="mt-5 border-t border-line pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-brand">Winter 2027 · Four separate classes</p>
                <h3 className="mt-1 text-lg font-extrabold text-navy">Choose from all four Winter class options</h3>
              </div>
              <p className="text-xs font-semibold text-subtle">12 weeks · 24 meetings · 72 hours · Maximum 12 students each</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {winterClasses.map((c) => (
                <li key={c.id}>
                  <TrackedLink
                    href={cohortInquiryHref(c)}
                    event={EVENTS.programCtaClick}
                    eventProps={{ location: "home_winter_four_classes", cta: c.id }}
                    className={`flex h-full flex-col gap-2 rounded-xl border px-4 py-4 transition-colors hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${c.program === "SHSAT" ? "border-blue-200 bg-blue-50/60" : "border-emerald-200 bg-emerald-50/60"}`}
                  >
                    <span className="text-sm font-extrabold text-navy">{c.program} · {c.label}</span>
                    <span className="text-xs leading-relaxed text-ink">{cohortSchedule(c)}</span>
                    <span className="mt-auto text-xs font-bold text-navy">{dollars(priceFor(c).regular)} regular{foundingOfferOpen ? ` · Founding-family ${dollars(priceFor(c).founding!)} if eligible` : ""}</span>
                    <span className="inline-flex items-center gap-1 pt-1 text-xs font-extrabold text-brand">View this class <ArrowRight size={14} aria-hidden="true" /></span>
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 border-t border-line pt-5">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-widest text-brand">Explore all 2027 seasons and their schedules</p>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {SEASONS.filter((season) => active.includes(season.id)).map(({ id, title, detail, note, formats, icon: Icon, tone }) => (
            <TrackedLink
              key={id}
              href={programsHref({ season: id })}
              event={EVENTS.programCtaClick}
              eventProps={{ location: "home_programs_preview", cta: `season_${id}` }}
              className={`group grid h-auto min-h-0 grid-rows-[auto_auto_auto] gap-2 rounded-xl border p-4 transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:h-full md:min-h-[200px] md:grid-rows-[auto_1fr_auto] ${tone}`}
            >
              <div className="flex min-h-7 items-center gap-2">
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
                <h3 className="text-base font-extrabold">{title}</h3>
              </div>
              <p className="text-xs font-bold opacity-90">{currentTerms.find((term) => term.id === id)?.cohorts.length ?? 0} approved class options</p>
              {id === "winter" && (
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#85D6AE] bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#11603A]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#159957]" aria-hidden="true" />
                  Enrollment Open Now
                </span>
              )}
              {id === "summer" ? (
                <div className="self-start space-y-1.5 pt-3 text-xs leading-relaxed">
                  <p className="text-sm font-extrabold">{detail}</p>
                  <p className="text-sm font-bold">SHSAT &amp; Digital SAT Prep</p>
                  <p><strong>SHSAT weekdays:</strong> July 1–Aug 26 · Mon–Thu, 10 AM–1 PM · 96 hours</p>
                  <p><strong>Digital SAT weekends:</strong> July 3–Aug 28 · Sat/Sun, 10 AM–3 PM · 72 instructional hours (30-minute break)</p>
                </div>
              ) : id === "fall" ? (
                <div className="self-start space-y-1.5 pt-3 text-xs leading-relaxed">
                  <p className="text-sm font-extrabold">{detail}</p>
                  <p><strong>SHSAT Final Intensive:</strong> Sep 13–Nov 4 · Mon–Thu, 5:30–8:30 PM · 96 hours</p>
                  <p><strong>Digital SAT Weekend:</strong> Sep 11–Oct 31 · Sat/Sun, 10 AM–3 PM · 72 instructional hours (30-minute break)</p>
                </div>
              ) : (
                <div className="self-start space-y-1.5 pt-3">
                  <p className="text-sm font-extrabold">{detail}</p>
                  <p className="text-sm font-bold">SHSAT &amp; Digital SAT Prep</p>
                  <p className="text-xs font-medium leading-relaxed">{formats}</p>
                  <p className="text-xs leading-relaxed opacity-85">{note}</p>
                </div>
              )}
              <span className="inline-flex items-center gap-1 self-end pt-2 text-xs font-extrabold underline underline-offset-4">
                View class options <ArrowRight size={14} aria-hidden="true" />
              </span>
            </TrackedLink>
          ))}
          </div>
        </div>

        {isAnnualShsatOfferActive() && <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gold/50 bg-cream px-4 py-3 text-sm text-navy">
          <span><strong>Complete SHSAT 2027 · All in person in Astoria:</strong> 336 instructional hours across four stages · $6,720 regular · planned annual packages from $5,040, subject to a signed agreement</span>
          <a href="/shsat-prep#annual-shsat-package" className="font-bold underline underline-offset-4 hover:text-brand">Explore annual SHSAT package</a>
        </div>}

        {isTermActive("winter") && <WinterCurriculumCards />}
      </div>
    </section>
  )
}
