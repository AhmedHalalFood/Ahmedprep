import { NextResponse } from "next/server"

// Parent-facing PDF based on the approved Hunter Final Intensive syllabus text.
// The original Library PDF was not accessible as raw bytes during this preview implementation.
// This is a vector-text reproduction to be reviewed before publication.
const NAVY = [0.06, 0.17, 0.29]
const BLUE = [0.08, 0.33, 0.56]
const MUTED = [0.30, 0.40, 0.49]
const CREAM = [1, 0.976, 0.922]
const RED = [0.65, 0.10, 0.18]
type RGB = number[]

function pdfText(value: string) {
  return value.replace(/[^\x20-\x7e]/g, "-").replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)")
}
function rgb(color: RGB) { return color.map((x) => x.toFixed(3)).join(" ") }
function buildPdf() {
  const commands: string[] = []
  const fill = (color: RGB) => commands.push(rgb(color) + " rg")
  const rectangle = (x: number, y: number, w: number, h: number, color: RGB) => {
    fill(color); commands.push(x + " " + y + " " + w + " " + h + " re f")
  }
  const text = (value: string, x: number, y: number, size = 10, bold = false, color: RGB = NAVY) => {
    fill(color)
    commands.push("BT /" + (bold ? "F2" : "F1") + " " + size + " Tf 1 0 0 1 " + x + " " + y + " Tm (" + pdfText(value) + ") Tj ET")
  }
  const rule = (x1: number, y: number, x2: number, color: RGB = MUTED) => {
    commands.push(rgb(color) + " RG 0.5 w " + x1 + " " + y + " m " + x2 + " " + y + " l S")
  }

  rectangle(0, 749, 612, 43, NAVY)
  rectangle(36, 748, 540, 3, RED)
  text("AhmedPrep", 36, 765, 18, true, [1, 1, 1])
  text("HUNTER 2027 | PARENT SYLLABUS", 340, 767, 9, true, [1, 1, 1])
  text("World-Class Prep at an Affordable Price", 36, 724, 9, false, BLUE)
  text("Hunter Final Intensive", 36, 698, 23, true)
  text("Hunter College High School entrance exam preparation", 36, 681, 10, false, MUTED)

  rectangle(36, 622, 540, 48, CREAM)
  text("DATES", 47, 655, 8, true, MUTED)
  text("Dec 26-31, 2026", 47, 638, 10, true)
  text("TIME / FORMAT", 180, 655, 8, true, MUTED)
  text("10 AM-1 PM ET | Live online", 180, 638, 9, true)
  text("CLASS TIME", 394, 655, 8, true, MUTED)
  text("18 hours", 394, 638, 10, true)
  text("TUITION", 501, 655, 8, true, MUTED)
  text("$695", 501, 638, 12, true)

  text("A rigorous six-day program for advanced sixth-grade students, combining critical", 36, 602, 9.5)
  text("reading, no-calculator mathematics, writing instruction and individualized feedback.", 36, 588, 9.5)

  text("Six-day instructional plan", 36, 562, 13, true)
  rule(36, 553, 576, RED)

  const days = [
    ["01", "Sat, Dec 26", "Diagnostic & foundation", "Baseline reading and math; number sense, textual", "evidence; narrative writing."],
    ["02", "Sun, Dec 27", "Inference & proportional reasoning", "Character motivation, fractions, ratios, percentages", "and descriptive writing."],
    ["03", "Mon, Dec 28", "Literary analysis & algebra", "Tone, symbolism, equations, patterns, sequences", "and reflective writing."],
    ["04", "Tue, Dec 29", "Critical reading & geometry", "Scientific evidence, arguments, geometry, counting,", "probability and persuasive writing."],
    ["05", "Wed, Dec 30", "Advanced reasoning & strategy", "Poetry, paired texts, competition-style math, pacing", "and creative writing."],
    ["06", "Thu, Dec 31", "Cumulative benchmark", "50 reading questions, 30 math questions and a timed", "composition; readiness evaluation."],
  ]
  days.forEach((d, index) => {
    const top = 546 - index * 50
    if (index % 2 === 0) rectangle(36, top - 44, 540, 46, CREAM)
    text(d[0], 45, top - 17, 13, true, RED)
    text(d[1], 79, top - 16, 9, true, MUTED)
    text(d[2], 205, top - 13, 10, true)
    text(d[3], 205, top - 28, 8.1)
    text(d[4], 205, top - 39, 8.1)
  })
  rule(36, 245, 576, RED)
  text("What students receive", 36, 226, 11, true)
  text("How progress is measured", 316, 226, 11, true)
  text("282 original multiple-choice questions:", 36, 210, 8.8)
  text("160 reading + 122 mathematics;", 36, 197, 8.8)
  text("six writing assignments, classroom", 36, 184, 8.8)
  text("practice, homework and feedback.", 36, 171, 8.8)
  text("Baseline diagnostic, corrective practice,", 316, 210, 8.8)
  text("skill-level accuracy, pacing, 25-point", 316, 197, 8.8)
  text("writing rubric and an individual", 316, 184, 8.8)
  text("readiness report after final benchmark.", 316, 171, 8.8)

  text("The AhmedPrep Way of Learning", 36, 144, 11, true)
  text("Diagnose > Teach > Practice > Explain > Correct > Re-test > Track > Master", 36, 130, 8.5, true, BLUE)
  text("Next step: January Mock Exam Academy (Jan 2-24, 2027), offered separately.", 36, 105, 9)
  rule(36, 88, 576, [0.80, 0.84, 0.88])
  text("AhmedPrep.com | (347) 479-5020 | Tariq@ahmedprep.com", 36, 73, 8.5, true)
  text("Independent preparation program. Not affiliated with or endorsed by Hunter College", 36, 53, 7.7, false, MUTED)
  text("High School. Original AhmedPrep assessments, not official exams. Admission not guaranteed.", 36, 41, 7.7, false, MUTED)

  const stream = commands.join("\n") + "\n"
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    "<< /Length " + new TextEncoder().encode(stream).length + " >>\nstream\n" + stream + "endstream",
  ]
  let output = "%PDF-1.4\n"
  const offsets = [0]
  objects.forEach((object, i) => {
    offsets.push(new TextEncoder().encode(output).length)
    output += (i + 1) + " 0 obj\n" + object + "\nendobj\n"
  })
  const xref = new TextEncoder().encode(output).length
  output += "xref\n0 " + (objects.length + 1) + "\n0000000000 65535 f \n"
  for (let i = 1; i < offsets.length; i++) output += String(offsets[i]).padStart(10, "0") + " 00000 n \n"
  output += "trailer\n<< /Size " + (objects.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF\n"
  return new TextEncoder().encode(output)
}

export function GET(request: Request) {
  const download = new URL(request.url).searchParams.has("download")
  return new NextResponse(Buffer.from(buildPdf()), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": (download ? "attachment" : "inline") + '; filename="AhmedPrep_Hunter_Final_Intensive_2027_Parent_Syllabus.pdf"',
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  })
}
