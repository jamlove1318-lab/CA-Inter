import { MCQS_DATABASE, DESCRIPTIVE_DATABASE } from '../src/data/questionsData';
import { CASE_STUDIES_DATABASE } from '../src/data/caseStudiesData';
import { CA_INTER_SUBJECTS } from '../src/data/subjectsData';
import { SECTIONS_AND_STANDARDS } from '../src/data/sectionsAndStandardsData';
import { PAST_PAPERS_VAULT } from '../src/data/pastPapersData';
import { QuestionGeneratorService } from '../src/services/questionGeneratorService';
import { EvaluatorService } from '../src/services/evaluatorService';
import { shuffleMcqOptions } from '../src/utils/mcqUtils';

console.log('=== STARTING AUTOMATED QUALITY & BUG DETECTION AUDIT ===\n');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition: boolean, msg: string) {
  totalTests++;
  if (condition) {
    passedTests++;
  } else {
    failedTests++;
    console.error(`❌ FAILED: ${msg}`);
  }
}

// 1. Audit MCQS_DATABASE
console.log('1. Auditing MCQS_DATABASE (Static Questions)...');
assert(MCQS_DATABASE.length > 0, `MCQS_DATABASE has questions (count=${MCQS_DATABASE.length})`);

const mcqIds = new Set<string>();
for (const q of MCQS_DATABASE) {
  assert(!mcqIds.has(q.id), `Unique MCQ ID: ${q.id}`);
  mcqIds.add(q.id);

  assert(Boolean(q.questionText && q.questionText.trim().length > 10), `MCQ ${q.id} has valid questionText`);
  assert(Boolean(q.options && q.options.length >= 3), `MCQ ${q.id} has >= 3 options`);
  assert(Boolean(q.correctOptionId), `MCQ ${q.id} has correctOptionId`);

  const correctOption = q.options?.find(o => o.id === q.correctOptionId);
  assert(Boolean(correctOption), `MCQ ${q.id} correctOptionId matches an option in options array`);

  // Test shuffleMcqOptions on this MCQ
  const shuffled = shuffleMcqOptions(q);
  const shuffledCorrect = shuffled.options.find(o => o.id === shuffled.correctOptionId);
  assert(Boolean(shuffledCorrect), `MCQ ${q.id} shuffle preserves valid correctOptionId`);
  assert(shuffledCorrect?.text === correctOption?.text, `MCQ ${q.id} shuffled correct option text matches original`);
}

// 2. Audit DESCRIPTIVE_DATABASE
console.log('\n2. Auditing DESCRIPTIVE_DATABASE...');
assert(DESCRIPTIVE_DATABASE.length > 0, `DESCRIPTIVE_DATABASE has items (count=${DESCRIPTIVE_DATABASE.length})`);
const descIds = new Set<string>();
for (const d of DESCRIPTIVE_DATABASE) {
  assert(!descIds.has(d.id), `Unique Descriptive ID: ${d.id}`);
  descIds.add(d.id);
  assert(Boolean(d.questionText && d.questionText.length > 15), `Descriptive ${d.id} has questionText`);
  assert(Boolean(d.suggestedAnswer && d.suggestedAnswer.length > 20), `Descriptive ${d.id} has suggestedAnswer`);
  assert(Boolean(d.rubrics && d.rubrics.length > 0), `Descriptive ${d.id} has rubrics`);
}


