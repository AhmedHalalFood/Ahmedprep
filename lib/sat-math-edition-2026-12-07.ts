import type { MathNode, QuizText, SATMathEdition, SATMathQuestion } from "./digital-sat-weekly-quiz.ts"

function expression(source: string): { math: MathNode } {
  if (source === "√(4x+1)=x−2") return {
    math: { tag: "mrow", children: [
      { tag: "msqrt", children: [expression("4x+1").math] }, expression("=x−2").math,
    ] },
  }
  if (source === "(x−4)²+(y+3)²=25") return {
    math: { tag: "mrow", children: [
      { tag: "msup", children: [expression("(x−4)").math, expression("2").math] },
      expression("+").math,
      { tag: "msup", children: [expression("(y+3)").math, expression("2").math] },
      expression("=25").math,
    ] },
  }
  const tokens = source.match(/\d+(?:\.\d+)?(?:\^\d+)?|[a-z](?:\^\d+)?|[^\s]/gi) ?? []
  function atom(token: string): MathNode {
    const [base, power] = token.split("^")
    const node: MathNode = { tag: /^\d/.test(base) ? "mn" : /^[a-z]$/i.test(base) ? "mi" : "mo", children: [base] }
    return power ? { tag: "msup", children: [node, { tag: "mn", children: [power] }] } : node
  }
  return { math: { tag: "mrow", children: tokens.map(atom) } }
}

function mathText(text: string): QuizText {
  return text.split(/\$([^$]+)\$/).map((part, index) => index % 2 ? expression(part) : part)
}

