import { ArrowRight, Leaf, Snowflake, Sun, Sunset } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS } from "@/lib/analytics"
import { TERMS_2027, MAX_CLASS_SIZE, FOUNDING_SEATS_PER_COHORT, WINTER_FOUNDING_DEADLINE_ISO, DEADLINE_TIME_LABEL, formatDate, cohortInquiryHref, cohortDelivery, priceFor, dollars, winterFoundingOfferActive } from "@/lib/cohorts-2027"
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
  const winterClass = winterClasses[0]
  const winterPrice = winterClass ? priceFor(winterClass) : null
  if (!active.length) return null
  return (
    <section id="programs-pricing" aria-labelledby="programs-pricing-title" className="scroll-mt-4 border-b border-line bg-site-canvas py-5 md:py-6">
      <div className="container rounded-xl border border-line bg-white p-4 sm:p-5 md:p-6">
        <div className="mb-3 flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div className="space-y-2">
            <h2 id="programs-pricing-title" className="text-balance text-2xl font-extrabold leading-tight text-navy md:text-3xl">
              {winterClasses.length ? "Choose your Winter 2027 class" : "Find a current SHSAT or Digital SAT class"}
            </h2>
            {winterClass && <p className="text-sm font-semibold leading-relaxed text-subtle">{winterClass.sessions / winterClass.weekdays.length} weeks · {winterClass.sessions} classes · {winterClass.hours} hours · Max {MAX_CLASS_SIZE} students per class</p>}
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
        {winterClasses.length > 0 && winterPrice && (
          <div className="mt-3">
            <div className="mb-3 rounded-lg border border-line bg-cream px-4 py-3 text-sm leading-relaxed text-navy">
              <p className="font-bold">Tuition per cohort: {dollars(winterPrice.regular)} regular{foundingOfferOpen && winterPrice.founding !== null && <> · {dollars(winterPrice.founding)} founding-family</>}</p>
              {foundingOfferOpen && <p className="text-xs text-subtle">First {FOUNDING_SEATS_PER_COHORT} fully paid students per cohort, subject to availability. Pay in full by {formatDate(WINTER_FOUNDING_DEADLINE_ISO)}, {DEADLINE_TIME_LABEL}.</p>}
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
                    <span className="flex flex-col gap-1 text-sm leading-snug text-ink">
                      <span>{c.days.replace("Monday", "Mon").replace("Tuesday", "Tue").replace("Wednesday", "Wed").replace("Thursday", "Thu").replace("Saturday", "Sat").replace("Sunday", "Sun").replace(" and ", " & ")}</span>
                      <span className="font-bold text-navy">{c.time} ET</span>
                      <span className="text-xs">{cohortDelivery(c)}</span>
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-extrabold text-brand">View class details <ArrowRight size={14} aria-hidden="true" /></span>
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </div>
        )}

        {isTermActive("winter") && <WinterCurriculumCards />}

        <div className="mt-5 border-t border-line pt-5">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-widest text-brand">Explore all 2027 seasons and their schedules</p>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {SEASONS.filter((season) => active.includes(season.id)).map(({ id, title, detail, note, formats, icon: Icon, tone }) => (
            <TrackedLink
              key={id}
              href={programsHref({ season: id })}
              event={EVENTS.programCtaClick}
              eventProps={{ location: "home_programs_preview", cta: `season_${id}` }}
              className={`group flex h-full min-w-0 flex-col gap-2 rounded-xl border p-3 transition-colors hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${tone}`}
            >
              <div className="flex min-h-7 items-center gap-2">
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
                <h3 className="text-base font-extrabold">{title}</h3>
              </div>
              <p className="text-xs font-bold opacity-90">{currentTerms.find((term) => term.id === id)?.cohorts.length ?? 0} class options</p>
              {id === "winter" && (
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#85D6AE] bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#11603A]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#159957]" aria-hidden="true" />
                  Enrollment Open Now
                </span>
              )}
              {id === "summer" ? (
                <div className="space-y-1 pt-1 text-xs leading-relaxed">
                  <p className="text-sm font-extrabold">{detail}</p>
                  <p className="text-sm font-bold">SHSAT &amp; Digital SAT Prep</p>
                  <p><strong>SHSAT weekdays:</strong> July 1–Aug 26 · Mon–Thu, 10 AM–1 PM · 96 hours</p>
                  <p><strong>Digital SAT weekends:</strong> July 3–Aug 28 · Sat/Sun, 10 AM–3 PM · 72 instructional hours (30-minute break)</p>
                </div>
              ) : id === "fall" ? (
                <div className="space-y-1 pt-1 text-xs leading-relaxed">
                  <p className="text-sm font-extrabold">{detail}</p>
                  <p><strong>SHSAT Final Intensive:</strong> Sep 13–Nov 4 · Mon–Thu, 5:30–8:30 PM · 96 hours</p>
                  <p><strong>Digital SAT Weekend:</strong> Sep 11–Oct 31 · Sat/Sun, 10 AM–3 PM · 72 instructional hours (30-minute break)</p>
                </div>
              ) : (
                <div className="space-y-1 pt-1">
                  <p className="text-sm font-extrabold">{detail}</p>
                  <p className="text-sm font-bold">SHSAT &amp; Digital SAT Prep</p>
                  <p className="text-xs font-medium leading-relaxed">{formats}</p>
                  <p className="text-xs leading-relaxed opacity-85">{note}</p>
                </div>
              )}
              <span className="inline-flex items-center gap-1 mt-auto pt-2 text-xs font-extrabold underline underline-offset-4">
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

      </div>
    </section>
  )
}