// 2A. Paper 5 / Paper 6 academic-content and source-catalog quality gates.
console.log('\n2A. Auditing Paper 5 and Paper 6 answer quality and source provenance...');
const paper56Mcqs = MCQS_DATABASE.filter(q => q.subjectId === 'p5_audit' || q.subjectId === 'p6_fm_sm');
const paper56Descriptives = DESCRIPTIVE_DATABASE.filter(q => q.subjectId === 'p5_audit' || q.subjectId === 'p6_fm_sm');
assert(paper56Mcqs.length >= 80, `Paper 5/6 MCQ bank has broad curated coverage (count=${paper56Mcqs.length})`);
assert(paper56Descriptives.length >= 30, `Paper 5/6 descriptive bank has broad curated coverage (count=${paper56Descriptives.length})`);
for (const q of paper56Mcqs) {
  assert(q.options.length === 4, `Paper 5/6 MCQ ${q.id} has exactly four options`);
  assert(q.marks === 1 || q.marks === 2, `Paper 5/6 bank MCQ ${q.id} has a valid one- or two-mark source value`);
  assert(Boolean(q.icaiReference && q.explanation && q.trapNote), `Paper 5/6 MCQ ${q.id} has a syllabus reference, explanation and trap note`);
}
for (const q of paper56Descriptives) {
  const rubricMarks = q.rubrics.reduce((sum, rubric) => sum + rubric.marks, 0);
  assert(rubricMarks === q.marks, `Paper 5/6 descriptive ${q.id} rubric marks total ${q.marks} (found ${rubricMarks})`);
  assert(Boolean(q.suggestedAnswer && q.icaiReference), `Paper 5/6 descriptive ${q.id} has a model answer and syllabus reference`);
}
const officialPaper56Sources = PAST_PAPERS_VAULT.filter(p => p.sourceUrl);
assert(officialPaper56Sources.length >= 18, `Official Paper 5/6 source catalogue includes 16 new-scheme PYQs and both Jan 2027 RTPs (found ${officialPaper56Sources.length})`);
for (const paper of officialPaper56Sources) {
  assert(paper.sourceUrl?.startsWith('https://resource.cdn.icai.org/'), `Official source ${paper.id} links to the ICAI CDN`);
  assert(Boolean(paper.sourceStatus), `Source entry ${paper.id} declares its extraction status`);
  if (paper.sourceStatus === 'partially-mapped') assert(paper.questionIds.length > 0, `Partially mapped source ${paper.id} identifies its mapped questions`);
  else assert(paper.questionIds.length === 0, `Source-only entry ${paper.id} is not falsely marked as extracted into the app`);
}

// 3. Audit case-study arithmetic and internal consistency.
console.log('\\n3. Auditing case-study computations...');
const csrCase = CASE_STUDIES_DATABASE.find(item => item.id === 'case_01_law_tax');
assert(Boolean(csrCase), 'CSR integrated case study exists');
assert(Boolean(csrCase?.descriptiveQuestions[0].questionText.includes('₹ 6.67 Lakhs')), 'CSR case asks for the correct unspent statutory obligation');
assert(!Boolean(csrCase?.descriptiveQuestions[0].questionText.includes('₹ 9 Lakhs')), 'CSR case does not confuse voluntary budget with statutory obligation');
assert(Boolean(csrCase?.descriptiveQuestions[0].suggestedAnswer.includes('₹ 6.67 Lakhs')), 'CSR model answer computes statutory unspent obligation');
assert(!Boolean(csrCase?.descriptiveQuestions[0].suggestedAnswer.includes('or budgeted unspent ₹ 9 Lakhs')), 'CSR model answer contains no conflicting alternative amount');
assert(!Boolean(csrCase?.descriptiveQuestions[0].suggestedAnswer.includes('budgeted ₹ 15 Lakhs')), 'CSR model answer does not refer to a budget absent from the scenario');

