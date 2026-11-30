import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"
import { ALL_COHORTS, sessionCalendar } from "@/lib/cohorts-2027"
import {
  SESSION_BLOCKS, SMART_METHOD, TOPICS, syllabusFor, mockSessionsFor, GRADECAM_NOTE, OFFICIAL_PRACTICE_TESTS, weekOf,
} from "@/lib/curriculum-2027"

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8")

test("session blocks follow the approved 75 / 75 / 30 three-hour structure", () => {
  assert.deepEqual(SESSION_BLOCKS.map((b) => b.minutes), [75, 75, 30])
})

test("SMART uses the owner's definition", () => {
  assert.deepEqual(SMART_METHOD.map((s) => `${s.letter} = ${s.name}`), [
    "S = Simplify", "M = Memorize meaningfully", "A = Apply", "R = Retrieve and review", "T = Test strategically",
  ])
})

test("every cohort syllabus covers its approved sessions and hours", () => {
  for (const c of ALL_COHORTS) {
    const s = syllabusFor(c)
    assert.equal(s.length, c.sessions, c.id)
    assert.deepEqual(s.map((x) => x.number), s.map((_, i) => i + 1), c.id)
  }
})

test("diagnostic first, mock exams by course length, reports after each, final report last", () => {
  for (const c of ALL_COHORTS) {
    const s = syllabusFor(c)
    assert.equal(s[0].format, "diagnostic", c.id)
    assert.deepEqual(s.filter((x) => x.format === "mock").map((x) => x.number), c.id === "fall-shsat-intensive" ? [5, 13, 21, 29] : [...mockSessionsFor(s.length)], c.id)
    for (const x of s.filter((x) => x.format !== "instruction")) assert.ok(x.assessments.some((a) => a.kind === "report"), `${c.id} ${x.number}`)
    assert.ok(s.at(-1).assessments.some((a) => a.kind === "final"), c.id)
    assert.ok(s.some((x) => x.assessments.some((a) => a.kind === "cumulative")), c.id)
  }
})

test("every calendar week has exactly one weekly quiz, or an explicit note when it has no lesson", () => {
  for (const c of ALL_COHORTS) {
    const weeks = new Map()
    for (const x of syllabusFor(c)) weeks.set(weekOf(x.iso), [...(weeks.get(weekOf(x.iso)) ?? []), x])
    for (const [week, list] of weeks) {
      const quizzes = list.flatMap((x) => x.assessments.filter((a) => a.kind === "quiz").map(() => x))
      const notes = list.flatMap((x) => x.assessments.filter((a) => a.kind === "quiz-note"))
      const hasLesson = list.some((x) => x.format === "instruction")
      assert.equal(quizzes.length + notes.length, 1, `${c.id} week of ${week}`)
      if (hasLesson) assert.equal(quizzes[0]?.format, "instruction", `${c.id} week of ${week}`)
    }
  }
})

test("topics progress foundations → advanced → mixed, and every topic is taught", () => {
  const order = { foundations: 0, advanced: 1, mixed: 2 }
  for (const c of ALL_COHORTS) {
    const lessons = syllabusFor(c).filter((x) => x.format === "instruction")
    const stages = lessons.map((x) => order[x.stage])
    assert.deepEqual(stages, [...stages].sort((a, b) => a - b), c.id)
    assert.equal(lessons.at(-1).stage, "mixed", c.id)
    for (const track of ["math", "verbal"]) {
      const taught = lessons.map((x) => x[track].title).join(" | ")
      for (const t of TOPICS[c.program][track]) assert.ok(taught.includes(t.title), `${c.id} ${track}: ${t.title}`)
      if (c.sessions >= 24) {
        const advanced = lessons.filter((x) => x.stage === "advanced").map((x) => x[track])
        assert.ok(advanced.length > 0 && advanced.every((t, i) => t.priority || i >= TOPICS[c.program][track].filter((p) => p.priority).length), c.id)
      }
    }
    for (const x of lessons) assert.equal(x.smart.map((a) => a.letter).join(""), "SMART", `${c.id} ${x.number}`)
  }
})

