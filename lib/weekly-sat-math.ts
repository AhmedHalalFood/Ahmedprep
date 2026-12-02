export type SatQuestion = { domain: string; prompt: string; options?: string[]; answer: string; solution: string; tip: string }
export const pilotQuestions: SatQuestion[] = [
  {
    "domain": "Algebra",
    "prompt": "The system 3x + 2y = 18 and 6x + ky = 36 has infinitely many solutions. What is k?",
    "options": [
      "2",
      "3",
      "4",
      "6"
    ],
    "answer": "4",
    "solution": "Double the first equation to obtain 6x + 4y = 36.",
    "tip": "Same line, same solutions. Compare coefficients before graphing."
  },
  {
    "domain": "Algebra",
    "prompt": "A linear function f satisfies f(2) = 11 and f(8) = −7. At what x does f(x) = 26?",
    "options": [
      "−7",
      "−3",
      "3",
      "7"
    ],
    "answer": "−3",
    "solution": "Slope = (−7 − 11)/6 = −3. Thus f(x) = −3x + 17; 26 = −3x + 17 gives x = −3.",
    "tip": "Desmos: graph y = −3x + 17 and y = 26; read the intersection."
  },
  {
    "domain": "Problem-Solving and Data Analysis",
    "prompt": "A store raises a price by 25% and then reduces the new price by 20%. The final price is $180. What was the original price?",
    "options": [
      "$172",
      "$180",
      "$189",
      "$192"
    ],
    "answer": "$180",
    "solution": "The combined multiplier is 1.25 × 0.80 = 1, so the price is unchanged.",
    "tip": "Multiply percentage multipliers; never add successive percentage changes."
  },
  {
    "domain": "Advanced Math",
    "prompt": "For which value of k does x² − 14x + k = 0 have exactly one real solution?",
    "options": [
      "7",
      "28",
      "49",
      "196"
    ],
    "answer": "49",
    "solution": "Complete the square: (x − 7)² + k − 49 = 0. Exactly one root requires k = 49.",
    "tip": "One root, one touch. The vertex lies on the x-axis; graph the expression to verify."
  },
  {
    "domain": "Advanced Math",
    "prompt": "The function g(x) = a(x − 3)² + 5 passes through (7, 37). What is g(−1)?",
    "options": [
      "21",
      "29",
      "37",
      "69"
    ],
    "answer": "37",
    "solution": "The inputs 7 and −1 are both 4 units from the axis x = 3, so their outputs coincide.",
    "tip": "Mirror inputs around the vertex. No need to find a."
  },
  {
    "domain": "Advanced Math",
    "prompt": "A function f(x) = abˣ has f(1) = 12 and f(4) = 324, with a and b positive. Find f(6).",
    "options": [
      "972",
      "1944",
      "2916",
      "8748"
    ],
    "answer": "2916",
    "solution": "b³ = 324/12 = 27, so b = 3. Then f(6) = 324 × 3² = 2916.",
    "tip": "Divide exponential outputs to eliminate the initial value."
  },
  {
    "domain": "Problem-Solving and Data Analysis",
    "prompt": "A sample of 40 values has mean 18. A second sample of 60 values has mean 28. What is the combined mean?",
    "options": [
      "22",
      "23",
      "24",
      "25"
    ],
    "answer": "24",
    "solution": "Combined sum = 40 × 18 + 60 × 28 = 2400. Divide by 100.",
    "tip": "Weight by sample size, not by the number of groups."
  },
  {
    "domain": "Geometry and Trigonometry",
    "prompt": "A circle has equation x² + y² − 8x + 6y = 11. What is its radius?",
    "options": [
      "5",
      "6",
      "11",
      "36"
    ],
    "answer": "6",
    "solution": "Complete squares: (x − 4)² + (y + 3)² = 36. Radius = 6.",
    "tip": "Graph the original equation in Desmos to verify the center and radius."
  },
  {
    "domain": "Advanced Math",
    "prompt": "The roots of x² − 11x + 18 = 0 are r and s. Find r² + s².",
    "answer": "85",
    "solution": "r + s = 11 and rs = 18. Therefore r² + s² = 121 − 36 = 85.",
    "tip": "Square the sum and subtract twice the product. No factoring required."
  },
  {
    "domain": "Advanced Math",
    "prompt": "A quantity increases by 20% every year. After two years it is 432. What was its initial value?",
    "answer": "300",
    "solution": "Initial value × 1.2² = 432; divide by 1.44 to get 300.",
    "tip": "Use exponential growth, not a 40% increase."
  }
]
