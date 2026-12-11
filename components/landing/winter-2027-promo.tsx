import { ArrowRight, CalendarDays, Check, Clock, Snowflake, Users } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { BrandMotto } from "@/components/brand-motto"
import { EVENTS } from "@/lib/analytics"
import { activeCohorts, nyCalendarDate } from "@/lib/program-retirement"
import {
  DEADLINE_TIME_LABEL,
  FOUNDING_SEATS_PER_COHORT,
  MAX_CLASS_SIZE,
  TERMS_2027,
  WINTER_FOUNDING_DEADLINE_ISO,
  dollars,
  priceFor,
} from "@/lib/cohorts-2027"

const winter = TERMS_2027.find((term) => term.id === "winter")!
const cohort = winter.cohorts[0]
const meetings = cohort.sessions
const weeks = meetings / cohort.weekdays.length
const price = priceFor(cohort)
const founding = price.founding!
const savings = price.regular - founding
const savingsPercent = Math.round((savings / price.regular) * 100)
const deadline = new Date(`${WINTER_FOUNDING_DEADLINE_ISO}T12:00:00Z`).toLocaleDateString("en-US", {
  timeZone: "UTC",
  month: "long",
  day: "numeric",
  year: "numeric",
})

const STATS = [
  { icon: CalendarDays, value: `${weeks} weeks`, detail: `${meetings} classes` },
  { icon: Clock, value: `${cohort.hours} hours`, detail: "of instruction" },
  { icon: Users, value: `Max ${MAX_CLASS_SIZE}`, detail: "per class" },
]

