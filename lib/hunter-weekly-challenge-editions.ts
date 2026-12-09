import "server-only"
import { publishedHunterEditions, type HunterEdition } from "./hunter-weekly-challenge"

// Server routes alone import this registry. Future editions must be reviewed before release.
const EDITIONS: readonly HunterEdition[] = [
  {
    "date": "2026-12-14",
    "approval": {
      "reviewer": "Mr. Ahmed"
    },
    "passageTitle": "The second label",
    "passage": [
      "When the town museum acquired an old brass whistle from a demolished harbor warehouse, Imani was assigned the seemingly simple task of preparing its exhibition label. The existing label, written decades earlier, declared that the whistle had been sounded at noon each day to summon dockworkers to their midday meal.",
      "Imani copied the sentence into her notebook. Its confidence was reassuring. Unlike the whistle itself, which was dented and discolored, the explanation appeared to require no repair.",
      "Among the museum's records, she discovered a maintenance ledger from 1912. Several entries contained the notation “Noon: whistle.” Pleased to have confirmed the label's accuracy, she carried the ledger to Mrs. Vale, the museum's archivist.",
      "“What does the heading say?” Mrs. Vale asked.",
      "Imani examined the faded lettering at the top of the page.",
      "“Equipment tested.”",
      "“Then what have you established?”",
      "Imani hesitated. She had established when the whistle was tested, which was considerably less than she had believed a moment earlier.",
      "The following afternoon, she interviewed Mr. Saye, a retired dockworker who remembered hearing two short blasts whenever a cargo boat approached the warehouse. He laughed when she mentioned the midday meal.",
      "“We didn't need a whistle to tell us when we were hungry.”",
      "Imani returned to the museum with a replacement sentence. This time, she described the whistle as a signal announcing arriving vessels.",
      "Mrs. Vale read it and asked when Mr. Saye had begun working at the harbor.",
      "“1954.”",
      "“A witness may be entirely right about a Tuesday,” the archivist remarked, “and still tell us very little about a century.”",
      "Imani found the observation irritating. Every improvement she proposed seemed to produce another objection. If neither the ledger nor the dockworker's testimony was sufficient, perhaps the safest label would say nothing beyond the object's name.",
      "Yet, as she reread her notes, she realized that Mrs. Vale had never dismissed either piece of evidence. The difficulty lay in the distance between what the evidence established and what Imani wanted it to establish.",
      "Her third label was longer:",
      "Brass harbor whistle. Maintenance records show that it was tested at noon in 1912. A retired dockworker recalled its use as a signal for arriving vessels. Its other uses have not yet been established.",
      "Mrs. Vale studied the final sentence.",
      "“Would it be shorter without ‘yet’?” she asked.",
      "“Yes,” Imani replied. “But it would mean something different.”",
      "The archivist handed back the label without suggesting another revision.",
      "On opening day, Imani watched a visitor read the description and summon his daughter. He pointed toward the whistle and began telling her something about the warehouse where his own father had worked.",
      "Imani moved closer, carrying her notebook.",
      "The original label had given visitors a fact to carry away. The second gave them somewhere to begin."
    ],
    "questions": [
      {
        "id": "h001-1",
        "section": "Reading",
        "difficulty": "Moderate–advanced",
        "topic": "Central idea",
        "prompt": "Which statement best expresses the passage's central idea?",
        "choices": [
          "Historical explanations become reliable primarily through the testimony of people who experienced the events.",
          "A responsible explanation distinguishes established knowledge from conclusions that still require evidence.",
          "Preserving uncertainty is more valuable than attempting to establish historical facts.",
          "Written records become less reliable as time passes, whereas personal recollections retain their accuracy.",
          "Historical disagreements are best resolved by including every available interpretation in the final account."
        ],
        "correctIndex": 1,
        "explanation": "Imani learns to distinguish verified information from assumptions. This explains her changing labels and her willingness to gather more evidence at the end.",
        "analysis": [
          "Too narrow: testimony also has limitations.",
          "Correct: captures the development of the entire passage.",
          "Too extreme: the passage encourages investigation.",
          "No such comparison between records and recollections is established.",
          "Including every interpretation would not guarantee accuracy."
        ],
        "strategy": "WISE: Whole passage; Identify the conflict; See how the character changes; Eliminate extreme claims."
      },
      {
        "id": "h001-2",
        "section": "Reading",
        "difficulty": "Hard",
        "topic": "Figurative language and inference",
        "prompt": "Mrs. Vale's observation that a witness may be “entirely right about a Tuesday” and still tell us little about a century most nearly suggests that:",
        "choices": [
          "Witnesses frequently confuse particular events with habits established over longer periods.",
          "Individual recollections cannot be used to investigate events that occurred before the witness was born.",
          "Historical evidence becomes more dependable when observations are collected at regular intervals.",
          "Mr. Saye's account should receive less consideration because the maintenance ledger predates his employment.",
          "Evidence may be trustworthy within a limited context without supporting a much broader conclusion."
        ],
        "correctIndex": 4,
        "explanation": "The comparison contrasts one particular day with a century. Mr. Saye may accurately remember his period of employment without knowing every earlier use of the whistle.",
        "analysis": [
          "No confusion by the witness is established.",
          "Too restrictive: indirect historical evidence can be useful.",
          "Regular intervals are irrelevant.",
          "Mrs. Vale does not rank the sources by age.",
          "Correct: reliability and scope are separate issues."
        ],
        "strategy": "Scope matters: a fact about one period does not automatically apply to every period."
      },
      {
        "id": "h001-3",
        "section": "Reading",
        "difficulty": "Hard",
        "topic": "Function of textual evidence",
        "prompt": "What is the primary function of the maintenance ledger episode in the development of the passage?",
        "choices": [
          "It establishes that the whistle had a different purpose in 1912 than it did in 1954.",
          "It introduces a conflict between the museum's written records and Mr. Saye's recollections.",
          "It demonstrates how apparently supporting evidence can be misinterpreted when its context is overlooked.",
          "It suggests that the museum's original description was deliberately misleading.",
          "It reveals why Mrs. Vale considers documentary evidence less useful than personal testimony."
        ],
        "correctIndex": 2,
        "explanation": "The heading shows the ledger records equipment testing, not the whistle's operational purpose. Imani's initial interpretation exceeds the evidence.",
        "analysis": [
          "The whistle's actual purpose in 1912 is not established.",
          "The two sources need not contradict one another.",
          "Correct: the heading changes the meaning of the evidence.",
          "No intentional dishonesty is shown.",
          "Mrs. Vale accepts both forms of evidence within their limits."
        ],
        "strategy": "CEC: Context, Evidence, Conclusion. Examine context before drawing a conclusion."
      },
      {
        "id": "h001-4",
        "section": "Reading",
        "difficulty": "Very hard",
        "topic": "Literary technique and narrative perspective",
        "prompt": "The description of the original explanation as something that “appeared to require no repair” is most significant because it:",
        "choices": [
          "Reveals Imani's initial tendency to mistake an authoritative presentation for an established conclusion.",
          "Suggests that the museum devoted greater attention to preserving information than preserving physical objects.",
          "Anticipates the discovery that the museum's original label contains information that can be proven entirely false.",
          "Establishes Imani's belief that damaged historical objects are inherently unreliable sources of information.",
          "Illustrates the archivist's preference for restoring historical descriptions rather than replacing them."
        ],
        "correctIndex": 0,
        "explanation": "The contrast between the damaged object and its apparently flawless explanation reveals Imani's initial confidence in the label. She has not yet investigated its factual basis.",
        "analysis": [
          "Correct: confidence is mistaken for reliability.",
          "Resource allocation is not discussed.",
          "The original claim remains unverified, not disproved.",
          "Imani does not reject damaged objects as evidence.",
          "The comparison concerns Imani's thinking."
        ],
        "strategy": "When a physical object is compared with an abstract idea, examine what the contrast reveals about the character."
      },
      {
        "id": "h001-5",
        "section": "Reading",
        "difficulty": "Very hard",
        "topic": "Nuance and thematic development",
        "prompt": "Why does Imani insist on retaining the word “yet” in the final label?",
        "choices": [
          "She wishes to imply that the whistle's original purpose will eventually be discovered.",
          "She believes that the absence of evidence makes every proposed explanation equally plausible.",
          "She hopes to soften the museum's responsibility for the incomplete historical information.",
          "She recognizes that acknowledging the present limits of knowledge leaves room for further investigation.",
          "She intends to encourage visitors to supply explanations even when those explanations cannot be verified."
        ],
        "correctIndex": 3,
        "explanation": "The word ‘yet’ leaves open the possibility of further discoveries without asserting that such discoveries are certain. The final scene illustrates this attitude.",
        "analysis": [
          "Predicts eventual discovery too confidently.",
          "Uncertainty does not make all explanations equally plausible.",
          "No attempt to avoid responsibility is established.",
          "Correct: present limits leave room for investigation.",
          "The ending invites additional evidence, not unsupported speculation."
        ],
        "strategy": "Possibility differs from certainty. Pay close attention to may, must, always and necessarily."
      },
      {
        "id": "h001-6",
        "section": "Math",
        "difficulty": "Moderate–advanced",
        "topic": "Reverse fractions and ratios",
        "prompt": "A student uses dark and light tiles to construct a mosaic. She uses two-fifths of her dark tiles and one-fourth of her light tiles. Afterward, the ratio of the remaining dark tiles to the remaining light tiles is 3:5. If she used exactly six more dark tiles than light tiles, how many tiles did she originally have?",
        "choices": [
          "140",
          "175",
          "210",
          "245",
          "280"
        ],
        "correctIndex": 2,
        "explanation": "Remaining fractions are 3/5 and 3/4. Use remaining ratio units 9 and 15; the original amounts are 9 ÷ (3/5) = 15 and 15 ÷ (3/4) = 20. Used amounts are 6 and 5 units. Their difference of one unit equals six tiles. Original total = (15 + 20) × 6 = 210.",
        "analysis": [
          "Used-tile difference would be 4.",
          "Difference would be 5.",
          "Correct: difference is 6.",
          "Difference would be 7.",
          "Difference would be 8."
        ],
        "strategy": "Reverse the remaining fractions before comparing original quantities."
      },
      {
        "id": "h001-7",
        "section": "Math",
        "difficulty": "Hard",
        "topic": "Simultaneous remainder conditions",
        "prompt": "A collection of counters leaves 4 when grouped in sixes, 6 when grouped in eights, and 7 when grouped in nines. When grouped in elevens, none remain. What is the smallest possible number of counters?",
        "choices": [
          "70",
          "142",
          "214",
          "264",
          "286"
        ],
        "correctIndex": 4,
        "explanation": "Each of the first three conditions is two short of a multiple. Add 2: the result is a multiple of LCM(6,8,9) = 72. The first candidates are 70, 142, 214, 286. The first divisible by 11 is 286 = 11 × 26.",
        "analysis": [
          "Not divisible by 11.",
          "Not divisible by 11.",
          "Not divisible by 11.",
          "Divisible by 11 but fails the remainder conditions.",
          "Correct: first candidate satisfying every condition."
        ],
        "strategy": "GAP: find the Gap; Add it; Produce candidates using the LCM."
      },
      {
        "id": "h001-8",
        "section": "Math",
        "difficulty": "Hard",
        "topic": "Geometric relationships and area",
        "prompt": "Square ABCD has sides of length 12 centimeters. Point E lies on AB, with AE = 8 centimeters. Point F lies on BC, with BF = 6 centimeters. Segments AF and DE intersect at P. What is the area of triangle EPF?",
        "choices": [
          "6 cm²",
          "12 cm²",
          "18 cm²",
          "24 cm²",
          "36 cm²"
        ],
        "correctIndex": 1,
        "explanation": "The midpoint of AF is 6 cm from the left edge and 3 cm above AB. It also lies on DE: moving 2 cm left from E produces a rise of 3 cm, because DE rises 12 over 8 horizontally. Thus AP = PF. Triangle AEF has area 8 × 6 ÷ 2 = 24 cm². Triangles AEP and EPF have equal bases on AF and the same height from E. Each has area 12 cm².",
        "analysis": [
          "Halves the required area unnecessarily.",
          "Correct: half the area of AEF.",
          "Area of BFP, a different region.",
          "Area of the entire AEF.",
          "Area of ADP, a different region."
        ],
        "strategy": "Equal bases and equal perpendicular heights give equal areas. Look for midpoints before calculating lengths.",
        "diagram": "square"
      },
      {
        "id": "h001-9",
        "section": "Math",
        "difficulty": "Very hard",
        "topic": "Restricted counting and divisibility",
        "prompt": "A four-digit integer is formed using four different digits selected from 0, 1, 2, 3, 4 and 5. It is greater than 3,000, contains exactly two odd digits, is divisible by 4, and has no repeated digit. How many such integers can be formed?",
        "choices": [
          "30",
          "24",
          "26",
          "34",
          "42"
        ],
        "correctIndex": 0,
        "explanation": "Possible endings: 04, 12, 20, 24, 32, 40, 52. For each of 04, 20, 24, 40, the first two digits must both be odd, with 3 or 5 first: 4 arrangements each, totaling 16. For 12 the prefixes are 30, 34, 43, 45, 50, 54 (6). For 32: 41, 45, 50, 54 (4). For 52: 30, 34, 41, 43 (4). Total = 16 + 6 + 4 + 4 = 30.",
        "analysis": [
          "Correct: all valid cases.",
          "Omits the six arrangements ending in 12.",
          "Omits a four-arrangement ending.",
          "Incorrectly assigns six arrangements to every mixed-parity ending.",
          "Ignores the greater-than-3,000 restriction."
        ],
        "strategy": "LAST: Look at last digits; Apply divisibility; Separate cases; Total valid arrangements."
      },
      {
        "id": "h001-10",
        "section": "Math",
        "difficulty": "Very hard",
        "topic": "Average speed and proportional reasoning",
        "prompt": "Ava and Ben walk the same distance along a trail, starting at the same time. Ava walks the first two-thirds of the distance at 60 meters per minute and the remaining one-third at 90 meters per minute. Ben spends the first half of his total walking time at 60 meters per minute and the second half at 90 meters per minute. Ben finishes exactly two minutes before Ava. How long is the trail?",
        "choices": [
          "675 meters",
          "1,080 meters",
          "1,200 meters",
          "1,350 meters",
          "1,500 meters"
        ],
        "correctIndex": 3,
        "explanation": "Ben's equal time intervals give an average speed of 75 m/min. For a trial distance of 675 m, Ava takes 450/60 + 225/90 = 10 minutes, and Ben takes 675/75 = 9 minutes. A difference of 2 minutes requires twice the distance: 1,350 m. Check: Ava takes 20 minutes; Ben takes 18.",
        "analysis": [
          "Difference is 1 minute.",
          "Difference is 1.6 minutes.",
          "Difference is 1 7/9 minutes.",
          "Correct: difference is exactly 2 minutes.",
          "Difference is 2 2/9 minutes."
        ],
        "strategy": "Equal time: arithmetic mean of speeds. Given distances: calculate each travel time separately."
      }
    ]
  }
]

export function getPublishedHunterEditions(now = new Date()) {
  return publishedHunterEditions(EDITIONS, now)
}
