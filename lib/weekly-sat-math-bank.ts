import type { SatQuestion } from "./weekly-sat-math"
export const additionalWeeks: { week: number; questions: SatQuestion[] }[] = [
  {
    "week": 2,
    "questions": [
      {
        "domain": "Algebra",
        "prompt": "For all x, 4(2x − 3) + c = 8x + 9. Find c.",
        "answer": "21",
        "solution": "Expand: 8x − 12 + c = 8x + 9, so c = 21.",
        "tip": "Compare constants after expansion.",
        "options": [
          "−21",
          "3",
          "12",
          "21"
        ]
      },
      {
        "domain": "Algebra",
        "prompt": "The lines y = (k − 2)x + 7 and 3x − 2y = 8 are parallel. Find k.",
        "answer": "3.5",
        "solution": "The second slope is 3/2. Thus k − 2 = 1.5.",
        "tip": "Parallel means equal slopes; graphing is slower.",
        "options": [
          "−0.5",
          "1.5",
          "2.5",
          "3.5"
        ]
      },
      {
        "domain": "Algebra",
        "prompt": "A line through (−2, 9) is perpendicular to 4x + 3y = 12. Find its y-intercept.",
        "answer": "10.5",
        "solution": "The perpendicular slope is 3/4. Substitute 9 = −1.5 + b.",
        "tip": "Flip and negate the slope.",
        "options": [
          "7.5",
          "10.5",
          "11",
          "12"
        ]
      },
      {
        "domain": "Advanced Math",
        "prompt": "If (x − 2)(x + 5) = 14, what is the sum of all real solutions?",
        "answer": "−3",
        "solution": "Expand to x² + 3x − 24 = 0. Sum = −3.",
        "tip": "Vieta: sum is −b/a.",
        "options": [
          "−24",
          "−3",
          "3",
          "24"
        ]
      },
      {
        "domain": "Advanced Math",
        "prompt": "For x > 0, (x³)^(2/3) × √x = x^p. Find p.",
        "answer": "2.5",
        "solution": "Multiply exponents to get x², then add 1/2.",
        "tip": "Power of power: multiply; product: add.",
        "options": [
          "1.5",
          "2",
          "2.5",
          "3.5"
        ]
      },
      {
        "domain": "Advanced Math",
        "prompt": "The graph y = x² + bx + 16 has vertex on the x-axis at positive x. Find b.",
        "answer": "−8",
        "solution": "Discriminant b² − 64 = 0. Positive vertex x = −b/2 requires negative b.",
        "tip": "One root, one touch.",
        "options": [
          "−16",
          "−8",
          "8",
          "16"
        ]
      },
      {
        "domain": "Advanced Math",
        "prompt": "If f(x)=2x²−3x, find f(t+1)−f(t) in terms of t.",
        "answer": "4t−1",
        "solution": "Expand: 2(t²+2t+1)−3t−3−2t²+3t = 4t−1.",
        "tip": "Use algebra for symbolic differences.",
        "options": [
          "2t−1",
          "4t−1",
          "4t+1",
          "4t+2"
        ]
      },
      {
        "domain": "Problem-Solving and Data Analysis",
        "prompt": "A price is reduced by 15%, then increased by 15%. What percent of the original is the final price?",
        "answer": "97.75",
        "solution": "0.85 × 1.15 = 0.9775.",
        "tip": "Multiply factors, not percentage changes.",
        "options": [
          "85",
          "97.75",
          "100",
          "102.25"
        ]
      },
      {
        "domain": "Geometry and Trigonometry",
        "prompt": "Two similar solids have surface-area ratio 25:49. If the smaller volume is 375, find the larger volume.",
        "answer": "1029",
        "solution": "Length ratio 5:7; volume ratio 125:343. 375 × 343/125 = 1029.",
        "tip": "Length, area, volume: powers 1, 2, 3."
      },
      {
        "domain": "Problem-Solving and Data Analysis",
        "prompt": "A weighted average of 30 and 50 equals 42. What percentage of the total weight is assigned to 50?",
        "answer": "60",
        "solution": "30(1−w)+50w=42; w=0.6.",
        "tip": "Use distance from the lower value: 12/20."
      }
    ]
  },
  {
    "week": 3,
    "questions": [
      {
        "domain": "Algebra",
        "prompt": "A taxi charges a fixed fee and a constant price per mile. A 7-mile ride costs $23 and a 13-mile ride costs $38. Find the fixed fee.",
        "answer": "5.5",
        "solution": "Rate = 15/6 = 2.5; fee = 23 − 17.5.",
        "tip": "Slope is rate; intercept is starting cost.",
        "options": [
          "2.5",
          "5.5",
          "7.5",
          "8"
        ]
      },
      {
        "domain": "Algebra",
        "prompt": "For which k does 5x + 2y = 11 and 15x + 6y = k have infinitely many solutions?",
        "answer": "33",
        "solution": "Triple the first equation; k must equal 33.",
        "tip": "Same coefficients and same constant.",
        "options": [
          "11",
          "22",
          "30",
          "33"
        ]
      },
      {
        "domain": "Algebra",
        "prompt": "If a and b satisfy 2a+3b=19 and 4a−3b=5, find a+b.",
        "answer": "23/3",
        "solution": "Add to get a=4; then b=11/3; sum=23/3.",
        "tip": "Eliminate opposite coefficients.",
        "options": [
          "19/3",
          "23/3",
          "8",
          "25/3"
        ]
      },
      {
        "domain": "Advanced Math",
        "prompt": "The positive numbers p and q satisfy p/q=4 and pq=100. Find p+q.",
        "answer": "25",
        "solution": "p=4q; 4q²=100 so q=5 and p=20.",
        "tip": "Substitute the ratio first.",
        "options": [
          "20",
          "25",
          "40",
          "50"
        ]
      },
      {
        "domain": "Advanced Math",
        "prompt": "If x²−6x−7=0, find the product of (x+2) over its two roots.",
        "answer": "9",
        "solution": "Roots are 7 and −1; shifted roots 9 and 1 have product 9.",
        "tip": "Factor or use product plus twice sum plus 4.",
        "options": [
          "−9",
          "5",
          "9",
          "21"
        ]
      },
      {
        "domain": "Advanced Math",
        "prompt": "A quadratic has zeros −4 and 2 and passes through (0,24). What is its maximum value?",
        "answer": "27",
        "solution": "f=−3(x+4)(x−2); vertex x=−1, f=27.",
        "tip": "Graph factored form and inspect vertex.",
        "options": [
          "24",
          "25",
          "27",
          "30"
        ]
      },
      {
        "domain": "Advanced Math",
        "prompt": "If 9^(x+1)=27^(2x−1), find x.",
        "answer": "1.25",
        "solution": "Use base 3: 2x+2=6x−3; x=5/4.",
        "tip": "Same base, equate exponents.",
        "options": [
          "0.5",
          "1",
          "1.25",
          "2.5"
        ]
      },
      {
        "domain": "Problem-Solving and Data Analysis",
        "prompt": "A survey estimates 48% support with margin of error 4 percentage points. Which conclusion is supported by that interval?",
        "answer": "Support could be 51%.",
        "solution": "The interval is 44% to 52%; 51% lies inside.",
        "tip": "Margin of error is in percentage points.",
        "options": [
          "Support must exceed 50%.",
          "Support could be 51%.",
          "Support cannot be 45%.",
          "Support is exactly 48%."
        ]
      },
      {
        "domain": "Geometry and Trigonometry",
        "prompt": "A right triangle has legs x and x+7 and hypotenuse x+8. Find its area.",
        "answer": "30",
        "solution": "x²+(x+7)²=(x+8)² gives x²−2x−15=0; positive x=5. Area=5×12/2=30.",
        "tip": "Graph both sides to find positive x."
      },
      {
        "domain": "Geometry and Trigonometry",
        "prompt": "A sector of a circle of radius 12 has area 30π. Find its central angle in degrees.",
        "answer": "75",
        "solution": "30π/144π=5/24 of a circle; 360×5/24=75.",
        "tip": "Sector fraction equals angle fraction."
      }
    ]
  }
]