type Shared = Pick<SATMathQuestion, "topic" | "domain" | "trap" | "strategy">
type DraftQuestion = Shared & {
  prompt: string
  explanation: readonly string[]
} & (
  | { choices: readonly [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3; wrong: readonly string[] }
  | { accepted: readonly [string, ...string[]]; answer: QuizText }
)

const [algebra, advanced, data, geometry] = [
  "Algebra", "Advanced Math", "Problem-Solving and Data Analysis", "Geometry and Trigonometry",
] as const

const questions: readonly DraftQuestion[] = [
  {
    domain: algebra, topic: "Equivalent linear systems",
    prompt: "The lines $6x−4y=14$ and $(k+1)x−6y=2m+1$ share infinitely many points. What is the value of $2m−k$?",
    accepted: ["12"], answer: "$12$",
    explanation: ["The y-coefficients fix the scale factor at 3/2. For coincident lines, both the x-coefficient and the constant must scale by that factor.", "Then $k+1=9$ and $2m+1=21$. Therefore $k=8$, $m=10$, and $2m−k=12$."],
    strategy: "Use the known coefficient ratio to find both missing values.",
    trap: "Both expressions include a constant offset. Subtract 1 before using either one.",
  },
  {
    domain: algebra, topic: "Rates and break-even points",
    prompt: "Plan A costs 38 dollars plus 0.45 dollars per minute above 100 minutes. Plan B costs 23 dollars plus 0.60 dollars per minute above 60 minutes. For how many total minutes do the plans cost the same?",
    choices: ["$40$", "$75$", "$85$", "$100$"], correctIndex: 2,
    wrong: ["40 comes from extending both overage equations below their thresholds. At 40 minutes both plans still charge their different base rates.", "75 adds the 15-dollar base-price difference directly to 60 minutes. Divide 15 dollars by 0.60 dollars per minute first.", "100 assumes equality occurs when A starts charging overage. At 100 minutes A costs 38 dollars and B costs 47 dollars."],
    explanation: ["Below 60 minutes the plans differ by 15 dollars. From 60 to 100 minutes, A is flat at 38 dollars. Solving $23+0.60(m−60)=38$ gives $m=85$. Above 100 minutes B already costs more and rises faster, so there is no second equality."],
    strategy: "Check thresholds before selecting a linear equation for each plan.",
    trap: "Each per-minute charge starts only after that plan’s included minutes.",
  },
  {
    domain: algebra, topic: "Solving for a linear combination",
    prompt: "If $5x−2y=19$ and $3x+4y=1$, what is the value of $6x−5y+7$?",
    choices: ["$25$", "$28$", "$35$", "$63$"], correctIndex: 2,
    wrong: ["25 subtracts the right sides without first weighting the first equation by 3.", "28 is the value of the linear combination before adding 7.", "63 results from adding 7 to 56 without dividing 56 by 2."],
    explanation: ["Triple the first equation and subtract the second: $12x−10y=56$.", "Divide by 2 to get $6x−5y=28$. Adding 7 gives 35."],
    strategy: "Double the requested variable terms first to spot integer weights for the equations.",
    trap: "Halve the derived expression before applying the outside constant.",
  },
  {
    domain: advanced, topic: "Quadratic roots and coefficients",
    prompt: "The equation $6x^2−kx+36=0$ has two positive real roots. The larger root is 1 more than twice the smaller root. What is $k$?",
    choices: ["$5.5$", "$30$", "$33$", "$6$"], correctIndex: 2,
    wrong: ["5.5 is the sum of the roots. The coefficient k is six times that sum.", "30 uses 2 and 3 because their product is 6. Those roots are consecutive, but the larger root must be one more than twice the smaller.", "6 confuses the product of the roots with the middle coefficient, which depends on their sum."],
    explanation: ["Let r be the smaller root. The product of the roots is $36÷6=6$, so $r(2r+1)=6$.", "Factor $2r^2+r−6$ as $(2r−3)(r+2)$. Positivity gives $r=1.5$, and the larger root is 4.", "The sum is $5.5=k÷6$, so $k=33$."],
    strategy: "Use the root product and the given relationship to find both roots. Use the root sum only after that.",
    trap: "Keep the leading coefficient when converting the sum of the roots back to k.",
  },
  {
    domain: advanced, topic: "Exponential growth",
    prompt: "A quantity grows by the same percentage each year. It is 720 at the end of year 2. The sum of its year-end values for years 3 and 4 is 2,700. What was the quantity at the end of year 1?",
    accepted: ["480"], answer: "$480$",
    explanation: ["If r is the annual multiplier, the next two values are $720r$ and $720r^2$. Dividing their sum by 720 gives $r+r^2=3.75$.", "The quadratic factors as $(r−1.5)(r+2.5)=0$. Growth requires a multiplier greater than 1, so $r=1.5$. The year-1 value is $720÷1.5=480$."],
    strategy: "Write consecutive values as consecutive powers of the same multiplier.",
    trap: "2,700 is a sum, so dividing it by 720 does not give either year's multiplier.",
  },
  {
    domain: advanced, topic: "Radical equations",
    prompt: "A nonnegative real number $x$ satisfies $√(4x+1)=x−2$. What is the value of $x^2−8x$?",
    accepted: ["-3"], answer: "$−3$",
    explanation: ["The right-hand side must be nonnegative, so $x≥2$. Squaring gives $4x+1=x^2−4x+4$, which rearranges to $x^2−8x=−3$.", "The squared equation has roots 4 plus or minus the square root of 13. Only the larger root is at least 2, so it satisfies the original equation."],
    strategy: "Rearrange to the requested expression before trying to isolate x.",
    trap: "Squaring admits an extra root. Check the original sign restriction.",
  },
  {
    domain: data, topic: "Weighted percentages",
    prompt: "In an initial survey, 40% of respondents chose option A. Of 30 additional respondents, 24 chose A, raising the combined share to 52%. How many respondents were in the initial survey?",
    choices: ["$60$", "$70$", "$100$", "$120$"], correctIndex: 1,
    wrong: ["60 results from dividing the 24 additional A responses by the original 40% share.", "100 is the combined sample size after adding 30.", "120 results from adding all 30 new respondents to the A count."],
    explanation: ["If n is the initial sample size, the final A count is $0.40n+24$ and the final sample size is $n+30$.", "Set $0.40n+24=0.52(n+30)$. This gives $8.4=0.12n$, so $n=70$. Verify that 52 of 100 combined respondents chose A."],
    strategy: "Clear the denominator by writing part = share × whole.",
    trap: "Add 24 to the numerator and 30 to the denominator.",
  },
  {
    domain: data, topic: "Conditional probability",
    prompt: "A club has 120 members. Of those, 65 use the gym, 48 use the pool, and 27 use both. A first member is chosen uniformly at random from members who use exactly one facility. A second member is chosen uniformly at random from the remaining members who use at least one facility. What is the probability that the two selected members share no facility? Enter the exact fraction.",
    accepted: ["1596/5015"], answer: [{ math: { tag: "mfrac", children: [expression("1596").math, expression("5015").math] } }],
    explanation: ["There are $65−27=38$ gym-only members and $48−27=21$ pool-only members. The first draw has $38+21=59$ eligible members. The second draw has $65+48−27−1=85$ eligible members.", "The two valid ordered outcomes are gym-only then pool-only, or pool-only then gym-only. Each has $38×21$ favorable ordered pairs. The total number of ordered pairs is $59×85$, giving 1596 out of 5015."],
    strategy: "Count favorable ordered pairs in the two possible orders. Use separate sample-space counts for the two draws.",
    trap: "The second draw includes members who use both facilities, and the first member cannot be drawn again.",
  },
  {
    domain: geometry, topic: "Circle equations and tangency",
    prompt: "A line of the form $3x−4y=c$ is tangent to the circle $x^2+y^2−8x+6y=0$. The point of tangency lies above the center of the circle. What is $c$?",
    choices: ["$19$", "$−1$", "$4$", "$49$"], correctIndex: 1,
    wrong: ["19 subtracts the radius directly from 24, as though (3, −4) were a unit normal.", "4 subtracts only the change from the y term, assuming the tangent point is directly above the center.", "49 uses the positive normal direction, which reaches the lower point of tangency."],
    explanation: ["Complete the squares to obtain $(x−4)²+(y+3)²=25$. The center is (4, −3) and the radius is 5.", "A vector perpendicular to $3x−4y=c$ is (3, −4), which has length 5. For the upper point, move in the opposite direction, by (−3, 4). The tangent point is (1, 1).", "Substitute to obtain $c=3(1)−4(1)=−1$."],
    strategy: "Find the center and scale a normal vector to the radius. Choose the normal that points toward the specified side.",
    trap: "The upper point for an oblique tangent is offset in both coordinates.",
  },
  {
    domain: geometry, topic: "Similarity and right triangles",
    prompt: "An altitude from the right-angle vertex of a triangle splits its hypotenuse into segments of lengths 9 and 16. What is the area of the triangle?",
    choices: ["$72$", "$96$", "$150$", "$300$"], correctIndex: 2,
    wrong: ["72 is half of the altitude squared, so it incorrectly uses the altitude as both base and height.", "96 is the area of the subtriangle with base 16 and altitude 12.", "300 is base times height without the factor of one-half."],
    explanation: ["The two smaller right triangles are similar. With h the common altitude, the corresponding-leg ratios give $9÷h=h÷16$.", "So $h^2=144$ and $h=12$. The entire base is $9+16=25$ and the area is $25×12÷2=150$."],
    strategy: "Remember: hypotenuse altitude is the geometric mean of the two pieces.",
    trap: "Use the entire hypotenuse when finding the area of the original triangle.",
  },
]

const reviewAids = [
  ["Same line, same scale.", ["6x-4y=14", "9x-6y=21"], "The lines coincide. Use the coefficient ratio to derive the parameters before graphing."],
  ["Base plus excess.", ["y=38+0.45max(0,x-100)", "y=23+0.60max(0,x-60)"], "For x ≥ 0, the intersection is (85, 38). Graph with a window near x = 85 and y = 38."],
  ["Match the target, then scale.", ["5x-2y=19", "3x+4y=1", "6(3)-5(-2)+7"], "The intersection is (3, −2); the expression evaluates to 35."],
  ["Product first, sum second.", ["y=6x^2-33x+36"], "The x-intercepts are 1.5 and 4. Check that 4 is one more than twice 1.5."],
  ["One more year, one more factor.", ["y=x+x^2", "y=2700/720", "720/1.5"], "The positive intersection has x = 1.5. The final expression returns 480."],
  ["Square, then beware.", ["y=sqrt(4x+1)", "y=x-2", "(4+sqrt(13))^2-8(4+sqrt(13))"], "Only the intersection near x = 7.606 is valid. The last expression evaluates to −3."],
  ["Part equals share times whole.", ["y=0.40x+24", "y=0.52(x+30)"], "The intersection is (70, 52). Use the x-coordinate for the initial sample."],
  ["Filter, order, then divide.", ["2*38*21/(59*85)"], "Use the calculator to verify the arithmetic. Enter the exact fraction 1596/5015."],
  ["The radius meets the tangent at a right angle.", ["x^2+y^2-8x+6y=0", "3x-4y=-1", "y+3=(-4/3)(x-4)", "abs(3*4-4*(-3)+1)/sqrt(3^2+4^2)"], "The candidate line touches the circle at (1, 1), above (4, −3). The last expression verifies that the center is exactly one radius from the line."],
  ["Altitude squared equals piece times piece.", ["sqrt(9*16)", "(9+16)*sqrt(9*16)/2"], "The altitude is 12 and the area is 150."],
] as const

export const december7Edition: SATMathEdition = {
  kind: "math",
  date: "2026-12-07",
  approval: { reviewer: "Mr. Tariq Ahmed" },
  questions: questions.map((question, index): SATMathQuestion => {
    const common = {
      id: `math-2026-12-07-${index + 1}`,
      section: "Math" as const,
      difficulty: "Hard" as const,
      domain: question.domain,
      topic: question.topic,
      prompt: mathText(question.prompt),
      explanation: question.explanation.map(mathText),
      strategy: question.strategy,
      trap: question.trap,
      mnemonic: reviewAids[index][0],
      desmos: { input: reviewAids[index][1], result: reviewAids[index][2] },
    }
    if ("accepted" in question) return {
      ...common, format: "response", accepted: question.accepted,
      answer: typeof question.answer === "string" ? mathText(question.answer) : question.answer,
    }
    const [a, b, c, d] = question.choices
    let wrongIndex = 0
    const distractorAnalysis = Object.fromEntries(question.choices.flatMap((_, index) =>
      index === question.correctIndex ? [] : [[index, question.wrong[wrongIndex++]]]))
    return { ...common, choices: [mathText(a), mathText(b), mathText(c), mathText(d)], correctIndex: question.correctIndex, distractorAnalysis }
  }),
}
