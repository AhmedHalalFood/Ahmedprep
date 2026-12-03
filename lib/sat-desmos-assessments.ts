import { academyNotation } from "@/lib/sat-desmos-notation"
import { SAT_MATH_DOMAINS, type SATMathEdition, type SATMathQuestion } from "@/lib/digital-sat-weekly-quiz"

type Item = readonly [domain: 0 | 1 | 2 | 3, topic: string, prompt: string, answer: string, explanation: string, input: readonly string[], result: string]

const masteryItems: readonly Item[] = [
  [0,"Linear equations","Solve $7(x−2)=3x+18$.","8","Expand the left side to get 7x − 14 = 3x + 18. Subtract 3x and add 14 to get 4x = 32.",["y=7(x-2)","y=3x+18"],"The intersection has x = 8."],
  [0,"Systems","If $2x+5y=29$ and $x−y=4$, find x.","7","From the second equation x = y + 4. Substitute to get 7y + 8 = 29, so y = 3 and x = 7.",["2x+5y=29","x-y=4"],"The intersection is (7, 3)."],
  [0,"Coordinate intercepts","Find the y-intercept of $7x+4y=36$. Enter its y-coordinate.","9","At the y-intercept x = 0. Then 4y = 36, so y = 9.",["7x+4y=36","x=0"],"The crossing is (0, 9)."],
  [0,"Parallel lines","For what k is 5x − ky = 10 parallel to y = (5/3)x + 1?","3","The first line has slope 5/k. Equality of slopes gives k = 3. Its intercept is −10/3, distinct from 1.",["5x-3y=10","y=(5/3)x+1"],"At k = 3 the lines are distinct and have equal slopes."],
  [0,"Inequalities","When x = 4, what is the largest integer y satisfying x + y ≤ 13 and y < 2x + 2?","9","Substitute to obtain y ≤ 9 and y < 10. Both hold at 9, and all larger integers violate the first bound.",["x+y<=13","y<2x+2","(4,9)"],"(4, 9) sits on the included first boundary and satisfies the second."],
  [1,"Absolute value","What is the smaller solution of $|4x−3|=9$?","-3/2","The signed expressions equal 9 and −9. Solving the negative case gives 4x = −6, or −3/2. The positive case gives 3.",["y=abs(4x-3)","y=9"],"The left intersection is at x = −1.5."],
  [1,"Quadratic roots","Find the larger root of $3x^2−19x+20=0$.","5","Factor as (3x − 4)(x − 5). The roots are 4/3 and 5.",["y=3x^2-19x+20"],"The larger x-intercept is 5."],
  [1,"Quadratic extrema","Find the minimum value of $2x^2+12x+23$.","5","Complete the square as 2(x + 3)² + 5. The squared term reaches zero at x = −3.",["y=2x^2+12x+23"],"The vertex is (−3, 5)."],
  [1,"Quadratic coefficients","A parabola y = a(x + 2)² + 1 goes through (1, 28). Find a.","3","The horizontal difference is 3. Substituting gives 28 = 9a + 1, so a = 27/9 = 3.",["y=3(x+2)^2+1","(1,28)"],"The point lies on the graph with a = 3."],
  [1,"Exponential decay","For what t does $243(1/3)^t=9$?","3","Divide by 243. The ratio 1/27 equals (1/3)³, so the exponent must be 3.",["y=243(1/3)^x","y=9"],"The crossing is (3, 9)."],
  [1,"Radical equations","Solve $√(3x+10)=x$.","5","Squaring gives x² − 3x − 10 = 0, with candidates −2 and 5. The right side must be nonnegative. Check √25 = 5.",["y=sqrt(3x+10)","y=x"],"The valid crossing is (5, 5)."],
  [1,"Function composition","For $f(x)=x^2−2$ and $g(x)=3x+1$, find $f(g(2))$.","47","Evaluate g(2) = 7. Substitute 7 into f to get 49 − 2 = 47.",["f(x)=x^2-2","g(x)=3x+1","f(g(2))"],"47 exactly."],
  [2,"Linear regression","A linear model fits (0, 6), (2, 14), and (5, 26) exactly. Predict the value at x = 8.","38","The slopes 8/2 and 12/3 both equal 4. With intercept 6, the prediction at 8 is 4(8) + 6.",["y_1~mx_1+b","m*8+b"],"Enter the given pairs in a table first. The coefficients are m = 4 and b = 6, giving 38."],
  [2,"Quadratic regression","Use x = 0, 1, 2, 3 and y = 3, 6, 13, 24. Find a in the exact quadratic y = ax² + bx + c.","2","The first differences are 3, 7, 11 and the second differences equal 4. Unit spacing gives 2a = 4.",["y_1~ax_1^2+bx_1+c"],"Enter those x and y columns in a table. The exact model has a = 2, b = 1, c = 3."],
  [2,"Exponential regression","An exponential model fits (0, 18), (1, 27), and (2, 40.5). What is the multiplier per unit x?","3/2","Divide 27 by 18 and 40.5 by 27. Both ratios equal 3/2.",["y_1~ab^(x_1)"],"Enter the paired data in a table. The fit has a = 18 and b = 1.5."],
  [2,"Statistics","Find the mean of 3, 7, 7, 11, and 17.","9","Sum all observations, including both copies of 7. The sum is 45. Divide by 5 to get 9.",["mean([3,7,7,11,17])"],"9 exactly."],
  [2,"Conditional counting","A group has 16 members, including 6 taking both courses. If 12 members take at least one course and one of those 12 is selected, what is the probability that they take both?","1/2","The eligible sample contains 12 members. Six are favorable, so the probability is 6/12 = 1/2.",["6/12"],"0.5, equivalent to 1/2."],
  [3,"Circle intersections","Find the larger x-coordinate where $(x−2)^2+(y+1)^2=100$ meets $y=5$.","10","Substitute y = 5 to get (x − 2)² + 36 = 100. Then x − 2 equals ±8. The larger x is 10.",["(x-2)^2+(y+1)^2=100","y=5"],"The right intersection is (10, 5)."],
  [3,"Tangency","For what positive c is the horizontal line y = c tangent to x² + (y + 3)² = 49?","4","The center is (0, −3) and radius is 7. The top horizontal tangent has c = −3 + 7 = 4. The lower tangent has c = −10.",["x^2+(y+3)^2=49","y=4"],"The tangent touches at (0, 4)."],
  [3,"Right triangles","A 24-foot ladder makes a 30-degree angle with the ground. How high up the wall does it reach?","12","The height is the opposite side, so it is 24 sin(30°) = 24/2 = 12 feet.",["24sin(30)"],"Use Degrees in Graph Settings. The result is 12."],
]

