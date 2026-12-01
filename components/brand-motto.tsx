import { BRAND_MOTTO_LINES } from "@/lib/brand"

const SIZES = {
  sm: "text-base",
  md: "text-lg md:text-xl",
  lg: "text-xl sm:text-2xl",
} as const

export function BrandMotto({
  tone = "light",
  size = "md",
  stacked = false,
  className = "",
}: {
  tone?: "light" | "dark"
  size?: keyof typeof SIZES
  stacked?: boolean
  className?: string
}) {
  const color = tone === "dark" ? "text-gold" : "text-burgundy"
  const [lead, rest] = BRAND_MOTTO_LINES
  const line = stacked ? "block whitespace-nowrap" : "whitespace-nowrap"
  return (
    <p className={`font-serif font-semibold leading-snug tracking-tight ${color} ${SIZES[size]} ${className}`}>
      <span className={line}>{lead}</span> <span className={line}>{rest}</span>
    </p>
  )
}
