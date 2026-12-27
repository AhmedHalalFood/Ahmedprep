// Spawned by hunter-inquiry.test.mjs with --conditions=react-server and an unreachable DATABASE_URL.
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

const sends = []
setEmailTransportForTests(() => ({ send: async (payload) => { sends.push(payload); return { data: { id: "fake" }, error: null } } }))

const { POST } = await import("../app/api/hunter-inquiry/route.ts")
const { leadIdempotencyKey } = await import("../lib/lead-storage.ts")

const body = {
  studentName: "Sample Student", studentGrade: "Grade 6", parentName: "Sample Parent", parentEmail: "parent@example.com",
  parentPhone: "3475550100", comments: "", acknowledged: true, elapsedMs: 9000, website: "",
  phase1: true, mockExams: [], phase1Status: "",
  submissionId: "3f1c2b8e-1d2a-4c3b-9a8f-0e1d2c3b4a5f",
}
// Freeze the request clock so this regression test also runs after enrollment closes.
const RealDate = Date
const fixed = "2026-12-26T20:00:00Z"
globalThis.Date = class extends RealDate {
  constructor(...args) { super(...(args.length ? args : [fixed])) }
  static now() { return RealDate.parse(fixed) }
}
const response = await POST(new Request("https://ahmedprep.com/api/hunter-inquiry", {
  method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": "10.9.9.9" }, body: JSON.stringify(body),
}))
const json = await response.json()

const payload = { source: "hunter", studentName: "Sample Student" }
const a = leadIdempotencyKey("contact", body.submissionId, payload)
const b = leadIdempotencyKey("contact", body.submissionId.toUpperCase(), { ...payload })
const c = leadIdempotencyKey("contact", "9a8b7c6d-1d2a-4c3b-9a8f-0e1d2c3b4a5f", payload)

console.log(JSON.stringify({
  status: response.status,
  success: json.success,
  parentEmails: sends.filter((s) => s.subject === "AhmedPrep | Hunter Enrollment Inquiry Received").length,
  alerts: sends.filter((s) => /could not be saved/.test(s.subject)).length,
  sameKeyForRetry: a === b,
  differentKeyForNewForm: a !== c,
}))
process.exit(0)
