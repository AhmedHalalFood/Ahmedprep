export const WEEKLY_PRACTICE_PATH = "/weekly-practice"
export const WEEKLY_PRACTICE_SHSAT_PATH = "/weekly-practice/shsat"
export const WEEKLY_PRACTICE_DIGITAL_SAT_PATH = "/weekly-practice/digital-sat"

export type WeeklyPracticeTest = "SHSAT" | "Digital SAT"

export const PRACTICE_TESTS: WeeklyPracticeTest[] = ["SHSAT", "Digital SAT"]

export function practicePathFor(testType: WeeklyPracticeTest) {
  return testType === "SHSAT" ? WEEKLY_PRACTICE_SHSAT_PATH : WEEKLY_PRACTICE_DIGITAL_SAT_PATH
}

export function practiceSlugFor(testType: WeeklyPracticeTest) {
  return testType === "SHSAT" ? "shsat" : "digital-sat"
}

export type PracticeChallenge = {
  question: string
  choices: string[]
  correctAnswer: string
}

export type WeeklyPracticeQuestion = {
  testType: WeeklyPracticeTest
  topic: string
  /** Display label, e.g. "SHSAT • Reading Comprehension". Defaults to test type and topic. */
  label?: string
  /** Card heading, e.g. "SHSAT Question of the Week". */
  heading?: string
  /** Optional sentence or passage shown above the question. */
  stem?: string
  question: string
  /** Omit for grid-in / fill-in questions. */
  choices?: string[]
  correctAnswer: string
  explanation: string[]
  strategy: string
  strategyPrompt?: string
  strategyExample?: { expected: string; instead: string; conclusion: string }
  challenge?: PracticeChallenge
  /** Homepage teaser copy. Falls back to the question. */
  teaser?: { heading: string; text: string }
  /** Featured graphic in /public. Width and height are the intrinsic pixel size. */
  image?: { src: string; alt: string; width: number; height: number }
  /** YYYY-MM-DD. A question goes live on this date (New York time) and stays current until a newer one publishes. */
  publishedDate: string
  /** Retired from the featured slot; stays visible in its test's archive. */
  archived?: boolean
  relatedSundayClass: string
  ctaUrl: string
}

/**
 * Editable source for weekly practice. To publish a new week, add an entry with a later publishedDate.
 * Entries with a future date are hidden until that date, so questions can be scheduled ahead.
 */
