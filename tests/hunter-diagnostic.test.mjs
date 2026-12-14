import { test } from "node:test"
import assert from "node:assert/strict"
import { diagnosticAccess } from "../app/hunter/diagnostic/access.ts"

test("Hunter diagnostic stays private until approved, including when review is enabled on production", () => {
  const original = process.env
  try {
    process.env = {}
    assert.equal(diagnosticAccess(), "hidden")
    process.env.HUNTER_DIAGNOSTIC_REVIEW = "true"
    assert.equal(diagnosticAccess(), "review")
    process.env.VERCEL_ENV = "preview"
    assert.equal(diagnosticAccess(), "hidden")
    process.env.VERCEL_ENV = "production"
    assert.equal(diagnosticAccess(), "hidden")
    process.env.HUNTER_DIAGNOSTIC_APPROVED = "true"
    assert.equal(diagnosticAccess(), "published")
  } finally {
    process.env = original
  }
})
