# AhmedPrep Hunter Challenge — 10-Question Launch Blueprint

Status: Draft for owner review
Depends on: docs/hunter-2027/master-spec.md

## Goal

Launch a short, difficult, premium Hunter-style experience that:
- gives students a realistic taste of advanced reasoning,
- demonstrates the AhmedPrep teaching method,
- produces a useful readiness snapshot,
- leads naturally into the Hunter Final Intensive.

This is not a full mock exam and must not be described as official Hunter material.

## Public title

AhmedPrep Hunter Challenge

Subtitle:
Free Advanced Hunter College High School Entrance Exam Diagnostic

Primary hook:
Think you’re ready for Hunter? Find out.

Supporting line:
10 advanced questions. No calculator. Detailed explanations. See how you think under Hunter-style pressure.

## Structure

10 questions total:
- Reading: 5
- Math: 5

Five answer choices A–E for every question.

Recommended testing time:
- 20–25 minutes total
- timer visible but not punitive

No calculator.

## Reading blueprint

Use one substantial original passage with 5 questions.

Passage style:
- literary or historical-literary prose
- sophisticated but age-appropriate
- approximately 700–950 words
- rich enough to support inference, tone, motivation, vocabulary-in-context, and structure

Reading questions:
1. Central inference
2. Character motivation or attitude
3. Vocabulary in context
4. Author’s craft / structure
5. Best-supported subtle inference

Difficulty:
- Q1: ★★★★☆
- Q2: ★★★★☆
- Q3: ★★★★☆
- Q4: ★★★★★
- Q5: ★★★★★

Distractor standard:
- at least two plausible distractors on harder items
- every wrong choice should correspond to a recognizable reading mistake
- no trivial elimination based on obviously silly wording

## Math blueprint

Five original no-calculator questions.

Question targets:
1. Ratio / proportional reasoning with hidden scale relationship
2. Geometry with a non-obvious relationship or decomposition
3. Number pattern / divisibility / number theory reasoning
4. Counting or probability with a constraint
5. Multi-step logic / algebraic reasoning, Hunter Challenge level

Difficulty:
- Q6: ★★★★☆
- Q7: ★★★★☆
- Q8: ★★★★★
- Q9: ★★★★★
- Q10: ★★★★★

Design standard:
- reward reasoning, not rote formula recall
- use elegant solutions where possible
- create distractors from realistic mistakes
- avoid content that requires high-school coursework beyond what a strong sixth grader could reason through

## Explanation standard

After the student submits the Challenge, show a full review.

Every question must include:
- Correct answer
- Skill
- Difficulty
- Why the correct answer is correct
- Why A is wrong
- Why B is wrong
- Why C is wrong
- Why D is wrong
- Why E is wrong
- Common trap
- Best method / fastest valid method
- Learning tip
- Test-day tactic
- Mnemonic or memory clue when useful
- Next-step recommendation if missed

## AhmedPrep teaching language

Reading reminders may use:
- Infer = clues + logic
- READ: Read the question, Evidence first, Avoid extremes, Defend with text
- STOP: Slow down, Track the condition, Omit impossible choices, Prove the answer

Math reminders may use:
- Ratios grow together
- MATH: Mark givens, Ask the target, Try the shortest valid method, Hunt for traps
- STOP: Slow down, Track the condition, Omit impossible choices, Prove the answer

Do not force a mnemonic where it adds no value.

## Readiness report

Do not output an official Hunter score or admission prediction.

Display:
- Reading score out of 5
- Math score out of 5
- Overall score out of 10
- strongest skill
- priority skill
- brief explanation of likely error pattern
- recommended next step

Suggested readiness bands:
- 9–10: Advanced
- 7–8: Strong, targeted refinement recommended
- 5–6: Developing, focused preparation recommended
- 0–4: Foundation work recommended

These are AhmedPrep internal learning bands only.

## Result-page copy

Heading:
Your AhmedPrep Hunter Challenge Report

Sections:
- Reading
- Math
- Strongest skill
- Priority skill
- What your errors suggest
- Recommended next step

Primary CTA:
Join the AhmedPrep Hunter Final Intensive

Secondary CTA:
Take the Full Hunter Diagnostic

Program summary:
- December 26–31, 2026
- 10:00 AM–1:00 PM ET
- Live Online
- 18 Hours
- Reading • Math • Writing
- Tuition: $695
- Live online enrollment is not publicly capped; maintain AhmedPrep-quality feedback and student support as enrollment grows.

## UX requirements

Question screen:
- Question X of 10
- category label: Reading or Math
- difficulty shown only after submission, not during the test
- timer
- progress indicator
- answer choices A–E
- Back
- Flag for Review
- Next
- Submit at end

During testing:
- no hints
- no explanations
- no correctness feedback after each question
- preserve realistic test focus

After submission:
- full answer review
- skill analysis
- readiness report
- CTA to intensive

## Analytics

Track:
- hunter_challenge_view
- hunter_challenge_start
- hunter_challenge_question_answered
- hunter_challenge_complete
- hunter_challenge_results_view
- hunter_challenge_intensive_click
- hunter_challenge_full_diagnostic_click

Never send names, emails, answers, scores, or other PII into analytics event parameters.

## Originality and QA

Before release:
- all 10 questions written from scratch
- no copied Hunter, AoPS, MATHCOUNTS, AMC, MOEMS, ISEE, SSAT, or other proprietary wording
- one defensible answer per question
- answer key independently re-solved
- every distractor explanation checked
- reading passage and questions cross-checked for textual evidence
- math arithmetic and alternate methods verified
- no accidental answer hints in the student interface
- mobile UX tested
- keyboard accessibility checked
- no score or admission guarantee language

## Next content task

Write the actual 10-question set to this blueprint:
- one original reading passage + 5 questions
- 5 original math questions
- full AhmedPrep review explanations
- readiness skill tags
