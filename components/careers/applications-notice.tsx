import { Clock } from "lucide-react"
import { APPLICATIONS_NOTICE } from "@/lib/careers"

export function ApplicationsNotice() {
  return (
    <div className="flex items-start gap-3 careers-notice border-l-4 bg-white p-4 text-navy">
      <Clock size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
      <p className="font-bold leading-relaxed">{APPLICATIONS_NOTICE}</p>
    </div>
  )
}
