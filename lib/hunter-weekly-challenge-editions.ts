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
  },
  {
    "date": "2026-12-21",
    "approval": {
      "reviewer": "Mr. Ahmed"
    },
    "passageTitle": "The empty shelf",
    "passage": [
      "When the neighborhood library reopened after renovations, Nora was put in charge of organizing the returns desk. She approached the assignment with the seriousness of someone who had been entrusted with considerably more than a collection of shelves.",
      "By Friday, every shelf had been assigned a purpose. Fiction occupied the upper shelves, biographies the middle ones, and children's books the lower ones. Each section had a label. Each label had been printed in precisely the same typeface.",
      "Only the bottom shelf remained empty.",
      "Nora's supervisor, Mr. Ellis, had insisted that it stay that way.",
      "\"An empty shelf?\" Nora asked. \"When we barely have enough room?\"",
      "\"Especially when we barely have enough room,\" he replied.",
      "The answer struck her as an unnecessary riddle. She had spent three afternoons eliminating wasted space, and here was someone deliberately preserving it.",
      "On Saturday morning, a school group arrived shortly before a neighborhood book donation. Within minutes, the returns desk disappeared beneath a disorderly collection of books. A volunteer accidentally placed newly donated books among those waiting to be returned to circulation.",
      "Nora tried to reorganize everything according to her labels. Each time she cleared one small area, another pile appeared.",
      "Mr. Ellis quietly moved several unprocessed books onto the empty shelf. With the desk partially cleared, Nora was able to separate the donations from the returns. The volunteers resumed their work.",
      "By noon, the bottom shelf was empty again.",
      "Nora looked at it differently now. Throughout the morning, it had absorbed the consequences of events she could not have predicted. Its usefulness had depended entirely on its availability.",
      "The following week, a committee visited to evaluate the renovated library. One member glanced at the returns desk and suggested that the unused shelf be removed to make room for a cabinet.",
      "Nora found herself defending the empty space.",
      "The committee member asked how often the shelf was used.",
      "\"Not very often,\" she admitted.",
      "\"Then how can we justify keeping it?\"",
      "Nora considered the question. She could have exaggerated the number of books that had occupied the shelf. Instead, she described the morning when the entire returns system had nearly stopped functioning.",
      "The committee member studied the shelf again.",
      "For the first time, Nora understood why Mr. Ellis had never attempted to convince her with a diagram. Some things could be measured by what they contained. Others had to be understood by what they made possible."
    ],
    "questions": [
      {
        "id": "h002-1",
        "section": "Reading",
        "difficulty": "Moderate–advanced",
        "topic": "Central idea",
        "prompt": "Which statement best expresses the central idea of the passage?",
        "choices": [
          "Effective organization depends primarily on consistent classification.",
          "Practical experience is the only reliable form of instruction.",
          "Supervisors should explain every decision to inexperienced employees.",
          "Resources that appear unused may provide essential flexibility during unexpected circumstances.",
          "Institutional committees tend to undervalue the experience of employees."
        ],
        "correctIndex": 3,
        "explanation": "The empty shelf initially appears wasteful, but its availability prevents the returns system from becoming overwhelmed. Nora eventually recognizes the value of spare capacity.",
        "analysis": [
          "Too narrow: classification alone does not solve the problem.",
          "Unsupported absolute claim about instruction.",
          "Misidentifies the central conflict.",
          "Correct: spare capacity enables flexibility.",
          "Generalizes from one committee member."
        ],
        "strategy": "Follow the character’s change in understanding to identify the central theme."
      },
      {
        "id": "h002-2",
        "section": "Reading",
        "difficulty": "Hard",
        "topic": "Dialogue and structural function",
        "prompt": "Mr. Ellis’s response, “Especially when we barely have enough room,” primarily serves to:",
        "choices": [
          "introduce an apparent contradiction that the subsequent events resolve.",
          "suggest that the library's shortage of space has been exaggerated.",
          "demonstrate his unwillingness to consider Nora's recommendations.",
          "predict that the library will eventually require additional shelves.",
          "establish that efficiency is less important than traditional organizational methods."
        ],
        "correctIndex": 0,
        "explanation": "Limited space appears to justify using every shelf. Mr. Ellis deliberately preserves one. The Saturday incident resolves this apparent contradiction.",
        "analysis": [
          "Correct: the later incident explains the surprising response.",
          "The shortage is genuine.",
          "His response does not establish unwillingness.",
          "No expansion is predicted.",
          "The passage does not reject efficiency."
        ],
        "strategy": "When dialogue sounds contradictory, examine whether later events explain it."
      },
      {
        "id": "h002-3",
        "section": "Reading",
        "difficulty": "Hard",
        "topic": "Textual significance",
        "prompt": "What is the significance of the sentence “By noon, the bottom shelf was empty again”?",
        "choices": [
          "It demonstrates that the shelf was unnecessary for most of the morning.",
          "It reveals that the volunteers had permanently solved the library's space shortage.",
          "It indicates that Nora's original organizational system had been abandoned.",
          "It suggests that Mr. Ellis had overestimated the number of books expected that day.",
          "It illustrates how the shelf could provide substantial value without remaining continuously occupied."
        ],
        "correctIndex": 4,
        "explanation": "The shelf returns to its empty condition after helping restore the library's operations. Its temporary use demonstrates why continuous occupancy is an inadequate measure of usefulness.",
        "analysis": [
          "Confuses temporary use with lack of value.",
          "The shortage remains.",
          "The organization system still operates.",
          "No inaccurate prediction is established.",
          "Correct: temporary use can deliver lasting value."
        ],
        "strategy": "Distinguish what a sentence literally describes from what it contributes to the passage."
      },
      {
        "id": "h002-4",
        "section": "Reading",
        "difficulty": "Very hard",
        "topic": "Character development and inference",
        "prompt": "Nora's decision not to exaggerate the shelf's usage most strongly suggests that she has learned to:",
        "choices": [
          "avoid disagreeing with people who possess greater institutional authority.",
          "defend a resource by explaining its practical function rather than relying on an incomplete numerical measure.",
          "recognize that personal observations are inherently more reliable than statistics.",
          "conceal operational difficulties from institutional decision-makers.",
          "question whether efficiency should be considered when organizing public spaces."
        ],
        "correctIndex": 1,
        "explanation": "Nora understands that the frequency of shelf use does not fully capture its operational importance. She supplies a concrete example instead of manipulating the numbers.",
        "analysis": [
          "She actively defends her position.",
          "Correct: she explains function using a concrete incident.",
          "The passage does not reject statistics generally.",
          "She openly describes the difficulty.",
          "She develops a more complete understanding of efficiency."
        ],
        "strategy": "An incomplete measurement can be accurate and still fail to capture the full value of something."
      },
      {
        "id": "h002-5",
        "section": "Reading",
        "difficulty": "Very hard",
        "topic": "Thematic distinction",
        "prompt": "The final two sentences of the passage primarily establish a distinction between:",
        "choices": [
          "theoretical instruction and independent discovery.",
          "permanent resources and temporary resources.",
          "visible utilization and less visible functional value.",
          "measurable facts and subjective personal opinions.",
          "individual responsibility and institutional responsibility."
        ],
        "correctIndex": 2,
        "explanation": "The ending contrasts how frequently a resource is visibly occupied with the broader functions that its availability enables.",
        "analysis": [
          "A secondary theme, not the final contrast.",
          "Both uses involve the same permanent resource.",
          "Correct: the ending contrasts occupancy and function.",
          "Functional value can be objectively demonstrated.",
          "Responsibility is not the central contrast."
        ],
        "strategy": "Pay particular attention to the final sentences of a reflective literary passage."
      },
      {
        "id": "h002-6",
        "section": "Math",
        "difficulty": "Moderate–advanced",
        "topic": "Reverse fractions and proportional reasoning",
        "prompt": "A jar contains only red and blue beads. After 12 red beads are added, three-fifths of the beads are red. Then 18 blue beads are removed, and three-fourths of the remaining beads are red. How many beads were originally in the jar?",
        "choices": [
          "78",
          "66",
          "72",
          "90",
          "108"
        ],
        "correctIndex": 0,
        "explanation": "Let r be the red count after adding 12. The intermediate total is (5/3)r and the final total is (4/3)r. Their difference is 18, so r/3 = 18 and r = 54. The intermediate total is 90. Subtract the 12 added beads: 78.",
        "analysis": [
          "Correct: 90 − 12 = 78.",
          "Subtracts 6 from the final total, which is not the required reversal.",
          "Gives the final total after removal.",
          "Gives the intermediate total after adding red beads.",
          "Adds 18 to the intermediate total."
        ],
        "strategy": "Hold the unchanged quantity constant."
      },
      {
        "id": "h002-7",
        "section": "Math",
        "difficulty": "Hard",
        "topic": "Integer relationships",
        "prompt": "Two positive integers a and b, where a < b, satisfy 1/a + 1/b = 1/6. How many different ordered pairs (a, b) satisfy these conditions?",
        "choices": [
          "2",
          "3",
          "4",
          "5",
          "6"
        ],
        "correctIndex": 2,
        "explanation": "Multiplying by 6ab gives 6a + 6b = ab, so (a − 6)(b − 6) = 36. Both factors are positive. The distinct increasing pairs are (1,36), (2,18), (3,12), (4,9), giving (7,42), (8,24), (9,18), (10,15). The equal pair (6,6) is excluded. There are 4 solutions.",
        "analysis": [
          "Undercounts the four valid pairs.",
          "Undercounts the four valid pairs.",
          "Correct: four increasing factor pairs.",
          "Includes the equal pair, which violates a < b.",
          "Overcounts the admissible pairs."
        ],
        "strategy": "Turn a reciprocal equation into a factor-pair problem."
      },
      {
        "id": "h002-8",
        "section": "Math",
        "difficulty": "Hard",
        "topic": "Geometry and proportional areas",
        "prompt": "Trapezoid ABCD has parallel sides AB and DC measuring 12 centimeters and 6 centimeters, respectively. Its perpendicular height is 9 centimeters. Diagonals AC and BD intersect at P. What is the area of triangle BCP?",
        "choices": [
          "9 cm²",
          "27 cm²",
          "36 cm²",
          "18 cm²",
          "81 cm²"
        ],
        "correctIndex": 3,
        "explanation": "Triangles ABP and CDP are similar. Their bases and heights have ratio 2:1, so their heights are 6 and 3 cm. Triangle ABP has area 12 × 6 ÷ 2 = 36 cm². Triangle ABC has area 12 × 9 ÷ 2 = 54 cm². Subtract: BCP has area 18 cm².",
        "analysis": [
          "Area of CDP.",
          "Sum of CDP and BCP, not BCP alone.",
          "Area of ABP.",
          "Correct: 54 − 36 = 18 cm².",
          "Area of the entire trapezoid."
        ],
        "strategy": "Similarity gives height ratios; subtract areas before calculating diagonal lengths.",
        "diagram": {
          "kind": "trapezoid",
          "bottom": 12,
          "top": 6,
          "height": 9
        }
      },
      {
        "id": "h002-9",
        "section": "Math",
        "difficulty": "Very hard",
        "topic": "Restricted counting and logical reasoning",
        "prompt": "A robot starts at point (0,0) and travels to point (6,3). Each move consists of exactly one unit to the right or one unit upward. The robot must pass through point (3,1), and it may never make two consecutive upward moves. How many different routes are possible?",
        "choices": [
          "12",
          "18",
          "24",
          "30",
          "21"
        ],
        "correctIndex": 4,
        "explanation": "The first stage uses three R moves and one U: four choices for the U. The second stage uses three R moves and two U moves: choose two of the four gaps around the R moves, giving six choices. Of the 24 combinations, three are invalid because stage one ends U and stage two begins U. Thus 24 − 3 = 21.",
        "analysis": [
          "Undercounts valid routes.",
          "Undercounts valid routes.",
          "Ignores the restriction at the joining point.",
          "Exceeds even the 24 combinations before the joining restriction.",
          "Correct: 21 valid routes."
        ],
        "strategy": "GAP: Generate arrangements; Apply restrictions; Pay attention to the joining point."
      },
      {
        "id": "h002-10",
        "section": "Math",
        "difficulty": "Very hard",
        "topic": "Combined work and inverse reasoning",
        "prompt": "Two machines, A and B, working together at constant rates, can complete a manufacturing order in exactly 12 minutes. If machine A operates alone for 5 minutes, followed by machine B operating alone for 10 minutes, exactly half of the order is completed. How many minutes would machine B require to complete the entire order alone?",
        "choices": [
          "15",
          "60",
          "30",
          "24",
          "40"
        ],
        "correctIndex": 1,
        "explanation": "Let a and b be the fractions completed per minute. a + b = 1/12 and 5a + 10b = 1/2. Subtract 5(a + b) = 5/12 from the second equation: 5b = 1/12, so b = 1/60. Machine B requires 60 minutes.",
        "analysis": [
          "Machine A's completion time, not B's.",
          "Correct: B completes 1/60 of the order per minute.",
          "Would give B twice its actual work rate.",
          "Would give B a rate of 1/24 rather than 1/60.",
          "Would give B a rate of 1/40 rather than 1/60."
        ],
        "strategy": "Eliminate the common work interval. Five minutes of combined work completes 5/12; the extra five minutes of B's work completes 1/12."
      }
    ]
  }
]

export function getPublishedHunterEditions(now = new Date()) {
  return publishedHunterEditions(EDITIONS, now)
}
