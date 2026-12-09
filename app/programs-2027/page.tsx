import { BrandMotto } from "@/components/brand-motto"
import type { Metadata } from "next"
import { connection } from "next/server"
import { redirect } from "next/navigation"
import { activeTerms } from "@/lib/program-retirement"
import Link from "next/link"
import { ArrowUpRight, CalendarDays, ClipboardCheck, Info, Laptop, UserRound, Video } from "lucide-react"
import { ClassFinder } from "@/components/programs/class-finder"
import { AnnualShsatPackage } from "@/components/program-page/annual-shsat-package"
import { FinderHashRestore } from "@/components/programs/finder-hash-restore"
import {
  DEADLINE_TIME_LABEL,
  EARLY_DAYS_BEFORE_SPRING_SUMMER,
  winterFoundingOfferActive,
  FOUNDING_SEATS_PER_COHORT,
  MAX_CLASS_SIZE,
  TERMS_2027,
  WINTER_FOUNDING_DEADLINE_ISO,
  cohortSchedule,
  cohortSpan,
  dollars,
  formatDate,
  formatShortDate,
  priceFor,
} from "@/lib/cohorts-2027"
import { isCohortFull } from "@/lib/cohort-capacity"
import { parseFinder } from "@/lib/program-finder"
import { getProgram } from "@/lib/programs"
import { absoluteUrl } from "@/lib/seo"

export const metadata: Metadata = {
  title: "2027 Programs & Pricing: SHSAT and Digital SAT Classes",
  description:
    "AhmedPrep's Winter, Spring, Summer, and Fall 2027 SHSAT and Digital SAT cohorts in Astoria: class schedules, dates, hours, tuition, discount deadlines, and enrollment.",
  alternates: { canonical: absoluteUrl("/programs-2027") },
}

const SECONDARY_OPTIONS = (["free_diagnostic", "free_sunday", "private_tutoring"] as const).map((id) => getProgram(id)!)

