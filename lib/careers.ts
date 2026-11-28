export const CAREERS_PATH = "/careers"
export const CAREERS_SEASON = "Seasonal teaching opportunities, February–March 2027."
export const APPLICATIONS_NOTICE = "Online applications opening soon."

export type CareerOpening = {
  slug: string
  title: string
  shortTitle: string
  employmentType: "Part-time"
  format: string
  location: string
  schedule: string
  summary: string
  responsibilities: string[]
  qualifications: string[]
}

// Worker classification and compensation are intentionally not published until the owner approves them.
export const CAREER_OPENINGS: CareerOpening[] = [
  {
    slug: "shsat-instructor",
    title: "Part-Time SHSAT Instructor",
    shortTitle: "SHSAT Instructor",
    employmentType: "Part-time",
    format: "In person",
    location: "Astoria, Queens",
    schedule: "Mondays and Wednesdays, 5:30–8:30 PM",
    summary: "Teach SHSAT Math, ELA, and guided practice to small classes of up to 12 students at our Astoria classroom.",
    responsibilities: [
      "Deliver prepared SHSAT Math and ELA lessons",
      "Lead guided practice and review homework",
      "Track attendance and flag students who need extra support",
      "Follow AhmedPrep's curriculum and classroom standards",
    ],
    qualifications: [
      "Strong command of SHSAT Math and ELA content",
      "Classroom teaching or group tutoring experience",
      "Reliable availability for the full schedule",
      "Clear, patient communication with middle school students",
    ],
  },
  {
    slug: "digital-sat-instructor",
    title: "Part-Time Digital SAT Instructor",
    shortTitle: "Digital SAT Instructor",
    employmentType: "Part-time",
    format: "Live online",
    location: "Online via Zoom",
    schedule: "Tuesdays and Thursdays, 6:30–9:30 PM",
    summary: "Teach Digital SAT Math and Reading & Writing to small live online classes of up to 12 students.",
    responsibilities: [
      "Deliver prepared Digital SAT Math and Reading & Writing lessons",
      "Model Desmos and test-taking strategies during live practice",
      "Track attendance and flag students who need extra support",
      "Follow AhmedPrep's curriculum and classroom standards",
    ],
    qualifications: [
      "Strong command of Digital SAT Math and Reading & Writing content",
      "Experience teaching or tutoring high school students",
      "Comfort leading an engaging class on Zoom",
      "Reliable availability for the full schedule",
    ],
  },
]

export const careerPath = (slug: string) => `${CAREERS_PATH}/${slug}`
export const getCareerOpening = (slug: string) => CAREER_OPENINGS.find((opening) => opening.slug === slug)