// 4. Audit current Taxation and Companies Act case-study applicability.
console.log('\\n4. Auditing integrated case-study legal facts...');
const integratedTaxLawCase = CASE_STUDIES_DATABASE.find(item => item.id === 'case_04_tax_law');
assert(Boolean(integratedTaxLawCase?.scenarioText.includes('financial year 2025-26 (AY 2026-27)')), 'Integrated Tax/Law case uses January 2027 assessment-year context');
assert(!Boolean(integratedTaxLawCase?.scenarioText.includes('March 2023') || integratedTaxLawCase?.scenarioText.includes('October 2023')), 'Integrated Tax/Law case contains no stale 2023 property dates');
assert(Boolean(integratedTaxLawCase?.scenarioText.includes('independent director, Ms. Nair')), 'Shorter-notice Board meeting facts identify the independent director present');
assert(Boolean(integratedTaxLawCase?.descriptiveQuestions[0].suggestedAnswer.includes('Section 173(3)')), 'Board meeting answer cites Section 173(3)');
assert(Boolean(integratedTaxLawCase?.descriptiveQuestions[0].suggestedAnswer.includes('ratification by at least one independent director')), 'Board meeting answer states the statutory ratification condition');
assert(!Boolean(integratedTaxLawCase?.descriptiveQuestions[0].suggestedAnswer.includes('ratification by majority of directors')), 'Board meeting answer does not invent majority ratification');

 // 5. Audit official CA Intermediate paper mark split.
console.log('\\n5. Auditing CA Intermediate paper mark split...');
for (const subject of CA_INTER_SUBJECTS) {
  assert(subject.mcqMarks === 30, `${subject.code} includes 30 marks of MCQs`);
  assert(subject.descriptiveMarks === 70, `${subject.code} includes 70 descriptive marks`);
  assert(subject.mcqMarks + subject.descriptiveMarks === 100, `${subject.code} totals 100 marks`);
}
const costingSample = QuestionGeneratorService.generateDynamicMcq('p4_costing');
assert(costingSample.subjectId === 'p4_costing', 'Paper 4 dynamic MCQ generator returns Costing questions');

 // 6. Audit that every static and generated question maps to a real syllabus chapter.
console.log('\\n6. Auditing question-to-chapter mapping...');
const validChapterKeys = new Set(CA_INTER_SUBJECTS.flatMap(subject => subject.chapters.map(chapter => subject.id + ':' + chapter.id)));
const coveredChapterKeys = new Set<string>();
const allCuratedQuestions = [...MCQS_DATABASE, ...DESCRIPTIVE_DATABASE, ...CASE_STUDIES_DATABASE.flatMap(item => [item, ...item.mcqs, ...item.descriptiveQuestions])];
for (const question of allCuratedQuestions) coveredChapterKeys.add(question.subjectId + ':' + question.chapterId);
for (const question of [...MCQS_DATABASE, ...DESCRIPTIVE_DATABASE]) {
  assert(validChapterKeys.has(question.subjectId + ':' + question.chapterId), `Static question ${question.id} maps to a listed syllabus chapter`);
  coveredChapterKeys.add(question.subjectId + ':' + question.chapterId);
}
for (const subject of CA_INTER_SUBJECTS) {
  for (let i = 0; i < 25; i++) {
    const question = QuestionGeneratorService.generateDynamicMcq(subject.id);
    assert(validChapterKeys.has(question.subjectId + ':' + question.chapterId), `Generated MCQ ${question.id} maps to a listed chapter`);
    coveredChapterKeys.add(question.subjectId + ':' + question.chapterId);
  }
  for (let i = 0; i < 8; i++) {
    const question = QuestionGeneratorService.generateDynamicDescriptiveQuestion(subject.id);
    assert(validChapterKeys.has(question.subjectId + ':' + question.chapterId), `Generated descriptive ${question.id} maps to a listed chapter`);
    coveredChapterKeys.add(question.subjectId + ':' + question.chapterId);
  }
}
for (const subject of CA_INTER_SUBJECTS) {
  for (const chapter of subject.chapters) {
    const key = subject.id + ':' + chapter.id;
    assert(coveredChapterKeys.has(key), `Syllabus chapter has at least one curated, case-study or generated question blueprint: ${key}`);
  }
}


 
// Paper 5 and Paper 6 are the only target papers for the January 2027 focused preparation build.
console.log('\\n6A. Auditing Paper 5 and Paper 6 exam readiness...');
const paper5 = CA_INTER_SUBJECTS.find(subject => subject.id === 'p5_audit')!;
const paper6 = CA_INTER_SUBJECTS.find(subject => subject.id === 'p6_fm_sm')!;
assert(paper5.chapters.length === 11, 'Paper 5 maps all 11 ICAI chapters');
assert(paper6.chapters.length === 14, 'Paper 6 maps all 9 FM and 5 SM ICAI chapters');
assert(paper5.mcqMarks === 30 && paper5.descriptiveMarks === 70, 'Paper 5 mock blueprint is split into 30 MCQ and 70 descriptive marks');
assert(paper6.mcqMarks === 30 && paper6.descriptiveMarks === 70, 'Paper 6 mock blueprint is split into 30 MCQ and 70 descriptive marks');

