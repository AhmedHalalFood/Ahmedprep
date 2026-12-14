import { registerHooks } from "node:module"
import { existsSync } from "node:fs"
import { fileURLToPath, pathToFileURL } from "node:url"
import { setEmailTransportForTests } from "../lib/email-sender.ts"

// lib/db/index.ts imports "./schema" without an extension, which plain Node ESM cannot resolve.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith(".") && context.parentURL?.startsWith("file:") && !/\.[cm]?[jt]sx?$/.test(specifier)) {
      const base = fileURLToPath(new URL(specifier, context.parentURL))
      const file = [".ts", ".tsx", "/index.ts"].map((ext) => base + ext).find(existsSync)
      if (file) return next(pathToFileURL(file).href, context)
    }
    return next(specifier, context)
  },
})

import assert from "node:assert/strict"
import { randomUUID } from "node:crypto"
import { consent, received } from "../lib/hunter-request.ts"

// Standalone integration test. No remote connections or real mail.
const url = new URL(process.env.HUNTER_QA_URL)
assert.equal(url.protocol, "postgresql:")
assert.equal(url.host, "127.0.0.1:55432")
assert.equal(url.pathname, "/hunter_request_qa")
assert.ok(!url.search && !url.hash && url.password)
assert.ok(!Object.keys(process.env).some(key => key.startsWith("PG") || key.startsWith("DATABASE_URL")))
process.env.DATABASE_URL = url.href
process.env.RESEND_API_KEY = "fake"
process.env.RESEND_EMAIL_DOMAIN = "example.test"
process.env.VERCEL_ENV = "production" // inspect intended recipients only inside the fake
let failure = ""
const sends = []
setEmailTransportForTests(() => ({ send: async (payload, options) => {
  sends.push({ payload, options })
  if (failure && payload.subject.includes(failure)) return { data: null, error: { name: "test_failure" } }
  return { data: { id: "test" }, error: null }
} }))
const { POST } = await import("../app/api/hunter-diagnostic/route.ts")
const { pool } = await import("../lib/db/index.ts")
const body = {
  studentName: "Sample Student", parentName: "QA Parent", email: randomUUID() + "@example.test",
  grade: "Grade 6", phone: "2125550100", consent: true, elapsedMs: 4000,
  school: "QA School", experience: "None", comments: "<test>",
}
const submit = (extra = {}, ip = randomUUID()) => POST(new Request("http://localhost/api/hunter-diagnostic", {
  method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": ip },
  body: JSON.stringify({ ...body, ...extra }),
}))
try {
  for (const invalid of [{ consent: false }, { consent: "true" }, { email: "bad" }, { phone: "123" },
    { grade: "invalid" }, { studentName: "" }, { parentName: "" }, { comments: "x".repeat(1001) },
    { website: "spam" }, { elapsedMs: 1 }]) assert.equal((await submit(invalid)).status, 400)
  for (let i = 0; i < 6; i++) assert.equal((await submit({ consent: false }, "test")).status, i === 5 ? 429 : 400)
  assert.equal(sends.length, 0)
  const results = await Promise.all(Array.from({ length: 5 }, async () => (await submit()).json()))
  assert.ok(results.every(r => r.success))
  assert.equal(results.filter(r => r.duplicate).length, 4)
  assert.equal((await (await submit({ phone: "(212) 555-0100" })).json()).duplicate, true)
  assert.equal(sends.length, 2)
  assert.deepEqual(sends[0].payload.to, ["Tariq@ahmedprep.com"])
  assert.match(sends[0].payload.html, /&lt;test&gt;/)
  assert.deepEqual(sends[1].payload.to, [body.email])
  assert.ok(sends[1].payload.text.includes(received))
  assert.match(sends[1].payload.html, /ahmedprep-logo-256/)
  assert.doesNotMatch(sends[1].payload.html, /\/assessment|QA School/)
  const { rows } = await pool.query("SELECT * FROM lead_submissions WHERE contact_email=$1", [body.email])
  assert.equal(rows.length, 1)
  assert.ok(rows[0].submission_id && rows[0].created_at && rows[0].admin_notified_at)
  assert.equal(rows[0].payload.consent, consent)
  assert.equal(rows[0].payload.school, body.school)
  assert.equal(rows[0].form_type, "diagnostic")
  assert.equal(rows[0].program, "Hunter Diagnostic Request")
  failure = "New Hunter"
  const admin = { comments: "admin failure" }
  assert.equal((await (await submit(admin)).json()).notified, false)
  failure = ""
  assert.equal((await (await submit(admin)).json()).confirmation, "sent")
  assert.equal(sends[2].options.idempotencyKey, sends.at(-2).options.idempotencyKey)
  failure = "request received"
  const parent = { comments: "parent failure" }
  assert.equal((await (await submit(parent)).json()).confirmation, "failed")
  const before = sends.length
  assert.equal((await (await submit(parent)).json()).duplicate, true)
  assert.equal(sends.length, before)
  process.env.VERCEL_ENV = "preview"
  failure = ""
  await submit({ comments: "preview" })
  for (const { payload } of sends.slice(-2)) assert.deepEqual(payload.to, ["delivered@resend.dev"])
  console.log("PASS: validation, rate limit, storage, concurrency, email routing, retries and failures")
} finally {
  await pool.end()
}
