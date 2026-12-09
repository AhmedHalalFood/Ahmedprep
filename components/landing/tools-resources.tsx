import { ArrowRight, FileText, type LucideIcon, Target, TrendingUp, Video } from "lucide-react"
import { TrackedLink } from "@/components/tracked-link"
import { EVENTS, type EventName } from "@/lib/analytics"
import { toolPath } from "@/lib/tools"

const ITEMS: { title: string; href: string; event: EventName; Icon: LucideIcon }[] = [
  { title: "SHSAT Practice Tests", href: "/shsat-practice-tests", event: EVENTS.toolOpen, Icon: FileText },
  { title: "SHSAT Readiness Quiz", href: toolPath("shsat-readiness-quiz"), event: EVENTS.toolOpen, Icon: Target },
  { title: "SAT Math & Desmos", href: "/resources/digital-sat-math-practice", event: EVENTS.toolOpen, Icon: FileText },
  { title: "SAT Reading & Writing", href: "/resources/digital-sat-reading-writing", event: EVENTS.toolOpen, Icon: Target },
  { title: "Digital SAT Score Planner", href: toolPath("digital-sat-score-planner"), event: EVENTS.toolOpen, Icon: TrendingUp },
  { title: "Free Hunter Weekly Challenge", href: "/weekly-practice/hunter", event: EVENTS.toolOpen, Icon: FileText },
  { title: "Free Sunday Zoom Classes", href: "/free-sunday-classes", event: EVENTS.sundayClassCtaClick, Icon: Video },
]

export function ToolsResources() {
  return (
    <section id="resources" aria-labelledby="resources-heading" className="scroll-mt-4 bg-[#F2F4F7] py-2 md:py-3">
      <div className="container">
        <div className="overflow-hidden rounded-xl border border-[#C9D6E2] bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0C355E] px-3 py-2 text-white md:px-4">
            <div className="min-w-0">
              <h2 id="resources-heading" className="text-lg font-extrabold leading-tight sm:text-xl">Free Student Resources</h2>
            </div>
            <TrackedLink href="/resources" event={EVENTS.toolOpen} eventProps={{ location: "home_resources_preview", cta: "explore_all" }}
              className="resources-cta inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#F3C746] px-4 py-2 text-sm font-bold text-[#082C50] transition-colors hover:bg-[#FFDC73] focus-visible:bg-[#FFDC73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              View all resources <ArrowRight size={17} aria-hidden="true" />
            </TrackedLink>
          </div>
          <ul className="grid grid-cols-1 divide-y divide-[#DCE5ED] px-2 py-1 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
            {ITEMS.map(({ title, href, event, Icon }) => (
              <li key={href} className="min-w-0 lg:border-r lg:border-[#DCE5ED] lg:[&:nth-child(3n)]:border-r-0">
                <TrackedLink href={href} event={event} eventProps={{ location: "home_resources_preview" }}
                  className="group flex min-h-11 items-center gap-2 rounded-md px-2 py-2 transition-colors hover:bg-[#EDF5FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E6F1FC] text-[#126AA4]"><Icon size={18} aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-extrabold leading-snug text-navy">{title}</span>
                  </span>
                  <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-brand transition-transform group-hover:translate-x-1" />
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