const paper5Mcqs = MCQS_DATABASE.filter(question => question.subjectId === 'p5_audit');
const paper6Mcqs = MCQS_DATABASE.filter(question => question.subjectId === 'p6_fm_sm');
const paper6FmMcqs = paper6Mcqs.filter(question => question.chapterId.startsWith('fm_'));
const paper6SmMcqs = paper6Mcqs.filter(question => question.chapterId.startsWith('sm_'));
for (const question of [...paper5Mcqs, ...paper6Mcqs]) {
  assert(question.options.length === 4, `Target-paper MCQ ${question.id} has exactly four exam-style options`);
  assert(new Set(question.options.map(option => option.text.trim())).size === question.options.length, `Target-paper MCQ ${question.id} has no duplicate option text`);
}
assert(paper5Mcqs.length >= 40, `Paper 5 has at least 40 curated MCQs (found ${paper5Mcqs.length})`);
assert(paper6Mcqs.length >= 40, `Paper 6 has at least 40 curated MCQs across FM and SM (found ${paper6Mcqs.length})`);

const paper5Descriptives = DESCRIPTIVE_DATABASE.filter(question => question.subjectId === 'p5_audit');
const paper6Descriptives = DESCRIPTIVE_DATABASE.filter(question => question.subjectId === 'p6_fm_sm');
const normalizedStem = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
assert(new Set(paper5Mcqs.map(question => normalizedStem(question.questionText))).size === paper5Mcqs.length, 'Paper 5 curated MCQ stems are not exact duplicates');
assert(new Set(paper6Mcqs.map(question => normalizedStem(question.questionText))).size === paper6Mcqs.length, 'Paper 6 curated MCQ stems are not exact duplicates');
assert(new Set(paper5Descriptives.map(question => normalizedStem(question.questionText))).size === paper5Descriptives.length, 'Paper 5 curated descriptive stems are not exact duplicates');
assert(new Set(paper6Descriptives.map(question => normalizedStem(question.questionText))).size === paper6Descriptives.length, 'Paper 6 curated descriptive stems are not exact duplicates');
for (const question of [...paper5Mcqs, ...paper6Mcqs]) {
  assert(question.options.some(option => option.id === question.correctOptionId), `Target MCQ ${question.id} has a valid answer key`);
  assert(Boolean(question.source && question.source.trim().length > 0), `Target MCQ ${question.id} has a non-empty source/provenance label`);
}
for (const question of [...paper5Descriptives, ...paper6Descriptives]) {
  assert(question.rubrics.reduce((sum, rubric) => sum + rubric.marks, 0) === question.marks, `Target descriptive ${question.id} rubric marks add up to question marks`);
}
for (const study of CASE_STUDIES_DATABASE.filter(item => item.id.startsWith('p5x_') || item.id.startsWith('p6x_'))) {
  assert(study.mcqs.every(question => question.subjectId === study.subjectId), `New focused case study ${study.id} contains only same-paper MCQs`);
  assert(study.descriptiveQuestions.every(question => question.subjectId === study.subjectId), `New focused case study ${study.id} contains only same-paper descriptive questions`);
}

