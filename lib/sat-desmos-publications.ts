type PublicationApproval = {
  reviewer: "Mr. Ahmed"
  reviewedRevision: string
  approvedOn: string
}

const studentPublications = [
  { title: "Digital SAT Desmos Mastery Handbook", filename: "desmos-mastery-handbook.pdf" },
  { title: "Desmos Mastery Student Workbook", filename: "desmos-mastery-student-workbook.pdf" },
] as const

// Set this only after approval of the exact curriculum and both student PDFs.
// Add the two approved files under public/resources/desmos in the same release.
const approval: PublicationApproval | null = null

export function getPublishedDesmosStudentPublications() {
  return approval === null ? [] : studentPublications
}