export default async function Programs2027Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await connection()
  const params = await searchParams
  const currentTerms = activeTerms(TERMS_2027)
  const foundingOpen = winterFoundingOfferActive()
  if (!currentTerms.length) redirect("/free-diagnostic")
  const previewFull = params.previewFull === "1"
  const state = parseFinder(params)
  return (
    <div className="bg-site-canvas">
      <section aria-labelledby="programs-2027-title" className="border-b border-line px-5 pb-8 pt-10 sm:pt-14">
        <div className="mx-auto flex max-w-5xl flex-col gap-3">
          <p className="eyebrow blue">Programs &amp; Pricing</p>
          <h1 id="programs-2027-title" className="text-balance text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl">
            2027 SHSAT and Digital SAT classes
          </h1>
          <BrandMotto />
          <p className="max-w-3xl text-pretty text-lg leading-relaxed text-subtle">
            Choose when to start, SHSAT or Digital SAT, and a schedule to see one class&apos;s dates and tuition. Small groups in Astoria, maximum {MAX_CLASS_SIZE}{" "}
            students. All SHSAT preparation cohorts are in person at our Astoria classroom. Winter and Spring weekday Digital SAT classes are live online via Zoom; weekend and intensive cohorts meet in person in Astoria. Founder Tariq Ahmed leads AhmedPrep’s academic programs and personally teaches the Winter weekend SHSAT and Digital SAT cohorts; qualified AhmedPrep SHSAT and Digital SAT Instructors are planned to teach the Winter weekday classes in February–March 2027. All times are Eastern Time.
          </p>
        </div>
      </section>

      <section aria-labelledby="academic-pathways-title" className="px-5 py-6">
        <div className="mx-auto max-w-5xl rounded-2xl border border-line bg-paper p-5 sm:p-6">
          <h2 id="academic-pathways-title" className="text-xl font-extrabold text-navy">
            How our SHSAT and Digital SAT programs are organized
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4">
              <h3 className="font-extrabold text-navy">SHSAT: Four-stage preparation · All in person in Astoria</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink">Winter Foundation, Spring Advanced Mastery, Summer Intensive, and Fall Final Intensive build toward the SHSAT, with diagnostic-guided placement.</p>
              <Link href="/shsat-prep#shsat-pathway" className="mt-3 inline-flex items-center gap-1 text-sm font-extrabold text-navy underline underline-offset-4">
                Explore the SHSAT pathway <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
              <h3 className="font-extrabold text-navy">Digital SAT: All mastery tiers in every cohort</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink">Each seasonal Digital SAT cohort covers Foundation, Advanced Mastery, Intensive Application, and the 1600 Challenge with diagnostic-based assignments. Summer and Fall meet on weekends, 10 AM–3 PM, with a 30-minute lunch break.</p>
              <Link href="/digital-sat-prep#sat-mastery" className="mt-3 inline-flex items-center gap-1 text-sm font-extrabold text-navy underline underline-offset-4">
                Explore the Digital SAT model <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AnnualShsatPackage compact />

      <FinderHashRestore season={state.season} program={state.program} />
      <ClassFinder state={state} full={(id) => isCohortFull(id, { previewFull })} />

      <section aria-labelledby="tuition-rules-title" className="px-5 pb-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-4">
          <div className="flex flex-col gap-2 rounded-2xl border border-line bg-paper p-5">
            <h2 id="tuition-rules-title" className="text-lg font-extrabold text-navy">
              How tuition discounts work
            </h2>
            <p className="text-pretty text-sm leading-relaxed text-ink">
              {foundingOpen ? <>Winter 2027: founding-family tuition (25% off) is limited to the first {FOUNDING_SEATS_PER_COHORT} fully paid students per cohort by {formatDate(WINTER_FOUNDING_DEADLINE_ISO)} at {DEADLINE_TIME_LABEL}, while seats remain. </> : <>Winter 2027: regular tuition applies. </>}
              Winter has no separate early-payment tier. Spring, Summer, and Fall offer 10% early-payment tuition if the full payment is received at least{" "}
              {EARLY_DAYS_BEFORE_SPRING_SUMMER} calendar days before the selected cohort starts. Discounts cannot be combined. Full payment is required; no installments or online checkout.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-paper">
            <h2 className="flex min-h-14 items-center px-5 text-lg font-extrabold text-navy">Compare all 2027 classes</h2>
            <div className="flex flex-col gap-6 border-t border-line px-5 pb-5 pt-4">
              {currentTerms.map((term) => (
                <div
                  key={term.id}
                  className={`overflow-x-auto rounded-xl border ${
                    term.id === "winter" ? "border-blue-200" : term.id === "spring" ? "border-emerald-200" : "border-amber-200"
                  }`}
                >
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <caption className={`border-b px-4 py-3 text-left text-base font-extrabold ${
                      term.id === "winter"
                        ? "border-blue-200 bg-blue-100 text-blue-900"
                        : term.id === "spring"
                          ? "border-emerald-200 bg-emerald-100 text-emerald-900"
                          : "border-amber-200 bg-amber-100 text-amber-900"
                    }`}>{term.name}</caption>
                    <thead>
                      <tr className="border-b border-line text-xs uppercase tracking-wider text-subtle">
                        <th scope="col" className="py-2 pr-3 font-bold">Class</th>
                        <th scope="col" className="py-2 pr-3 font-bold">Schedule</th>
                        <th scope="col" className="py-2 pr-3 font-bold">Dates</th>
                        <th scope="col" className="py-2 font-bold">Regular tuition</th>
                      </tr>
                    </thead>
                    <tbody>
                      {term.cohorts.map((c) => {
                        const span = cohortSpan(c)
                        return (
                          <tr
                            key={c.id}
                            className={`border-b border-line last:border-b-0 ${
                              c.program === "SHSAT" ? "bg-blue-50/60 hover:bg-blue-100/70" : "bg-emerald-50/60 hover:bg-emerald-100/70"
                            }`}
                          >
                            <th scope="row" className={`border-l-4 font-bold ${
                              c.program === "SHSAT" ? "border-blue-500 text-blue-900" : "border-emerald-600 text-emerald-900"
                            }`}>
                              <Link
                                href={`/enroll-2027?cohort=${encodeURIComponent(c.id)}`}
                                aria-label={`Review and request enrollment for ${c.program} ${c.label}, ${term.name}`}
                                className="block px-3 py-3 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy"
                              >
                                {c.program} · {c.label}
                              </Link>
                            </th>
                            <td className="text-ink">
                              <Link
                                href={`/enroll-2027?cohort=${encodeURIComponent(c.id)}`}
                                tabIndex={-1}
                                aria-hidden="true"
                                className="block px-3 py-3 text-inherit"
                              >
                                {cohortSchedule(c)}
                              </Link>
                            </td>
                            <td className="text-ink">
                              <Link
                                href={`/enroll-2027?cohort=${encodeURIComponent(c.id)}`}
                                tabIndex={-1}
                                aria-hidden="true"
                                className="block px-3 py-3 text-inherit"
                              >
                                {formatShortDate(span.startIso)} – {formatShortDate(span.endIso)}
                              </Link>
                            </td>
                            <td className="font-bold text-navy">
                              <Link
                                href={`/enroll-2027?cohort=${encodeURIComponent(c.id)}`}
                                tabIndex={-1}
                                aria-hidden="true"
                                className="block px-3 py-3 text-inherit"
                              >
                                {dollars(priceFor(c).regular)} · {c.hours} hrs
                              </Link>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="more-options-title" id="more-options" className="scroll-mt-28 border-t border-line px-5 py-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-5">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand">More ways to get started</p>
            <h2 id="more-options-title" className="text-xl font-extrabold text-navy">
              Other ways to work with AhmedPrep
            </h2>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {SECONDARY_OPTIONS.map((option) => {
              const Icon = option.id === "free_diagnostic" ? ClipboardCheck : option.id === "free_sunday" ? Video : UserRound
              const tone =
                option.id === "free_diagnostic"
                  ? "border-blue-200 bg-blue-50/50"
                  : option.id === "free_sunday"
                    ? "border-amber-200 bg-amber-50/60"
                    : "border-emerald-200 bg-emerald-50/50"
              const iconTone =
                option.id === "free_diagnostic"
                  ? "bg-blue-100 text-blue-800"
                  : option.id === "free_sunday"
                    ? "bg-amber-100 text-amber-900"
                    : "bg-emerald-100 text-emerald-900"
              return (
                <li key={option.id} className={`flex h-full flex-col gap-2 rounded-xl border p-4 ${tone}`}>
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${iconTone}`}>
                      <Icon size={19} />
                    </span>
                    <h3 className="text-base font-extrabold leading-snug text-navy">{option.name}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-ink">{option.summary}</p>
                  <p className="text-xs font-bold leading-snug text-navy">{option.price ?? "Priced separately — contact AhmedPrep for a quote"}</p>
                  <Link href={option.cta.href} className="mt-auto inline-flex min-h-9 items-center gap-2 self-start pt-1 text-sm font-extrabold text-navy underline underline-offset-4 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
                    {option.cta.label} <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="calendar-details-title" className="px-5 pb-12">
        <div className="mx-auto flex max-w-5xl flex-col gap-5">
          <h2 id="calendar-details-title" className="text-xl font-extrabold text-navy">
            Class calendars and free Sunday Zoom
          </h2>
          <div className="grid items-stretch gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-blue-200 bg-[#F3F8FC] p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center gap-3">
                <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-lg bg-blue-100 text-blue-800">
                  <CalendarDays size={21} />
                </span>
                <h3 className="text-lg font-extrabold text-navy">Holiday makeups and summer dates</h3>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-ink">
                <p><strong className="text-navy">Winter and Spring:</strong> Proposed holiday replacement sessions are on select Saturdays; exact assignments require confirmation, including the live online Digital SAT makeup.</p>
                <p><strong className="text-navy">Summer Digital SAT:</strong> July 4 closed; August 28 is the final Saturday class.</p>
                <p><strong className="text-navy">Summer SHSAT:</strong> First class July 1, July 5 closed; weekday classes continue July 6–August 26.</p>
                <p className="text-subtle">The July 1 Summer SHSAT kickoff is part of the approved 32-class calendar. Other proposed makeup dates are confirmed with families after calendar verification.</p>
              </div>
            </article>
            <article className="rounded-2xl border border-amber-200 bg-[#FFFAED] p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-center gap-3">
                <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-lg bg-amber-100 text-amber-900">
                  <Video size={21} />
                </span>
                <h3 className="text-lg font-extrabold text-navy">Free Sunday Zoom classes</h3>
              </div>
              <p className="mb-3 text-sm leading-relaxed text-ink">Free Sunday Zoom classes continue every other Sunday in Winter and Spring.</p>
              <div className="space-y-2 rounded-xl border border-amber-200 bg-white/85 p-3 text-sm text-ink">
                <p><strong className="text-navy">SHSAT · 6:00–6:45 PM ET:</strong> Focused Math and ELA practice.</p>
                <p><strong className="text-navy">Digital SAT · 7:00–7:45 PM ET:</strong> Focused Math and Reading/Writing practice.</p>
              </div>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-navy">A separate RSVP is required for each program.</p>
              <p className="mt-3 text-sm leading-relaxed text-subtle">The last session before summer break is June 20, 2027; there are no free Sunday sessions in July or August 2027, and Fall 2027 restart dates have not been announced.</p>
            </article>
          </div>
          <div aria-label="Important 2027 program reminders" className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold leading-relaxed text-navy">
              <CalendarDays size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
              <span><strong className="block text-xs uppercase tracking-wide text-brand">Summer schedule reminder</strong>Summer break begins August 30, 2027.</span>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold leading-relaxed text-navy">
              <Laptop size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
              <span><strong className="block text-xs uppercase tracking-wide text-brand">Digital SAT equipment</strong>Digital SAT students bring their own laptops.</span>
            </div>
          </div>
          <p className="flex items-start gap-2 text-sm leading-relaxed text-subtle">
            <Info size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
            Submitting an inquiry does not reserve a seat or a discounted tuition rate. Payment, cancellation, and refund terms will be provided before enrollment is finalized.
          </p>
        </div>
      </section>
    </div>
  )
}
