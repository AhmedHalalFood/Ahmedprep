import Link from "next/link"
import { BUSINESS } from "@/lib/business"

export const metadata = { title: "Hunter Diagnostic Request Privacy Policy" }

export default function RequestPrivacy() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-10 leading-7 text-navy">
      <Link href="/hunter/diagnostic" className="font-bold text-[#A6192E] underline">Back to the diagnostic request form</Link>
      <h1 className="text-3xl font-bold">Hunter Diagnostic Request Privacy Policy</h1>
      <p>This policy covers the free Hunter diagnostic request form. A parent or guardian must submit the request and consent to the use of the information below.</p>
      <h2 className="text-xl font-bold">What we collect</h2>
      <p>We ask for the student’s name and grade and the parent’s or guardian’s name, email and telephone number. School, preparation history and comments are optional. Please leave out medical information, identification numbers and other sensitive details.</p>
      <h2 className="text-xl font-bold">How we use the information</h2>
      <p>AhmedPrep stores the request, consent, submission time, request ID and email delivery status. We use these details to confirm receipt, prevent duplicate requests and follow up about assessment access. A request does not enroll the student or grant assessment access.</p>
      <p>Our database provider, Neon, stores the record. Our email provider, Resend, processes the request details sent to AhmedPrep and the confirmation sent to the parent or guardian.</p>
      <h2 className="text-xl font-bold">Questions about your information</h2>
      <p>To ask about a record, request a correction or deletion, or withdraw consent for follow-up, email{" "}
        <a className="break-words font-bold underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or call{" "}
        <a className="font-bold underline" href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>.
      </p>
    </article>
  )
}
