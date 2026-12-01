# Paper 5 and Paper 6 — January 2027 Source Register and Practice Design

## Scope and applicability

This work is deliberately limited to:

- Paper 5: Auditing and Ethics
- Paper 6A: Financial Management
- Paper 6B: Strategic Management

The target attempt is January 2027. The repository chapter map follows the ICAI study-material structure applicable from May 2026 onwards, not the newer May 2027-onwards editions.

Official syllabus references:
- [ICAI Paper 5 study material](https://www.icai.org/post/22156) — use the May 2026 onwards edition for January 2027.
- [ICAI Paper 6A Financial Management study material](https://www.icai.org/post/sm-intermediate-paper6a) — use the May 2026 onwards edition.
- [ICAI Paper 6B Strategic Management study material](https://www.icai.org/post/sm-intermediate-paper6b) — use the applicable May 2026 onwards edition.
- [ICAI Intermediate previous question papers archive](https://www.icai.org/post/question-papers-intermediate-course).

## Official past examination papers reviewed as the pattern baseline

The ICAI archive lists Paper 5 and Paper 6 for these new-scheme attempts:

- May 2024
- September 2024
- January 2025
- May 2025
- September 2025
- January 2026
- May 2026
- September 2026

The May 2024 onwards papers are the relevant new-scheme baseline. Older papers under the previous syllabus are not treated as directly interchangeable question banks. They may be used only where the underlying concept and current syllabus provision still match.

The repository should retain an attempt tag and syllabus-version check for every imported or adapted PYQ. A historical question must not be presented as applicable to January 2027 without checking the current study material, Standards on Auditing, Companies Act provisions and any applicable ICAI updates.

## RTP and MTP sources

### January 2027 RTP

- [ICAI BoS Knowledge Portal](https://boslive.icai.org/) — Revision Test Papers.
- [January 2027 Paper 5 RTP](https://boslive.icai.org/revision_test_paper/94900bos-aps6603-jan2027-p5.pdf)
- [January 2027 Paper 6 RTP](https://boslive.icai.org/revision_test_paper/94901bos-aps6603-jan2027-p6.pdf)
- [January 2027 RTP index and paper-wise coverage reference](https://caharshgupta.com/ca-inter-rtp-revision-test-papers/)

The January 2027 RTP is a high-priority source because it is specific to the target attempt. Its coverage summaries indicate:
- Paper 5: 20 questions, comprising case-scenario MCQs, independent MCQs and descriptive questions, with all 11 chapters represented.
- Paper 6: separate FM and SM sections, case-based MCQs, independent MCQs and descriptive questions, including both numerical and theory/application work.

The RTP is used to identify topic coverage and question construction patterns. This repository's added questions are independently written practice variations, not copied RTP questions.

### ICAI Mock Test Papers

Public ICAI BoS MTP resources used as additional pattern references include:

- [Paper 5 — MTP Series I, July 2025 (Questions)](https://boslive.icai.org/mock_test_paper/MTP_51_52_QUESTIONS_1753357326.pdf)
- [Paper 5 — MTP Series II, August 2025 (Questions)](https://boslive.icai.org/mock_test_paper/MTP_52_52_QUESTIONS_1754571014.pdf)
- [Paper 6 — MTP Series I, July 2025 (Suggested Answers)](https://boslive.icai.org/mock_test_paper/MTP_51_53_ANSWERS_1753613329.pdf)
- [Paper 6 — MTP Series II, August 2025 (Suggested Answers)](https://boslive.icai.org/mock_test_paper/MTP_52_53_ANSWERS_1755072899.pdf)
- [Paper 6 — MTP Series II, April 2025 (Suggested Answers)](https://boslive.icai.org/mock_test_paper/MTP_43_53_ANSWERS_1744108798.pdf)
- [ICAI BoS MTP portal](https://boslive.icai.org/index.php/education_content.php?p=Mock+Test+Papers)

January 2027 MTP papers are distributed through the BoS student portal. Where a paper or answer key is not publicly retrievable without student login, it must be marked as not independently reviewed; do not claim that every January 2027 MTP paper has been imported.

## Exam pattern encoded in the practice simulator

### Paper 5 — Auditing and Ethics

- Part I: 15 compulsory MCQs × 2 marks = 30 marks.
- Part II: six descriptive questions of 14 marks each are offered.
- Question 1 is compulsory; candidates attempt any four of Questions 2–6.
- Attempted descriptive marks = 5 × 14 = 70.
- Total = 100 marks.

The simulator scores Q1 plus the four highest-scoring optional answers among Q2–Q6, so answering all optional questions does not artificially increase the maximum score.

### Paper 6 — Financial Management and Strategic Management

- Section A: Financial Management = 50 marks.
- Section B: Strategic Management = 50 marks.
- Each section has 15 MCQ marks and 35 descriptive marks.
- The MCQ practice set is split evenly: eight FM and eight SM MCQs, with seven 2-mark questions and one 1-mark question in each section.
- FM descriptive: Q1 compulsory (15 marks), plus any two of Q2–Q4 (10 marks each).
- SM descriptive: Q5 compulsory (15 marks), plus any two of Q6–Q8 (10 marks each).
- Total = 100 marks.

The simulator scores the compulsory FM and SM questions plus the two highest-scoring optional answers in each section.

## Current repository additions

New original question content is stored in:
- `src/data/paper56QuestionBank.ts`
- `src/data/paper56CaseStudies.ts`

The main question and case-study databases include these additions. The Paper 5 and Paper 6 generator pools now rotate through curated questions as well as the existing dynamic templates. Subject-specific case-study generation now returns cases for the selected Paper 5 or Paper 6 subject rather than unrelated papers.

Question sources are labelled as original practice, PYQ, RTP or MTP only when that provenance is known. The new questions are labelled as original practice and are not represented as official ICAI questions.

## Quality rules

1. Match each question to one of the 11 Paper 5 or 14 Paper 6 chapters.
2. For audit questions, verify the relevant SA, SQC, Companies Act section, CARO clause and RBI norm before publication.
3. For FM questions, independently recalculate every answer and verify units, tax treatment, discount factors and rounding.
4. For SM questions, require application to facts rather than relying only on definitions.
5. Every descriptive question must have a model answer and a marking rubric whose marks add to the question's total.
6. MCQs must have one defensible correct answer, plausible distractors and an explanation of the common trap.
7. Case studies must test integrated application, not merely repeat a standalone definition.
8. Never label generated or adapted material as an official ICAI PYQ.
9. Chapter priority labels are revision aids, not ICAI-published chapter-wise mark guarantees.
10. No system can promise literally unlimited unique questions. The target is a large rotating bank, tested parameter variation and no repetition within a question cycle.

## Known next quality gate

Before merging this branch, CI must pass:
- Question-to-chapter mapping across the full Paper 5 and Paper 6 syllabus.
- Minimum question-bank coverage for each paper.
- Unique descriptive rotation tests for both papers.
- Paper-specific case-study routing tests.
- TypeScript and production build.
- Manual review of every numeric answer and statutory reference added in this branch.
