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
    <section id="top" aria-labelledby="winter-2027-promo-title" className="overflow-hidden bg-navy text-cream">
      <div className="container grid items-center gap-3 py-4 sm:gap-5 sm:py-5 md:py-6 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-7">
        <div className="flex min-w-0 flex-col gap-2.5 py-1 text-center sm:gap-3 sm:text-left">
          <div className="flex flex-col gap-2 sm:gap-3">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-navy">
                <Snowflake size={14} aria-hidden="true" />
                Winter 2027
              </span>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#85D6AE] bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#11603A]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#159957]" aria-hidden="true" />
                Enrollment Open
              </span>
            </div>
          <div className="space-y-1.5 sm:space-y-2">
            <h1 id="winter-2027-promo-title" className="text-balance text-[1.75rem] font-extrabold leading-tight tracking-tight text-cream sm:text-4xl lg:text-[2.4rem]">
              {shsatOpen && satOpen ? "Winter SHSAT & Digital SAT Prep" : shsatOpen ? "Winter SHSAT Prep" : "Winter Digital SAT Prep"}
            </h1>
            <BrandMotto tone="dark" size="lg" className="py-1" />
            <div className="mx-auto max-w-md space-y-1 sm:mx-0 sm:max-w-none sm:space-y-2">
              <p className="text-pretty text-sm leading-snug text-cream/85 sm:text-base sm:leading-relaxed">
                <span className="sm:hidden">Founder Mr. Ahmed personally teaches both Winter weekend cohorts.</span>
                <span className="hidden sm:inline">Mr. Ahmed, our founder, teaches both Winter weekend cohorts himself.</span>
              </p>
              <p className="text-pretty text-sm leading-snug text-cream/85 sm:leading-relaxed">
                <span className="sm:hidden">Feb–Mar: qualified weekday instructors planned for Ramadan, under his academic guidance.</span>
                <span className="hidden sm:inline">During February–March, qualified weekday instructors are planned to accommodate Ramadan, under his academic guidance.</span>
              </p>
              <p className="rounded-md bg-white/5 px-2 py-1.5 text-sm font-semibold leading-snug text-cream sm:rounded-none sm:bg-transparent sm:p-0">
                <span className="block sm:inline">Astoria classes in person</span><span className="hidden sm:inline"> · </span><span className="block sm:inline">Weekday Digital SAT on Zoom</span>
              </p>
            </div>
          </div>
          </div>

          <ul className="grid min-w-0 grid-cols-3 gap-2 border-y border-gold/25 py-2 sm:gap-4">
            {STATS.map(({ icon: Icon, value, detail }) => (
              <li key={value} className="flex min-w-0 items-start justify-center gap-2 sm:justify-start">
                <Icon size={17} className="mt-0.5 hidden shrink-0 text-gold sm:block" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block break-words text-sm font-extrabold leading-tight text-cream sm:text-base">{value}</span>
                  <span className="block text-xs leading-snug text-cream/70">{detail}</span>
                </div>
              </li>
            ))}
          </ul>


          <TrackedLink href="/programs-2027" event={EVENTS.programCtaClick} eventProps={{ location: "home_winter_promo", cta: "explore_winter_programs" }} className="inline-flex min-h-11 w-fit items-center gap-2 self-center text-sm font-bold text-cream! sm:self-start underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">View Winter programs <ArrowRight size={16} aria-hidden="true" /></TrackedLink>
        </div>

        <div className="relative flex min-w-0 flex-col rounded-xl border border-gold/45 bg-cream px-5 py-4 text-navy shadow-lg sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-base font-extrabold text-navy">{foundingOfferOpen ? "Founding-family price" : "Winter price"}</p>
            {foundingOfferOpen && <span className="rounded-full border border-[#D9A42B] bg-[#F5CC59] px-3 py-1.5 text-xs font-black text-[#102F51] shadow-sm">
              Save {dollars(savings)} ({savingsPercent}%)
            </span>}
          </div>
          <div className="mt-2 flex flex-wrap items-end gap-x-4 gap-y-1">
            <span className="text-4xl font-black leading-none tracking-tight sm:text-5xl">{dollars(foundingOfferOpen ? founding : price.regular)}</span>
            {foundingOfferOpen && <span className="pb-1 text-sm text-navy/75">Regular <span className="line-through">{dollars(price.regular)}</span></span>}
          </div>
          <p className="mt-2 text-sm font-semibold text-navy">{shsatOpen && satOpen ? "SHSAT or Digital SAT" : shsatOpen ? "SHSAT" : "Digital SAT"} · {dollars((foundingOfferOpen ? founding : price.regular) / cohort.hours)}/hour</p>
          <div className={`mt-2 grid gap-2 border-y border-navy/15 py-2 text-sm ${shsatOpen && satOpen ? "grid-cols-2" : "grid-cols-1"}`}>
            {shsatOpen && <div className="rounded-lg border border-[#B7D5E7] bg-[#E8F2FA] px-3 py-2">
              <p className="font-extrabold text-[#174D7C]">SHSAT Prep</p>
              <p className="text-xs font-medium text-[#375C79]">Math + ELA</p>
            </div>}
            {satOpen && <div className="rounded-lg border border-[#A9D5C5] bg-[#E6F4ED] px-3 py-2">
              <p className="font-extrabold text-[#086347]">Digital SAT Prep</p>
              <p className="text-xs font-medium text-[#275C4B]">Math + Reading/Writing</p>
            </div>}
          </div>
          {foundingOfferOpen ? <p className="mt-3 flex items-start gap-2 text-xs font-medium leading-snug text-navy sm:text-sm">
            <Check size={16} className="mt-0.5 shrink-0 text-[#087850]" aria-hidden="true" />
            <span>
              First {FOUNDING_SEATS_PER_COHORT} fully paid students per cohort, subject to availability.
              <strong className="block font-extrabold"> Pay in full by {deadline}, {DEADLINE_TIME_LABEL}.</strong>
            </span>
          </p> : <p className="mt-3 text-sm font-semibold text-navy">Founding-family discount period has ended. Regular price applies; full payment is required before enrollment is confirmed.</p>}
          <div className="relative z-10 mt-3 flex flex-col gap-2 border-t border-navy/15 pt-3 sm:flex-row">
            <TrackedLink
              href="/enroll-2027"
              event={EVENTS.programCtaClick}
              eventProps={{ location: "home_winter_promo", cta: "enroll_winter_2027" }}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-gold px-3 py-2 text-center text-sm font-extrabold transition-colors hover:bg-gold-hover"
              style={{ color: "var(--navy)" }}
            >
              Enroll for Winter 2027
              <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
            </TrackedLink>
            <TrackedLink
              href="/free-diagnostic"
              event={EVENTS.diagnosticCtaClick}
              eventProps={{ location: "home_winter_promo" }}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border-2 border-[#153D64] bg-[#153D64] px-3 py-2 text-center text-sm font-extrabold transition-colors hover:bg-[#285781] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153D64]"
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