const drillItems: readonly Item[] = [
  [0,"Fast isolation","Solve $9x+4=49$.","5","Subtract 4, then divide 45 by 9.",["(49-4)/9"],"5."],
  [0,"Implicit systems","If x + 2y = 16 and x − y = 1, find y.","5","Subtract the second equation from the first to get 3y = 15.",["x+2y=16","x-y=1"],"The intersection is (6, 5)."],
  [1,"Vertex form","Find the minimum of $(x−7)^2−4$.","-4","The square vanishes at x = 7, so the minimum value is −4.",["y=(x-7)^2-4"],"The vertex is (7, −4)."],
  [1,"Candidate list","Which of 0, 1, 2 and 3 gives f(x) = 15 for f(x) = x² + 6?","3","The required square is 9. Only 3 has that square among the listed choices.",["f(x)=x^2+6","f([0,1,2,3])"],"The outputs are [6, 7, 10, 15]."],
  [2,"Percent decrease","A price falls from 85 to 68 dollars. What is the percentage decrease? Enter the number without the percent sign.","20","The decline is 17 dollars. Divide by the original price 85 and multiply by 100.",["100*(85-68)/85"],"20."],
  [3,"Circle radius","Find the radius of (x − 4)² + (y − 5)² = 81.","9","The right side is the squared radius. The positive square root is 9.",["sqrt(81)"],"9."],
]

function reviewActivity(id: string, items: readonly Item[]): SATMathEdition {
  return {
    kind: "math", date: "", approval: null,
    questions: items.map(([domain, topic, prompt, answer, explanation, input, result], index): SATMathQuestion => ({
      id: `${id}-${index + 1}`, difficulty: "Hard", section: "Math", domain: SAT_MATH_DOMAINS[domain], topic,
      format: "response", prompt: academyNotation(prompt), answer: academyNotation(`$${answer.replace("-", "−")}$`), accepted: [answer], explanation: [explanation],
      strategy: "Use the worked method first, then compare it with the calculator verification.",
      mnemonic: "Set up first. Read the value requested.",
      trap: "Check the requested quantity, restrictions and rounding before submitting.",
      desmos: { input, result },
    })),
  }
}

export const desmosMasteryAssessment = reviewActivity("desmos-mastery", masteryItems)
export const desmosSpeedDrills = reviewActivity("desmos-drill", drillItems)
