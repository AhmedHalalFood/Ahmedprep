import { HOURLY_RATE, MAX_CLASS_SIZE } from "@/lib/cohorts-2027"

export const BRAND_MOTTO_LINES = ["World-Class Prep", "at an Affordable Price."] as const

export const BRAND_MOTTO = BRAND_MOTTO_LINES.join(" ")

export const BRAND_MISSION = `Affordability is part of our educational mission. Regular tuition is $${HOURLY_RATE} per instructional hour, in small cohorts of no more than ${MAX_CLASS_SIZE} students, so more New York families can access rigorous, diagnostic-based SHSAT and Digital SAT preparation.`

export const BRAND_VALUE_POINTS = [
  `Maximum ${MAX_CLASS_SIZE} students per cohort`,
  `Regular price of $${HOURLY_RATE} per instructional hour`,
  "Comprehensive, exam-aligned curriculum",
  "Original academic practice materials",
  "Diagnostic-based instruction",
  "Individualized academic support",
  "Regular student progress reports",
  "Digital SAT 1600 Challenge",
  "Progressive SHSAT academic pathway",
] as const

export const BRAND_OUTCOME_NOTE = "Results vary by student. AhmedPrep does not guarantee exam scores or admission outcomes."
