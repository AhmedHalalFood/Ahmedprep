import Link from "next/link"
import { CalendarDays, ChevronRight, Clock, MapPin } from "lucide-react"
import { ASSIGNMENT_TYPE, type CareerOpening, careerPath } from "@/lib/careers"

export function OpeningCard({ opening }: { opening: CareerOpening }) {
  const headingId = `opening-${opening.slug}`
  return (
    <article aria-labelledby={headingId} className="flex flex-col gap-4 border border-line bg-white p-6">
      <p className="text-xs font-bold uppercase tracking-wider text-subtle">
        {ASSIGNMENT_TYPE} · {opening.employmentType} · {opening.format}
      </p>
      <h3 id={headingId} className="text-2xl font-extrabold leading-tight text-navy">
        {opening.title}
      </h3>
      <p className="leading-relaxed text-subtle">{opening.summary}</p>
      <ul className="flex flex-col gap-2 text-sm text-navy">
        <li className="flex items-start gap-2">
          <MapPin size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
          {opening.location}
        </li>
        <li className="flex items-start gap-2">
          <CalendarDays size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
          <span>
            {opening.schedule}
            <span className="block text-subtle">{opening.teachingWindow}</span>
          </span>
        </li>
        <li className="flex items-start gap-2">
          <Clock size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
          {opening.classStructure.map(({ minutes, subject }) => `${minutes} min ${subject}`).join(" · ")}
        </li>
      </ul>
      <Link href={careerPath(opening.slug)} className="button button-navy-outline mt-auto self-start">
        View role details<span className="sr-only">: {opening.title}</span>
        <ChevronRight size={16} aria-hidden="true" />
      </Link>
    </article>
  )
}