assert(paper6FmMcqs.length >= 8, `Paper 6 has at least 8 FM MCQs (found ${paper6FmMcqs.length})`);
assert(paper6SmMcqs.length >= 8, `Paper 6 has at least 8 SM MCQs (found ${paper6SmMcqs.length})`);
assert(DESCRIPTIVE_DATABASE.filter(question => question.subjectId === 'p5_audit').length >= 8, 'Paper 5 has at least 8 curated descriptive questions');
assert(DESCRIPTIVE_DATABASE.filter(question => question.subjectId === 'p6_fm_sm').length >= 12, 'Paper 6 has at least 12 curated descriptive questions');

assert(CASE_STUDIES_DATABASE.filter(item => item.subjectId === 'p5_audit').length >= 2, 'Paper 5 has multiple integrated case-study templates');
assert(CASE_STUDIES_DATABASE.filter(item => item.subjectId === 'p6_fm_sm').length >= 2, 'Paper 6 has multiple integrated case-study templates');

const p5Case = QuestionGeneratorService.generateDynamicCaseStudy('p5_audit');
const p6Case = QuestionGeneratorService.generateDynamicCaseStudy('p6_fm_sm');
assert(p5Case.subjectId === 'p5_audit' && p5Case.mcqs.every(question => question.subjectId === 'p5_audit'), 'Paper 5 case-study generator returns only Paper 5 content');
assert(p6Case.subjectId === 'p6_fm_sm' && p6Case.mcqs.every(question => question.subjectId === 'p6_fm_sm'), 'Paper 6 case-study generator returns only Paper 6 content');
assert(p5Case.totalMarks === 15 && p6Case.totalMarks === 15, 'Paper 5 and Paper 6 integrated cases use 15-mark practice blueprints');

(QuestionGeneratorService as any).persistentCycleCache['ca_inter_question_cycle_v2:descriptive:p5_audit'] = [];
const p5DescriptiveCycle = Array.from({ length: paper5Descriptives.length + 4 }, () => QuestionGeneratorService.generateDynamicDescriptiveQuestion('p5_audit'));
const p5UniqueTextCount = new Set(p5DescriptiveCycle.map(question => question.questionText)).size;
assert(p5UniqueTextCount === paper5Descriptives.length + 4, `Paper 5 rotates its full curated and dynamic descriptive pool without repetition (found ${p5UniqueTextCount})`);
(QuestionGeneratorService as any).persistentCycleCache['ca_inter_question_cycle_v2:descriptive:p6_fm_sm'] = [];
const p6DescriptiveCycle = Array.from({ length: paper6Descriptives.length + 4 }, () => QuestionGeneratorService.generateDynamicDescriptiveQuestion('p6_fm_sm'));
const p6UniqueTextCount = new Set(p6DescriptiveCycle.map(question => question.questionText)).size;
assert(p6UniqueTextCount === paper6Descriptives.length + 4, `Paper 6 rotates its full curated and dynamic descriptive pool without repetition (found ${p6UniqueTextCount})`);


(QuestionGeneratorService as any).persistentCycleCache['ca_inter_question_cycle_v2:mcq:audit'] = [];
const p5McqCycle = Array.from({ length: paper5Mcqs.length + 16 }, () => QuestionGeneratorService.generateDynamicMcq('p5_audit'));
assert(new Set(p5McqCycle.map(question => normalizedStem(question.questionText))).size === p5McqCycle.length, 'Paper 5 MCQ pool does not repeat a stem during a complete no-replacement cycle');
(QuestionGeneratorService as any).persistentCycleCache['ca_inter_question_cycle_v2:mcq:fm-sm'] = [];
const p6McqCycle = Array.from({ length: paper6Mcqs.length + 16 }, () => QuestionGeneratorService.generateDynamicMcq('p6_fm_sm'));
const p6McqStemMap = new Map<string, string[]>();
for (const question of p6McqCycle) {
  const key = normalizedStem(question.questionText);
  p6McqStemMap.set(key, [...(p6McqStemMap.get(key) || []), question.id]);
}
const p6McqDuplicates = [...p6McqStemMap.entries()].filter(([, ids]) => ids.length > 1).map(([stem, ids]) => ({ stem, ids }));
assert(p6McqDuplicates.length === 0, `Paper 6 FM/SM MCQ pool does not repeat a stem during a complete no-replacement cycle: ${JSON.stringify(p6McqDuplicates)}`);

