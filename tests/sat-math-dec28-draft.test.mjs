import assert from "node:assert/strict"
import test from "node:test"
import { readFileSync } from "node:fs"
import { december28Edition as edition } from "../lib/sat-math-edition-2026-12-28.ts"
import { getPublishedDigitalSATEditionList, isReadyEdition, isDigitalSATAnswerCorrect, scoreDigitalSATAttempt, SAT_MATH_DOMAINS } from "../lib/digital-sat-weekly-quiz.ts"

// Test-only approval: does not alter the draft or the live registry.
const approvedFixture = { ...edition, approval: { reviewer: "Test fixture only" } }
const key = ["11", 2, 1, 0, "128", 2, 1, "67/2", 2, "45"]
const answers = Object.fromEntries(edition.questions.map((q, i) => [q.id, key[i]]))

test("December 28 draft has 10 unique items, four domains, and both formats", () => {
  assert.equal(edition.questions.length, 10)
  assert.equal(new Set(edition.questions.map(q => q.id)).size, 10)
  assert.deepEqual(SAT_MATH_DOMAINS.map(d => edition.questions.filter(q => q.domain === d).length), [3, 3, 2, 2])
  assert.equal(edition.questions.filter(q => q.format === "response").length, 4)
  assert.equal(edition.questions.filter(q => q.format !== "response").length, 6)
  assert.equal(isReadyEdition(approvedFixture), true)
})

test("December 28 answer key grades 10/10 with full domain feedback", () => {
  const result = scoreDigitalSATAttempt(edition, answers)
  assert.equal(result.answered, 10)
  assert.equal(result.score.correct, 10)
  assert.equal(result.score.percentage, 100)
  assert.deepEqual(result.score.sections.map(s => [s.correct, s.total]), [[3, 3], [3, 3], [2, 2], [2, 2]])
})

test("December 28 grade accepts equivalent responses, rejects wrong choices and incomplete attempts", () => {
  const q = edition.questions[7]
  for (const input of ["33.5", "67/2", "134/4", "33.50"]) assert.equal(isDigitalSATAnswerCorrect(q, input), true)
  for (const input of ["33.51", "1/0", "33+0.5", "NaN", ""]) assert.equal(isDigitalSATAnswerCorrect(q, input), false)
  for (const question of edition.questions.filter(q => q.format !== "response")) {
    for (let i = 0; i < 4; i++) assert.equal(isDigitalSATAnswerCorrect(question, i), i === question.correctIndex)
  }
  assert.deepEqual(scoreDigitalSATAttempt(edition, { ...answers, [q.id]: "" }), { answered: 9, score: null })
  assert.equal(scoreDigitalSATAttempt(edition, { ...answers, [q.id]: "34" }).score.correct, 9)
})

test("December 28 draft is unapproved, absent from public registry and time-gated", () => {
  assert.equal(edition.approval, null)
  assert.equal(isReadyEdition(edition), false)
  assert.deepEqual(getPublishedDigitalSATEditionList([edition], new Date("2026-12-29T00:00:00Z")), [])
  const registry = readFileSync(new URL("../lib/sat-math-editions.ts", import.meta.url), "utf8")
  assert.doesNotMatch(registry, /december28Edition|sat-math-edition-2026-12-28/)
  assert.deepEqual(getPublishedDigitalSATEditionList([approvedFixture], new Date("2026-12-28T04:59:59.999Z")), [])
  assert.deepEqual(getPublishedDigitalSATEditionList([approvedFixture], new Date("2026-12-28T05:00:00.000Z")), [approvedFixture])
})

test("December 28 independently recomputed answer values match the authored key", () => {
  const values = [
    Math.ceil((45 - 21 + 18) / (11 - 7)),
    3 * (29 - 5),
    (48 + 2) / 10,
    2 * (4 + 2) * (4 - 10),
    10 ** 2 - 2 * (-14),
    288 / 1.5 ** 2 + 288 * 1.5 ** 2,
    (0.5 * 18 / 30) / (0.5 * 18 / 30 + 0.5 * 12 / 40),
    (18 * 42 + 12 * 57 - 28 * 48.5 - 15) / 2,
    3 * 169 / (1 + 9 / 4),
    3 * 180 / (18 - 6),
  ]
  const number = value => {
    const [a, b = "1"] = value.replace("−", "-").split("/")
    return Number(a) / Number(b)
  }
  edition.questions.forEach((q, i) => {
    const actual = number(q.format === "response" ? q.accepted[0] : q.choices[q.correctIndex])
    assert.ok(Math.abs(actual - values[i]) < 1e-10, q.id)
  })
})
