import type { Confirmation } from "@/lib/lead-delivery"
import { BUSINESS, SITE_URL } from "@/lib/business"
import { nyCalendarDate } from "@/lib/program-retirement"

/** Shared by the /hunter form (client) and /api/hunter-inquiry (server). Contains no server-only code. */
export const HUNTER_PROGRAM = "Hunter Final Intensive"
export const HUNTER_PROGRAM_NAME = "AhmedPrep Hunter College High School Final Intensive"
export const HUNTER_SOURCE = "hunter-final-intensive-dec-2026"
export const HUNTER_DATES = "December 26–31, 2026"
export const HUNTER_TIME = "10 AM–1 PM Eastern, daily"
export const HUNTER_FORMAT = "Live online instruction"
export const HUNTER_HOURS = "Six days, 18 instructional hours"
export const HUNTER_SUBJECTS = "Reading comprehension, no-calculator Mathematics and Writing"
export const HUNTER_TUITION = "$695"
export const HUNTER_STATUS = "Inquiry only. No seat reserved, no payment taken. Contact the family about registration and payment."
export const HUNTER_ACKNOWLEDGMENT = "I understand that submitting this inquiry does not reserve a seat or confirm enrollment."

/** Same cutoff as the homepage "Now Enrolling" badge: inquiries close at 12:00 AM Eastern on December 26, 2026. */
export const HUNTER_CLOSES_ON = "2026-12-26"
export const isHunterEnrollmentOpen = (now: Date = new Date()) => nyCalendarDate(now) < HUNTER_CLOSES_ON

export const HUNTER_GRADES = ["Grade 5", "Grade 6", "Grade 7", "Other"] as const

export type HunterInquiryInput = {
  studentName: string
  studentGrade: string
  parentName: string
  parentEmail: string
  parentPhone: string
  comments: string
  acknowledged: string
}
export type HunterInquiryErrors = Partial<Record<keyof HunterInquiryInput, string>>

export const HUNTER_LIMITS = { name: 120, email: 200, phone: 30, comments: 2000 } as const

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NAME = /\p{L}/u

export function validateHunterInquiry(input: HunterInquiryInput): HunterInquiryErrors {
  const errors: HunterInquiryErrors = {}
  if (!input.studentName.trim() || !NAME.test(input.studentName)) errors.studentName = "Enter the student's full name."
  else if (input.studentName.length > HUNTER_LIMITS.name) errors.studentName = "Name is too long."
  if (!(HUNTER_GRADES as readonly string[]).includes(input.studentGrade)) errors.studentGrade = "Select the student's current grade."
  if (!input.parentName.trim() || !NAME.test(input.parentName)) errors.parentName = "Enter the parent or guardian's full name."
  else if (input.parentName.length > HUNTER_LIMITS.name) errors.parentName = "Name is too long."
  if (!EMAIL.test(input.parentEmail.trim()) || input.parentEmail.length > HUNTER_LIMITS.email) errors.parentEmail = "Enter a valid email address."
  const digits = input.parentPhone.replace(/\D/g, "")
  if (digits.length < 10 || digits.length > 15 || /[^\d\s()+.\-]/.test(input.parentPhone)) errors.parentPhone = "Enter a valid phone number, including area code."
  if (input.comments.length > HUNTER_LIMITS.comments) errors.comments = "Please keep comments under 2,000 characters."
  if (input.acknowledged !== "true") errors.acknowledged = "Please confirm that an inquiry does not confirm enrollment."
  return errors
}

export function hunterAdminRows(input: HunterInquiryInput): [string, string][] {
  return [
    ["Program", HUNTER_PROGRAM_NAME],
    ["Student name", input.studentName],
    ["Current grade", input.studentGrade],
    ["Parent / guardian", input.parentName],
    ["Parent email", input.parentEmail],
    ["Parent phone", input.parentPhone],
    ["Questions or comments", input.comments || "None"],
    ["Acknowledgment", "Confirmed: an inquiry does not reserve a seat or confirm enrollment"],
    ["Dates", HUNTER_DATES],
    ["Schedule", HUNTER_TIME],
    ["Format", HUNTER_FORMAT],
    ["Instruction", HUNTER_HOURS],
    ["Subjects", HUNTER_SUBJECTS],
    ["Total tuition", HUNTER_TUITION],
    ["Status", HUNTER_STATUS],
  ]
}

/** Parent acknowledgment, using the approved institutional letterhead with Hunter-specific wording and footer. */
export function buildHunterConfirmation(input: Pick<HunterInquiryInput, "parentName" | "parentEmail" | "studentName">): Confirmation {
  return {
    to: input.parentEmail,
    subject: "AhmedPrep | Hunter Enrollment Inquiry Received",
    heading: "Hunter enrollment inquiry received",
    branding: "hunter",
    paragraphs: [
      `Dear ${input.parentName},`,
      `Thank you for your interest in the ${HUNTER_PROGRAM_NAME}. We have received your enrollment inquiry for ${input.studentName}.`,
      `Dates: ${HUNTER_DATES}\nSchedule: ${HUNTER_TIME}\nFormat: ${HUNTER_FORMAT}\nInstruction: ${HUNTER_HOURS}\nSubjects: ${HUNTER_SUBJECTS}\nTotal tuition: ${HUNTER_TUITION}`,
      "I will contact you personally regarding registration and payment. Please note that this inquiry does not reserve or confirm a seat, and no payment is due until we speak.",
      `Questions? Reply to this email or call or text ${BUSINESS.phoneDisplay}.`,
      `Warm regards,\nTariq Ahmed\nFounder & Instructor, AhmedPrep\n${BUSINESS.phoneDisplay}`,
    ],
    link: { label: "Visit AhmedPrep.com", href: SITE_URL, afterParagraph: 5 },
  }
}
