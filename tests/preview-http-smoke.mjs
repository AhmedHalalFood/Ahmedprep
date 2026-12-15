// Safe Preview HTTP smoke tests only. All POST bodies are intentionally invalid.
// NEVER send a valid enrollment payload: Preview database isolation is not yet confirmed.
import assert from "node:assert/strict"

const args = process.argv.slice(2)
const local = args.length === 1 && args[0] === "--local"
assert.ok(local || args.length === 0, "Usage: node tests/preview-http-smoke.mjs [--local]")

const base = local ? "http://127.0.0.1:3217" : process.env.PREVIEW_BASE_URL
assert.ok(base, "Set PREVIEW_BASE_URL")
const root = new URL(base)
if (!local) {
  assert.equal(root.protocol, "https:", "Preview must use HTTPS")
  assert.ok(root.hostname.endsWith(".vercel.app"), "Only a vercel.app Preview may be tested")
  assert.ok(/preview/i.test(root.hostname), "Never test production aliases")
}

async function request(path, init = {}) {
  const url = new URL(path, root)
  const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(20000), ...init })
  console.log(`${init.method || "GET"} ${url.pathname}: HTTP ${response.status}`)
  if (response.status >= 300 && response.status < 400) {
    throw new Error(`Unexpected redirect; Preview may be behind authentication (HTTP ${response.status})`)
  }
  if ([401,403].includes(response.status)) throw new Error("Preview requires access credentials")
  return response
}

for (const [path, expected] of [
  ["/", "2027"],
  ["/enroll-2027", "Request Enrollment"],
  ["/programs-2027", "2027"],
  ["/enroll-2027?cohort=winter-shsat-weekday", "SHSAT"],
]) {
  const res = await request(path)
  assert.equal(res.status, 200, `Preview page ${path} unavailable`)
  const html = await res.text()
  assert.ok(html.includes(expected), `Expected page content missing for ${path}`)
}

// Neither test can reach saveAndDeliverLead(), Neon, or Resend.
// Invalid JSON is rejected by readBody(); missing fields/selection fails before DB access.
const badJson = await request("/api/enrollment-2027", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: "{invalid",
})
assert.equal(badJson.status, 400, "Malformed request should be rejected")
assert.deepEqual(await badJson.json(), { success: false, error: "Invalid request." })

const invalidSelection = await request("/api/enrollment-2027", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ elapsedMs: 3000, website: "", program: "FAKE-PROGRAM", term: "winter", cohortId: "invalid" }),
})
assert.equal(invalidSelection.status, 400, "Incomplete/inconsistent enrollment should be rejected")
assert.deepEqual(await invalidSelection.json(), {
  success: false,
  error: "Please complete all required fields or choose an active class.",
})

console.log("PASS: Preview pages and non-mutating enrollment API checks")

const hunter = await request("/hunter")
assert.equal(hunter.status, 200)
const html = await hunter.text()
assert.match(html, /href="\/hunter\/diagnostic"/)
assert.doesNotMatch(html, /id="masterclass-title"|hunter_masterclass/)
const center = await request("/hunter/diagnostic")
assert.equal(center.status, 200)
const form = await center.text()
assert.match(form, /Request Free Hunter Diagnostic/)
assert.match(form, /name="consent"/)
for (const scheme of ["tel:", "mailto:", "sms:"]) assert.ok(form.includes('href="' + scheme))
assert.doesNotMatch(form, /Check my answers|Review your reasoning|href="\/hunter\/diagnostic\/assessment"/)
const assessment = await request("/hunter/diagnostic/assessment")
assert.equal(assessment.status, 404)
assert.doesNotMatch(await assessment.text(), /type="radio"|Check my answers|"choices":/)
console.log("PASS: Hunter request center open, assessment and Masterclass RSVP closed")
assert.match(form, /Back to Hunter Prep/)
assert.match(form, /Current sixth graders/)
assert.match(form, /Younger students/)
assert.match(form, /href="\/hunter\/diagnostic\/privacy"/)
const privacy = await request("/hunter/diagnostic/privacy")
assert.equal(privacy.status, 200)
const hunterNotice = await privacy.text()
assert.match(hunterNotice, /Hunter Diagnostic Request Privacy Policy/)
assert.match(hunterNotice, /12 months after the last meaningful contact/)
assert.match(hunterNotice, /first business day of each month/)
const policyLink = form.match(/<a [^>]*href="\/hunter\/diagnostic\/privacy"[^>]*>/)?.[0]
assert.ok(policyLink)
assert.match(policyLink, /target="_blank"/)
assert.match(policyLink, /rel="noopener noreferrer"/)
assert.doesNotMatch(form, /<label[^>]*>(?:(?!<\/label>)[\s\S])*href="\/hunter\/diagnostic\/privacy"/)
assert.match(form, /I have read the Privacy Policy and consent/)
assert.match(form, /parent or legal guardian/)

const general = await request("/privacy")
assert.equal(general.status, 200)
const notice = await general.text()
assert.match(notice, /AhmedPrep Privacy Policy/)
assert.match(notice, /href="\/hunter\/diagnostic\/privacy"/)
assert.match(form, /<footer[^>]*>[\s\S]*?href="\/privacy"/)
for (const path of ["/hunter", "/enroll-2027", "/contact", "/referral", "/free-diagnostic"]) {
  const page = await request(path)
  assert.equal(page.status, 200)
  const markup = await page.text()
  const forms = markup.match(/<form\b[^>]*>[\s\S]*?<\/form>/g) ?? []
  for (const entry of forms) {
    assert.match(entry, /method="post"/i, path)
    assert.match(entry, /href="\/privacy" target="_blank" rel="noopener noreferrer"/, path)
  }
}
