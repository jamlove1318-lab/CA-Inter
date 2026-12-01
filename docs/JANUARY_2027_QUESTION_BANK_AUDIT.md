# January 2027 Paper 5 and Paper 6 Question-Bank Audit

## Scope

The current focused improvement branch targets only Paper 5 (Auditing and Ethics) and Paper 6 (Financial Management and Strategic Management) for the January 2027 attempt. Other papers are out of scope for this work.

## Baseline problems found

The previous repository had 12 Paper 5 MCQs and 9 Paper 6 MCQs, two descriptive questions for each paper, incomplete chapter mapping and a short mock sampler of five MCQs and three descriptive questions. It also did not route case studies by selected paper.

The dynamic case-study method also ignored the requested Paper 5 or Paper 6 subject and could return a case from another paper.

## Syllabus mapping corrected

- Paper 5: all 11 ICAI chapters are now represented separately.
- Paper 6: all 9 Financial Management chapters and all 5 Strategic Management chapters are now represented separately (14 total).

The legacy topic identifiers for automated audit environment and special audits have been mapped into the relevant official chapter structure rather than treated as extra syllabus chapters.

## Question-bank expansion

New independently written January 2027 practice material has been added in:
- `src/data/paper56QuestionBank.ts`
- `src/data/paper56CaseStudies.ts`

The additions and current bank now provide:
- Paper 5: 40 curated MCQs and 12 curated descriptive questions, plus four additional dynamic descriptive templates.
- Paper 6: 41 curated MCQs and 18 curated descriptive questions, plus four additional dynamic descriptive templates.
- Paper 5 questions across audit planning, risk assessment, evidence, financial-statement items, documentation, completion, reporting, company audit, bank audit and ethics.
- Paper 6 questions across the FM and SM syllabus, including cost of capital, ratio analysis, numerical FM problems, strategic analysis, strategic choices and implementation.
- Integrated Paper 5 audit-risk case study.
- Integrated Paper 6 financial-management case study.
- Integrated Paper 6 strategic-management case study.

All new items are labelled as original practice questions. They are not copied or represented as official ICAI questions.

## Generator changes

- Curated Paper 5 and Paper 6 MCQs are now included in the rotating dynamic MCQ pools.
- Curated descriptive questions are included in the Paper 5 and Paper 6 descriptive rotation.
- Paper-specific case-study generation now selects only cases whose scenario, MCQs and descriptive questions all belong to the requested subject. Older mixed-subject integrated case studies are preserved in the library but excluded from single-paper practice pools.
- Unique practice IDs are assigned to generated copies to avoid overwriting attempts against the source record.

This is a finite curated bank plus dynamic templates and rotation. It is not literally unlimited unique content. Future expansion should add new independently authored blueprints and parameterized numerical variants, rather than promise unlimited questions.

## Full-paper simulation

The Paper 5 simulator now builds a 100-mark paper using:
- 15 MCQs × 2 marks = 30.
- Six descriptive questions × 14 marks offered.
- Q1 compulsory and the best four of Q2–Q6 counted = 70 attempted marks.

The Paper 6 simulator now builds a 100-mark paper using:
- Eight FM and eight SM MCQs, 15 marks per section.
- FM descriptive Q1 compulsory (15) plus best two of Q2–Q4 (10 each).
- SM descriptive Q5 compulsory (15) plus best two of Q6–Q8 (10 each).

## Verification status

Automated regression tests have been added for:
- 11 Paper 5 and 14 Paper 6 syllabus chapters.
- Question bank size and Paper 6 FM/SM MCQ distribution.
- Descriptive question rotation.
- Paper-specific case-study generation.
- Exam mark totals and section structure.

**Do not treat this work as complete until GitHub Actions reports both the question-bank test suite and production build as successful.** A passing build does not replace a final technical review of the statutory provisions, answer calculations and chapter references.

See [PAPER_5_6_JANUARY_2027_SOURCE_REGISTER.md](./PAPER_5_6_JANUARY_2027_SOURCE_REGISTER.md) for source provenance and the exact attempt-specific material used.