export const WEEKLY_PRACTICE: WeeklyPracticeQuestion[] = [
  {
    testType: "Digital SAT",
    topic: "Reading and Writing: transitions",
    label: "Digital SAT • Reading & Writing",
    heading: "Digital SAT Reading & Writing Challenge",
    stem: "Urban rooftop gardens can lower a building’s indoor temperature by several degrees during summer heat waves. ______ these gardens often require reinforced roofs and regular irrigation, which can make them expensive for older buildings to install.",
    question: "Which choice completes the text with the most logical transition?",
    choices: ["Therefore,", "However,", "In addition,", "For example,"],
    correctAnswer: "However,",
    explanation: [
      "Start by naming how the two sentences relate. The first sentence describes a benefit of rooftop gardens: they cool buildings during heat waves. The second sentence describes a drawback: they need reinforced roofs and irrigation, which makes them expensive for older buildings.",
      "A benefit followed by a drawback is a contrast, so the blank needs a contrast transition. “However” signals exactly that shift, so Choice B is correct.",
      "Choice A, “Therefore,” signals a result. The cost of reinforced roofs is not caused by the cooling benefit, so a cause-and-effect transition does not fit.",
      "Choice C, “In addition,” adds a similar point in the same direction. It is the most common trap here: both sentences are facts about rooftop gardens, but the second one works against the first rather than adding another benefit.",
      "Choice D, “For example,” introduces a specific instance of the previous idea. Reinforced roofs and irrigation are not an example of lowering indoor temperatures.",
    ],
    strategy:
      "On Digital SAT transition questions, cover the answer choices and label the relationship between the two sentences in one word first: contrast, result, addition, or example. Then choose the only transition that matches your label. Eliminate any choice that would still sound acceptable if you ignored the meaning — those are the traps.",
    strategyPrompt: "Ask yourself: “Does the second sentence continue the first idea, or push against it?”",
    strategyExample: {
      expected: "Rooftop gardens cool buildings, so they sound like an easy win.",
      instead: "They are expensive for older buildings to install.",
      conclusion: "The idea pushes against the first sentence, so the answer is a contrast transition: Choice B.",
    },
    challenge: {
      question: "Which transition signals a result or conclusion?",
      choices: ["Nevertheless", "Thus", "Meanwhile", "Likewise"],
      correctAnswer: "Thus",
    },
    teaser: {
      heading: "Digital SAT Reading & Writing Challenge",
      text: "Which transition word logically connects these two sentences about rooftop gardens? Try it, then reveal the answer and strategy.",
    },
    publishedDate: "2026-12-02",
    relatedSundayClass: "Free Digital SAT Reading & Writing class: transitions and logic",
    ctaUrl: "/free-sunday-classes?class=digital_sat#rsvp",
  },
  {
    testType: "SHSAT",
    topic: "Reading Comprehension",
    label: "SHSAT • Reading Comprehension",
    heading: "SHSAT Question of the Week",
    stem: "Although Maya had practiced the speech many times, she hesitated before stepping onto the stage.",
    question: "What does the word “although” show?",
    choices: [
      "She forgot her speech.",
      "She was confident.",
      "Her hesitation contrasts with how much she practiced.",
      "She decided not to speak.",
    ],
    correctAnswer: "Her hesitation contrasts with how much she practiced.",
    explanation: [
      "The word “although” signals a contrast between two ideas. Maya practiced the speech many times, so we might expect her to feel prepared and confident. However, she still hesitated before going on stage. That contrast is exactly what “although” communicates.",
    ],
    strategy:
      "When you see transition words such as although, however, but, yet, even though or despite, look for two ideas that contrast with each other.",
    strategyPrompt: "Ask yourself: “What did I expect to happen, and what happened instead?”",
    strategyExample: {
      expected: "Maya practiced many times, so she should feel confident.",
      instead: "She hesitated.",
      conclusion: "That leads directly to Choice C.",
    },
    challenge: {
      question: "Which word also signals contrast?",
      choices: ["Therefore", "However", "Because", "For example"],
      correctAnswer: "However",
    },
    teaser: {
      heading: "SHSAT Reading Question of the Week",
      text: "Can you identify what “although” is doing in this sentence?",
    },
    publishedDate: "2026-10-13",
    archived: true,
    relatedSundayClass: "Free SHSAT class: reading strategies and common reading traps",
    ctaUrl: "/free-sunday-classes?class=shsat#rsvp",
  },
  {
    testType: "SHSAT",
    topic: "Ratios and proportions",
    question:
      "A recipe uses flour and sugar in a ratio of 5 to 3. If a baker uses 24 cups of flour and sugar combined, how many cups of flour does the baker use?",
    choices: ["9 cups", "12 cups", "15 cups", "18 cups"],
    correctAnswer: "15 cups",
    explanation: [
      "A ratio of 5 to 3 means every group contains 5 parts flour and 3 parts sugar, for 5 + 3 = 8 parts in total.",
      "The 24 cups are split into 8 equal parts, so each part is 24 ÷ 8 = 3 cups.",
      "Flour is 5 parts, so the baker uses 5 × 3 = 15 cups of flour. Check: sugar is 3 × 3 = 9 cups, and 15 + 9 = 24.",
    ],
    strategy:
      "When a ratio problem gives a total, add the ratio parts first. Dividing the total by the number of parts gives the value of one part, and every quantity follows from there. Watch for 9 cups: that is the sugar, a common trap answer.",
    publishedDate: "2026-10-12",
    relatedSundayClass: "Free SHSAT Math class: ratios, rates, and percents",
    ctaUrl: "/free-sunday-classes?class=shsat#rsvp",
  },
  {
    testType: "Digital SAT",
    topic: "Linear equations",
    question: "If 3x + 7 = 22, what is the value of 6x − 4?",
    choices: ["10", "22", "26", "30"],
    correctAnswer: "26",
    explanation: [
      "Subtract 7 from both sides: 3x = 15.",
      "The question asks for 6x − 4, not x. Since 6x is 2 × 3x, 6x = 2 × 15 = 30.",
      "Then 6x − 4 = 30 − 4 = 26.",
    ],
    strategy:
      "Read the last line of the question before solving. The SAT often asks for an expression, not the variable itself, and the answer choices include the value of x or 6x to catch students who stop early. Look for a shortcut that gets you directly to the expression.",
    publishedDate: "2026-10-05",
    relatedSundayClass: "Free Digital SAT Math class: Algebra and linear equations",
    ctaUrl: "/free-sunday-classes?class=digital_sat#rsvp",
  },
  {
    testType: "SHSAT",
    topic: "Revising/Editing: sentence boundaries",
    question:
      "Which revision of the sentence corrects the error in punctuation? “The students finished the practice test early, they reviewed every question they had skipped.”",
    choices: [
      "The students finished the practice test early they reviewed every question they had skipped.",
      "The students finished the practice test early; they reviewed every question they had skipped.",
      "The students finished the practice test early, and, they reviewed every question they had skipped.",
      "The students, finished the practice test early, they reviewed every question they had skipped.",
    ],
    correctAnswer:
      "The students finished the practice test early; they reviewed every question they had skipped.",
    explanation: [
      "The original sentence joins two complete sentences with only a comma. That is a comma splice.",
      "A semicolon can correctly join two closely related independent clauses, so choice B fixes the error.",
      "Choice A removes the comma and creates a run-on. Choice C adds an unnecessary comma after “and.” Choice D adds a comma between the subject and verb and keeps the splice.",
    ],
    strategy:
      "Cover the punctuation mark and check both sides. If each side could stand alone as a sentence, you need a period, a semicolon, or a comma plus a conjunction like “and,” “but,” or “so.”",
    publishedDate: "2026-09-28",
    relatedSundayClass: "Free SHSAT ELA class: Revising/Editing and grammar",
    ctaUrl: "/free-sunday-classes?class=shsat#rsvp",
  },
  {
    testType: "Digital SAT",
    topic: "Reading and Writing: transitions",
    question:
      "Bees pollinate many of the crops that people rely on for food. ______ a steep decline in bee populations could threaten food supplies around the world. Which choice completes the text with the most logical transition?",
    choices: ["However,", "Consequently,", "For instance,", "Similarly,"],
    correctAnswer: "Consequently,",
    explanation: [
      "The first sentence states a cause: bees pollinate crops people need. The second sentence states an effect: losing bees could threaten food supplies.",
      "“Consequently” signals a result, so it fits the cause-and-effect relationship.",
      "“However” signals contrast, “For instance” introduces an example, and “Similarly” introduces a comparison. None match how the two sentences relate.",
    ],
    strategy:
      "Before looking at the choices, describe the relationship between the sentences in your own words: contrast, example, addition, or result. Then pick the transition that matches your label.",
    publishedDate: "2026-09-21",
    relatedSundayClass: "Free Digital SAT Reading & Writing class: transitions and logic",
    ctaUrl: "/free-sunday-classes?class=digital_sat#rsvp",
  },
]

