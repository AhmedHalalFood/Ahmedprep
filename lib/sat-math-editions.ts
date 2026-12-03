import type { SATMathEdition } from "./digital-sat-weekly-quiz"
import { december7Edition } from "@/lib/sat-math-edition-2026-12-07"

// Keep approved editions in this registry, including editions that have already released.
// Use "Mr. Ahmed" for his academic reviewer credit and deploy ahead of the Monday date.
export const satMathEditions: readonly SATMathEdition[] = [december7Edition]
