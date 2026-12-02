// Run with: node --experimental-strip-types --import ./tests/alias-loader.mjs --test tests/*.test.mjs
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import {
  APPLICATIONS_NOTICE,
  ASSIGNMENT_TYPE,
  CAREERS_FAQ,
  CAREERS_SEASON,
  CAREER_OPENINGS,
  HIRING_STEPS,
  MAKEUP_APPROVAL_NOTE,
  TEACHING_EXPERIENCE,
  makeupDatesFor,
  teachingWindowFor,
} from "../lib/careers.ts"
import { cohortSpan, findCohort, formatDate } from "../lib/cohorts-2027.ts"

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8")
const careerSources = () =>
  [
    "lib/careers.ts",
    "app/careers/page.tsx",
    "app/careers/[slug]/page.tsx",
    "components/careers/opening-card.tsx",
    "components/careers/applications-notice.tsx",
    "components/careers/careers-sections.tsx",
  ]
    .map(read)
    .join("\n")

test("Careers uses the approved season description and preserves the applications notice", () => {
  assert.equal(CAREERS_SEASON, "Seasonal teaching opportunities for Winter 2027.")
  assert.equal(APPLICATIONS_NOTICE, "Online applications opening soon.")
  assert.match(read("app/careers/page.tsx"), /<ApplicationsNotice \/>/)
  assert.match(read("app/careers/[slug]/page.tsx"), /<ApplicationsNotice \/>/)
})

test("Careers lists exactly the two part-time roles under their professional titles", () => {
  assert.deepEqual(CAREER_OPENINGS.map((o) => o.slug), ["shsat-instructor", "digital-sat-instructor"])
  assert.deepEqual(CAREER_OPENINGS.map((o) => o.title), ["Part-Time SHSAT Instructor", "Part-Time Digital SAT Instructor"])
  for (const opening of CAREER_OPENINGS) assert.equal(opening.employmentType, "Part-time")
  assert.doesNotMatch(careerSources(), /shortTitle/)
})

test("Public Careers copy uses seasonal wording, not substitute wording", () => {
  assert.equal(ASSIGNMENT_TYPE, "Seasonal")
  assert.doesNotMatch(careerSources(), /substitute/i)
})

test("Both roles keep the required three-hour structure", () => {
  for (const opening of CAREER_OPENINGS) {
    assert.deepEqual(opening.classStructure.map((s) => s.minutes), [75, 75, 30])
    assert.equal(opening.classStructure[0].subject, "Math")
    assert.equal(opening.classStructure[2].subject, "Guided practice")
  }
  const [shsat, dsat] = CAREER_OPENINGS
  assert.equal(shsat.classStructure[1].subject, "ELA")
  assert.equal(dsat.classStructure[1].subject, "Reading and Writing")
  assert.ok(shsat.qualifications.includes("Familiarity with the NYC SHSAT format"))
  assert.ok(dsat.qualifications.includes("Familiarity with College Board Bluebook, Desmos, and the adaptive Digital SAT structure"))
})

test("Teaching windows match the approved Winter 2027 weekday calendar", () => {
  const [shsat, dsat] = CAREER_OPENINGS
  assert.equal(shsat.teachingWindow, "February–March 31, 2027")
  assert.equal(dsat.teachingWindow, "February–April 1, 2027")
  assert.equal(findCohort(shsat.cohortId).regularEndIso, "2027-03-31")
  assert.equal(findCohort(dsat.cohortId).regularEndIso, "2027-04-01")
  for (const opening of CAREER_OPENINGS) {
    const cohort = findCohort(opening.cohortId)
    assert.equal(opening.teachingWindow, `February–${formatDate(cohortSpan(cohort).endIso)}`, `${opening.slug} window ends on the cohort's last session`)
    assert.equal(opening.teachingWindow, teachingWindowFor(opening.cohortId))
    assert.equal(cohort.term, "winter")
    assert.equal(cohort.label, "Weekday")
    assert.ok(opening.schedule.endsWith(cohort.time), `${opening.slug} schedule matches the cohort time`)
  }
})

