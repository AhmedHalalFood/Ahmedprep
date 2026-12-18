import { BUSINESS } from "@/lib/business"
import { consent, fields, grades, keys, optional, received } from "@/lib/hunter-request"
import { clean, EMAIL_PATTERN, fail, readBody, screenSubmission } from "@/lib/lead-delivery"
import { saveAndDeliverLead } from "@/lib/lead-storage"

const scope = "hunter-diagnostic"
const program = "Hunter Diagnostic Request"

// Preview may only write to the project's isolated Neon preview endpoint.
function isolatedDatabase() {
  try {
    const url = new URL(process.env.DATABASE_URL ?? "")
    if (url.searchParams.has("host") || url.searchParams.has("options")) return false
    if (!process.env.VERCEL && url.hostname === "127.0.0.1" && url.port === "55432" && url.pathname === "/hunter_request_qa") return true
    return /^ep-quiet-breeze-b8qi4eg2(-pooler)?\.[a-z0-9.-]+\.neon\.tech$/.test(url.hostname)
  } catch {
    return false
  }
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return fail(415, "Expected JSON.")
  if (Number(request.headers.get("content-length")) > 16000) return fail(413, "Request too large.")
  const body = await readBody(request)
  if (!body) return fail(400, "Invalid request.")
  const blocked = screenSubmission(request, body, scope)
  if (blocked) return blocked

  const payload: Record<string, string> = { source: scope, program }
  for (const key of keys) {
    const [label, limit] = fields[key]
    const value = clean(body[key], limit + 1)
    if ((!value && !optional.has(key)) || value.length > limit || (body[key] != null && typeof body[key] !== "string")) {
      return fail(400, `Please check the field “${label}”.`)
    }
    payload[key] = value
  }
  const { studentName, grade, parentName, phone } = payload
  const email = payload.email.toLowerCase()
  if (![studentName, parentName].every(name => /\p{L}/u.test(name) && !/[\r\n]/.test(name))) return fail(400, "Please check both names.")
  if (!grades.includes(grade)) return fail(400, "Select a current grade.")
  if (!EMAIL_PATTERN.test(email) || /[,;<>]/.test(email)) return fail(400, "Enter a valid email address.")
  if (!/^\+?[\d ().-]+$/.test(phone) || !/^\d{10,15}$/.test(phone.replace(/\D/g, ""))) return fail(400, "Enter a telephone number with 10 to 15 digits.")
  if (body.consent !== true) return fail(400, "Parent or guardian consent is required.")
  payload.consent = consent
  payload.email = email

  if (process.env.VERCEL_ENV !== "production" && !isolatedDatabase()) {
    return fail(503, "The preview database is unavailable. Your request was not submitted.")
  }

  // Stable across refreshes and network retries. A changed request gets a new record.
  return saveAndDeliverLead({
    formType: "diagnostic",
    submissionId: null,
    identity: JSON.stringify([scope, ...keys.map(key => key === "phone" ? phone.replace(/\D/g, "") : payload[key].toLowerCase().replace(/\s+/g, " "))]),
    record: { contactName: parentName, contactPhone: phone, contactEmail: email, studentName, program, payload },
    email: {
      scope, fromLocalPart: "diagnostics", replyTo: email,
      heading: "Free Hunter diagnostic request", subject: "AhmedPrep | New Hunter diagnostic request",
      rows: [...keys.map((key): [string, string] => [fields[key][0], payload[key] || "Not provided"]), ["Consent", consent]],
      confirmation: {
        to: email, branding: "hunter", subject: "AhmedPrep | Hunter diagnostic request received",
        heading: "Your Hunter diagnostic request",
        paragraphs: [received, "The assessment is complimentary. No payment is required. This request does not confirm enrollment.",
          `Call or text ${BUSINESS.phoneDisplay} or email ${BUSINESS.email}.`],
      },
    },
  })
}
