import Link from "next/link"
import { ADDRESS_FULL, BUSINESS } from "@/lib/business"

export const metadata = { title: "Hunter Diagnostic Request Privacy Policy" }

export default function RequestPrivacy() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-10 leading-7 text-navy">
      <Link href="/hunter/diagnostic" className="font-bold text-[#A6192E] underline">Back to the diagnostic request form</Link>
      <h1 className="border-b-4 border-gold pb-4 text-3xl font-bold">Hunter Diagnostic Request Privacy Policy</h1>
      <p>This notice covers requests for AhmedPrep’s complimentary Hunter assessment. No payment is required. A request does not enroll a student, reserve a seat, guarantee admission or grant access to assessment materials.</p>

      <h2 className="text-xl font-bold">Parents and guardians</h2>
      <p>Only a parent or legal guardian should submit this form. Students, please ask an adult responsible for you to complete it. If you believe a child submitted information directly, please contact us so we can review it, stop unnecessary processing and obtain any required consent or remove the information as appropriate.</p>

      <h2 className="text-xl font-bold">What we collect and why</h2>
      <p>We ask for the student’s name and grade and the parent’s or guardian’s name, email and telephone number. School, preparation history and comments are optional. Please leave out medical information, identification numbers, passwords and payment details.</p>
      <p>We store the request, consent, submission time, request ID and delivery status. We use them to confirm receipt, arrange assessment instructions, respond to questions, prevent duplicates and manage follow-up. We use technical information such as IP addresses to limit abuse.</p>

      <h2 className="text-xl font-bold">Who processes this information</h2>
      <p>Vercel hosts the site. Neon stores requests. Resend processes the notification containing the inquiry and the confirmation to the parent or guardian. Zoho handles business email. We may also communicate by phone or text. We may share information as required by law.</p>
      <p>Google Analytics and Vercel Analytics may process page visits, interactions, device and browser information. Please do not put personal details in links or web addresses.</p>

      <h2 className="text-xl font-bold">How long we keep inquiries</h2>
      <p>We keep ordinary inactive Hunter diagnostic inquiries for up to <strong>12 months after the last meaningful contact</strong> so we can respond to families and follow up on assessment arrangements. We may delete or irreversibly anonymize information sooner when it is no longer needed.</p>
      <p>Meaningful contact means the original request, a substantive family reply, a consultation or another relevant educational exchange. Automated acknowledgments, email opens, unanswered outreach, duplicate attempts, internal notes and routine system updates do not restart the clock.</p>
      <p>On the first business day of each month, we review upcoming deadlines. By the deadline we delete or irreversibly anonymize identifiable inquiry information we control, including related business correspondence. We keep only information still needed for an active educational relationship or an applicable legal obligation, and review those exceptions regularly.</p>
      <p>Restricted recovery copies and provider logs may persist until their retention windows expire. We use backup copies for recovery, security or legal needs and reapply prior removals after a restore. We cannot remove copies from a family’s own mailbox or devices.</p>

      <h2 className="text-xl font-bold">Your choices</h2>
      <p>To request access, correction or deletion, withdraw consent for further follow-up or ask a question, email{" "}
        <a className="break-words font-bold underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or call{" "}
        <a className="font-bold underline" href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>.
        We may verify your identity and authority before sharing or changing a record. Legal obligations may limit deletion.</p>
      <p>AhmedPrep · {ADDRESS_FULL}</p>
    </article>
  )
}
