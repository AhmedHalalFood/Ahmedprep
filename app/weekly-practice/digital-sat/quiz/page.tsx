import { notFound, redirect } from "next/navigation"
import { DIGITAL_SAT_QUIZ_PATH } from "@/lib/digital-sat-weekly-quiz"
import { getPublishedDigitalSATEditions } from "@/lib/digital-sat-weekly-quiz-editions"

export const dynamic = "force-dynamic"

export default function LatestDigitalSATQuizPage() {
  const [latest] = getPublishedDigitalSATEditions()
  if (!latest) notFound()
  redirect(`${DIGITAL_SAT_QUIZ_PATH}/${latest.date}`)
}
