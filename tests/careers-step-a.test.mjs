// Run with: node --experimental-strip-types --import ./tests/alias-loader.mjs --test tests/*.test.mjs
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { APPLICATIONS_NOTICE, ASSIGNMENT_NOTE, CAREERS_SEASON, CAREER_OPENINGS } from "../lib/careers.ts"

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8")
const careerSources = () =>
  ["lib/careers.ts", "app/careers/page.tsx", "app/careers/[slug]/page.tsx", "components/careers/opening-card.tsx", "components/careers/applications-notice.tsx"]
    .map(read)
    .join("\n")

test("Careers uses the approved season description and applications notice", () => {
  assert.equal(CAREERS_SEASON, "Seasonal teaching opportunities, February–March 2027.")
  assert.equal(APPLICATIONS_NOTICE, "Online applications opening soon.")
})

test("Careers lists exactly the SHSAT and Digital SAT instructor roles as part-time", () => {
  assert.deepEqual(CAREER_OPENINGS.map((o) => o.slug), ["shsat-instructor", "digital-sat-instructor"])
  for (const opening of CAREER_OPENINGS) assert.equal(opening.employmentType, "Part-time")
})

test("Both openings are temporary substitute assignments with the required three-hour structure", () => {
  assert.equal(ASSIGNMENT_NOTE, "Both openings are temporary substitute teaching assignments for February–March 2027.")
  for (const opening of CAREER_OPENINGS) {
    assert.deepEqual(opening.classStructure.map((s) => s.minutes), [75, 75, 30])
    assert.equal(opening.classStructure.reduce((sum, s) => sum + s.minutes, 0), 180)
    assert.equal(opening.classStructure[0].subject, "Math")
    assert.equal(opening.classStructure[2].subject, "Guided practice")
  }
  const [shsat, dsat] = CAREER_OPENINGS
  assert.equal(shsat.classStructure[1].subject, "ELA")
  assert.equal(dsat.classStructure[1].subject, "Reading and Writing")
  assert.ok(shsat.qualifications.includes("Familiarity with the NYC SHSAT format"))
  assert.ok(dsat.qualifications.includes("Familiarity with College Board Bluebook, Desmos, and the adaptive Digital SAT structure"))
})

test("Careers hero uses the approved heading and supporting line", () => {
  const page = read("app/careers/page.tsx")
  assert.match(page, />\s*Join the AhmedPrep Teaching Team\s*<\/h1>/)
  assert.match(page, /Teach small classes\. Make a measurable difference\./)
})

test("Careers publishes no pay and no worker classification", () => {
  const src = careerSources()
  assert.doesNotMatch(src, /\$\s?\d|per hour|\/hr|hourly/i)
  assert.doesNotMatch(src, /\bemployee\b|contractor|W-2|1099/i)
})

test("Careers has no application form, upload, or email sending", () => {
  const src = careerSources()
  assert.doesNotMatch(src, /<form|type="file"|fetch\(|"use server"|createEmailClient|resend|mailto:/i)
})

test("Careers appears right after About in the main navigation and in the footer", () => {
  const nav = read("components/main-nav.tsx")
  assert.match(nav, /\{ label: "About", href: "\/about" \},\n  \{ label: "Careers", href: "\/careers" \},/)
  const footer = read("components/footer.tsx")
  assert.match(footer, /\{ href: "\/about", label: "About" \},\n  \{ href: "\/careers", label: "Careers" \},/)
})