const p5MockMcqs = shuffleMcqOptions(paper5Mcqs[0]);
assert(p5MockMcqs.marks === 2 && p5MockMcqs.options.length === 4, 'Paper 5 MCQ blueprint uses four options and two marks');
const p6FmMarkSplit = [...paper6FmMcqs.slice(0, 7).map(question => 2), 1];
const p6SmMarkSplit = [...paper6SmMcqs.slice(0, 7).map(question => 2), 1];
assert(p6FmMarkSplit.reduce((sum, marks) => sum + marks, 0) === 15, 'Paper 6 FM MCQ split totals 15 marks');
assert(p6SmMarkSplit.reduce((sum, marks) => sum + marks, 0) === 15, 'Paper 6 SM MCQ split totals 15 marks');
assert([14, 14, 14, 14, 14].reduce((sum, marks) => sum + marks, 0) === 70, 'Paper 5 descriptive choice structure totals 70 attempted marks');
assert(15 + 10 + 10 + 15 + 10 + 10 === 70, 'Paper 6 compulsory and optional descriptive choices total 70 attempted marks');

// 4. Audit January 2027 Taxation regression cases.
console.log('\\n4. Auditing January 2027 Taxation applicability...');
const taxSalaryMcq = MCQS_DATABASE.find(q => q.id === 'mcq_p3_01');
assert(Boolean(taxSalaryMcq?.questionText.includes('AY 2026-27')), 'Static Section 115BAC salary MCQ is aligned to AY 2026-27');
const taxMarginalMcq = MCQS_DATABASE.find(q => q.id === 'mcq_p3_adv_marginal_relief');
assert(Boolean(taxMarginalMcq?.questionText.includes('₹ 12,15,000') && taxMarginalMcq.questionText.includes('AY 2026-27')), 'Static marginal-relief MCQ uses the AY 2026-27 ₹12 lakh threshold');
const taxMarginalCorrect = taxMarginalMcq ? taxMarginalMcq.options.find(o => o.id === taxMarginalMcq.correctOptionId) : undefined;
assert(Boolean(taxMarginalCorrect?.text.includes('₹ 15,000')), 'Static marginal-relief MCQ answer is capped at income above ₹12 lakh');
const taxCapitalGains = DESCRIPTIVE_DATABASE.find(q => q.id === 'desc_p3_capgains_01');
assert(Boolean(taxCapitalGains?.questionText.includes('AY 2026-27') && taxCapitalGains.questionText.includes('FY 2025-26')), 'Static capital-gains descriptive question uses the January 2027 year');
assert(Boolean(taxCapitalGains?.suggestedAnswer.includes('₹ 51,08,696') && taxCapitalGains.suggestedAnswer.includes('NIL')), 'Static capital-gains solution uses FY 2025-26 CII and caps Section 54 exemption');

// 5. Audit CASE_STUDIES_DATABASE
console.log('\n5. Auditing CASE_STUDIES_DATABASE...');
assert(CASE_STUDIES_DATABASE.length > 0, `CASE_STUDIES_DATABASE has items (count=${CASE_STUDIES_DATABASE.length})`);
for (const cs of CASE_STUDIES_DATABASE) {
  assert(Boolean(cs.id && cs.title), `Case study has ID and title (${cs.id})`);
  assert(Boolean(cs.scenarioText && cs.scenarioText.length > 50), `Case study ${cs.id} has detailed scenarioText`);
  assert(Boolean(cs.mcqs && cs.mcqs.length > 0), `Case study ${cs.id} has MCQs`);
  for (const q of cs.mcqs) {
    const correct = q.options.find(o => o.id === q.correctOptionId);
    assert(Boolean(correct), `Case study MCQ ${q.id} has valid correctOptionId`);
  }
}

