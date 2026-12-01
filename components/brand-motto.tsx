import { BRAND_MOTTO } from "@/lib/brand"

const SIZES = {
  sm: "text-base",
  md: "text-lg md:text-xl",
  lg: "text-xl sm:text-2xl lg:text-[1.7rem]",
} as const

export function BrandMotto({
  tone = "light",
  size = "md",
  className = "",
}: {
  tone?: "light" | "dark"
  size?: keyof typeof SIZES
  className?: string
}) {
  const color = tone === "dark" ? "text-gold" : "text-burgundy"
  return (
    <p className={`flex items-center gap-3 font-serif font-semibold italic leading-snug tracking-tight ${color} ${SIZES[size]} ${className}`}>
      <span aria-hidden="true" className="h-0.5 w-8 shrink-0 bg-gold" />
      <span className="text-balance">{BRAND_MOTTO}</span>
    </p>
  )
}
