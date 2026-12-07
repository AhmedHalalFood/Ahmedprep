import type { Confirmation } from "@/lib/lead-delivery"
import { ADDRESS_LINE_1, ADDRESS_LINE_2, BUSINESS, SITE_URL } from "@/lib/business"

type DiagnosticRecipient = {
  parentName: string
  parentEmail: string
  studentName: string
  program: string
  preferredDate: string
}

/** Acknowledges receipt only; the requested date is not a booked appointment. */
export function buildDiagnosticConfirmation(data: DiagnosticRecipient): Confirmation {
  const date = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(data.preferredDate + "T00:00:00Z"))
  return {
    to: data.parentEmail,
    subject: "We received your AhmedPrep free diagnostic request",
    heading: "Diagnostic request received",
    branding: "diagnostic",
    paragraphs: [
      `Dear ${data.parentName},`,
      "Thank you for your interest in AhmedPrep. We have received your child's request for a complimentary diagnostic assessment.",
      `Student: ${data.studentName}\nProgram: ${data.program}\nPreferred date: ${date}\nAssessment fee: Complimentary`,
      "I will contact you personally to confirm your appointment and discuss your child's academic needs. Your preferred date is a request, not a confirmed appointment.",
      `Our location: ${ADDRESS_LINE_1}, ${ADDRESS_LINE_2}\nQuestions? Reply to this email or call or text ${BUSINESS.phoneDisplay}.`,
      "I look forward to helping your child succeed.\n\nWarm regards,\nTariq Ahmed\nFounder & Instructor, AhmedPrep",
    ],
    link: { label: "Visit AhmedPrep.com", href: SITE_URL, afterParagraph: 5 },
  }
}
