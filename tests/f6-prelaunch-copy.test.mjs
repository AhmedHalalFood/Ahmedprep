// Run with: node --experimental-strip-types --import ./tests/alias-loader.mjs --test tests/*.test.mjs
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { ENROLLMENT_2027 } from "../lib/enrollment-2027.ts"
import { getProgram } from "../lib/programs.ts"

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8")

test("Why Choose AhmedPrep: compact benefits grid with class size, founder, and About link", () => {
  const src = read("components/landing/why-families.tsx")
  assert.match(src, /MAX_CLASS_SIZE/)
  assert.match(src, /classes taught by Tariq Ahmed/)
  assert.match(src, /href="\/about"/)
  assert.doesNotMatch(src, /alternate between SHSAT and Digital SAT/)
  assert.doesNotMatch(src, /Free weekly learning/)
})

test("Home Free Resources preview: Sunday Zoom card links to the live schedule", () => {
  const src = read("components/landing/tools-resources.tsx")
  assert.match(src, /href: "\/free-sunday-classes"/)
  assert.match(src, /href="\/resources"/)
  assert.match(src, /Explore all free resources/)
  assert.doesNotMatch(src, /alternate between SHSAT and Digital SAT/)
})

test("Programs: SHSAT and Digital SAT show the approved 2027 hourly tuition", () => {
  const { regular, early, founding } = ENROLLMENT_2027.tuition
  for (const id of ["shsat", "digital_sat"]) {
    const p = getProgram(id)
    assert.ok(p.price.includes("$20 per scheduled instructional hour") && p.price.includes("2027"), id)
    assert.ok(!p.price.includes("January 2027"), `${id} price is not January-only`)
    for (const total of [regular.total, "$1,920", "$960"]) assert.ok(p.priceNote.includes(total), `${id} note ${total}`)
    for (const phrase of ["saves 10%", "saves 25%", "first 5 fully paid enrollments per cohort"]) {
      assert.ok(p.priceNote.includes(phrase), `${id} note ${phrase}`)
    }
    assert.ok(early.total && founding.total)
    for (const phrase of ["December 12, 2026 at 11:59 PM ET", "at least 30 calendar days before", "Winter has no separate early-payment tier"]) {
      assert.ok(p.priceNote.includes(phrase), `${id} note ${phrase}`)
    }
    for (const stale of ["November 28", "November 30", "December 19", "December 21", "December 22", "Discounts cannot be combined"]) {
      assert.ok(!p.priceNote.includes(stale), `${id} note has no stale "${stale}"`)
    }
    assert.ok(p.priceNote.includes("Only one discount applies"))
    assert.ok(p.priceNote.includes("Private tutoring is priced separately"))
  }
  assert.equal(regular.total, "$1,440")
  assert.equal(early.total, "$1,296")
  assert.equal(founding.total, "$1,080")
})

test("Programs: private tutoring keeps its contact-for-pricing behaviour", () => {
  assert.equal(getProgram("private_tutoring").price, null)
})

test("Home Programs & Pricing preview derives current tuition centrally and links to /programs-2027", () => {
  const src = read("components/landing/programs-preview.tsx")
  assert.match(src, /TERMS_2027/)
  assert.match(src, /priceFor\(/)
  assert.match(src, /winterFoundingOfferActive\(/)
  assert.match(src, /href="\/programs-2027"/)
  assert.match(src, /Compare programs & pricing/)
  assert.doesNotMatch(src, /\$1,440|\$1,296|\$1,080|\$1,920|\$1,728|\$960|\$864/)
})

test("Mobile CALL | TEXT | REQUEST ENROLLMENT bar is rendered on every page and never promises a reserved seat", () => {
  const layout = read("app/layout.tsx")
  assert.match(layout, /<MobileCtaBar showIntensive=\{showIntensive\} \/>/)
  const bar = read("components/mobile-cta-bar.tsx")
  for (const label of [">\n        Call\n", ">\n        Text\n", "Request Enrollment"]) assert.ok(bar.includes(label), label)
  assert.ok(!bar.includes("Reserve a Seat"), "inquiry-only action must not say Reserve a Seat")
})

test("public copy does not claim the founder teaches every class", () => {
  const files = ["app/about/page.tsx", "app/digital-sat-prep/page.tsx", "app/enroll-2027/page.tsx", "app/programs-2027/page.tsx",
    "app/resources/[slug]/page.tsx", "app/shsat-practice-tests/page.tsx", "app/shsat-prep/page.tsx",
    "components/landing/programs-preview.tsx", "components/landing/why-families.tsx", "components/landing/winter-2027-promo.tsx"]
  for (const f of files) {
    const src = read(f)
    assert.doesNotMatch(src, /personally taught by|Every (SHSAT |Winter SHSAT and Digital SAT )?class (is )?personally|I personally teach AhmedPrep|founder-taught/i, f)
    assert.doesNotMatch(src, /Instructors? (teach|teaches|teaching)\b/, `${f}: instructor assignments must be described as planned`)
  }
  assert.match(read("components/landing/winter-2027-promo.tsx"), /qualified AhmedPrep SHSAT and Digital SAT Instructors are planned to teach/)
  assert.match(read("components/landing/winter-2027-promo.tsx"), /personally teaches the Winter weekend SHSAT and Digital SAT cohorts/)
})
