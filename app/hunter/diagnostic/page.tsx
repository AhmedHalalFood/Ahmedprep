import { SOURCES } from "@/lib/official-sources"
import Link from "next/link"
import { BUSINESS } from "@/lib/business"
import { absoluteUrl } from "@/lib/seo"
import { RequestForm } from "./request-form"

export const metadata = {
  title: "Free Hunter Diagnostic Assessment",
  description: "Request a complimentary Hunter diagnostic assessment from AhmedPrep.",
  alternates: { canonical: absoluteUrl("/hunter/diagnostic") },
}

export default function RequestCenter() {
  const message = encodeURIComponent("Please send me the free Hunter diagnostic. Thank you!")
  return (
    <div className="bg-warm pb-12">
      <section className="border-b-4 border-gold bg-navy text-white">
        <div className="container py-8 md:py-12">
          <Link href="/hunter" className="inline-flex min-h-11 items-center font-bold text-gold underline underline-offset-4">Back to Hunter Prep</Link>
          <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Free Hunter Diagnostic Assessment</h1>
          <p className="mt-3 text-lg font-bold text-gold">Diagnose. Teach. Practice. Correct. Master.</p>
          <p className="mt-2 max-w-2xl">Request an assessment to help identify your child’s strengths and areas for practice. It’s complimentary. No payment is required, and your request does not confirm enrollment.</p>
        </div>
      </section>
      <div className="container mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          {process.env.VERCEL_ENV !== "production" && (
            <p className="mb-4 rounded-lg border border-gold bg-white p-4 text-sm font-bold text-navy">
              Private preview. Use fictional details only. Emails will not reach families or staff.
            </p>
          )}
          <section aria-labelledby="eligibility" className="mb-4 rounded-xl border border-line bg-white p-4 text-navy md:px-7">
            <h2 id="eligibility" className="text-lg font-bold">Who can apply to Hunter?</h2>
            <p className="mt-1 text-sm leading-6">Current sixth graders applying for seventh-grade entry must meet{" "}
              <a href={SOURCES["hunter-eligibility-2027"].url} className="font-bold underline underline-offset-2">Hunter’s residency, schooling and testing requirements</a>.
              Younger students can use this diagnostic to prepare for a future exam. Families must apply to Hunter separately.</p>
          </section>
          <RequestForm />
        </div>
        <aside className="min-w-0 rounded-xl border border-line bg-white p-5 md:p-7">
          <h2 className="text-xl font-bold text-navy">What happens next?</h2>
          <p className="mt-3">We’ll send a confirmation email. AhmedPrep will follow up separately with assessment access instructions.</p>
          <h2 className="mt-6 border-t border-line pt-5 text-xl font-bold text-navy">Prefer to contact us?</h2>
          <div className="mt-2 grid font-bold text-[#A6192E] underline underline-offset-4">
            <a className="py-3" href={BUSINESS.phoneHref}>Call {BUSINESS.phoneDisplay}</a>
            <a className="py-3" href={BUSINESS.smsHref + "?body=" + message}>Text {BUSINESS.phoneDisplay}</a>
            <a className="break-words py-3" href={`mailto:${BUSINESS.email}?subject=Hunter%20Diagnostic&body=${message}`}>Email {BUSINESS.email}</a>
          </div>
          <p className="mt-4 text-sm font-bold text-[#A6192E]">World-Class Prep at an Affordable Price.</p>
        </aside>
      </div>
    </div>
  )
}
