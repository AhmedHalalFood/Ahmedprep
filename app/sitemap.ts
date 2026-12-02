import type { MetadataRoute } from "next"

// Prerender with hourly ISR so expired short-term intensive URLs still drop out automatically.
// force-dynamic left /sitemap.xml without a deployable route on Vercel (production 404), unlike the
// prerendered robots.txt and updates/feed.xml routes.
export const revalidate = 3600
import { SITE_URL } from "@/lib/business"
import { RESOURCES } from "@/lib/resources"
import { SAT_INTENSIVE_PATH, isSatIntensiveEnrollmentOpen } from "@/lib/sat-final-intensive"
import { INTENSIVE_PATH, isIntensivePromoActive } from "@/lib/shsat-intensive"
import { FREE_TOOLS, toolPath } from "@/lib/tools"
import { UPDATES, latestUpdateModified } from "@/lib/updates"
import { PRACTICE_SECTIONS, WEEKLY_PRACTICE_PATH, getCurrentPractice, getPublishedPractice } from "@/lib/weekly-practice"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/shsat-prep", priority: 0.9 },
    ...(isIntensivePromoActive() ? [{ path: INTENSIVE_PATH, priority: 0.9 }] : []),
    { path: "/enroll-2027", priority: 0.9 },
    { path: "/programs-2027", priority: 0.9 },
    { path: "/digital-sat-prep", priority: 0.9 },
    ...(isSatIntensiveEnrollmentOpen() ? [{ path: SAT_INTENSIVE_PATH, priority: 0.9 }] : []),
    { path: "/free-sunday-classes", priority: 0.8 },
    { path: "/free-diagnostic", priority: 0.8 },
    { path: "/results", priority: 0.7 },
    { path: "/resources", priority: 0.7 },
    { path: "/shsat-practice-tests", priority: 0.7 },
    { path: "/weekly-shsat-challenge", priority: 0.8 },
    { path: "/tools", priority: 0.7 },
    ...FREE_TOOLS.map((t) => ({ path: toolPath(t.slug), priority: 0.6 })),
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.6 },
    { path: "/referral", priority: 0.4 },
  ]
  // lastModified comes only from content dates, so it changes when content changes, not on every build.
  return [
    ...pages.map(({ path, priority }) => ({ url: `${SITE_URL}${path}`, changeFrequency: "monthly" as const, priority })),
    {
      url: `${SITE_URL}${WEEKLY_PRACTICE_PATH}`,
      ...(getCurrentPractice() && { lastModified: getCurrentPractice()!.publishedDate }),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...(["SHSAT", "Digital SAT"] as const).map((test) => {
      const latest = getPublishedPractice().find((q) => q.testType === test)
      return {
        url: `${SITE_URL}${PRACTICE_SECTIONS[test].path}`,
        ...(latest && { lastModified: latest.publishedDate }),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }
    }),
    { url: `${SITE_URL}/updates`, lastModified: latestUpdateModified(), changeFrequency: "weekly" as const, priority: 0.8 },
    ...UPDATES.map((u) => ({
      url: `${SITE_URL}/updates/${u.slug}`,
      lastModified: u.dateModified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...RESOURCES.map((r) => ({
      url: `${SITE_URL}/resources/${r.slug}`,
      ...((r.dateModified ?? r.datePublished) && { lastModified: r.dateModified ?? r.datePublished }),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]
}
