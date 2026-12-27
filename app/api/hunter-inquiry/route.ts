import { NextResponse } from "next/server"
import { clean, fail, readBody, screenSubmission } from "@/lib/lead-delivery"
import { saveAndDeliverLead } from "@/lib/lead-storage"
import {
  HUNTER_LIMITS,
  HUNTER_PROGRAM,
  HUNTER_SOURCE,
  HUNTER_MOCK_EXAMS,
  buildHunterConfirmation,
  hunterAdminRows,
  hunterPayload,
  isHunterInquiryOpen,
  validateHunterInquiry,
  type HunterInquiryInput,
} from "@/lib/hunter-inquiry"

export const dynamic = "force-dynamic"

/**
 * Hunter enrollment inquiry (Phase 1 Final Intensive and/or Phase 2 mock examinations). Reuses the Production-proven
 * contact-lead pipeline (lead_submissions, form_type "contact", program "Hunter Final Intensive"), so no migration is
 * needed. Tuition is recomputed here from the selections; client-sent amounts are ignored. The $100 Phase 1 rate is
 * always provisional pending manual verification. No seat is reserved, no discount authorized, no payment taken.
 */
export async function POST(request: Request) {
  const now = new Date()
  if (!isHunterInquiryOpen(now)) {
    return fail(410, "Hunter enrollment inquiries have closed. Please call or text (347) 479-5020.")
  }

  const body = await readBody(request)
  if (!body) return fail(400, "Invalid request.")

  const blocked = screenSubmission(request, body, "hunter-inquiry")
  if (blocked) return blocked

  const input: HunterInquiryInput = {
    studentName: clean(body.studentName, HUNTER_LIMITS.name + 1),
    studentGrade: clean(body.studentGrade, 20),
    parentName: clean(body.parentName, HUNTER_LIMITS.name + 1),
    parentEmail: clean(body.parentEmail, HUNTER_LIMITS.email + 1),
    parentPhone: clean(body.parentPhone, HUNTER_LIMITS.phone),
    comments: clean(body.comments, HUNTER_LIMITS.comments + 1),
    acknowledged: body.acknowledged === true || body.acknowledged === "true" ? "true" : "",
    phase1: body.phase1 === true || body.phase1 === "true" ? "true" : "",
    mockExams: Array.isArray(body.mockExams)
      ? (body.mockExams as unknown[]).slice(0, HUNTER_MOCK_EXAMS.length + 1).map((d) => clean(d, 10))
      : [],
    phase1Status: clean(body.phase1Status, 20),
  }
  const errors = validateHunterInquiry(input, now)
  if (Object.keys(errors).length) {
    return NextResponse.json({ success: false, error: "Please check the highlighted fields.", errors }, { status: 400 })
  }

  const response = await saveAndDeliverLead({
    formType: "contact",
    submissionId: body.submissionId,
    record: {
      contactName: input.parentName,
      contactEmail: input.parentEmail,
      contactPhone: input.parentPhone,
      studentName: input.studentName,
      program: HUNTER_PROGRAM,
      payload: hunterPayload(input, now),
    },
    email: {
      scope: "hunter-inquiry",
      fromLocalPart: "consultations",
      heading: "New Hunter Enrollment Inquiry",
      subject: "New Hunter Enrollment Inquiry",
      replyTo: input.parentEmail,
      rows: hunterAdminRows(input, now),
      confirmation: buildHunterConfirmation(input, now),
    },
  })
  if (!response.ok) return response
  const result = await response.json()
  return NextResponse.json({ ...result, preview: process.env.VERCEL_ENV !== "production" })
}
