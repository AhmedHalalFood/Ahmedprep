import Link from "next/link"
import { ADDRESS_FULL, BUSINESS } from "@/lib/business"
import { absoluteUrl } from "@/lib/seo"
import styles from "@/components/forms/privacy-link.module.css"

export const metadata = {
  title: "Privacy Policy",
  description: "How AhmedPrep handles inquiries, registrations, communications and website activity.",
  alternates: { canonical: absoluteUrl("/privacy") },
}

export default function PrivacyPage() {
  return (
    <article className="text-navy">
      <div className="border-b-4 border-gold bg-navy text-white">
        <div className="mx-auto max-w-3xl px-5 py-9">
          <p className="font-bold text-gold">World-Class Prep at an Affordable Price.</p>
          <h1 className="my-3 text-4xl font-bold">AhmedPrep Privacy Policy</h1>
          <p>Diagnose. Teach. Practice. Correct. Master.</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl space-y-5 px-5 py-9 leading-7">
        <p>This notice covers Hunter, SHSAT and Digital SAT preparation, complimentary diagnostics, free Sunday classes, enrollment, referrals, educational tools and communications with AhmedPrep.</p>

        <h2 className="text-xl font-bold">What families provide</h2>
        <p>Depending on the form, we collect names, grade, school, contact details, program interests, preparation history, class or exam choices, questions and consent. Registration records may include attendance preferences, payment arrangements and provisional tuition. Please keep sensitive details, passwords, identification numbers and payment credentials out of inquiry forms.</p>
        <p>We use this information to answer inquiries, arrange diagnostics and classes, manage registration, calculate quotes, prevent duplicates and communicate with families by email, phone or text. We may keep a request ID, submission time, delivery status and administrative notes. An inquiry alone does not confirm enrollment.</p>

        <h2 className="text-xl font-bold">Children and families</h2>
        <p>Parents or legal guardians should handle requests for children. Students should ask a parent or guardian for help before sending personal information. Only parents or legal guardians may submit the Hunter diagnostic request. Please contact us if a child submitted information directly so we can review the circumstances, limit further use and address any consent or deletion requirements.</p>
        <Link href="/hunter/diagnostic/privacy" className={styles.link}>Hunter Diagnostic Request Privacy Policy</Link>

        <h2 className="text-xl font-bold">Website activity and analytics</h2>
        <p>Vercel hosts our website. Technical logs may include IP addresses, page addresses, timestamps, browser details and errors. We use this information to operate the site, investigate problems and limit misuse.</p>
        <p>Google Analytics and Vercel Analytics help us understand site use. They may process device and browser information, pages, referring addresses and interactions. Google Analytics may use cookies or similar identifiers. Depending on what you use, events can include grade, program, class dates, test selections, quiz results or study planning details. Program selections may appear in page addresses. Please do not put personal information in URLs.</p>
        <p>You can manage cookies in your browser. Blocking cookies may not stop all analytics. Following a link to an outside site or opening a third-party tool may send information to that provider under its own privacy practices.</p>

        <h2 className="text-xl font-bold">Where information goes</h2>
        <p>Neon stores inquiry and registration records. Resend processes email notifications to AhmedPrep and confirmations to families. Our business email service, Zoho, may store correspondence and submitted details. Telephone and text providers process calls and messages. We may disclose information to meet legal obligations or protect the security of our services.</p>

        <h2 className="text-xl font-bold">How long information is kept</h2>
        <p>For ordinary inactive Hunter diagnostic inquiries, the maximum is 12 months after the last meaningful contact. We may remove or irreversibly anonymize information earlier. The Hunter notice explains the monthly review, exceptions for active educational relationships and legal obligations, and recovery copies.</p>
        <p>Other inquiries, enrollment records, correspondence and technical data have different purposes and retention needs. Their retention depends on the service, administrative and legal needs, and provider settings. Backup and recovery copies may persist after active records are removed.</p>

        <h2 className="text-xl font-bold">Contact and privacy choices</h2>
        <p>To ask about access, correction or deletion, withdraw consent for follow-up or raise a privacy concern, contact AhmedPrep. We may verify your identity and authority before disclosing or changing a record. A legal obligation may limit what we can delete.</p>
        <address className="not-italic">
          <strong>AhmedPrep</strong><br />{ADDRESS_FULL}
          <a className={styles.link} href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          <a className={styles.link} href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
        </address>
      </div>
    </article>
  )
}
