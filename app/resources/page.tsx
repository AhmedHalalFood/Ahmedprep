import type { Metadata } from "next"
import { absoluteUrl, baseOpenGraph } from "@/lib/seo"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Breadcrumbs, Section } from "@/components/landing/primitives"
import { ThisSundayStrip } from "@/components/sunday-classes/this-sunday-strip"
import { TeachingVideos } from "@/components/videos/teaching-videos"
import { RESOURCES, type Resource } from "@/lib/resources"
import { SAT_MATH_CHALLENGE_PATH } from "@/lib/digital-sat-weekly-quiz"
import { toolPath } from "@/lib/tools"

export const metadata: Metadata = {
  title: "Free SHSAT & Digital SAT Resources",
  description:
    "Free SHSAT and Digital SAT resources for NYC families: practice tests, weekly practice, readiness quiz, score planner, SHSAT dates, guides, and free Sunday Zoom classes.",
  alternates: { canonical: absoluteUrl("/resources") },
  openGraph: { ...baseOpenGraph, url: absoluteUrl("/resources") },
}

const groups: { category: Resource["category"]; title: string; href: string; cta: string }[] = [
  { category: "SHSAT", title: "SHSAT resources", href: "/shsat-prep", cta: "SHSAT Prep program" },
  { category: "Digital SAT", title: "Digital SAT resources", href: "/digital-sat-prep", cta: "Digital SAT Prep program" },
]

const PRACTICE_SLUGS = ["shsat-math-practice", "shsat-ela-practice", "digital-sat-math-practice", "digital-sat-reading-writing"]

type CategoryLink = { label: string; href: string; note?: string }

const CATEGORIES: { id: string; title: string; links: CategoryLink[] }[] = [
  { id: "practice-tests", title: "SHSAT Resources", links: [
    { label: "SHSAT practice tests", href: "/shsat-practice-tests" },
    { label: "Weekly SHSAT challenge", href: "/weekly-shsat-challenge" },
    { label: "Weekly SHSAT practice archive", href: "/weekly-practice/shsat#shsat-archive-title" },
    { label: "SHSAT Math practice", href: "/resources/shsat-math-practice" },
    { label: "SHSAT ELA practice", href: "/resources/shsat-ela-practice" },
    { label: "SHSAT readiness quiz", href: toolPath("shsat-readiness-quiz") },
    { label: "SHSAT dates & deadline", href: toolPath("shsat-dates"), note: "Fall 2026 test cycle" },
    { label: "SHSAT guide", href: "/resources/shsat-guide" },
  ] },
  { id: "test-dates-guides", title: "Digital SAT Resources", links: [
    { label: "Digital SAT Math Challenge", href: SAT_MATH_CHALLENGE_PATH },
    { label: "SAT Reading & Writing weekly practice", href: "/weekly-practice/digital-sat" },
    { label: "SAT Reading & Writing", href: "/resources/digital-sat-reading-writing" },
    { label: "SAT score goal planner", href: toolPath("digital-sat-score-planner") },
    { label: "Digital SAT guide", href: "/resources/digital-sat-guide" },
    { label: "SAT-version Desmos calculator", href: "https://www.desmos.com/testing/collegeboard/graphing" },
    { label: "Official SAT practice questions", href: "https://satsuite.collegeboard.org/practice/student-question-bank" },
    { label: "Official Bluebook practice tests", href: "https://bluebook.collegeboard.org/students/practice" },
  ] },
]

