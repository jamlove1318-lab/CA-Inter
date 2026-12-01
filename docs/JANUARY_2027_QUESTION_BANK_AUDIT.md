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
- Added regression checks for four distinct descriptive blueprints per paper and the AY 2026-27 Section 115BAC template.

## Findings that remain open
- The app is still a deterministic template-and-variation engine, not an AI question-generation service. It cannot honestly guarantee infinitely many unique, independently validated questions.
- The descriptive engine still has only four base blueprints per paper. Rotation prevents premature repeats; it does not create broad chapter-level coverage.
- The static question bank and all remaining Taxation MCQ/descriptive templates require a full January 2027 applicability review against ICAI study material, statutory updates, RTPs, and MTPs. Updating an assessment-year label alone is not legal validation.
- MCQ question formats, assertion-reason, multiple-statement, case-scenario, practical, and full-paper blueprint coverage need to be expanded and independently validated. Existing coverage is not yet complete.

## Verification status
The source changes are committed to this dedicated branch for review. A successful GitHub source edit is not proof of a successful build or test run. Run the following in a clean checkout before merging:

```bash
npm install --package-lock=false
npm test
npm run build
```

Do not describe the question bank as complete or unlimited until those checks pass and the paper-by-paper January 2027 content audit is finished.
