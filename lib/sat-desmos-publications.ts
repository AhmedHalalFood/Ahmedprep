type PublicationApproval = {
  reviewer: "Mr. Ahmed"
  reviewedRevision: string
  approvedOn: string
}

const studentPublications = [
  { title: "Digital SAT Desmos Mastery Handbook", navigationLabel: "Free Desmos Handbook", filename: "desmos-mastery-handbook.pdf", pages: 19, sha256: "f6e3c529e6848a566c37c0be510b0cd4e4558d01ba33062f38301c9e301b02b6" },
  { title: "Desmos Mastery Student Workbook", navigationLabel: "Free Student Workbook", filename: "desmos-mastery-student-workbook.pdf", pages: 15, sha256: "5ad1506f04521faecfd34a0ef68f2cba34b87c46493d84e9317a43c9b9748a7a" },
] as const

// Set this only after approval of the exact curriculum and both student PDFs.
// Add the two approved files under public/resources/desmos in the same release.
export const desmosPublicationApproval: PublicationApproval | null = {
  reviewer: "Mr. Ahmed",
  reviewedRevision: "89343c1c99d61584a8dd953ee54d54f830868a67",
  approvedOn: "2026-12-03",
}

export function getPublishedDesmosStudentPublications() {
  return desmosPublicationApproval === null ? [] : studentPublications
}
