// Run with: node --experimental-strip-types --import ./tests/alias-loader.mjs --test tests/diagnostic-confirmation.test.mjs
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { buildDiagnosticConfirmation } from "../lib/diagnostic-confirmation.ts"
import { deliverLead } from "../lib/lead-delivery.ts"
import { setEmailTransportForTests, TEST_INBOX } from "../lib/email-sender.ts"

const sample = { parentName: "Sample Parent", parentEmail: "parent@example.com", studentName: "Sample Student", program: "SHSAT", preferredDate: "2026-12-13" }

test("diagnostic template acknowledges the requested date without confirming an appointment", () => {
  const result = buildDiagnosticConfirmation(sample)
  assert.equal(result.to, sample.parentEmail)
  assert.equal(result.branding, "diagnostic")
  const body = result.paragraphs.join("\n")
  assert.match(body, /December 13, 2026/)
  assert.match(body, /Sample Student/)
  assert.match(body, /SHSAT/)
  assert.match(body, /not a confirmed appointment/)
  assert.match(body, /Complimentary/)
  assert.match(buildDiagnosticConfirmation({...sample, program:"Digital SAT"}).paragraphs.join("\n"), /Digital SAT/)
  const route = readFileSync(new URL("../app/api/diagnostic/route.ts", import.meta.url), "utf8")
  assert.match(route, /confirmation: buildDiagnosticConfirmation\(data\)/)
})

test("diagnostic sends two separate messages, preserves Preview isolation, and alerts on confirmation rejection", async () => {
  const keys = ["VERCEL_ENV","RESEND_API_KEY","RESEND_EMAIL_DOMAIN"]
  const saved = Object.fromEntries(keys.map(k => [k, process.env[k]]))
  try {
    process.env.RESEND_API_KEY = "re_fake_test_key"
    process.env.RESEND_EMAIL_DOMAIN = "ahmedprep.com"
    for (const mode of ["production","preview","failure"]) {
      process.env.VERCEL_ENV = mode === "preview" ? "preview" : "production"
      const sends = []
      const events = []
      setEmailTransportForTests(() => ({ send: async (payload, options) => {
        sends.push({ payload, options })
        if (mode === "failure" && sends.length === 2) return { data: null, error: { name: "validation_error", message: "test rejection" } }
        return { data: { id: "fake_" + sends.length }, error: null }
      }}))
      const res = await deliverLead({
        scope:"diagnostic", fromLocalPart:"diagnostics", heading:"Diagnostic", subject:"Diagnostic", replyTo:sample.parentEmail,
        rows:[["Parent",sample.parentName]], confirmation:buildDiagnosticConfirmation({...sample,parentName:"<Sample>"}),
        persisted:{label:"test"}, onDelivery:async event => void events.push(event)
      })
      const body = await res.json()
      assert.equal(body.success,true)
      assert.equal(body.confirmation, mode === "failure" ? "failed" : "sent")
      assert.equal(sends.length,mode === "failure" ? 3 : 2)
      assert.deepEqual(sends[0].payload.to,[mode === "preview" ? TEST_INBOX : "Tariq@ahmedprep.com"])
      assert.deepEqual(sends[1].payload.to,[mode === "preview" ? TEST_INBOX : sample.parentEmail])
      assert.equal(sends[1].payload.replyTo,"Tariq@ahmedprep.com")
      assert.match(sends[1].payload.html,/ahmedprep-logo-256\.png/)
      assert.match(sends[1].payload.html,/#A6192E/)
      assert.match(sends[1].payload.html, /<table role="presentation"[^>]*>[\s\S]*?<img[^>]*width="64" height="64"[^>]*>[\s\S]*?<\/td><td valign="middle"[\s\S]*?font-size:28px[^>]*>AhmedPrep<\/p>[\s\S]*?font-size:13px[^>]*>World-Class Prep at an Affordable Price\.<\/p>[\s\S]*?<\/table>/)
      assert.match(sends[1].payload.html, /#0D2D4D/)
      assert.match(sends[1].payload.text, /not a confirmed appointment/)
      assert.match(sends[1].payload.html,/&lt;Sample&gt;/)
      assert.doesNotMatch(sends[1].payload.html,/<Sample>/)
      assert.ok(events.some(e=>e.stage==="confirmation" && e.status===body.confirmation))
      if(mode==="failure") assert.match(sends[2].payload.subject,/ACTION NEEDED/)
    }
  } finally {
    setEmailTransportForTests(null)
    for(const k of keys) { if(saved[k]===undefined) delete process.env[k]; else process.env[k]=saved[k] }
  }
})
