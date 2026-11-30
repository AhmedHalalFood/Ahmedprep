import { cohortSpan, findCohort, formatDate, formatLongDate } from "@/lib/cohorts-2027"

/** Seasonal instructor assignments begin in February; the end date always follows the approved cohort calendar. */
export const TEACHING_WINDOW_START = "February"

export function teachingWindowFor(cohortId: string) {
  const cohort = findCohort(cohortId)
  if (!cohort) throw new Error(`Unknown Winter 2027 cohort for Careers: ${cohortId}`)
  return `${TEACHING_WINDOW_START}–${formatDate(cohortSpan(cohort).endIso)}`
}

export const CAREERS_PATH = "/careers"
export const CAREERS_SEASON = "Seasonal teaching opportunities for Winter 2027."
export const APPLICATIONS_NOTICE = "Online applications opening soon."
export const ASSIGNMENT_TYPE = "Seasonal"
export const MAKEUP_APPROVAL_NOTE = "Subject to approval"

export type ClassSegment = { minutes: number; subject: string }

export type CareerOpening = {
  slug: string
  title: string
  /** Winter 2027 cohort this instructor teaches; makeup dates are read from the enrollment calendar. */
  cohortId: string
  employmentType: "Part-time"
  format: string
  location: string
  schedule: string
  teachingWindow: string
  summary: string
  classStructure: ClassSegment[]
  responsibilities: string[]
  qualifications: string[]
}

// Worker classification and compensation are intentionally not published until the owner approves them.
export const CAREER_OPENINGS: CareerOpening[] = [
  {
    slug: "shsat-instructor",
    title: "Part-Time SHSAT Instructor",
    cohortId: "winter-shsat-weekday",
    employmentType: "Part-time",
    format: "In person",
    location: "Astoria, Queens",
    schedule: "Mondays and Wednesdays, 5:30–8:30 PM",
    teachingWindow: teachingWindowFor("winter-shsat-weekday"),
    summary:
      "Seasonal role teaching SHSAT Math, ELA, and guided practice to small classes of up to 12 students at our Astoria classroom.",
    classStructure: [
      { minutes: 75, subject: "Math" },
      { minutes: 75, subject: "ELA" },
      { minutes: 30, subject: "Guided practice" },
    ],
    responsibilities: [
      "Deliver prepared SHSAT Math and ELA lessons",
      "Lead guided practice and review homework",
      "Track attendance and flag students who need extra support",
      "Follow AhmedPrep's curriculum and classroom standards",
    ],
    qualifications: [
      "Strong command of SHSAT Math and ELA content",
      "Familiarity with the NYC SHSAT format",
      "Classroom teaching or group tutoring experience",
      "Reliable availability for the full schedule",
      "Clear, patient communication with middle school students",
    ],
  },
  {
    slug: "digital-sat-instructor",
    title: "Part-Time Digital SAT Instructor",
    cohortId: "winter-dsat-weekday",
    employmentType: "Part-time",
    format: "Live online",
    location: "Online via Zoom",
    schedule: "Tuesdays and Thursdays, 6:30–9:30 PM",
    teachingWindow: teachingWindowFor("winter-dsat-weekday"),
    summary:
      "Seasonal role teaching Digital SAT Math, Reading and Writing, and guided practice to small live online classes of up to 12 students.",
    classStructure: [
      { minutes: 75, subject: "Math" },
      { minutes: 75, subject: "Reading and Writing" },
      { minutes: 30, subject: "Guided practice" },
    ],
    responsibilities: [
      "Deliver prepared Digital SAT Math and Reading & Writing lessons",
      "Model Desmos and test-taking strategies during live practice",
      "Track attendance and flag students who need extra support",
      "Follow AhmedPrep's curriculum and classroom standards",
    ],
    qualifications: [
      "Strong command of Digital SAT Math and Reading & Writing content",
      "Familiarity with College Board Bluebook, Desmos, and the adaptive Digital SAT structure",
      "Experience teaching or tutoring high school students",
      "Comfort leading an engaging class on Zoom",
      "Reliable availability for the full schedule",
    ],
  },
]

export type MakeupDate = { label: string; time: string; approved: boolean }

export function makeupDatesFor(opening: CareerOpening): MakeupDate[] {
  const cohort = findCohort(opening.cohortId)
  if (!cohort) return []
  return cohort.makeups.map(({ iso, time, approved }) => ({ label: formatLongDate(iso), time, approved }))
}

export const TEACHING_EXPERIENCE = [
  {
    title: "Small classes",
    body: "Every class is capped at 12 students, so you can know each student's strengths and give real feedback during the session.",
  },
  {
    title: "Prepared curriculum",
    body: "Lessons, practice sets, and homework are prepared by AhmedPrep. Your focus is clear teaching and student progress, not lesson writing.",
  },
  {
    title: "A consistent structure",
    body: "Each three-hour session follows the same sequence: 75 minutes of Math, 75 minutes of verbal skills, and 30 minutes of guided practice.",
  },
  {
    title: "Founder-led program",
    body: "AhmedPrep's founder leads the program and sets the classroom standards, so you always know who to go to with questions about a lesson or a student.",
  },
]

export const HIRING_STEPS = [
  { title: "Apply online", body: "Submit a short application once online applications open." },
  { title: "Introductory conversation", body: "A conversation about your teaching background, subject knowledge, and availability." },
  { title: "Sample lesson", body: "Teach a short portion of a prepared AhmedPrep lesson so we can see your classroom style." },
  { title: "Onboarding", body: "Review the curriculum, class routines, and student roster before your first session." },
]

export const HIRING_PROCESS_NOTE = "Each step will be confirmed when online applications open."

export const CAREERS_FAQ = [
  {
    q: "When can I apply?",
    a: "Online applications are opening soon. Both openings are listed on this page, and the application will be added here when it is available.",
  },
  {
    q: "When does teaching take place?",
    a: `The SHSAT role runs ${teachingWindowFor("winter-shsat-weekday")} on Mondays and Wednesdays from 5:30–8:30 PM in Astoria. The Digital SAT role runs ${teachingWindowFor("winter-dsat-weekday")} on Tuesdays and Thursdays from 6:30–9:30 PM on Zoom.`,
  },
  {
    q: "What are the makeup dates?",
    a: "Each role lists provisional makeup dates that preserve instruction lost to holiday closures. These dates are subject to approval and will be confirmed before teaching begins.",
  },
  {
    q: "Do I need to write my own lessons?",
    a: "No. AhmedPrep provides the curriculum, lesson materials, and practice sets. Instructors deliver prepared lessons and follow AhmedPrep's classroom standards.",
  },
  {
    q: "How large are the classes?",
    a: "Classes have up to 12 students, whether in person in Astoria, Queens or live online.",
  },
  {
    q: "Where can I find compensation details?",
    a: "Compensation details will be shared when online applications open.",
  },
]

export const careerPath = (slug: string) => `${CAREERS_PATH}/${slug}`
export const getCareerOpening = (slug: string) => CAREER_OPENINGS.find((opening) => opening.slug === slug)
