export function diagnosticAccess() {
  if (process.env.HUNTER_DIAGNOSTIC_APPROVED === "true") return "published"
  if (process.env.VERCEL_ENV !== "production" && process.env.HUNTER_DIAGNOSTIC_REVIEW === "true") return "review"
  return "hidden"
}
