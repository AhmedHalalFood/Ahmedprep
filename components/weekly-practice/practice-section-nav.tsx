import Link from "next/link"
import { PRACTICE_SECTIONS, WEEKLY_PRACTICE_PATH, type WeeklyPracticeTest } from "@/lib/weekly-practice"

const LINKS = [
  { key: "all", href: WEEKLY_PRACTICE_PATH, label: "All Practice" },
  { key: "SHSAT", href: PRACTICE_SECTIONS.SHSAT.path, label: PRACTICE_SECTIONS.SHSAT.navLabel },
  { key: "Digital SAT", href: PRACTICE_SECTIONS["Digital SAT"].path, label: PRACTICE_SECTIONS["Digital SAT"].navLabel },
] as const

/** Shared tab row for /weekly-practice and its SHSAT and Digital SAT sub-pages. */
export function PracticeSectionNav({ active }: { active: "all" | WeeklyPracticeTest }) {
  return (
    <nav aria-label="Weekly practice sections" className="border-b border-line bg-white">
      <ul className="container flex max-w-3xl gap-2 overflow-x-auto py-3">
        {LINKS.map((link) => {
          const isActive = link.key === active
          return (
            <li key={link.key} className="shrink-0">
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-extrabold transition-colors ${
                  isActive ? "border-navy bg-navy" : "border-line bg-white hover:border-gold hover:bg-warm"
                }`}
              >
                {/* Color lives on the span: the global unlayered `a { color: inherit }` beats Tailwind's layered utilities. */}
                <span className={isActive ? "text-white" : "text-navy"}>{link.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
