import assert from "node:assert/strict"
import test from "node:test"
import { getPublishedDigitalSATEditionList, isReadyEdition, scoreDigitalSATAttempt, SAT_MATH_DOMAINS } from "../lib/digital-sat-weekly-quiz.ts"
import { satMathEditions } from "../lib/sat-math-editions.ts"
import { desmosLessons, SAT_DESMOS_URL } from "../lib/sat-math-desmos-lessons.ts"

const questions = Array.from({ length: 10 }, (_, index) => ({
  id: `fixture-${index}`, section: "Math", difficulty: "Hard",
  domain: SAT_MATH_DOMAINS[index % 4], topic: "Fixture",
  prompt: "Fixture prompt", explanation: ["Fixture solution"], strategy: "Fixture strategy",
  trap: "Fixture trap", mnemonic: "Fixture cue", desmos: { input: ["1+1"], result: "2" },
  ...(index % 2 === 0 ? { format: "response", accepted: ["-3/4"], answer: "-3/4" } : {
    choices: ["1", "2", "3", "4"], correctIndex: 1, distractorAnalysis: { 0: "A", 2: "C", 3: "D" },
  }),
}))
const draft = { kind: "math", date: "2026-12-07", approval: null, questions }
const approved = { ...draft, approval: { reviewer: "Fixture reviewer" } }

test("the public registry contains only release-ready editions, with unique dates", () => {
  assert.ok(satMathEditions.every(isReadyEdition))
  assert.equal(new Set(satMathEditions.map(({ date }) => date)).size, satMathEditions.length)
})

test("Math releases require a named approval, a real Monday, all domains, and both formats", () => {
  assert.equal(isReadyEdition(approved), true)
  for (const edition of [
    draft,
    { ...approved, approval: { reviewer: " " } },
    { ...approved, date: "2026-12-08" },
    { ...approved, date: "2026-02-30" },
    { ...approved, questions: approved.questions.map((q) => ({ ...q, domain: "Algebra" })) },
    { ...approved, questions: approved.questions.map((q) => ({ ...q, id: "duplicate" })) },
    { ...approved, questions: approved.questions.map((q) => ({
      ...approved.questions[1], id: q.id, domain: q.domain,
    })) },
  ]) assert.equal(isReadyEdition(edition), false)
})

test("winter and summer releases open at New York midnight, with duplicate dates suppressed per edition kind", () => {
  const summer = { ...approved, date: "2026-08-03" }
  const mixed = {
    date: approved.date, reviewed: true,
    questions: Array.from({ length: 10 }, (_, index) => ({
      ...approved.questions[1], id: `mixed-${index}`, section: index < 5 ? "Math" : "Reading & Writing",
    })),
  }
  assert.deepEqual(getPublishedDigitalSATEditionList([summer], new Date("2026-08-03T03:59:59Z")), [])
  assert.deepEqual(getPublishedDigitalSATEditionList([summer], new Date("2026-08-03T04:00:00Z")), [summer])
  assert.deepEqual(getPublishedDigitalSATEditionList([approved, summer], new Date("2026-12-07T04:59:59Z")), [summer])
  const release = new Date("2026-12-07T05:00:00Z")
  assert.deepEqual(getPublishedDigitalSATEditionList([summer, approved, mixed], release), [approved, mixed, summer])
  assert.deepEqual(getPublishedDigitalSATEditionList([approved, draft, mixed], release), [mixed])
  assert.deepEqual(getPublishedDigitalSATEditionList([draft], new Date("2030-01-01")), [])
})

test("grading accepts exact equivalent fractions and decimals and rejects invalid input", () => {
  const answers = Object.fromEntries(questions.map((q, i) => [q.id, i % 2 ? 1 : i % 4 ? "−.75" : "-6/8"]))
  const full = scoreDigitalSATAttempt(approved, answers)
  assert.equal(full.score.correct, 10)
  assert.deepEqual(full.score.sections.map(({ correct, total }) => [correct, total]), [[3, 3], [3, 3], [2, 2], [2, 2]])
  const first = questions[0].id
  for (const invalid of ["", "1/0", "1e1", "2+6", "Infinity", 8]) {
    assert.deepEqual(scoreDigitalSATAttempt(approved, { ...answers, [first]: invalid }), { answered: 9, score: null })
  }
  assert.equal(scoreDigitalSATAttempt(approved, { ...answers, [first]: "-.75000001" }).score.correct, 9)
})

test("the nine Desmos lessons include the supported testing calculator and complete worked examples", () => {
  assert.equal(SAT_DESMOS_URL, "https://www.desmos.com/testing/collegeboard/graphing")
  assert.equal(desmosLessons.length, 9)
  assert.ok(desmosLessons.every(({ example, input, output, mistake, shortcut }) =>
    example && input.length && input.every(Boolean) && output && mistake && shortcut))
})

test("the approved December 7 edition opens at midnight Eastern and grades the reviewed answer key", () => {
  const edition = satMathEditions.find(({ date }) => date === "2026-12-07")
  assert.ok(edition)
  assert.equal(isReadyEdition(edition), true)
  assert.equal(getPublishedDigitalSATEditionList([edition], new Date("2026-12-07T04:59:59.999Z")).length, 0)
  assert.deepEqual(getPublishedDigitalSATEditionList([edition], new Date("2026-12-07T05:00:00.000Z")), [edition])
  const key = ["12", 2, 2, 2, "480", "-3", 1, "1596/5015", 1, 2]
  const answers = Object.fromEntries(edition.questions.map((question, index) => [question.id, key[index]]))
  assert.equal(scoreDigitalSATAttempt(edition, answers).score.correct, 10)
})