test("Provisional makeup dates come from the calendar and are labeled subject to approval", () => {
  const [shsat, dsat] = CAREER_OPENINGS
  assert.deepEqual(makeupDatesFor(shsat).map((m) => m.label), ["Tuesday, March 16, 2027", "Thursday, March 18, 2027"])
  assert.deepEqual(makeupDatesFor(dsat).map((m) => m.label), ["Monday, March 15, 2027"])
  for (const opening of CAREER_OPENINGS) for (const m of makeupDatesFor(opening)) assert.equal(m.approved, false)
  assert.equal(MAKEUP_APPROVAL_NOTE, "Subject to approval")
  assert.match(read("components/careers/careers-sections.tsx"), /Provisional makeup dates/)
})

test("Role pages state the teaching dates once, without the repeated season sentence", () => {
  const rolePage = read("app/careers/[slug]/page.tsx")
  assert.doesNotMatch(rolePage, /ASSIGNMENT_NOTE|"Season"|\{CAREERS_SEASON\} \{/)
  assert.doesNotMatch(careerSources(), /February–March 2027/)
})

test("Careers explains the teaching experience, hiring process, and common questions", () => {
  assert.ok(TEACHING_EXPERIENCE.length >= 3)
  assert.deepEqual(HIRING_STEPS.map((s) => s.title), ["Apply online", "Introductory conversation", "Sample lesson", "Onboarding"])
  assert.ok(CAREERS_FAQ.length >= 4)
  const page = read("app/careers/page.tsx")
  for (const id of ["teaching-experience", "hiring-process", "careers-faq"]) assert.match(page, new RegExp(`id="${id}"`))
})

test("Careers hero uses the approved heading and supporting line", () => {
  const page = read("app/careers/page.tsx")
  assert.match(page, />\s*Join the AhmedPrep Teaching Team\s*<\/h1>/)
  assert.match(page, /Teach small classes\. Make a measurable difference\./)
})

test("Careers publishes no pay, benefits, or worker classification", () => {
  const src = careerSources()
  assert.doesNotMatch(src, /\$\s?\d|per hour|\/hr|hourly|salary|stipend|compensation|pay range|per session|session rate|\bwages?\b/i)
  assert.ok(!CAREERS_FAQ.some((item) => /compensation|pay|salary|rate/i.test(`${item.q} ${item.a}`)))
  assert.doesNotMatch(src, /\bemployee\b|contractor|W-2|1099|benefits|insurance|paid time off/i)
})

test("Careers has no application form, upload, or email sending", () => {
  const src = careerSources()
  assert.doesNotMatch(src, /<form|type="file"|fetch\(|"use server"|createEmailClient|resend|mailto:/i)
})

test("Careers notice accent uses a scoped gold rule that outranks the global border color", () => {
  assert.match(read("components/careers/applications-notice.tsx"), /careers-notice border-l-4/)
  assert.match(read("app/globals.css"), /\.careers-notice \{\n  border-left-color: var\(--gold\);\n\}/)
})

test("The sticky enrollment shortcut is hidden on Careers pages while Call and Text remain", () => {
  const bar = read("components/mobile-cta-bar.tsx")
  assert.match(bar, /const onCareersPage = pathname === "\/careers" \|\| Boolean\(pathname\?\.startsWith\("\/careers\/"\)\)/)
  assert.match(bar, /const showEnrollmentShortcut = !onCareersPage && /)
})

test("Careers appears right after About in the main navigation and in the footer", () => {
  const nav = read("components/main-nav.tsx")
  assert.match(nav, /\{ label: "About", href: "\/about" \},\n  \{ label: "Careers", href: "\/careers" \},/)
  const footer = read("components/footer.tsx")
  assert.match(footer, /\{ href: "\/about", label: "About" \},\n  \{ href: "\/careers", label: "Careers" \},/)
})