test("Digital SAT math sessions include Desmos instruction", () => {
  for (const c of ALL_COHORTS.filter((x) => x.program === "Digital SAT")) {
    for (const x of syllabusFor(c).filter((x) => x.math)) assert.ok(x.math.desmos, `${c.id} session ${x.number}`)
  }
})

test("unverified official tests are not claimed; exams are labeled original AhmedPrep tests", () => {
  for (const c of ALL_COHORTS) {
    const exams = syllabusFor(c).filter((x) => x.format !== "instruction").map((x) => x.assessments[0].label)
    for (const label of exams) {
      if (!OFFICIAL_PRACTICE_TESTS[c.program].verified) assert.match(label, /original AhmedPrep practice test/, c.id)
      assert.match(label, c.program === "SHSAT" ? /180 minutes/ : /2 × 32 min .* 2 × 35 min/, c.id)
    }
  }
})

test("proposed makeups stay unapproved and cohort meetings do not overlap", () => {
  const toMin = (t) => {
    const [, h, m = "0", ap] = t.match(/^(\d+)(?::(\d+))?\s*(AM|PM)?/)
    return ((+h % 12) + (ap === "PM" || (!ap && /PM/.test(t)) ? 12 : 0)) * 60 + +m
  }
  const range = (t) => {
    const [a, b] = t.split("–")
    const end = toMin(b)
    let start = toMin(a + (/(AM|PM)/.test(a) ? "" : b.match(/AM|PM/)[0]))
    return [start, end]
  }
  const all = []
  for (const c of ALL_COHORTS) {
    const s = syllabusFor(c)
    const makeups = s.filter((x) => x.kind === "makeup")
    assert.equal(makeups.length, c.makeups.length, c.id)
    for (const m of makeups) {
      assert.equal(m.approved, c.makeups.find((x) => x.iso === m.iso).approved, c.id)
      assert.ok(!c.closures.some((x) => x.iso === m.iso), `${c.id} makeup on a closure`)
    }
    for (const m of makeups) assert.equal(m.approved, false, `${c.id} ${m.iso} must stay proposed`)
    if (c.id === "summer-shsat-intensive") {
      assert.equal(s[0].iso, "2027-07-01", c.id)
      assert.equal(s.at(-1).iso, "2027-08-26", c.id)
      assert.ok(!sessionCalendar(c).some((x) => x.iso === "2027-07-05"), c.id)
    }
    const minutes = s.reduce((sum, x) => {
      const [start, end] = range(x.time)
      return sum + end - start - (c.breakMinutes ?? 0)
    }, 0)
    assert.equal(minutes, c.hours * 60, c.id)
    for (const x of s) all.push({ id: c.id, iso: x.iso, r: range(x.time) })
  }
  // Owner-authorized exception (PR #117 Ramadan decision): the in-person Winter SHSAT weekday class (proposed
  // Instructor A) and the live-online Winter Digital SAT weekday class (proposed Instructor B) are independently
  // staffed, so they may meet at the same time on these makeup dates. Cohort does not model instructor or room, so
  // only these exact cohort/date pairs are exempt; any other overlap, including founder-taught weekend classes, fails.
  // See docs/approved-2027-scheduling-reference.md.
  const AUTHORIZED_CONCURRENT = new Map([
    ["winter-dsat-weekday|winter-shsat-weekday", ["2027-03-15", "2027-03-16", "2027-03-18"]],
  ])
  const exempted = []
  for (const a of all) for (const b of all) {
    if (!(a.id < b.id && a.iso === b.iso)) continue
    if (a.r[1] <= b.r[0] || b.r[1] <= a.r[0]) continue
    const key = `${a.id}|${b.id}`
    if (AUTHORIZED_CONCURRENT.get(key)?.includes(a.iso)) {
      exempted.push(`${key}|${a.iso}`)
      continue
    }
    assert.fail(`${a.id} / ${b.id} overlap on ${a.iso}`)
  }
  const authorized = [...AUTHORIZED_CONCURRENT].flatMap(([key, dates]) => dates.map((iso) => `${key}|${iso}`))
  assert.deepEqual(exempted.sort(), authorized.sort(), "each authorized concurrent session must still exist; remove stale exceptions")
  for (const [key, dates] of AUTHORIZED_CONCURRENT) {
    const pair = key.split("|").map((id) => ALL_COHORTS.find((c) => c.id === id))
    for (const iso of dates) assert.ok(pair.some((c) => c.makeups.some((m) => m.iso === iso)), `${key} ${iso} exemption must be a makeup date`)
  }
  assert.match(read("app/curriculum-2027/[cohort]/page.tsx"), /Proposed makeup — not yet approved/)
  assert.match(read("app/curriculum-2027/[cohort]/page.tsx"), /Approved required final instructional session/)
})

