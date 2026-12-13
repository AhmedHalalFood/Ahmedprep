export function diagnosticAccess() {
  if (process.env.HUNTER_DIAGNOSTIC_APPROVED === "true") return "published"
  // Review is confined to the authenticated Cloud workspace, never a hosted Vercel branch.
  if (!process.env.VERCEL_ENV && !process.env.VERCEL && process.env.HUNTER_DIAGNOSTIC_REVIEW === "true") return "review"
  return "hidden"
}
