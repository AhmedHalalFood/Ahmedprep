import { NextResponse } from "next/server"
import { clean, fail, readBody, screenSubmission } from "@/lib/lead-delivery"
import { saveAndDeliverLead } from "@/lib/lead-storage"
import {
  HUNTER_LIMITS,
  HUNTER_PROGRAM,
  HUNTER_SOURCE,
  buildHunterConfirmation,
  hunterAdminRows,
  isHunterEnrollmentOpen,
  validateHunterInquiry,
  type HunterInquiryInput,
} from "@/lib/hunter-inquiry"

export const dynamic = "force-dynamic"

/**
 * Hunter Final Intensive enrollment inquiry. Reuses the Production-proven contact-lead pipeline (lead_submissions,
 * form_type "contact", program "Hunter Final Intensive"), so no migration is needed. The inquiry is saved before any
 * email is attempted. No seat is reserved and no payment is taken.
 */
export async function POST(request: Request) {
  if (!isHunterEnrollmentOpen()) {
    return fail(410, "Hunter Final Intensive enrollment inquiries have closed. Please call or text (347) 479-5020.")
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
  }
  const errors = validateHunterInquiry(input)
  if (Object.keys(errors).length) {
    return NextResponse.json({ success: false, error: "Please check the highlighted fields.", errors }, { status: 400 })
  }

  return saveAndDeliverLead({
    formType: "contact",
    submissionId: body.submissionId,
    record: {
      contactName: input.parentName,
      contactEmail: input.parentEmail,
      contactPhone: input.parentPhone,
      studentName: input.studentName,
      program: HUNTER_PROGRAM,
      payload: { source: HUNTER_SOURCE, program: HUNTER_PROGRAM, ...input },
    },
    email: {
      scope: "hunter-inquiry",
      fromLocalPart: "consultations",
      heading: "New Hunter Final Intensive Enrollment Inquiry",
      subject: "New Hunter Final Intensive Enrollment Inquiry",
      replyTo: input.parentEmail,
      rows: hunterAdminRows(input),
      confirmation: buildHunterConfirmation(input),
    },
  })
}