export function Winter2027Promo() {
  const foundingOfferOpen = nyCalendarDate() <= WINTER_FOUNDING_DEADLINE_ISO
  const winterCohorts = activeCohorts().filter((c) => c.term === "winter")
  const shsatOpen = winterCohorts.some((c) => c.program === "SHSAT")
  const satOpen = winterCohorts.some((c) => c.program === "Digital SAT")
  if (!winterCohorts.length) return null
  return (
    <section id="top" aria-labelledby="winter-2027-promo-title" className="overflow-hidden bg-navy bg-[linear-gradient(115deg,#102F4D_0%,#102F4D_48%,#183D5B_100%)] text-cream">
      <div className="container grid items-center gap-5 py-6 md:py-8 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-8">
        <div className="flex min-w-0 flex-col gap-4 py-1">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#E9BD4B] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-navy">
                <Snowflake size={14} aria-hidden="true" />
                Winter 2027
              </span>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#85D6AE] bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#11603A]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#159957]" aria-hidden="true" />
                Enrollment Open
              </span>
            </div>
          <div className="space-y-2">
            <h1 id="winter-2027-promo-title" className="text-balance text-3xl font-extrabold leading-tight tracking-tight text-cream sm:text-4xl lg:text-[2.25rem]">
              {shsatOpen && satOpen ? "Winter SHSAT & Digital SAT Prep" : shsatOpen ? "Winter SHSAT Prep" : "Winter Digital SAT Prep"}
            </h1>
            <BrandMotto tone="dark" size="lg" className="py-1" />
            <div aria-hidden="true" className="h-0.5 w-12 rounded-full bg-[#E9BD4B]" />
            <p className="text-pretty text-sm leading-relaxed text-cream/85 sm:text-base">
              Mr. Ahmed, our founder, teaches both Winter weekend cohorts himself.
            </p>
            <p className="text-pretty text-sm leading-relaxed text-cream/85">
              During February–March, qualified weekday instructors are planned to accommodate Ramadan, under his academic guidance.
            </p>
            <p className="text-sm font-semibold leading-snug text-cream">
              Astoria classes in person · Weekday Digital SAT on Zoom
            </p>
          </div>
          </div>

          <ul className="grid min-w-0 grid-cols-3 gap-2 border-y border-white/20 py-3 sm:gap-4">
            {STATS.map(({ icon: Icon, value, detail }) => (
              <li key={value} className="flex min-w-0 flex-col items-center gap-1 text-center">
                <Icon size={17} className="shrink-0 text-[#E9BD4B]" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block break-words text-sm font-extrabold leading-tight text-cream sm:text-base">{value}</span>
                  <span className="block text-xs leading-snug text-cream/70">{detail}</span>
                </div>
              </li>
            ))}
          </ul>


          <TrackedLink href="/programs-2027" event={EVENTS.programCtaClick} eventProps={{ location: "home_winter_promo", cta: "explore_winter_programs" }} className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-[#F1D178]! underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">View Winter programs <ArrowRight size={16} aria-hidden="true" /></TrackedLink>
        </div>

        <div className="relative flex min-w-0 flex-col rounded-2xl border border-[#E4D8BA] bg-[#FCF9F2] px-4 py-4 text-[#102F4D] shadow-lg sm:px-6 sm:py-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-base font-extrabold text-navy">{foundingOfferOpen ? "Founding-family price" : "Winter price"}</p>
            {foundingOfferOpen && <span className="rounded-full border border-[#E4D29B] bg-[#F3E3AE] px-3 py-1.5 text-xs font-bold text-[#102F4D]">
              Save {dollars(savings)} ({savingsPercent}%)
            </span>}
          </div>
          <div className="mt-2 flex flex-wrap items-end gap-x-4 gap-y-1">
            <span className="text-[2.25rem] font-extrabold leading-none tracking-tight tabular-nums sm:text-[2.75rem]">{dollars(foundingOfferOpen ? founding : price.regular)}</span>
            {foundingOfferOpen && <span className="pb-1 text-sm text-navy/75">Regular <span className="line-through">{dollars(price.regular)}</span></span>}
          </div>
          <p className="mt-2 text-sm font-semibold text-navy">{shsatOpen && satOpen ? "SHSAT or Digital SAT" : shsatOpen ? "SHSAT" : "Digital SAT"} · {dollars((foundingOfferOpen ? founding : price.regular) / cohort.hours)}/hour</p>
          <div className={`mt-2 grid gap-2 border-y border-navy/15 py-2 text-sm ${shsatOpen && satOpen ? "grid-cols-2" : "grid-cols-1"}`}>
            {shsatOpen && <div className="flex min-w-0 flex-col items-center justify-center rounded-lg border border-[#CFDFEB] bg-[#E7EFF6] px-2 py-2.5 text-center">
              <p className="font-extrabold text-[#174D7C]">SHSAT Prep</p>
              <p className="text-xs font-medium text-[#375C79]">Math + ELA</p>
            </div>}
            {satOpen && <div className="flex min-w-0 flex-col items-center justify-center rounded-lg border border-[#D1E1DB] bg-[#E5EFEB] px-2 py-2.5 text-center">
              <p className="font-extrabold text-[#086347]">Digital SAT Prep</p>
              <p className="text-xs font-medium text-[#275C4B]">Math + Reading/Writing</p>
            </div>}
          </div>
          {foundingOfferOpen ? <p className="mt-3 flex items-start gap-2 text-xs font-medium leading-snug text-navy sm:text-sm">
            <Check size={16} className="mt-0.5 shrink-0 text-[#087850]" aria-hidden="true" />
            <span>
              First {FOUNDING_SEATS_PER_COHORT} fully paid students per cohort, subject to availability.
              <strong className="mt-2 block border-t border-[#A6192E]/20 pt-2 font-extrabold text-[#A6192E]">Pay in full by {deadline}, {DEADLINE_TIME_LABEL}.</strong>
            </span>
          </p> : <p className="mt-3 text-sm font-semibold text-navy">Founding-family discount period has ended. Regular price applies; full payment is required before enrollment is confirmed.</p>}
          <div className="relative z-10 mt-3 grid grid-cols-1 gap-2 border-t border-navy/15 pt-3 sm:grid-cols-2">
            <TrackedLink
              href="/enroll-2027"
              event={EVENTS.programCtaClick}
              eventProps={{ location: "home_winter_promo", cta: "enroll_winter_2027" }}
              className="inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-lg bg-[#E9BD4B] px-3 py-2 text-center text-sm font-extrabold transition-colors hover:bg-gold-hover"
              style={{ color: "var(--navy)" }}
            >
              Enroll for Winter 2027
              <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
            </TrackedLink>
            <TrackedLink
              href="/free-diagnostic"
              event={EVENTS.diagnosticCtaClick}
              eventProps={{ location: "home_winter_promo" }}
              className="inline-flex min-h-12 min-w-0 items-center justify-center rounded-lg border-2 border-[#102F4D] bg-[#102F4D] px-3 py-2 text-center text-sm font-extrabold transition-colors hover:bg-[#285781] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153D64]"
              style={{ color: "#FFFFFF" }}
            >
              <span style={{ color: "#FFFFFF" }}>Free Diagnostic</span>
            </TrackedLink>
          </div>
        </div>
      </div>


    </section>
  )
}
