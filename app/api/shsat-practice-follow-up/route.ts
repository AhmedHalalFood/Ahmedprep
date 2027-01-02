import { NextResponse } from "next/server"
import { EMAIL_PATTERN, clean, fail, hasPhoneDigits, readBody, screenSubmission } from "@/lib/lead-delivery"
import { saveAndDeliverLead } from "@/lib/lead-storage"

function sectionScore(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 50
}

export async function POST(request: Request) {
  const body = await readBody(request)
  if (!body) return fail(400, "Invalid request.")

  const blocked = screenSubmission(request, body, "shsat-practice-follow-up")
  if (blocked) return blocked

  const studentName = clean(body.studentName, 120)
  const parentName = clean(body.parentName, 120)
  const parentEmail = clean(body.parentEmail, 200)
  const parentPhone = clean(body.parentPhone, 30)
  if (!studentName || !parentName || !EMAIL_PATTERN.test(parentEmail) || !hasPhoneDigits(parentPhone) || body.consent !== true) {
    return fail(400, "Enter the required contact information and confirm permission to follow up.")
  }

  let scores = ""
  if (body.shareScores === true) {
    if (!sectionScore(body.ela) || !sectionScore(body.math)) return fail(400, "Invalid practice scores.")
    scores = `ELA ${body.ela}/50 · Math ${body.math}/50`
  }

  // A protected preview validates the form without saving contact details or sending email.
  if (process.env.VERCEL_ENV !== "production") return NextResponse.json({ success: true, preview: true })

  return saveAndDeliverLead({
    formType: "contact",
    submissionId: body.submissionId,
    record: {
      contactName: parentName,
      contactEmail: parentEmail,
      contactPhone: parentPhone,
      studentName,
      program: "SHSAT",
      payload: {
        source: "shsat-practice-test-1",
        studentName, parentName, parentEmail, parentPhone,
        consent: "Email or phone follow-up about the student's SHSAT practice test",
        ...(scores ? { scores } : {}),
      },
    },
    email: {
      scope: "shsat-practice-follow-up",
      fromLocalPart: "consultations",
      heading: "SHSAT Practice Test 1 Parent Follow-Up",
      subject: "AhmedPrep | SHSAT Practice Test 1 Parent Follow-Up",
      replyTo: parentEmail,
      rows: [
        ["Student", studentName],
        ["Parent or guardian", parentName],
        ["Parent email", parentEmail],
        ["Parent phone", parentPhone],
        ["Practice scores", scores || "Parent chose not to share"],
        ["Contact permission", "Email or phone about the practice test"],
      ],
    },
  })
}