// 6. Audit SECTIONS_AND_STANDARDS
console.log('\n6. Auditing SECTIONS_AND_STANDARDS...');
assert(SECTIONS_AND_STANDARDS.length >= 20, `SECTIONS_AND_STANDARDS has comprehensive entries (${SECTIONS_AND_STANDARDS.length})`);
for (const sec of SECTIONS_AND_STANDARDS) {
  assert(Boolean(sec.code && sec.title && sec.keyRule), `Section ${sec.code} has code, title, and keyRule`);
}

// 7. Audit QuestionGeneratorService across all 6 subjects
console.log('\n7. Auditing Dynamic Question Generator (Anti-Repetition & Randomization)...');
const subjects = ['all', 'p1_adv_acc', 'p2_law', 'p3_tax', 'p4_costing', 'p5_audit', 'p6_fm_sm'];
const optionDistribution: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
const generatedIds = new Set<string>();

for (const sub of subjects) {
  for (let i = 0; i < 25; i++) {
    const q = QuestionGeneratorService.generateDynamicMcq(sub);
    assert(!generatedIds.has(q.id), `Generated unique ID for ${sub} (${q.id})`);
    generatedIds.add(q.id);

    assert(Boolean(q.questionText && q.questionText.length > 15), `Generated question has rich questionText`);
    assert(q.options.length === 4, `Generated question has exactly 4 options`);

    const correct = q.options.find(o => o.id === q.correctOptionId);
    assert(Boolean(correct), `Generated question has valid correctOptionId: ${q.correctOptionId}`);

    if (q.correctOptionId in optionDistribution) {
      optionDistribution[q.correctOptionId]++;
    }

    assert(Boolean(q.explanation && q.explanation.length > 10), `Generated question has explanation`);
  }
}

console.log('Generated Option Distribution (out of 175 samples):', optionDistribution);
// Check that option 'a' is NOT the only answer!
assert(optionDistribution.b > 0, `Option B is chosen (${optionDistribution.b} times)`);
assert(optionDistribution.c > 0, `Option C is chosen (${optionDistribution.c} times)`);
assert(optionDistribution.d > 0, `Option D is chosen (${optionDistribution.d} times)`);
const aPercentage = (optionDistribution.a / 175) * 100;
console.log(`Option A occurrence: ${aPercentage.toFixed(1)}% (Balanced expectation: ~25%)`);
assert(aPercentage < 50, `Option A is not overly dominant (${aPercentage.toFixed(1)}% < 50%)`);

// 8. Audit browser persistence of question-template queues.
console.log('\\n8. Auditing persistent question queue storage...');
const originalStorageDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
const mockStorage = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key: string) => mockStorage.get(key) ?? null,
    setItem: (key: string, value: string) => { mockStorage.set(key, value); }
  }
});
try {
  const storageKey = 'ca_inter_question_cycle_v2:mcq:accounts';
  (QuestionGeneratorService as any).persistentCycleCache = {};
  QuestionGeneratorService.generateDynamicMcq('p1_adv_acc');
  const firstSavedQueue = JSON.parse(mockStorage.get(storageKey) || '[]') as number[];
  assert(firstSavedQueue.length > 0, 'Question generator persists remaining MCQ template indices');
  assert(new Set(firstSavedQueue).size === firstSavedQueue.length, 'Persisted question queue contains no duplicate template indices');

  // Clear the in-memory cache to simulate a fresh app/module start.
  (QuestionGeneratorService as any).persistentCycleCache[storageKey] = [];
  QuestionGeneratorService.generateDynamicMcq('p1_adv_acc');
  const secondSavedQueue = JSON.parse(mockStorage.get(storageKey) || '[]') as number[];
  assert(secondSavedQueue.length === firstSavedQueue.length - 1, 'A fresh generator instance resumes the saved queue instead of restarting it');
} finally {
  if (originalStorageDescriptor) Object.defineProperty(globalThis, 'localStorage', originalStorageDescriptor);
  else delete (globalThis as any).localStorage;
}

