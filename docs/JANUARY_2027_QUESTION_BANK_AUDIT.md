# CA Intermediate January 2027 question-engine audit

## Target examination
January 2027 CA Intermediate. ICAI's January 2027 applicability guidance is the source of truth for paper scope, amendments, statutory updates, and study-material editions.

## Confirmed root causes
- The descriptive generator had only four templates per paper and chose independently with Math.random on every call. It could repeat the same blueprint while other templates were unused.
- MCQ, beginner, and case-study template cycles existed only in module memory. Reloading the app restarted the sequence.
- Existing automated tests validated that generated questions had text, options, answers, and rubrics, but did not assert question-template diversity.
- The salary-computation descriptive template used AY 2024-25 slab assumptions despite being presented as current practice.

## Changes on this branch
- Added persistent sampling-without-replacement queues for MCQ, beginner, descriptive, and case-study templates. Browser localStorage keeps the remaining shuffled template sequence across refreshes; in-memory fallback supports environments without browser storage.
- Descriptive templates now rotate without replacement within each paper/topic before a new cycle begins.
- Updated the Section 115BAC salary-computation descriptive template and added a Section 115BAC slab-rate MCQ using AY 2026-27 new-regime slab rates (Finance Act 2025), standard deduction, Chapter VI-A treatment, and 4% cess.
- Updated the related Section 50C and Section 40(a)(ia) scenario dates to FY 2025-26 / AY 2026-27.
- Removed the modal's false claim that the current template engine supplies an infinite number of verified ICAI questions.
- Prevented chapter-filtered practice from injecting questions from unrelated chapters. Intermediate and hard MCQ filters now stay on curated questions until the generated templates have reliable difficulty tags; beginner and mixed practice can use the template generator.
- Corrected the mock exam label so it no longer claims to be a complete 100-mark ICAI paper. Paper 4's incorrect zero-MCQ configuration was subsequently corrected in the follow-up Paper 4 patch.
- Added regression checks for four distinct descriptive blueprints per paper and the AY 2026-27 Section 115BAC template.

## Static bank coverage measured during the audit
- The static bank currently contains 57 MCQs and 7 descriptive questions across 70 listed syllabus chapters (12 / 13 / 14 / 11 / 9 / 11 chapters by paper). Paper-level MCQ counts are 9 / 13 / 11 / 6 / 10 / 8; descriptive counts are 1 / 2 / 1 / 1 / 1 / 1.
- There are 4 integrated case studies in the current case-study database.
- After correcting mismatched chapter IDs, the static bank plus dynamic generator templates currently map to 55 of the 70 listed chapters. Fifteen chapters still have no mapped static or dynamic template: AS 22/29 (taxes/provisions), Consolidated Financial Statements, preliminary company law, registration of charges, income from other sources/clubbing, Chapter VI-A deductions, GST exemptions, cost sheet, service costing, budgetary control, automated audit environment, audit of financial-statement items, special audits, FM capital structure, and SM introduction.
- All static and generated MCQ/descriptive chapter IDs are now checked against the canonical syllabus chapter list. Chapter-specific MCQ practice no longer inserts unrelated questions; where no curated question exists, it directs the learner to mixed practice instead.
- This remains far too sparse for full-syllabus exam preparation. It explains why users exhaust curated questions quickly and encounter the same small set of generator templates.

## Additional paper-pattern correction\n- Corrected Paper 4 Costing metadata from 0 MCQ / 100 descriptive to 30 MCQ / 70 descriptive, consistent with ICAI's published new-scheme pattern for all six Intermediate papers. The practice mock sampler now includes MCQs for Paper 4 as well. The sampler still does not reproduce a full 100-mark ICAI paper or guarantee that all its MCQs are case-scenario based.\n\n## Additional content-quality correction
- Fixed an internal contradiction in the integrated CSR case: the statutory obligation is ₹12.67 lakh and ₹6 lakh was spent, so the unspent statutory obligation is ₹6.67 lakh. The prior prompt mixed that statutory amount with a ₹15 lakh voluntary budget and presented both ₹6.67 lakh and ₹9 lakh as possible unspent amounts. A regression test now guards against the contradiction.

## Findings that remain open
- The app is still a deterministic template-and-variation engine, not an AI question-generation service. It cannot honestly guarantee infinitely many unique, independently validated questions.
- The descriptive engine still has only four base blueprints per paper. Rotation prevents premature repeats; it does not create broad chapter-level coverage.
- The static question bank and all remaining Taxation MCQ/descriptive templates require a full January 2027 applicability review against ICAI study material, statutory updates, RTPs, and MTPs. Updating an assessment-year label alone is not legal validation.
- The mock simulator still assembles only five MCQs and three descriptive questions for most papers (three descriptive questions for Paper 4). It is a timed practice sampler, not a full 100-mark paper. A paper-wise 100-mark blueprint and full question selection logic are still needed.
- MCQ question formats, assertion-reason, multiple-statement, case-scenario, practical, and full-paper blueprint coverage need to be expanded and independently validated. Existing coverage is not yet complete.

## Verification status
The source changes are committed to this dedicated branch for review. A successful GitHub source edit is not proof of a successful build or test run. Run the following in a clean checkout before merging:

```bash
npm install --package-lock=false
npm test
npm run build
```

Do not describe the question bank as complete or unlimited until those checks pass and the paper-by-paper January 2027 content audit is finished.