test("Winter weekday Ramadan makeups keep 24 three-hour sessions and the March 25 Eid reserve inactive", () => {
  const expected = {
    "winter-shsat-weekday": { first: "2027-01-11", last: "2027-03-31", time: "5:30–8:30 PM", makeups: { "2027-03-16": "2027-01-18", "2027-03-18": "2027-02-15" } },
    "winter-dsat-weekday": { first: "2027-01-12", last: "2027-04-01", time: "6:30–9:30 PM", makeups: { "2027-03-15": "2027-03-09" } },
  }
  const day = (iso) => new Date(`${iso}T12:00:00Z`).getUTCDay()
  for (const [id, e] of Object.entries(expected)) {
    const c = ALL_COHORTS.find((x) => x.id === id)
    const isos = sessionCalendar(c).map((x) => x.iso)
    assert.equal(c.sessions, 24, id)
    assert.equal(c.hours, 72, id)
    assert.equal(isos.length, 24, id)
    assert.equal(new Set(isos).size, 24, `${id} has duplicate dates`)
    assert.ok(isos.every((iso) => day(iso) !== 5), `${id} has a Friday session`)
    assert.equal([...isos].sort()[0], e.first, id)
    assert.equal([...isos].sort().at(-1), e.last, id)
    assert.ok(c.closures.every((x) => !isos.includes(x.iso)), `${id} meets on a closure`)
    assert.deepEqual(Object.fromEntries(c.makeups.map((m) => [m.iso, m.replaces])), e.makeups, id)
    for (const m of c.makeups) {
      assert.ok(m.iso > m.replaces, `${id} makeup ${m.iso} must follow ${m.replaces}`)
      assert.equal(m.time, e.time, `${id} makeup ${m.iso} must be three hours at the regular time`)
      assert.equal(m.approved, false, id)
      assert.ok(![0, 5, 6].includes(day(m.iso)), `${id} makeup ${m.iso} must be Mon–Thu`)
    }
  }
  const shsat = sessionCalendar(ALL_COHORTS.find((x) => x.id === "winter-shsat-weekday")).map((x) => x.iso)
  assert.ok(shsat.includes("2027-03-10"), "March 10 stays scheduled until the Eid closure is confirmed")
  assert.ok(!shsat.includes("2027-03-25"), "March 25 is a conditional reserve, not an active session")
})

test("curriculum pages are drafts, not indexed, not in navigation or sitemap, and claim no GradeCam integration", () => {
  for (const f of ["app/curriculum-2027/page.tsx", "app/curriculum-2027/[cohort]/page.tsx", "app/curriculum-2027/progress-report/page.tsx"]) {
    const src = read(f)
    assert.match(src, /robots: \{ index: false, follow: false \}/, f)
    assert.match(src, /DraftNotice/, f)
  }
  assert.match(GRADECAM_NOTE, /no GradeCam integration/)
  assert.doesNotMatch(read("app/sitemap.ts"), /curriculum-2027/)
  const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]))
  const root = new URL("..", import.meta.url).pathname
  const outside = [...walk(join(root, "components")), ...walk(join(root, "app"))]
    .filter((f) => /\.(tsx?|mjs)$/.test(f) && !f.includes("/curriculum-2027") && !f.includes("/components/curriculum/"))
  for (const f of outside) assert.doesNotMatch(readFileSync(f, "utf8"), /curriculum-2027/, f)
})