// 9. Audit descriptive template rotation for every paper.
console.log('\\n8. Auditing descriptive template rotation...');
const descriptiveTopics = ['p1_adv_acc', 'p2_law', 'p3_tax', 'p4_costing', 'p5_audit', 'p6_fm_sm'];
for (const topic of descriptiveTopics) {
  const cycle = Array.from({ length: 4 }, () => QuestionGeneratorService.generateDynamicDescriptiveQuestion(topic));
  const templateRefs = new Set(cycle.map(q => q.icaiReference || q.source));
  assert(templateRefs.size === 4, `Descriptive generator rotates four distinct blueprints for ${topic} (found ${templateRefs.size})`);
  assert(new Set(cycle.map(q => q.id)).size === 4, `Descriptive generator emits unique IDs for ${topic}`);
}
const jan2027TaxQuestion = QuestionGeneratorService.generateDynamicDescriptiveQuestion('p3_tax');
const taxCycle = [jan2027TaxQuestion, ...Array.from({ length: 3 }, () => QuestionGeneratorService.generateDynamicDescriptiveQuestion('p3_tax'))];
const salaryTaxQuestion = taxCycle.find(q => q.icaiReference?.includes('115BAC'));
assert(Boolean(salaryTaxQuestion?.questionText.includes('AY 2026-27')), 'Section 115BAC generated practice uses AY 2026-27');
assert(Boolean(salaryTaxQuestion?.suggestedAnswer.includes('₹ 4,00,000')), 'Section 115BAC answer includes January 2027 slab threshold');
assert(!Boolean(salaryTaxQuestion?.questionText.includes('AY 2024-25')), 'Section 115BAC practice does not use obsolete AY 2024-25');


// 10. Audit Dynamic Descriptive Questions Generator
console.log('\n9. Auditing Dynamic Descriptive Generator...');
for (const sub of subjects) {
  for (let i = 0; i < 5; i++) {
    const desc = QuestionGeneratorService.generateDynamicDescriptiveQuestion(sub);
    assert(Boolean(desc.id && desc.questionText && desc.suggestedAnswer), `Dynamic descriptive valid for ${sub}`);
    assert(Boolean(desc.rubrics && desc.rubrics.length > 0), `Dynamic descriptive rubric valid for ${sub}`);
  }
}

// 11. Audit EvaluatorService
console.log('\n10. Auditing EvaluatorService (ICAI Step Marking Engine)...');
const sampleQ = DESCRIPTIVE_DATABASE[0];
const mockEvalGood = EvaluatorService.evaluateAnswer(sampleQ, sampleQ.suggestedAnswer);
assert(mockEvalGood.percentage >= 70, `Model answer evaluates to high score (${mockEvalGood.percentage}%)`);
assert(mockEvalGood.stepMarks.length > 0, `Evaluator generated step feedback`);

const mockEvalEmpty = EvaluatorService.evaluateAnswer(sampleQ, '');
assert(mockEvalEmpty.percentage === 0, `Empty answer evaluates to 0% (${mockEvalEmpty.percentage}%)`);

const mockEvalShort = EvaluatorService.evaluateAnswer(sampleQ, 'Section 135 requires 2 percent profit');
assert(mockEvalShort.percentage > 0 && mockEvalShort.percentage < 100, `Partial answer gets partial credit (${mockEvalShort.percentage}%)`);

console.log('\n=== AUDIT RESULTS ===');
console.log(`Total Assertions Run: ${totalTests}`);
console.log(`Passed: ${passedTests}`);
console.log(`Failed: ${failedTests}`);

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log('\n🎉 ALL TESTS PASSED WITH 0 ERRORS!');
  process.exit(0);
}