function todayInNewYork(now: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(now)
}

/** Published questions, newest first. */
export function getPublishedPractice(now = new Date()) {
  const today = todayInNewYork(now)
  return WEEKLY_PRACTICE.filter((q) => q.publishedDate <= today).sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
}

/** Newest published, non-archived question across both tests (homepage teaser and sitemap). */
export function getCurrentPractice(now = new Date()) {
  return getPublishedPractice(now).find((q) => !q.archived)
}

/** Published questions for one test, newest first. */
export function getPracticeForTest(testType: WeeklyPracticeTest, now = new Date()) {
  return getPublishedPractice(now).filter((q) => q.testType === testType)
}

/**
 * The featured question for a test is its newest published entry, unless that entry has been archived.
 * Everything else for that test, including an archived newest entry, belongs to the archive.
 */
export function getPracticeSplit(testType: WeeklyPracticeTest, now = new Date()) {
  const [newest, ...rest] = getPracticeForTest(testType, now)
  if (!newest) return { featured: undefined, archive: [] as WeeklyPracticeQuestion[] }
  return newest.archived ? { featured: undefined, archive: [newest, ...rest] } : { featured: newest, archive: rest }
}

export function formatPracticeDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${isoDate}T12:00:00Z`))
}

export const CHOICE_LETTERS = ["A", "B", "C", "D", "E", "F"]
