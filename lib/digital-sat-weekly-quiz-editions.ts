import { getPublishedDigitalSATEditionList, type DigitalSATEdition } from "@/lib/digital-sat-weekly-quiz"

// Add academically reviewed editions here. The December 2, 2026 set is awaiting delivery.
const EDITIONS: readonly DigitalSATEdition[] = []

export function getPublishedDigitalSATEditions(now = new Date()) {
  return getPublishedDigitalSATEditionList(EDITIONS, now)
}
