import { notFound } from "next/navigation"
import { connection } from "next/server"
import { absoluteUrl } from "@/lib/seo"
import { diagnosticAccess } from "../access"
import { Diagnostic, type Question } from "./quiz"

export const metadata = {
  title: "Short Preliminary Hunter Diagnostic",
  description: "Try eight original reading and math questions with worked answers and a writing prompt. No signup required.",
  alternates: { canonical: absoluteUrl("/hunter/diagnostic/assessment") },
  robots: { index: false },
}

const reading: Question[] = [
  {
    prompt: "What changes most in Mina’s thinking?",
    choices: ["She loses interest in birds.", "She questions what her count actually measures.", "She decides that evening counts are useless.", "She comes to distrust her brother."],
    answer: 1,
    why: "Mina changes the label from a claim about all birds to a description of observations from one window. She keeps the counts.",
  },
  {
    prompt: "Why does the author mention the empty hook?",
    choices: ["To explain why the building is empty", "To show the birds have left the city", "To suggest that a change near the window affected the count", "To prove that the feeder was stolen"],
    answer: 2,
    why: "The missing feeder may have drawn birds away from the window. The hook offers another explanation for fewer sightings, without proving where the birds went.",
  },
  {
    prompt: "Which detail best supports the brother’s objection?",
    choices: ["The chirping from the courtyard", "The graph’s neat lines", "The hour before dinner", "The sharpened pencil"],
    answer: 0,
    why: "The sound suggests birds are nearby even when Mina cannot see them. The other details tell us about her routine.",
  },
  {
    prompt: "What does “modest” mean in the last paragraph?",
    choices: ["Embarrassed", "Inexpensive", "Difficult to read", "Limited in scope"],
    answer: 3,
    why: "The new title makes a narrower claim about the same numbers. Nothing suggests a change in cost or legibility.",
  },
]

const math: Question[] = [
  {
    prompt: "After a tank loses one quarter of its water, adding 12 liters brings it to five sixths of its original amount. How many liters did it originally hold?",
    choices: ["72", "96", "120", "144"],
    answer: 3,
    why: "Subtract the remaining fraction from the new fraction. 5/6 − 3/4 = 1/12. If 1/12 is 12 liters, the original amount was 12 × 12 = 144 liters.",
  },
  {
    prompt: "A rectangle has perimeter 54 cm. Its length is 3 cm more than twice its width. What is its area in square centimeters?",
    choices: ["136", "152", "162", "180"],
    answer: 1,
    why: "Length plus width is 27. Remove the extra 3 and divide 24 by 3 to get a width of 8. The length is 19, so the area is 8 × 19 = 152.",
  },
  {
    prompt: "How many whole numbers from 1 through 60 are divisible by 3 or 5 but not both?",
    choices: ["20", "22", "24", "28"],
    answer: 2,
    why: "There are 20 multiples of 3 and 12 of 5. The four multiples of 15 occur in both lists. Remove both copies of each to get 20 + 12 − 8 = 24.",
  },
  {
    prompt: "Red and blue tiles are in the ratio 3 to 5. Adding 12 red tiles makes the ratio 3 to 4. How many blue tiles are there?",
    choices: ["80", "60", "48", "40"],
    answer: 0,
    why: "Keep blue fixed by rewriting the ratios as 12 to 20 and 15 to 20. Three parts equal 12 tiles, so each part is 4 tiles. Blue has 20 × 4 = 80.",
  },
]

export default async function DiagnosticPage() {
  await connection()
  const access = diagnosticAccess()
  if (access === "hidden") notFound()
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-8 text-ink">
      {access === "review" && <p className="font-bold text-[#A6192E]">Private preview · Academically approved · Awaiting release</p>}
      <h1 className="text-3xl font-bold text-navy">Short preliminary Hunter diagnostic</h1>
      <p>This free sample covers reading and math. Allow 20 minutes for eight questions. Work without a calculator. Your answers stay on this page.
        This independent practice sample cannot predict admission or an official score.</p>
      <h2 className="text-2xl font-bold text-navy">Reading · The count</h2>
      <div className="space-y-3 rounded-lg border-l-4 border-gold bg-cream p-5 leading-7">
        <p>Every evening in the hour before dinner, Mina sat by the kitchen window with a sharpened pencil. Each time a sparrow landed on the fire escape, she made a mark. For six days the totals hovered around thirty. On the seventh, she drew just four strokes.</p>
        <p>“The neighborhood is running out of sparrows,” she told her brother, pointing to the neat lines of her graph.</p>
        <p>“Is it?” He opened the back door. From the courtyard below came a clamor of chirping. Mina leaned out. On the fire escape one floor down, an empty hook swung where a seed feeder had hung all week.</p>
        <p>Mina picked up her eraser. She left every number in place. Above the graph, she replaced “Sparrows in Our Neighborhood” with the more modest “Sparrow Landings Seen from Our Kitchen.”</p>
      </div>
      <Diagnostic reading={reading} math={math} />
      <h2 className="text-2xl font-bold text-navy">Writing · Optional 15-minute practice</h2>
      <p>On paper, describe a time when a small detail changed your mind. Show what you believed at first, the moment you noticed the detail and how you responded.</p>
      <p><strong>Self-check</strong> · Underline one vivid detail. Circle the sentence that shows how your thinking changed. If either is missing, revise. Read aloud for sentence clarity and punctuation. Writing is unscored.</p>
    </article>
  )
}
