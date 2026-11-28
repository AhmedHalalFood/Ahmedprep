import type { Metadata } from "next"
import { absoluteUrl, baseOpenGraph } from "@/lib/seo"
import { CAREERS_PATH, CAREERS_SEASON, CAREER_OPENINGS } from "@/lib/careers"
import { ApplicationsNotice } from "@/components/careers/applications-notice"
import { OpeningCard } from "@/components/careers/opening-card"
import { Breadcrumbs, Section } from "@/components/landing/primitives"

export const metadata: Metadata = {
  title: "Careers at AhmedPrep: Part-Time SHSAT and Digital SAT Instructors",
  description: `${CAREERS_SEASON} AhmedPrep is hiring part-time SHSAT and Digital SAT instructors for small classes in Astoria, Queens and online.`,
  alternates: { canonical: absoluteUrl(CAREERS_PATH) },
  openGraph: { ...baseOpenGraph, url: absoluteUrl(CAREERS_PATH) },
}

export default function CareersPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Careers", href: CAREERS_PATH }]} />
      <section aria-labelledby="careers-title" className="bg-navy py-10 text-white md:py-14">
        <div className="container flex max-w-3xl flex-col gap-4">
          <p className="eyebrow gold">Careers at AhmedPrep</p>
          <h1 id="careers-title" className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            Join the AhmedPrep Teaching Team
          </h1>
          <p className="text-pretty text-xl font-semibold leading-relaxed text-gold">
            Teach small classes. Make a measurable difference.
          </p>
          <p className="text-pretty leading-relaxed text-white/85">
            AhmedPrep is seeking two qualified substitute instructors for February–March 2027. Teach small classes of up
            to 12 students in Astoria, Queens, or live online.
          </p>
        </div>
      </section>
      <Section id="openings" eyebrow="Current openings" title="Temporary substitute teaching roles">
        <div className="flex flex-col gap-8">
          <ApplicationsNotice />
          <div className="grid gap-6 md:grid-cols-2">
            {CAREER_OPENINGS.map((opening) => (
              <OpeningCard key={opening.slug} opening={opening} />
            ))}
          </div>
          <p className="text-sm text-subtle">Exact teaching dates are subject to final approval.</p>
        </div>
      </Section>
    </>
  )
}
