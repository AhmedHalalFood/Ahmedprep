import assert from "node:assert/strict"
import test from "node:test"
import { createHash } from "node:crypto"
import { readFileSync, readdirSync } from "node:fs"
import { academyTechniques, getAcademyLevels } from "../lib/sat-desmos-curriculum.ts"
import { desmosMasteryAssessment, desmosSpeedDrills } from "../lib/sat-desmos-assessments.ts"
import { academyNotation, calculatorClipboardExpression } from "../lib/sat-desmos-notation.ts"
import { isReadyEdition, scoreDigitalSATAttempt } from "../lib/digital-sat-weekly-quiz.ts"

test("academy contains 32 numbered techniques, 64 practices, and each foundation lesson exactly once", () => {
  assert.deepEqual(getAcademyLevels().map(({ lessons }) => lessons.length), [5, 6, 8, 5, 5, 3])
  assert.deepEqual(getAcademyLevels().flatMap(({ lessons }) => lessons.map(({ number }) => number)),
    Array.from({ length: 32 }, (_, i) => i + 1))
  assert.equal(new Set(academyTechniques.map(([title]) => title)).size, 32)
  assert.deepEqual(academyTechniques.flatMap((lesson) => lesson[13] === undefined ? [] : [lesson[13]]).sort(), [0,1,2,3,4,5,6,7,8])
  const prompts = academyTechniques.flatMap((lesson) => [lesson[11][0], lesson[12][0]])
  assert.equal(new Set(prompts).size, 64)
  assert.ok(academyTechniques.every((lesson) => lesson.slice(0, 11).every((field) => field.length) &&
    [lesson[11], lesson[12]].every(([prompt, solution]) => prompt.length && solution.length)))
})

test("review assessment and drills use the shared grader and cannot enter the weekly publication gate", () => {
  const cases = [
    [desmosMasteryAssessment, ["8","7","9","3","9","-1.5","5","5","3","3","5","47","38","2","1.5","9","0.5","10","4","12"]],
    [desmosSpeedDrills, ["5","5","-4","3","20","9"]],
  ]
  for (const [activity, key] of cases) {
    assert.equal(isReadyEdition(activity), false)
    assert.equal(activity.questions.length, key.length)
    const answers = Object.fromEntries(activity.questions.map(({ id }, i) => [id, key[i]]))
    assert.equal(scoreDigitalSATAttempt(activity, answers).score.correct, key.length)
  }
})

test("draft notation structures fractions, powers and radicals semantically", () => {
  assert.equal(academyNotation("$17/28$")[1].math.tag, "mfrac")
  assert.equal(academyNotation("$x^2$")[1].math.children[0].tag, "msup")
  assert.equal(academyNotation("$√(x+6)$")[1].math.children[0].tag, "msqrt")
})

test("clipboard expressions use the testing calculator's LaTeX syntax", () => {
  assert.equal(calculatorClipboardExpression("y_1~ab^(x_1)"), String.raw`y_{1}\sim ab^{x_{1}}`)
  assert.equal(calculatorClipboardExpression("y=sqrt(x+6)"), String.raw`y=\sqrt{x+6}`)
  assert.equal(calculatorClipboardExpression("14sin(30)"), String.raw`14\sin(30)`)
  assert.equal(calculatorClipboardExpression("f(x)={0<=x<=3:8,x>3:2x+2}"), String.raw`f(x)=\left\{0\le x\le 3:8,x>3:2x+2\right\}`)
})

test("classifies difficulty by technique", async () => {
  const lessons = getAcademyLevels().flatMap(({ lessons }) => lessons)
  assert.ok(lessons.every(({ difficulty }) => ["Foundation", "Intermediate", "Advanced"].includes(difficulty)))
  assert.equal(lessons[22].difficulty, "Advanced")
  assert.equal(lessons[27].difficulty, "Foundation")
})

test("student download assets match Mr. Ahmed’s approved publication record", async () => {
  const { desmosPublicationApproval, getPublishedDesmosStudentPublications } = await import("../lib/sat-desmos-publications.ts")
  assert.deepEqual(desmosPublicationApproval, {
    reviewer: "Mr. Ahmed",
    reviewedRevision: "89343c1c99d61584a8dd953ee54d54f830868a67",
    approvedOn: "2026-12-03",
  })
  const directory = new URL("../public/resources/desmos/", import.meta.url)
  const published = getPublishedDesmosStudentPublications()
  assert.deepEqual(published.map(({ filename, pages }) => [filename, pages]), [
    ["desmos-mastery-handbook.pdf", 19],
    ["desmos-mastery-student-workbook.pdf", 15],
  ])
  assert.deepEqual(readdirSync(directory).sort(), published.map(({ filename }) => filename).sort())
  for (const { filename, sha256 } of published) {
    const bytes = readFileSync(new URL(filename, directory))
    assert.equal(bytes.subarray(0, 5).toString("ascii"), "%PDF-")
    assert.equal(createHash("sha256").update(bytes).digest("hex"), sha256)
  }
})