export default function ResourcesPage() {
  const featured = RESOURCES.filter((r) => r.featured)
  const practiceGuides = PRACTICE_SLUGS.map((slug) => RESOURCES.find((r) => r.slug === slug)).filter(
    (r): r is Resource => Boolean(r),
  )
  return (
    <>
      <Breadcrumbs items={[{ label: "Resources", href: "/resources" }]} />
      <section aria-labelledby="resources-title" className="border-b border-line bg-white py-6 md:py-8">
        <div className="container">
          <p className="eyebrow blue">Resources</p>
          <h1 id="resources-title" className="mt-1 text-balance text-3xl font-extrabold leading-tight tracking-tight text-navy md:text-4xl">
            Free SHSAT &amp; Digital SAT Resources
          </h1>
          <p className="mt-2 text-pretty text-base leading-relaxed text-subtle">
            Practice questions, exam strategies and free academic tools.
          </p>
        </div>
      </section>

      <section aria-labelledby="resource-categories-title" className="border-b border-line bg-warm py-4 md:py-6">
        <div className="container flex flex-col gap-3">
          <h2 id="resource-categories-title" className="text-2xl font-extrabold text-navy md:text-3xl">
            Choose your exam
          </h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {CATEGORIES.map((category, i) => (
              <li key={category.id} id={category.id} className={`flex scroll-mt-24 flex-col gap-2 rounded-xl border border-line p-4 ${i === 0 ? "bg-blue-50" : "bg-emerald-50"}`}>
                <h3 className="text-lg font-extrabold text-navy">{category.title}</h3>
                <ul className="flex flex-col gap-1">
                  {category.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="flex min-h-11 items-center justify-between gap-3 border-b border-line py-1 text-sm font-semibold leading-snug text-ink transition-colors hover:text-brand"
                      >
                        <span>
                          {link.label}
                          {link.note && <span className="block text-xs font-normal text-subtle">{link.note}</span>}
                        </span>
                        <ArrowUpRight size={15} aria-hidden="true" className="shrink-0 text-brand" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
        <div id="free-tools" className="container mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-brand">
          <Link href="/tools">All free tools</Link>
          <Link id="free-sunday-classes" href="/free-sunday-classes">Free Sunday Zoom classes · Schedule &amp; RSVP</Link>
          <Link href="/updates">Class updates &amp; FAQ</Link>
        </div>
      </section>

      <Section
        id="shsat-2026"
        tone="warm"
        eyebrow="Fall 2026 SHSAT"
        title="2026 SHSAT guides for NYC families"
        intro="Dates, the digital test format, SHSAT Math review, practice test strategy, and planning advice for Queens families."
      >
        <ul className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {featured.map((resource) => (
            <li key={resource.slug} className="bg-white">
              <Link href={`/resources/${resource.slug}`} className="group flex h-full flex-col gap-3 p-4 transition-colors hover:bg-brand-soft">
                <p className="eyebrow blue">{resource.topic}</p>
                <h3 className="text-balance text-xl font-extrabold leading-snug text-navy group-hover:text-brand">
                  {resource.cardTitle ?? resource.title}
                </h3>
                <p className="text-pretty leading-relaxed text-subtle">{resource.cardDescription ?? resource.description}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-extrabold uppercase tracking-wider text-brand">
                  Read guide <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="shsat-practice"
        tone="white"
        eyebrow="Exam practice"
        title="Practice SHSAT & Digital SAT"
        intro="Practice questions, worked explanations and exam strategies."
      >
        <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
          {practiceGuides.map((resource) => (
            <li key={resource.slug} className="bg-white">
              <Link href={`/resources/${resource.slug}`} className="group flex h-full flex-col gap-3 p-4 transition-colors hover:bg-brand-soft">
                <p className="eyebrow blue">{resource.topic}</p>
                <h3 className="text-balance text-xl font-extrabold leading-snug text-navy group-hover:text-brand">{resource.title}</h3>
                <p className="text-pretty leading-relaxed text-subtle">{resource.cardDescription ?? resource.description}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-extrabold uppercase tracking-wider text-brand">
                  Start practicing <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/weekly-practice" className="text-link mt-8">
          SHSAT &amp; Digital SAT shared practice <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <Link href="/shsat-practice-tests" className="text-link mt-3">
          Free SHSAT practice tests: official NYCPS digital tests and AhmedPrep practice <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </Section>

      {groups.map((group, i) => (
        <Section key={group.category} id={group.category === "SHSAT" ? "shsat" : "digital-sat"} tone={i % 2 ? "warm" : "white"} title={group.title}>
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
            {RESOURCES.filter((r) => r.category === group.category && !r.featured).map((resource) => (
              <li key={resource.slug} className="bg-white">
                <Link href={`/resources/${resource.slug}`} className="group flex h-full flex-col gap-3 p-4 transition-colors hover:bg-brand-soft">
                  <h2 className="text-xl font-extrabold text-navy group-hover:text-brand">{resource.title}</h2>
                  <p className="leading-relaxed text-subtle">{resource.description}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-extrabold uppercase tracking-wider text-brand">
                    Read guide <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={group.href} className="text-link mt-8">
            {group.cta} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </Section>
      ))}
      <TeachingVideos page="resources" />
      <ThisSundayStrip location="resources" />
    </>
  )
}
