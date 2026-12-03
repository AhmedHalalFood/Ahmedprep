import assert from "node:assert/strict"
import test from "node:test"
import {
  DIGITAL_SAT_SECTIONS,
  digitalSATSecondsRemaining,
  getPublishedDigitalSATEditionList,
  isReadyEdition,
  scoreDigitalSATAttempt,
} from "../lib/digital-sat-weekly-quiz.ts"

const questions = Array.from({ length: 10 }, (_, index) => ({
  id: `fixture-${index}`,
  section: DIGITAL_SAT_SECTIONS[index < 5 ? 0 : 1],
  difficulty: "Hard",
  topic: "Test fixture",
  prompt: "Prompt marker",
  choices: ["A", "B", "C", "D"],
  correctIndex: 2,
  explanation: ["Explanation marker"],
  distractorAnalysis: { 0: "A analysis", 1: "B analysis", 3: "D analysis" },
  strategy: "Strategy marker",
}))

const edition = { date: "2026-12-02", reviewed: true, questions }

test("only complete, reviewed editions with unique questions and five per section qualify", () => {
  assert.equal(isReadyEdition(edition), true)
  const changedQuestion = (changes) => [ { ...questions[0], ...changes }, ...questions.slice(1) ]
  for (const draft of [
    { reviewed: false },
    { date: "2026-02-30" },
    { questions: questions.slice(1) },
    { questions: changedQuestion({ id: questions[1].id }) },
    { questions: changedQuestion({ section: "Math" }) },
    { questions: changedQuestion({ difficulty: "Medium" }) },
    { questions: changedQuestion({ choices: ["A", "B", "C", "C"] }) },
    { questions: changedQuestion({ correctIndex: 4 }) },
    { questions: changedQuestion({ explanation: [] }) },
    { questions: changedQuestion({ distractorAnalysis: {} }) },
  ]) assert.equal(isReadyEdition({ ...edition, ...draft }), false)
})

test("publishing uses New York midnight and returns unique dates newest first", () => {
  const older = { ...edition, date: "2026-11-25" }
  const later = { ...edition, date: "2026-12-09" }
  const before = new Date("2026-12-02T04:59:59Z")
  const midnight = new Date("2026-12-02T05:00:00Z")
  assert.deepEqual(getPublishedDigitalSATEditionList([older, later, edition], before), [older])
  assert.deepEqual(getPublishedDigitalSATEditionList([older, later, edition], midnight), [edition, older])
  assert.deepEqual(getPublishedDigitalSATEditionList([older, edition, edition], midnight), [older])
  assert.deepEqual(getPublishedDigitalSATEditionList([], midnight), [])
})

test("scoring waits for ten valid choices and uses the student's final selections", () => {
  const answers = Object.fromEntries(questions.map(({ id }, index) => [id, index < 6 ? 2 : 0]))
  assert.deepEqual(scoreDigitalSATAttempt(edition, {}), { answered: 0, score: null })
  assert.deepEqual(scoreDigitalSATAttempt(edition, { ...answers, "fixture-0": -1 }), { answered: 9, score: null })
  assert.deepEqual(scoreDigitalSATAttempt(edition, { ...answers, "fixture-9": 2 }), {
    answered: 10,
    score: { correct: 7, percentage: 70, sections: [
      { section: "Reading & Writing", correct: 5, total: 5 },
      { section: "Math", correct: 2, total: 5 },
    ] },
  })
})

test("timer rounds up and stops counting at zero", () => {
  assert.equal(digitalSATSecondsRemaining(1_080_000, 0), 1080)
  assert.equal(digitalSATSecondsRemaining(1_080_000, 1_079_999), 1)
  assert.equal(digitalSATSecondsRemaining(1_080_000, 1_090_000), 0)
})
