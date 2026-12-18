export const received = "Thank you for requesting your free Hunter diagnostic assessment. AhmedPrep will contact you with assessment access instructions and the next steps."
export const consent = "I confirm that I am the student’s parent or legal guardian. I have read the Privacy Policy and consent to AhmedPrep collecting, storing and using the submitted information to process this diagnostic request and contact me about the assessment. I understand that the assessment is complimentary and that submitting this request does not confirm enrollment or automatically grant assessment access."
export const grades = ["Kindergarten", ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`)]
export const fields = {
  studentName: ["Student’s full name", 100],
  grade: ["Current grade", 20],
  parentName: ["Parent or guardian’s full name", 100],
  email: ["Parent’s email address", 254],
  phone: ["Parent’s telephone number", 30],
  school: ["School name", 150],
  experience: ["Previous Hunter preparation experience", 500],
  comments: ["Questions or comments", 1000],
} as const
export const keys = Object.keys(fields) as (keyof typeof fields)[]
export const optional = new Set(["school", "experience", "comments"])
