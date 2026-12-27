import test from "node:test"
import assert from "node:assert/strict"
import { consultationReceipt } from "../lib/consultation-receipt.ts"

test("consultation receipt distinguishes saved admin failure from parent confirmation failure", () => {
  assert.equal(consultationReceipt({ notified: false, confirmation: "failed" }), "notification_failed")
  assert.equal(consultationReceipt({ confirmation: "failed" }), "confirmation_pending")
  assert.equal(consultationReceipt({ confirmation: "sent" }), "confirmed")
})
test("duplicate or incomplete response never claims confirmation was sent without evidence", () => {
  assert.equal(consultationReceipt({}), "confirmation_pending")
  assert.equal(consultationReceipt({ notified: false, confirmation: "sent" }), "notification_failed")
  assert.equal(consultationReceipt({ confirmation: "not_requested" }), "confirmation_pending")
})
