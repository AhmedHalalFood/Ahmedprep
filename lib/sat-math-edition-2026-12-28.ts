import type { SATMathEdition, SATMathQuestion } from "./digital-sat-weekly-quiz.ts"

// Draft for academic review only. Do not import into the public registry until approved.
const [algebra, advanced, data, geometry] = [
  "Algebra", "Advanced Math", "Problem-Solving and Data Analysis", "Geometry and Trigonometry",
] as const
type DraftOf<T> = T extends unknown ? Omit<T, "id" | "section" | "difficulty"> : never
type Draft = DraftOf<SATMathQuestion>
const questions: Draft[] = [
  {
    domain: algebra, topic: "Linear inequalities and integer constraints",
    prompt: "A workshop charges Plan A customers 45 dollars plus 7 dollars per session and Plan B customers 21 dollars plus 11 dollars per session. What is the least whole number of sessions for which Plan A costs at least 18 dollars less than Plan B?",
    format: "response", accepted: ["11"], answer: "11",
    explanation: ["Write 45 + 7n ≤ 21 + 11n − 18.", "Rearrange: 42 ≤ 4n, so n ≥ 10.5. The least whole number is 11.", "At 11 sessions the difference is 20 dollars; at 10 it is only 16 dollars."],
    strategy: "Translate the required savings into an inequality before solving.", trap: "Do not round down when a minimum threshold must be met.",
    mnemonic: "Minimum threshold? Round up.",
    desmos: { input: ["y=45+7x", "y=21+11x-18"], result: "Intersection x = 10.5. Check the next integer, 11." },
  },
  {
    domain: algebra, topic: "Systems and target expressions",
    prompt: "For real numbers x and y, 4x + 3y = 29 and 2x − 5y = −5. What is the value of 18x − 6y?",
    choices: ["24", "48", "72", "87"], correctIndex: 2,
    distractorAnalysis: { 0: "24 is the sum of the two equations before multiplying by 3.", 1: "48 is twice that sum rather than three times.", 3: "87 is three times the first right-hand side alone." },
    explanation: ["Add the equations: 6x − 2y = 24.", "Multiply by 3 to match the target: 18x − 6y = 72."],
    strategy: "Match the requested expression using combinations of the given equations.", trap: "Solving separately is possible but wastes time; do not omit the final scale.",
    mnemonic: "Target first, scale last.",
    desmos: { input: ["4x+3y=29", "2x-5y=-5", "18(5)-6(3)"], result: "The lines meet at (5, 3); the target equals 72." },
  },
  {
    domain: algebra, topic: "Linear functions and relationships",
    prompt: "The linear functions f and g satisfy f(2) = 5, f(9) = 26, g(7) = 20, and g(10) = 8. For what value of x is 2f(x) = g(x)?",
    choices: ["4", "5", "7", "10"], correctIndex: 1,
    distractorAnalysis: { 0: "At x = 4, 2f(x) = 22 but g(x) = 32.", 2: "At x = 7, f and g are equal, but 2f is not equal to g.", 3: "10 is the coefficient of x after rearranging, not the solution." },
    explanation: ["The slopes are 21/7 = 3 and −12/3 = −4. Thus f(x) = 3x − 1 and g(x) = −4x + 48.", "Solve 6x − 2 = −4x + 48. Then 10x = 50, so x = 5."],
    strategy: "Use two points to determine each function; compare the requested expressions.", trap: "The intersection of f and g is not the intersection of 2f and g.",
    mnemonic: "Slope, intercept, target.",
    desmos: { input: ["f(x)=3x-1", "g(x)=-4x+48", "y=2f(x)", "y=g(x)"], result: "The last two graphs intersect at (5, 28)." },
  },
  {
    domain: advanced, topic: "Quadratic roots and minimum",
    prompt: "A quadratic function p has zeros −2 and 10, and p(1) = −54. What is the minimum value of p?",
    choices: ["−72", "−54", "−36", "−18"], correctIndex: 0,
    distractorAnalysis: { 1: "−54 is the given value at x = 1, not the vertex.", 2: "−36 is the minimum if the leading coefficient is incorrectly assumed to be 1.", 3: "−18 does not account for the squared half-width between the roots." },
    explanation: ["Write p(x) = a(x + 2)(x − 10). Since p(1) = −27a = −54, a = 2.", "The vertex is halfway between the roots, x = 4. Then p(4) = 2(6)(−6) = −72. Since a > 0, this is the minimum."],
    strategy: "Use factored form and root symmetry; no expansion is needed.", trap: "Zeros alone do not determine the leading coefficient.",
    mnemonic: "Roots give width; point gives scale.",
    desmos: { input: ["p(x)=2(x+2)(x-10)"], result: "The vertex is (4, −72)." },
  },
  {
    domain: advanced, topic: "Rational equations and symmetric root expressions",
    prompt: "The two distinct real solutions of (x + 3)/(x − 2) = (2x + 1)/(x + 4) are r and s. What is r² + s²?",
    format: "response", accepted: ["128"], answer: "128",
    explanation: ["Exclude x = 2 and x = −4. Cross-multiply to get x² − 10x − 14 = 0.", "The roots have sum 10 and product −14. Neither excluded value satisfies the quadratic, and its discriminant is positive.", "r² + s² = (r + s)² − 2rs = 100 + 28 = 128."],
    strategy: "Use the sum and product of roots instead of finding two irrational roots.", trap: "Check excluded denominators after cross-multiplying.",
    mnemonic: "Sum square minus twice product.",
    desmos: { input: ["y=(x+3)/(x-2)", "y=(2x+1)/(x+4)", "10^2-2(-14)"], result: "There are two valid intersections, and the final expression is 128." },
  },
  {
    domain: advanced, topic: "Exponential functions from nonconsecutive values",
    prompt: "A positive exponential function h has the form h(t) = abᵗ, where a and b are positive constants. If h(2) = 288 and h(5) = 972, what is h(0) + h(4)?",
    choices: ["648", "840", "776", "936"], correctIndex: 2,
    distractorAnalysis: { 0: "648 is h(4) alone.", 1: "840 adds h(1) = 192 to h(4), shifting the initial value by one period.", 3: "936 adds h(2) = 288 to h(4) instead of h(0)." },
    explanation: ["The three-step ratio is 972/288 = 27/8. Therefore b = 3/2.", "h(0) = 288/(1.5)² = 128; h(4) = 288(1.5)² = 648.", "Add: 128 + 648 = 776."],
    strategy: "Find the multiplier by taking the root corresponding to the time gap.", trap: "The ratio between nonconsecutive values is not the one-step multiplier.",
    mnemonic: "Gap of k, root of k.",
    desmos: { input: ["b=(972/288)^(1/3)", "a=288/b^2", "a+a*b^4"], result: "b = 1.5, a = 128, and the sum is 776." },
  },
  {
    domain: data, topic: "Conditional probability with unequal group sizes",
    prompt: "In an illustrative laboratory experiment, 18 of 30 samples under condition A and 12 of 40 samples under condition B met a specified threshold. A condition is selected randomly, with equal probability for A and B. Then one sample from the selected condition is chosen uniformly. Given that the sample met the threshold, what is the probability that condition A was selected?",
    choices: ["3/5", "2/3", "3/7", "1/3"], correctIndex: 1,
    distractorAnalysis: { 0: "3/5 is A's success rate alone; it ignores the conditioning step.", 2: "3/7 is the proportion of all samples assigned to A, which is not the probability under the stated selection method.", 3: "1/3 is the conditional probability of B, rather than A." },
    explanation: ["The joint probability for A and success is (1/2)(18/30) = 0.30. For B and success it is (1/2)(12/40) = 0.15.", "Condition on success: 0.30/(0.30 + 0.15) = 2/3."],
    strategy: "Follow the selection process in order; multiply along each branch, then normalize.", trap: "The two conditions are selected equally even though their sample sizes differ.",
    mnemonic: "Multiply, add, divide.",
    desmos: { input: ["(0.5*18/30)/(0.5*18/30+0.5*12/40)"], result: "The probability is 2/3." },
  },
  {
    domain: data, topic: "Weighted mean and removing observations",
    prompt: "Group A has 18 observations with mean 42, and group B has 12 observations with mean 57. One observation is removed from each group. The removed observation from B is 15 greater than the removed observation from A. The mean of the remaining 28 observations is 48.5. What value was removed from A?",
    format: "response", accepted: ["33.5", "67/2"], answer: "33.5",
    explanation: ["The original total is 18(42) + 12(57) = 1,440.", "The remaining total is 28(48.5) = 1,358, so the two removed values sum to 82.", "Let x be the smaller removed value: x + (x + 15) = 82, hence x = 33.5."],
    strategy: "Convert means back to totals before adding or removing observations.", trap: "Do not average the two group means without weighting their sample sizes.",
    mnemonic: "Mean times count equals total.",
    desmos: { input: ["(18*42+12*57-28*48.5-15)/2"], result: "The removed A value is 33.5." },
  },
  {
    domain: geometry, topic: "Rectangles in semicircles and area",
    prompt: "A rectangle is inscribed in a semicircle of radius 13. Its lower two vertices are on the diameter, and its upper two vertices are on the curved arc. Its width is 3 times its height. What is its area?",
    choices: ["78", "104", "156", "169"], correctIndex: 2,
    distractorAnalysis: { 0: "78 is half the rectangle's area, as if it were a triangle.", 1: "104 uses twice the squared height instead of three times.", 3: "169 is the squared radius, not the rectangle's area." },
    explanation: ["Let the height be h. The half-width is 3h/2. The upper corners are symmetric about the semicircle's vertical radius.", "The Pythagorean theorem gives h² + (3h/2)² = 169, so (13/4)h² = 169 and h² = 52.", "The area is (3h)h = 156."],
    strategy: "Split the rectangle into two equal halves and use a radius as the hypotenuse.", trap: "The horizontal leg of the right triangle is half the rectangle's width.",
    mnemonic: "Half-width, full height.",
    desmos: { input: ["y=x^2+(3x/2)^2", "y=169", "3*52"], result: "The positive height satisfies h² = 52, so the rectangle's area is 156." },
  },
  {
    domain: geometry, topic: "Concentric sectors and arc length",
    prompt: "Two concentric circles have radii R and r, with R = 3r. A sector of the region between the circles has area 36π square units. The difference between the outer and inner arc lengths of that sector is 3π units. What is the central angle in degrees?",
    format: "response", accepted: ["45"], answer: "45",
    explanation: ["Let θ be the angle in radians. The arc-length difference is θ(R − r) = 3π.", "The sector area is θ(R² − r²)/2 = (3π)(R + r)/2 = 36π. Thus R + r = 24.", "Since R = 3r, r = 6 and R = 18. Therefore θ = 3π/12 = π/4, or 45 degrees."],
    strategy: "Factor the difference of squares to link sector area directly to the arc-length difference.", trap: "Use radians in the arc-length formula, then convert to degrees.",
    mnemonic: "Area equals half arc difference times radius sum.",
    desmos: { input: ["s=2*36*pi/(3*pi)", "r=s/4", "q=3*r", "(3*pi/(q-r))*180/pi"], result: "The angle is 45 degrees." },
  },
]

export const december28Edition: SATMathEdition = {
  kind: "math",
  date: "2026-12-28",
  approval: null,
  questions: questions.map((question, index) => ({
    ...question,
    id: `math-2026-12-28-${index + 1}`,
    section: "Math",
    difficulty: "Hard",
  })) as SATMathQuestion[],
}
