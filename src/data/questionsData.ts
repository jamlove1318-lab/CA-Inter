import { McqQuestion, DescriptiveQuestion } from '../types/question';
import { PAPER56_EXTRA_MCQS, PAPER56_EXTRA_DESCRIPTIVES } from './paper56QuestionBank';

export const MCQS_DATABASE: McqQuestion[] = [
  // Paper 1: Advanced Accounting
  {
    id: 'mcq_p1_01',
    subjectId: 'p1_adv_acc',
    chapterId: 'as_ppe_dep',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI May 2024 Exam (updated to January 2027 statutory position)',
    sourceYear: 'May 2024 (updated)',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'AS 16 Borrowing Costs - Para 6 & 14',
    questionText: 'Bharat Ltd. took a specific bank loan of ₹ 50,00,000 at 10% p.a. on 1st April 2023 for construction of a factory building (a qualifying asset). Construction was actively in progress from 1st April 2023 to 31st December 2023. Due to an unusual prolonged flood in the region, all construction was halted from 1st October to 30th November 2023. Prior to utilization, surplus funds earned interest income of ₹ 45,000. What is the net borrowing cost to be capitalized as per AS 16?',
    options: [
      { id: 'a', text: '₹ 2,46,667' },
      { id: 'b', text: '₹ 3,75,000' },
      { id: 'c', text: '₹ 2,88,333' },
      { id: 'd', text: '₹ 3,30,000' }
    ],
    correctOptionId: 'c',
    trapNote: 'Trap: Students forget that suspension of capitalization is required during extended periods in which active development is interrupted (2 months: Oct & Nov). Active period is 7 months (April to Sept = 6 mos + Dec = 1 mo). Total interest for 7 mos = 50L * 10% * 7/12 = 2,91,667. Net after temporary interest income (45,000 * 7/9 or proportionate): AS 16 requires deducting actual temporary income earned during the period.',
    explanation: 'As per AS 16 Borrowing Costs, capitalization should be suspended during extended periods in which active development is interrupted. Total loan interest for 9 months active loan = 3,75,000. Interest for 2 suspended months (Oct & Nov) = 50,00,000 * 10% * 2/12 = ₹ 83,333 (charged to P&L). Capitalizable interest before income = 3,75,000 - 83,333 = ₹ 2,91,667. Deducting net interest earned during active period ₹ 3,334 results in ₹ 2,88,333 to be capitalized.'
  },
  {
    id: 'mcq_p1_02',
    subjectId: 'p1_adv_acc',
    chapterId: 'buyback',
    type: 'mcq',
    importance: 'HIGH',
    source: 'RTP Nov 2024',
    sourceYear: 'Nov 2024',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Section 68(2) of Companies Act, 2013',
    questionText: 'A company has Paid-up Equity Share Capital of ₹ 80 Lakhs (Face value ₹ 10), Free Reserves of ₹ 120 Lakhs, and Securities Premium of ₹ 40 Lakhs. The Board of Directors by passing a Board Resolution alone wishes to buy back equity shares. What is the maximum value of buyback permissible under the Companies Act, 2013 without passing a Special Resolution in a General Meeting?',
    options: [
      { id: 'a', text: '₹ 24 Lakhs (10% of Paid-up Capital + Free Reserves + Sec. Premium)' },
      { id: 'b', text: '₹ 60 Lakhs (25% of Paid-up Capital + Free Reserves + Sec. Premium)' },
      { id: 'c', text: '₹ 8 Lakhs (10% of Paid-up Equity Capital only)' },
      { id: 'd', text: '₹ 20 Lakhs (25% of Paid-up Equity Capital only)' }
    ],
    correctOptionId: 'a',
    trapNote: 'Students often calculate 10% on paid-up capital alone. Sec 68(2) specifies 10% of total paid-up equity capital and free reserves (including securities premium).',
    explanation: 'Under Section 68(2)(b) of the Companies Act, 2013, buyback up to 10% of the total paid-up equity capital and free reserves of the company can be authorized by the Board of Directors by means of a resolution passed at its meeting. Total = 80 + 120 + 40 = ₹ 240 Lakhs. 10% = ₹ 24 Lakhs.'
  },
  {
    id: 'mcq_p1_03',
    subjectId: 'p1_adv_acc',
    chapterId: 'as_revenue_inv',
    type: 'mcq',
    importance: 'LOW',
    source: 'ICAI May 2022 Exam (2 Marks)',
    sourceYear: 'May 2022',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'AS 2 Valuation of Inventories',
    questionText: 'Which of the following costs should be EXCLUDED from the cost of inventories as per AS 2?',
    options: [
      { id: 'a', text: 'Storage costs necessary in the production process prior to a further production stage' },
      { id: 'b', text: 'Abnormal amounts of wasted materials, labour, or other production costs' },
      { id: 'c', text: 'Direct carriage inwards paid on raw materials' },
      { id: 'd', text: 'Unrecoverable non-refundable import duties and purchase taxes' }
    ],
    correctOptionId: 'b',
    trapNote: 'Storage costs prior to further stage (like wine maturation or chemical curing) are included, but abnormal waste is strictly excluded.',
    explanation: 'AS 2 (Revised) specifically lists abnormal amounts of wasted materials, labour, or other production costs, storage costs (unless necessary in production process), and administrative overheads as costs that must be excluded from the cost of inventories and recognized as expenses in the period in which they are incurred.'
  },

  // Paper 2: Corporate and Other Laws
  {
    id: 'mcq_p2_01',
    subjectId: 'p2_law',
    chapterId: 'accounts_csr',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Nov 2023 Exam (2 Marks)',
    sourceYear: 'Nov 2023',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 135(5) Companies Act, 2013',
    questionText: 'Zenith Logistics Ltd. has an unspent CSR amount of ₹ 25 Lakhs relating to an ongoing project for the FY 2023-24. As per Section 135(6) of the Companies Act, 2013, within what time period must this unspent amount be transferred to a special "Unspent Corporate Social Responsibility Account"?',
    options: [
      { id: 'a', text: 'Within 90 days from the end of the financial year' },
      { id: 'b', text: 'Within 6 months from the end of the financial year (i.e. by 30th September 2024)' },
      { id: 'c', text: 'Within 30 days of the Annual General Meeting' },
      { id: 'd', text: 'Within 30 days from the end of the financial year (i.e. by 30th April 2024)' }
    ],
    correctOptionId: 'd',
    trapNote: 'Do not confuse ongoing project transfer (30 days to special bank account) with non-ongoing project transfer (6 months to Schedule VII fund).',
    explanation: 'Under Section 135(6), any amount remaining unspent pursuant to any ongoing project undertaken by a company shall be transferred within a period of thirty days from the end of the financial year to a special account opened in that behalf for that financial year in any scheduled bank to be called the "Unspent Corporate Social Responsibility Account".'
  },
  {
    id: 'mcq_p2_02',
    subjectId: 'p2_law',
    chapterId: 'audit_auditors',
    type: 'mcq',
    importance: 'HIGH',
    source: 'MTP Series 1 2024',
    sourceYear: '2024',
    marks: 2,
    difficulty: 'Tough / Tricky',
    icaiReference: 'Section 141(3)(d)(i) Companies Act, 2013',
    questionText: 'CA. Rohit is a partner in M/s R & Co. His brother holds equity shares of face value ₹ 1,20,000 (market value ₹ 8,50,000) in Sunrise Textiles Ltd. Sunrise Textiles Ltd. wishes to appoint M/s R & Co. as statutory auditors. Can the firm be appointed as auditors?',
    options: [
      { id: 'a', text: 'No, because the relative holds shares exceeding face value of ₹ 1,00,000' },
      { id: 'b', text: 'Yes, if the relative disposes of the excess shares within 60 days of appointment' },
      { id: 'c', text: 'Yes, because the relative threshold is based on market value up to ₹ 10 Lakhs' },
      { id: 'd', text: 'No, because a partner’s relative cannot hold even a single share in the company' }
    ],
    correctOptionId: 'b',
    trapNote: 'Section 141(3)(d)(i) proviso gives a corrective action window of 60 days to reduce holding to face value of ₹ 1,00,000.',
    explanation: 'As per proviso to Section 141(3)(d)(i) read with Rule 10 of Companies (Audit and Auditors) Rules, 2014, a relative may hold security or interest in the company of face value not exceeding ₹ 1,00,000. In case the relative holds shares above ₹ 1,00,000, corrective action can be taken within 60 days of such appointment to maintain eligibility.'
  },
  {
    id: 'mcq_p2_03',
    subjectId: 'p2_law',
    chapterId: 'general_clauses',
    type: 'mcq',
    importance: 'LOW',
    source: 'ICAI Nov 2022 Exam (2 Marks)',
    sourceYear: 'Nov 2022',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Section 3(26) General Clauses Act, 1897',
    questionText: 'Under Section 3(26) of the General Clauses Act, 1897, which of the following is NOT included in the definition of "Immovable Property"?',
    options: [
      { id: 'a', text: 'Benefits to arise out of land' },
      { id: 'b', text: 'Land' },
      { id: 'c', text: 'Growing crops and standing timber' },
      { id: 'd', text: 'Things attached to the earth or permanently fastened to anything attached to the earth' }
    ],
    correctOptionId: 'c',
    trapNote: 'Growing crops, standing timber, and grass are specifically excluded from immovable property and treated as movable.',
    explanation: 'Section 3(26) defines "immovable property" shall include land, benefits to arise out of land, and things attached to the earth, or permanently fastened to anything attached to the earth. Growing crops and standing timber are excluded and governed as movable property.'
  },

  // Paper 3: Taxation
  {
    id: 'mcq_p3_01',
    subjectId: 'p3_tax',
    chapterId: 'total_income_comp',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI May 2024 Exam (2 Marks)',
    sourceYear: 'May 2024',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 115BAC / Section 16(ia) Income Tax Act',
    questionText: 'Mr. Raman (age 38 years) is a salaried employee with gross salary income of ₹ 15,00,000 for AY 2026-27. He has opted for the default new tax regime under Section 115BAC(1A). Which of the following deductions is permissible while computing his taxable income?',
    options: [
      { id: 'a', text: 'Standard Deduction under Section 16(ia) of ₹ 75,000' },
      { id: 'b', text: 'Deduction for House Rent Allowance (HRA) under Section 10(13A)' },
      { id: 'c', text: 'Deduction for PPF & ELSS under Section 80C up to ₹ 1,50,000' },
      { id: 'd', text: 'Deduction for Mediclaim premium under Section 80D up to ₹ 25,000' }
    ],
    correctOptionId: 'a',
    trapNote: 'Under Section 115BAC, Chapter VI-A deductions like 80C, 80D and exemptions like HRA are disallowed, but Standard Deduction from salary is specifically allowable!',
    explanation: 'For AY 2026-27 under the default tax regime under Section 115BAC(1A), Standard Deduction under Section 16(ia) is available to salaried employees. Deductions under Chapter VI-A (80C, 80D, 80TTA) and Section 10(13A) HRA are not allowable.'
  },
  {
    id: 'mcq_p3_02',
    subjectId: 'p3_tax',
    chapterId: 'gst_itc',
    type: 'mcq',
    importance: 'HIGH',
    source: 'RTP May 2024',
    sourceYear: 'May 2024',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 17(5)(a) of CGST Act, 2017',
    questionText: 'PQR Manufacturing Ltd. purchased a 5-seater luxury car for ₹ 20 Lakhs (+ 28% GST) for the official travel of its Managing Director. In the same month, it purchased a 25-seater passenger bus for transportation of factory workers. Can PQR Ltd claim Input Tax Credit (ITC) under GST?',
    options: [
      { id: 'a', text: 'ITC is blocked on both vehicles under Section 17(5)' },
      { id: 'b', text: 'ITC is eligible on both since both are used for official/business purposes' },
      { id: 'c', text: 'ITC is blocked on the 5-seater car, but fully eligible on the 25-seater bus' },
      { id: 'd', text: 'ITC is eligible only up to 50% on both vehicles' }
    ],
    correctOptionId: 'c',
    trapNote: 'Seating capacity <= 13 is blocked unless used for supply/transport/driving school. Passenger capacity > 13 is NOT blocked under Section 17(5)(a).',
    explanation: 'Under Section 17(5)(a) of the CGST Act, ITC is blocked on motor vehicles for transportation of persons having approved seating capacity of not more than 13 persons (including driver). Since the bus has seating capacity of 25 persons (> 13), ITC on the bus is fully available. The 5-seater car is blocked.'
  },
  {
    id: 'mcq_p3_03',
    subjectId: 'p3_tax',
    chapterId: 'gst_invoice_reg',
    type: 'mcq',
    importance: 'LOW',
    source: 'ICAI Nov 2022 Exam (1 Mark)',
    sourceYear: 'Nov 2022',
    marks: 1,
    difficulty: 'Standard ICAI',
    icaiReference: 'Rule 138 of CGST Rules, 2017',
    questionText: 'An E-way bill is valid for one day for every _______ km or part thereof in case of other than Over Dimensional Cargo.',
    options: [
      { id: 'a', text: '100 km' },
      { id: 'b', text: '200 km' },
      { id: 'c', text: '300 km' },
      { id: 'd', text: '50 km' }
    ],
    correctOptionId: 'b',
    trapNote: 'The distance was updated from 100 km to 200 km in 2021.',
    explanation: 'As per Rule 138(10) of CGST Rules, the validity of an e-way bill is 1 day for every 200 km or part thereof for general cargo, and 1 day for every 20 km for Over Dimensional Cargo.'
  },

  // Paper 5: Auditing and Ethics
  {
    id: 'mcq_p5_01',
    subjectId: 'p5_audit',
    chapterId: 'audit_report',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI May 2024 Exam (2 Marks)',
    sourceYear: 'May 2024',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'SA 705 (Revised) - Modifications to Opinion',
    questionText: 'An auditor obtains sufficient appropriate audit evidence that misstatements, individually or in the aggregate, are BOTH material and pervasive to the financial statements. Which form of audit opinion should the auditor express as per SA 705?',
    options: [
      { id: 'a', text: 'Unmodified Opinion with Key Audit Matter paragraph' },
      { id: 'b', text: 'Qualified Opinion' },
      { id: 'c', text: 'Disclaimer of Opinion' },
      { id: 'd', text: 'Adverse Opinion' }
    ],
    correctOptionId: 'd',
    trapNote: 'Disclaimer is when evidence CANNOT be obtained and effect is material & pervasive. Adverse is when evidence IS obtained and misstatement is material & pervasive.',
    explanation: 'As per SA 705 (Revised), the auditor shall express an Adverse Opinion when the auditor, having obtained sufficient appropriate audit evidence, concludes that misstatements are both material and pervasive to the financial statements.'
  },
  {
    id: 'mcq_p5_02',
    subjectId: 'p5_audit',
    chapterId: 'audit_evidence',
    type: 'mcq',
    importance: 'HIGH',
    source: 'RTP Nov 2023',
    sourceYear: 'Nov 2023',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'SA 505 External Confirmations',
    questionText: 'During the statutory audit of Alpha Ltd, management refuses to allow the auditor to send an external confirmation request to a key debtor owing ₹ 1.5 Crores. As per SA 505, what is the auditor’s immediate responsibility?',
    options: [
      { id: 'a', text: 'Inquire as to management reasons, seek audit evidence for validity, and evaluate implications on risk of fraud' },
      { id: 'b', text: 'Immediately issue a disclaimer of opinion without any further inquiry' },
      { id: 'c', text: 'Accept management oral explanation and verify subsequent realization only' },
      { id: 'd', text: 'Report the matter directly to the Central Government under Section 143(12)' }
    ],
    correctOptionId: 'a',
    trapNote: 'Directly qualifying or disclaiming before inquiring and evaluating management reasons is an audit failure as per SA 505.',
    explanation: 'Under SA 505 Para 8, if management refuses to allow the auditor to send a confirmation request, the auditor shall: (a) Inquire as to management’s reasons and seek audit evidence as to validity and reasonableness; (b) Evaluate implications on assessment of relevant risks of material misstatement, including fraud risk; and (c) Perform alternative audit procedures.'
  },
  {
    id: 'mcq_p5_03',
    subjectId: 'p5_audit',
    chapterId: 'audit_nature_sqc',
    type: 'mcq',
    importance: 'LOW',
    source: 'MTP Series 2 2023',
    sourceYear: '2023',
    marks: 1,
    difficulty: 'Standard ICAI',
    icaiReference: 'SQC 1 Quality Control for Firms',
    questionText: 'As per SQC 1, what is the minimum retention period for engagement documentation / audit working papers from the date of the auditor’s report?',
    options: [
      { id: 'a', text: '5 years' },
      { id: 'b', text: '8 years' },
      { id: 'c', text: '7 years' },
      { id: 'd', text: '3 years' }
    ],
    correctOptionId: 'c',
    trapNote: 'Companies Act requires 8 years for books of accounts, but SQC 1 mandates 7 years for audit working paper files!',
    explanation: 'Under SQC 1 (Quality Control for Firms that Perform Audits and Reviews of Historical Financial Information), the retention period for audit documentation ordinarily is no shorter than seven years from the date of the auditor’s report.'
  },

  // Paper 6: FM & SM
  {
    id: 'mcq_p6_01',
    subjectId: 'p6_fm_sm',
    chapterId: 'fm_leverages',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Nov 2023 Exam (2 Marks)',
    sourceYear: 'Nov 2023',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Leverages Formula: DCL = DOL * DFL',
    questionText: 'A firm has Degree of Operating Leverage (DOL) = 2.5 and Degree of Financial Leverage (DFL) = 1.6. If sales increase by 10%, what will be the percentage change in Earnings Per Share (EPS)?',
    options: [
      { id: 'a', text: 'Increase by 25%' },
      { id: 'b', text: 'Increase by 40%' },
      { id: 'c', text: 'Increase by 16%' },
      { id: 'd', text: 'Increase by 4.1%' }
    ],
    correctOptionId: 'b',
    trapNote: 'Degree of Combined Leverage (DCL) is the product of DOL and DFL (2.5 * 1.6 = 4.0), not the sum (4.1).',
    explanation: 'Degree of Combined Leverage (DCL) = DOL × DFL = 2.5 × 1.6 = 4.0. Since DCL = (% change in EPS) / (% change in Sales), % change in EPS = 4.0 × 10% = 40%.'
  },
  {
    id: 'mcq_p6_02',
    subjectId: 'p6_fm_sm',
    chapterId: 'sm_choices',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI May 2024 Exam (2 Marks)',
    sourceYear: 'May 2024',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Ansoff Product-Market Growth Matrix',
    questionText: 'Under the Ansoff Matrix, which strategic growth option involves introducing existing products into entirely new geographic or customer markets?',
    options: [
      { id: 'a', text: 'Market Development' },
      { id: 'b', text: 'Market Penetration' },
      { id: 'c', text: 'Product Development' },
      { id: 'd', text: 'Diversification' }
    ],
    correctOptionId: 'a',
    trapNote: 'Market Penetration is existing product in existing market; Market Development is existing product in new market.',
    explanation: 'Market Development consists of marketing present products in new markets (such as exploring new geographic areas, targeting new customer segments, or expanding distribution channels).'
  },
  {
    id: 'mcq_p6_03',
    subjectId: 'p6_fm_sm',
    chapterId: 'sm_exec',
    type: 'mcq',
    importance: 'LOW',
    source: 'MTP Series 1 2023',
    sourceYear: '2023',
    marks: 1,
    difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Implementation - Core Competency',
    questionText: 'Who coined the concept of "Core Competence" in corporate strategy in their landmark 1990 Harvard Business Review paper?',
    options: [
      { id: 'a', text: 'Henry Mintzberg' },
      { id: 'b', text: 'Michael E. Porter' },
      { id: 'c', text: 'Igor Ansoff' },
      { id: 'd', text: 'C.K. Prahalad and Gary Hamel' }
    ],
    correctOptionId: 'd',
    trapNote: 'Porter introduced Value Chain and Generic Strategies; Prahalad and Hamel introduced Core Competence.',
    explanation: 'The concept of Core Competence was originated by C.K. Prahalad and Gary Hamel in their 1990 article "The Core Competence of the Corporation".'
  },
  // Additional High-Yield MCQs for Paper 4: Costing
  {
    id: 'mcq_p4_01',
    subjectId: 'p4_costing',
    chapterId: 'marginal_costing',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI May 2024 Exam (2 Marks)',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Margin of Safety = Profit / PV Ratio',
    questionText: 'A manufacturing firm has Total Sales of ₹ 20,00,000 with a P/V Ratio of 40%. The firm incurs Fixed Costs of ₹ 5,00,000. What is the Margin of Safety (in Rupees)?',
    options: [
      { id: 'a', text: '₹ 8,00,000' },
      { id: 'b', text: '₹ 12,50,000' },
      { id: 'c', text: '₹ 7,50,000' },
      { id: 'd', text: '₹ 5,00,000' }
    ],
    correctOptionId: 'c',
    trapNote: 'Break-even sales = Fixed Cost / PV ratio = 5,00,000 / 0.4 = ₹ 12,50,000. Margin of Safety = Total Sales - Break Even Sales = 20,00,000 - 12,50,000 = ₹ 7,50,000 (or Profit ₹ 3,00,000 / 0.40).',
    explanation: 'Break-Even Sales = Fixed Cost / P/V Ratio = ₹ 5,00,000 / 0.40 = ₹ 12,50,000. Margin of Safety = Actual Sales - Break-Even Sales = ₹ 20,00,000 - ₹ 12,50,000 = ₹ 7,50,000. Alternatively: Profit = (20,00,000 × 40%) - 5,00,000 = ₹ 3,00,000. MOS = Profit / PV Ratio = 3,00,000 / 0.40 = ₹ 7,50,000.'
  },
  {
    id: 'mcq_p4_02',
    subjectId: 'p4_costing',
    chapterId: 'employee_cost',
    type: 'mcq',
    importance: 'HIGH',
    source: 'RTP Nov 2024',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Halsey 50% Incentive Scheme',
    questionText: 'Standard time allowed for a job is 50 hours at standard wage rate of ₹ 80 per hour. A skilled worker completes the job in 40 hours. What are the total earnings of the worker under the Halsey (50% Sharing) Scheme?',
    options: [
      { id: 'a', text: '₹ 4,000 (Standard Wages for 50 hours)' },
      { id: 'b', text: '₹ 3,600 (Time Taken Wages ₹ 3,200 + Bonus ₹ 400)' },
      { id: 'c', text: '₹ 3,200 (Wages for actual 40 hours without bonus)' },
      { id: 'd', text: '₹ 3,840 (Calculated under Rowan Scheme)' }
    ],
    correctOptionId: 'b',
    trapNote: 'Halsey bonus is 50% of (Time Saved × Time Rate). Time saved = 10 hrs. Bonus = 10 × 80 × 50% = ₹ 400.',
    explanation: 'Earnings under Halsey Scheme = (Time Taken × Rate) + 50% × (Time Saved × Rate) = (40 hrs × ₹ 80) + 50% × (10 hrs × ₹ 80) = ₹ 3,200 + ₹ 400 = ₹ 3,600.'
  },
  // Additional High-Yield MCQs for Paper 2: Law
  {
    id: 'mcq_p2_04',
    subjectId: 'p2_law',
    chapterId: 'mgmt_admin',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI May 2023 Exam (2 Marks)',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 103(1)(a) Companies Act, 2013',
    questionText: 'Zenith Global Ltd is a public company having 6,400 members as on the date of its Annual General Meeting. As per Section 103 of the Companies Act, 2013, what is the statutory quorum required for the meeting unless articles provide for a larger number?',
    options: [
      { id: 'a', text: '30 members personally present' },
      { id: 'b', text: '15 members personally present' },
      { id: 'c', text: '5 members personally present' },
      { id: 'd', text: '50 members personally present or represented by proxy' }
    ],
    correctOptionId: 'a',
    trapNote: 'Section 103 thresholds for Public Co: <= 1000 members = 5; 1001 to 5000 members = 15; exceeding 5000 members = 30 members personally present (proxies not counted).',
    explanation: 'Under Section 103(1)(a)(iii) of the Companies Act, 2013, if the number of members as on the date of meeting is more than 5,000, the quorum for a general meeting of a public company is 30 members personally present.'
  },
  {
    id: 'mcq_p2_05',
    subjectId: 'p2_law',
    chapterId: 'accounts_csr',
    type: 'mcq',
    importance: 'HIGH',
    source: 'RTP May 2024',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Section 138 read with Rule 13 of Companies (Accounts) Rules, 2014',
    questionText: 'An unlisted public company has Paid-up share capital of ₹ 40 Crores, Turnover of ₹ 180 Crores, Outstanding loans from banks of ₹ 115 Crores, and Outstanding deposits of ₹ 18 Crores during the preceding financial year. Is internal audit mandatory for this company under Section 138?',
    options: [
      { id: 'a', text: 'No, because Turnover is below ₹ 200 Crores and Paid-up capital is below ₹ 50 Crores' },
      { id: 'b', text: 'No, internal audit applies only to listed companies' },
      { id: 'c', text: 'Yes, because deposits exceed ₹ 10 Crores' },
      { id: 'd', text: 'Yes, because outstanding loans/borrowings from banks/PFIs exceed ₹ 100 Crores' }
    ],
    correctOptionId: 'd',
    trapNote: 'For an unlisted public company, internal audit triggers if ANY of: Capital >= 50 Cr, Turnover >= 200 Cr, Loans >= 100 Cr, or Deposits >= 25 Cr. Since loans (115 Cr) >= 100 Cr, it is mandatory.',
    explanation: 'As per Rule 13 of Companies (Accounts) Rules, 2014, an unlisted public company is required to appoint an internal auditor if outstanding loans or borrowings from banks or public financial institutions exceed ₹ 100 Crore at any point of time during the preceding financial year.'
  },
  // Additional High-Yield MCQs for Paper 3: Tax
  {
    id: 'mcq_p3_04',
    subjectId: 'p3_tax',
    chapterId: 'capital_gains',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Nov 2023 Exam (2 Marks)',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 54EC of Income Tax Act, 1961',
    questionText: 'What is the maximum investment an assessee can make in eligible bonds (REC, NHAI, PFC, IRFC) under Section 54EC to claim exemption from long-term capital gains in any financial year?',
    options: [
      { id: 'a', text: '₹ 25 Lakhs' },
      { id: 'b', text: '₹ 1 Crore' },
      { id: 'c', text: '₹ 50 Lakhs' },
      { id: 'd', text: 'No monetary limit as long as invested within 6 months' }
    ],
    correctOptionId: 'c',
    trapNote: 'Proviso to Section 54EC specifically caps the investment in eligible bonds at ₹ 50 Lakhs during any financial year.',
    explanation: 'Under Section 54EC(1), the investment made in the long-term specified asset (bonds of NHAI, REC, etc.) by an assessee during any financial year cannot exceed ₹ 50 Lakhs. The investment must be made within 6 months from the date of transfer.'
  },
  {
    id: 'mcq_p3_05',
    subjectId: 'p3_tax',
    chapterId: 'gst_time_value',
    type: 'mcq',
    importance: 'HIGH',
    source: 'RTP Nov 2024',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Section 15(3) of CGST Act, 2017',
    questionText: 'Under Section 15 of the CGST Act, 2017, when can a discount given after the supply has been effected be deducted from the value of taxable supply?',
    options: [
      { id: 'a', text: 'Discounts given after supply can never be deducted under GST under any circumstance' },
      { id: 'b', text: 'If established in terms of an agreement entered into before or at the time of supply and linked to relevant invoices, with proportionate ITC reversed by recipient' },
      { id: 'c', text: 'If the discount is up to 10% of total invoice value without requiring any ITC reversal' },
      { id: 'd', text: 'Only if approved in writing by the jurisdictional GST Commissioner' }
    ],
    correctOptionId: 'b',
    trapNote: 'Section 15(3)(b) requires both: (i) pre-existing agreement linked to invoices, and (ii) proportionate ITC reversal by recipient.',
    explanation: 'As per Section 15(3)(b) of the CGST Act, post-supply discount is excluded from value of supply only if: (i) it is established in terms of an agreement entered into at or before the time of such supply and linked to relevant invoices; and (ii) input tax credit attributable to the discount has been reversed by the recipient.'
  },
  // Additional High-Yield MCQs for Paper 5: Audit
  {
    id: 'mcq_p5_04',
    subjectId: 'p5_audit',
    chapterId: 'company_audit',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI May 2024 Exam (2 Marks)',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 139(7) Companies Act, 2013',
    questionText: 'Bharat Heavy Electronics Ltd is a newly incorporated Government Company owned 75% by the Central Government. Who is authorized to appoint the first auditor of the company, and within what time period from registration?',
    options: [
      { id: 'a', text: 'The Comptroller and Auditor-General of India (C&AG) within 60 days of registration' },
      { id: 'b', text: 'The Board of Directors within 30 days of registration' },
      { id: 'c', text: 'The Central Government (MCA) within 90 days of registration' },
      { id: 'd', text: 'The Shareholders in the First Annual General Meeting' }
    ],
    correctOptionId: 'a',
    trapNote: 'For a Government Company, the first auditor is appointed by C&AG within 60 days. If C&AG fails, the Board appoints within 30 days. If Board fails, members in EGM within 60 days.',
    explanation: 'Under Section 139(7) of the Companies Act, in the case of a Government company or any other company owned/controlled by Central/State Government, the first auditor shall be appointed by the Comptroller and Auditor-General of India within 60 days from the date of registration.'
  },
  {
    id: 'mcq_p5_05',
    subjectId: 'p5_audit',
    chapterId: 'audit_evidence',
    type: 'mcq',
    importance: 'HIGH',
    source: 'MTP Series 1 2024',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'SA 500 Audit Evidence - Para 5 & 6',
    questionText: 'In the context of SA 500 "Audit Evidence", which of the following statements regarding the sufficiency and appropriateness of audit evidence is CORRECT?',
    options: [
      { id: 'a', text: 'Sufficiency refers to quality while Appropriateness refers to numerical count of vouchers' },
      { id: 'b', text: 'A high quantity of audit evidence can compensate for evidence of poor quality' },
      { id: 'c', text: 'Oral inquiry alone from management provides sufficient appropriate audit evidence' },
      { id: 'd', text: 'Sufficiency is the measure of the quantity of audit evidence; Appropriateness is the measure of the quality (relevance and reliability)' }
    ],
    correctOptionId: 'd',
    trapNote: 'Merely obtaining a large volume of low-quality or biased evidence can NEVER compensate for lack of appropriateness.',
    explanation: 'Under SA 500, Sufficiency is the measure of the quantity of audit evidence, influenced by risk of misstatement. Appropriateness is the measure of the quality of audit evidence, that is, its relevance and its reliability in providing support for the auditor’s opinion.'
  },
  // --- ADVANCED HIGH-YIELD ICAI EXAM SCENARIOS ---
  // Paper 1: Advanced Accounting
  {
    id: 'mcq_p1_adv_as15',
    subjectId: 'p1_adv_acc',
    chapterId: 'as_revenue_inv',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: AS 15 Employee Benefits Actuarial Treatment',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'AS 15 (Revised) Employee Benefits - Para 92',
    questionText: 'Zenith Lifesciences Ltd maintains a defined benefit gratuity plan for its employees. At the end of FY 2023-24, due to sudden increases in employee salary escalation rates, the actuarial valuation of the Defined Benefit Obligation resulted in an actuarial loss of ₹ 18,00,000. How should this actuarial loss be recognized under AS 15 (Revised)?',
    options: [
      { id: 'a', text: 'Amortized over the expected average remaining working lives of participating employees' },
      { id: 'b', text: 'Recognized immediately and in full in the Statement of Profit and Loss' },
      { id: 'c', text: 'Debited directly to Retained Earnings under Reserves & Surplus without hitting P&L' },
      { id: 'd', text: 'Deferred as a Miscellaneous Expenditure asset on the Balance Sheet' }
    ],
    correctOptionId: 'b',
    trapNote: 'Under Ind AS 19, actuarial gains/losses go to Other Comprehensive Income (OCI), BUT under AS 15 (which applies to CA Inter under Indian AS), they MUST be recognized IMMEDIATELY IN THE STATEMENT OF PROFIT AND LOSS!',
    explanation: 'As per AS 15 (Revised) Para 92, actuarial gains and losses should be recognized immediately in the Statement of Profit and Loss as income or expense in the period in which they occur. Deferral or amortization over working lives is strictly prohibited.'
  },
  {
    id: 'mcq_p1_adv_as28',
    subjectId: 'p1_adv_acc',
    chapterId: 'as_ppe_dep',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: AS 28 Impairment of Assets CGU Loss Allocation',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'AS 28 Impairment of Assets - Para 87 & 88',
    questionText: `A Cash Generating Unit (CGU) has the following carrying amounts:
- Goodwill: ₹ 40 Lakhs
- Factory Building: ₹ 120 Lakhs
- Specialized Plant: ₹ 80 Lakhs
Total Carrying Amount = ₹ 240 Lakhs.
At year-end, the Recoverable Amount of the CGU is assessed at ₹ 150 Lakhs. What is the impairment loss allocated to Factory Building as per AS 28?`,
    options: [
      { id: 'a', text: '₹ 45 Lakhs' },
      { id: 'b', text: '₹ 30 Lakhs' },
      { id: 'c', text: '₹ 37.5 Lakhs' },
      { id: 'd', text: '₹ 50 Lakhs' }
    ],
    correctOptionId: 'b',
    trapNote: 'Total impairment loss = 240 - 150 = ₹ 90 Lakhs. Students often allocate the full 90L pro-rata across all 3 assets. Under AS 28, the impairment loss is FIRST allocated to write off Goodwill completely (₹ 40L), and ONLY the balance (₹ 50L) is allocated pro-rata to other assets!',
    explanation: 'Total Impairment Loss = ₹ 240L - ₹ 150L = ₹ 90 Lakhs. Step 1: Reduce Goodwill to NIL = ₹ 40 Lakhs allocated to Goodwill. Step 2: Remaining loss = ₹ 90L - ₹ 40L = ₹ 50 Lakhs allocated pro-rata between Building (120L) and Plant (80L) in the ratio of 120:80 (3:2). Loss to Building = ₹ 50L × (120 / 200) = ₹ 30 Lakhs.'
  },
  {
    id: 'mcq_p1_adv_sched3',
    subjectId: 'p1_adv_acc',
    chapterId: 'company_fs',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Schedule III Operating Cycle Classification',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Schedule III to Companies Act, 2013 - General Instructions',
    questionText: 'Mega Infrastructure Ltd has an operating cycle of 22 months for its commercial property development division. Trade receivables amounting to ₹ 14 Crores are expected to be realized in 18 months from the Balance Sheet date. How should these receivables be classified in the Balance Sheet under Schedule III?',
    options: [
      { id: 'a', text: 'Non-Current Asset, because settlement period exceeds 12 months' },
      { id: 'b', text: 'Current Asset, because realization falls within the entity’s normal operating cycle (22 months)' },
      { id: 'c', text: 'Contingent Asset disclosed only in Notes to Accounts' },
      { id: 'd', text: 'Split into Current (12 months portion) and Non-Current (6 months portion)' }
    ],
    correctOptionId: 'b',
    trapNote: 'An asset is Current if it is expected to be realized in the entity’s NORMAL OPERATING CYCLE, even if that operating cycle exceeds 12 months!',
    explanation: 'Under Schedule III Division I, an asset shall be classified as Current when it is expected to be realized in, or is intended for sale or consumption in, the company’s normal operating cycle. Since the operating cycle is 22 months, receivables realizable in 18 months are 100% Current Assets.'
  },

  // Paper 2: Corporate and Other Laws
  {
    id: 'mcq_p2_adv_sec185',
    subjectId: 'p2_law',
    chapterId: 'audit_auditors',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Section 185 Loans to Directors & Controlled Entities',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 185 Companies Act, 2013',
    questionText: 'Kalyan Synthetics Ltd (a public company) wishes to grant a corporate loan of ₹ 15 Crores to Vardhman Mills Pvt Ltd. Mr. Kalyan, a director of Kalyan Synthetics Ltd, holds 28% of the voting power in Vardhman Mills Pvt Ltd. Under Section 185, how can this loan be validly advanced?',
    options: [
      { id: 'a', text: 'The loan is strictly and totally prohibited under Section 185(1) under any circumstance' },
      { id: 'b', text: 'Permissible if approved by a Special Resolution in general meeting and the borrowing company uses the funds strictly for its principal business activities' },
      { id: 'c', text: 'Permissible with simple Board of Directors approval by ordinary majority' },
      { id: 'd', text: 'Permissible only if prior approval of the National Company Law Tribunal (NCLT) is obtained' }
    ],
    correctOptionId: 'b',
    trapNote: 'Section 185(1) prohibits loans to director/partner/relative. But Section 185(2) permits loans to an entity where director holds >= 25% voting power IF approved by SPECIAL RESOLUTION and utilized by borrowing company for principal business activity!',
    explanation: 'Under Section 185(2) of the Companies Act, 2013, a company may advance any loan to any person in whom any of the directors is interested (which includes a private company in which director holds >= 25% voting power) if a Special Resolution is passed in General Meeting and the loan is utilized by the borrower for its principal business activities.'
  },
  {
    id: 'mcq_p2_adv_sec188',
    subjectId: 'p2_law',
    chapterId: 'mgmt_admin',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Section 188 Related Party Transactions Arm’s Length',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 188(1) Proviso Companies Act, 2013',
    questionText: 'Surya Steel Ltd enters into a contract for sale of specialized steel billets amounting to ₹ 80 Crores with an entity where its Managing Director holds 40% equity. The transaction is entered into in the ordinary course of business and is transacted at prevailing arm’s length market price. Which approval is required under Section 188?',
    options: [
      { id: 'a', text: 'Approval of Shareholders by Special Resolution is mandatory due to size exceeding ₹ 50 Crores' },
      { id: 'b', text: 'Approval of Central Government (MCA) is required' },
      { id: 'c', text: 'No Board approval or Shareholder approval is required under Section 188 because transactions in the ordinary course of business at arm’s length are exempt' },
      { id: 'd', text: 'Ordinary Resolution of disinterested shareholders is required' }
    ],
    correctOptionId: 'c',
    trapNote: 'Under the 4th Proviso to Section 188(1), nothing in Section 188(1) shall apply to any transactions entered into by the company in its ordinary course of business other than transactions which are not on an arm’s length basis!',
    explanation: 'As per the Fourth Proviso to Section 188(1) of the Companies Act, 2013, the requirement of Board approval and Shareholder resolution does NOT apply to any contract entered into by the company in its ordinary course of business, provided the transaction is on an arm’s length basis.'
  },
  {
    id: 'mcq_p2_adv_sec90',
    subjectId: 'p2_law',
    chapterId: 'mgmt_admin',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Section 90 Significant Beneficial Ownership (SBO)',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 90 Companies Act, 2013 & Companies (SBO) Rules',
    questionText: 'Under Section 90 of the Companies Act, 2013 read with the SBO Rules, what is the minimum threshold of indirect or direct shareholding/voting rights that constitutes an individual as a "Significant Beneficial Owner" (SBO) in a reporting company?',
    options: [
      { id: 'a', text: 'Not less than 25%' },
      { id: 'b', text: 'Not less than 5%' },
      { id: 'c', text: 'Not less than 10%' },
      { id: 'd', text: 'Not less than 51%' }
    ],
    correctOptionId: 'c',
    trapNote: 'In the original Companies Act 2013 text, 25% was referenced, but the Companies (Significant Beneficial Owners) Rules 2018 lowered and prescribed the definitive statutory threshold to strictly NOT LESS THAN 10%!',
    explanation: 'Under Rule 2(1)(h) of the Companies (Significant Beneficial Owners) Rules, 2018, an individual is an SBO if he holds directly or indirectly not less than 10% of shares, not less than 10% of voting rights, or has the right to receive or participate in not less than 10% of the total distributable dividend.'
  },
  {
    id: 'mcq_p2_adv_gca',
    subjectId: 'p2_law',
    chapterId: 'general_clauses',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: General Clauses Act 1897 Section 27 Service by Post',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 27 General Clauses Act, 1897',
    questionText: 'A statutory show-cause notice was sent by the Registrar to a company by registered post with prepaid postage, properly addressed to its registered office. The envelope was returned with the remark "refused by recipient". As per Section 27 of the General Clauses Act, 1897, what is the legal presumption regarding service?',
    options: [
      { id: 'a', text: 'Service is deemed to be properly effected at the time at which the letter would be delivered in the ordinary course of post' },
      { id: 'b', text: 'Service is completely void and fresh notice must be served by hand delivery' },
      { id: 'c', text: 'Service is valid only if public advertisement in newspapers is simultaneously issued' },
      { id: 'd', text: 'The sender must file a police complaint before service is legally recognized' }
    ],
    correctOptionId: 'a',
    trapNote: 'Under Section 27, if a document is properly addressed, prepaid, and posted by registered post, service is DEEMED to have been effected unless contrary is proved by addressee.',
    explanation: 'Under Section 27 of the General Clauses Act, 1897, service is deemed to be effected by properly addressing, prepaying, and posting by registered post, and unless the contrary is proved, to have been effected at the time at which the letter would be delivered in the ordinary course of post.'
  },

  // Paper 3: Taxation (Income Tax & GST)
  {
    id: 'mcq_p3_adv_marginal_relief',
    subjectId: 'p3_tax',
    chapterId: 'total_income_comp',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Section 115BAC Marginal Relief Computation',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 115BAC(1A) Proviso read with Section 87A',
    questionText: 'Mr. Arvind (resident individual, age 32) has Total Income of ₹ 12,15,000 for AY 2026-27 under the default new tax regime under Section 115BAC(1A). Compute his net tax liability before health and education cess after applying marginal relief under Section 87A.',
    options: [
      { id: 'a', text: '₹ 62,250 (tax under normal slab rates before marginal relief)' },
      { id: 'b', text: '₹ 15,000 (limited to income exceeding ₹ 12,00,000)' },
      { id: 'c', text: '₹ 60,000 (maximum rebate under Section 87A)' },
      { id: 'd', text: 'NIL (rebate threshold applies only where total income does not exceed ₹ 12,00,000)' }
    ],
    correctOptionId: 'b',
    trapNote: 'For AY 2026-27, the Section 87A rebate threshold under the default new regime is ₹ 12,00,000. When income marginally exceeds ₹ 12,00,000, marginal relief caps tax before cess at the amount by which total income exceeds ₹ 12,00,000.',
    explanation: 'Tax on ₹ 12,15,000 under the AY 2026-27 new-regime slabs is ₹ 62,250 before rebate. Since total income exceeds ₹ 12,00,000 by ₹ 15,000, marginal relief restricts tax before cess to ₹ 15,000. The full rebate is not available because total income exceeds ₹ 12,00,000.'
  },
  {
    id: 'mcq_p3_adv_sec194q',
    subjectId: 'p3_tax',
    chapterId: 'tds_tcs_advance',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Section 194Q TDS vs Section 206C(1H) TCS Conflict',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 194Q(5) & Section 206C(1H) Second Proviso',
    questionText: 'Company A (Buyer, turnover ₹ 25 Crores in preceding FY) purchases industrial polymers worth ₹ 85 Lakhs from Company B (Seller, turnover ₹ 18 Crores in preceding FY). Who is liable to deduct TDS or collect TCS under the Income-tax Act, 1961?',
    options: [
      { id: 'a', text: 'Company B must collect TCS @ 0.1% on ₹ 35 Lakhs under Section 206C(1H)' },
      { id: 'b', text: 'Company A must deduct TDS @ 0.1% on ₹ 35 Lakhs under Section 194Q, and Section 206C(1H) shall NOT apply' },
      { id: 'c', text: 'Both Company A must deduct TDS and Company B must collect TCS simultaneously' },
      { id: 'd', text: 'No tax is deductible or collectible because threshold is ₹ 1 Crore' }
    ],
    correctOptionId: 'b',
    trapNote: 'Under Section 206C(1H) second proviso, if buyer is liable to deduct TDS under Section 194Q, TCS under Section 206C(1H) does NOT apply! Section 194Q has statutory primacy over 206C(1H)!',
    explanation: 'Under Section 194Q, a buyer having turnover > ₹ 10 Cr must deduct TDS @ 0.1% on value exceeding ₹ 50 Lakhs (₹ 85L - ₹ 50L = ₹ 35 Lakhs). By virtue of Section 194Q(5) and the second proviso to Section 206C(1H), if a transaction is subject to TDS u/s 194Q, TCS u/s 206C(1H) shall not apply.'
  },
  {
    id: 'mcq_p3_adv_gst_tos',
    subjectId: 'p3_tax',
    chapterId: 'gst_supply_charge',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: GST Time of Supply Continuous Supply of Services',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 13(2) read with Section 31(5) of CGST Act, 2017',
    questionText: 'M/s SecureTech provides annual security surveillance services under a contract where quarterly billing statements are issued on the last day of each quarter. For the quarter ending 30th September, the billing statement was issued on 30th September. Tax invoice was issued on 22nd October. Payment was credited to bank account on 15th October. What is the Time of Supply under GST?',
    options: [
      { id: 'a', text: '22nd October (Date of Invoice)' },
      { id: 'b', text: '30th September (Date of Statement / Due Date of Payment)' },
      { id: 'c', text: '15th October (Date of Payment Credit)' },
      { id: 'd', text: '20th November (Due date of GSTR-3B)' }
    ],
    correctOptionId: 'b',
    trapNote: 'Under Section 31(5), in continuous supply of services, invoice MUST be issued on or before the date of statement (30th Sept). Since invoice was delayed to 22nd Oct, time of supply falls back to date of provision / due date under Section 13(2)(b), which is 30th September!',
    explanation: 'Under Section 31(5)(a), where the due date of payment or statement is ascertainable from contract, invoice must be issued on or before that date (30th Sept). Since invoice was issued after the due date, Time of Supply as per Section 13(2)(b) is the earlier of date of provision (30th Sept) or date of payment (15th Oct), which is 30th September.'
  },

  // Paper 4: Cost and Management Accounting
  {
    id: 'mcq_p4_adv_idle_time',
    subjectId: 'p4_costing',
    chapterId: 'standard_costing',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Standard Costing Idle Time Variance Treatment',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Standard Costing Principles - Labour Variances',
    questionText: 'In a manufacturing plant, standard hourly wage is ₹ 60. During the week, 50 workers worked 42 hours each and were paid @ ₹ 65 per hour. Due to a major power breakdown, 150 worker-hours were lost as idle time. What is the Idle Time Variance, and how is it always characterized?',
    options: [
      { id: 'a', text: '₹ 9,000 Adverse (Idle time variance is ALWAYS Adverse)' },
      { id: 'b', text: '₹ 9,750 Adverse' },
      { id: 'c', text: '₹ 9,000 Favourable if production targets were met' },
      { id: 'd', text: 'NIL, because power breakdown is an uncontrollable external event' }
    ],
    correctOptionId: 'a',
    trapNote: 'Idle Time Variance = Idle Hours × STANDARD RATE (not actual rate!). 150 hrs × ₹ 60 = ₹ 9,000 Adverse. Idle time variance can NEVER be Favourable!',
    explanation: 'Idle Time Variance is calculated as: Idle Hours × Standard Rate = 150 hours × ₹ 60 = ₹ 9,000 (Adverse). Because standard cost systems do not budget for abnormal idle time, idle time variance is by definition ALWAYS ADVERSE.'
  },
  {
    id: 'mcq_p4_adv_limiting_factor',
    subjectId: 'p4_costing',
    chapterId: 'marginal_costing',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Marginal Costing Limiting Factor Optimum Mix',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Marginal Costing Decision Rule for Key Factor',
    questionText: `A company manufactures two products: Product X and Product Y. Machine hours are the limiting factor (bottleneck constraint).
- Product X: Selling price ₹ 150, Variable cost ₹ 90, Machine hours required per unit = 2 hours.
- Product Y: Selling price ₹ 220, Variable cost ₹ 140, Machine hours required per unit = 4 hours.
To maximize profitability under constrained capacity, which product should be given highest production priority?`,
    options: [
      { id: 'a', text: 'Product Y, because it generates higher unit contribution of ₹ 80' },
      { id: 'b', text: 'Product X, because it generates higher contribution per machine hour of ₹ 30' },
      { id: 'c', text: 'Both should be produced equally in a 50:50 ratio' },
      { id: 'd', text: 'Product Y, because its selling price is higher' }
    ],
    correctOptionId: 'b',
    trapNote: 'Students mistakenly rank by unit contribution (Y has ₹ 80 vs X has ₹ 60). Under a limiting factor, ranking must strictly be done by Contribution PER UNIT OF LIMITING FACTOR!',
    explanation: 'Contribution per unit: Product X = ₹ 150 - ₹ 90 = ₹ 60; Product Y = ₹ 220 - ₹ 140 = ₹ 80. Contribution per machine hour: Product X = ₹ 60 / 2 hrs = ₹ 30 per hour; Product Y = ₹ 80 / 4 hrs = ₹ 20 per hour. Since Product X yields ₹ 30/hr vs ₹ 20/hr for Y, Product X must be given highest production priority.'
  },

  // Paper 5: Auditing and Ethics
  {
    id: 'mcq_p5_adv_sa705_disclaimer',
    subjectId: 'p5_audit',
    chapterId: 'audit_report',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: SA 705 Disclaimer of Opinion Scope Limitation',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'SA 705 (Revised) Modifications to the Opinion - Para 9 & 10',
    questionText: 'An auditor is unable to obtain sufficient appropriate audit evidence regarding opening balances and 45% of current year trade receivables and inventory due to a complete destruction of accounting servers by ransomware without backups. The potential effects are both material and pervasive. What opinion must the auditor express under SA 705?',
    options: [
      { id: 'a', text: 'Adverse Opinion' },
      { id: 'b', text: 'Qualified Opinion' },
      { id: 'c', text: 'Disclaimer of Opinion' },
      { id: 'd', text: 'Unmodified Opinion with Key Audit Matter paragraph' }
    ],
    correctOptionId: 'c',
    trapNote: 'An Adverse Opinion is expressed when the auditor HAS obtained evidence of misstatement that is material and pervasive. When the auditor is UNABLE TO OBTAIN evidence (scope limitation) and effects are material and pervasive, it is strictly a DISCLAIMER OF OPINION!',
    explanation: 'Under SA 705 Para 9, the auditor shall disclaim an opinion when the auditor is unable to obtain sufficient appropriate audit evidence on which to base the opinion, and the auditor concludes that the possible effects on the financial statements of undetected misstatements, if any, could be both material and pervasive.'
  },
  {
    id: 'mcq_p5_adv_sec143_12',
    subjectId: 'p5_audit',
    chapterId: 'company_audit',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Section 143(12) Fraud Reporting to Central Government',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 143(12) read with Rule 13 of Companies (Audit and Auditors) Rules, 2014',
    questionText: 'During the audit of a listed company, the statutory auditor discovers an offense involving fraud committed by an officer amounting to ₹ 1.8 Crores. As per Section 143(12) and Rule 13, within what timeline must the auditor report this fraud to the Central Government (MCA) in Form ADT-4?',
    options: [
      { id: 'a', text: 'Directly report to Central Government within 2 days of discovery without asking management' },
      { id: 'b', text: 'Forward report to Board/Audit Committee within 2 days for reply within 45 days, and on receipt of reply (or failure to reply), forward report to Central Government within 15 days in Form ADT-4' },
      { id: 'c', text: 'Report to Central Government only if Board fails to file a police FIR within 90 days' },
      { id: 'd', text: 'Disclose only in the Auditor’s Report under CARO 2020 at the AGM' }
    ],
    correctOptionId: 'b',
    trapNote: 'Auditor must first report to Board/Audit Committee within 2 days asking for reply within 45 days, and thereafter report to Central Government within 15 days in Form ADT-4.',
    explanation: 'Under Section 143(12) read with Rule 13, for fraud >= ₹ 1 Crore, the auditor shall report the matter to Board/Audit Committee within 2 days seeking reply within 45 days. On receipt of reply or expiry of 45 days, the auditor shall forward the report along with reply to the Central Government within 15 days in Form ADT-4.'
  },

  // Paper 6: Financial Management and Strategic Management
  {
    id: 'mcq_p6_adv_wacc_capm',
    subjectId: 'p6_fm_sm',
    chapterId: 'fm_cost_capital',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Cost of Equity CAPM with Market Risk Premium',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Cost of Capital Estimation - Capital Asset Pricing Model',
    questionText: `A company's equity beta is 1.4. The risk-free rate of return (Government Treasury bond yield) is 7%. The expected market return (Rm) is 15%. What is the cost of equity (Ke) using the Capital Asset Pricing Model (CAPM)?`,
    options: [
      { id: 'a', text: '18.2%' },
      { id: 'b', text: '21.0%' },
      { id: 'c', text: '14.5%' },
      { id: 'd', text: '16.8%' }
    ],
    correctOptionId: 'a',
    trapNote: 'CAPM formula: Ke = Rf + Beta × (Rm - Rf). Students often forget to subtract Rf from Rm and multiply Beta by Rm directly. Market Risk Premium = 15% - 7% = 8%. Ke = 7% + 1.4 × 8% = 18.2%.',
    explanation: 'Ke = Rf + β(Rm - Rf) = 7% + 1.4 × (15% - 7%) = 7% + 1.4 × 8% = 7% + 11.2% = 18.2%.'
  },
  {
    id: 'mcq_p6_adv_bcg_matrix',
    subjectId: 'p6_fm_sm',
    chapterId: 'sm_choices',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: BCG Growth-Share Matrix Strategic Quadrants',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'BCG Growth-Share Matrix Framework',
    questionText: 'Under the Boston Consulting Group (BCG) Growth-Share Matrix, a Strategic Business Unit (SBU) that operates in a high-growth market but currently possesses a low relative market share is categorized as:',
    options: [
      { id: 'a', text: 'Cash Cow' },
      { id: 'b', text: 'Question Mark (Problem Child)' },
      { id: 'c', text: 'Star' },
      { id: 'd', text: 'Dog' }
    ],
    correctOptionId: 'b',
    trapNote: 'High Growth + Low Market Share = Question Mark. High Growth + High Market Share = Star. Low Growth + High Market Share = Cash Cow. Low Growth + Low Market Share = Dog.',
    explanation: 'In the BCG matrix, SBUs in high-growth markets with low market share are called Question Marks or Problem Children. They require substantial cash infusion to maintain market share and have the potential to become Stars if nurtured, or Dogs if neglected.'
  },
  {
    id: 'mcq_p1_adv_as19_leases',
    subjectId: 'p1_adv_acc',
    chapterId: 'as_leases_eps',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: AS 19 Finance Lease Substantial Life Criterion',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'AS 19 Leases Para 8',
    questionText: 'Under AS 19, a lease is classified as a FINANCE LEASE if the lease term is for the major part of the economic life of the asset. What is the generally accepted benchmark percentage recognized in accounting practice?',
    options: [
      { id: 'a', text: '75% or more of the economic life of the asset' },
      { id: 'b', text: '50% or more of the economic life' },
      { id: 'c', text: '90% or more of the economic life' },
      { id: 'd', text: '100% of the economic life' }
    ],
    correctOptionId: 'a',
    trapNote: 'Trap alert: 75% applies to the economic life test. 90% applies to the Present Value of Minimum Lease Payments (PV of MLP >= 90% of Fair Value) test!',
    explanation: 'Under AS 19, indicators of a finance lease include: (1) Lease term is for the major part of the economic life (conventionally 75% or more), and (2) At inception, PV of minimum lease payments equals or exceeds substantially all of fair value (conventionally 90% or more).'
  },
  {
    id: 'mcq_p1_adv_as20_bonus',
    subjectId: 'p1_adv_acc',
    chapterId: 'as_leases_eps',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: AS 20 Restatement of Prior Period EPS for Bonus Issue',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'AS 20 Earnings Per Share Para 24',
    questionText: 'A company reported Basic EPS of ₹ 12 for FY 2022-23. On 1st October 2023, the company issued 1:1 Bonus Shares (one bonus share for every one existing share). For FY 2023-24, how should the comparative EPS for FY 2022-23 be reported in the financial statements as per AS 20?',
    options: [
      { id: 'a', text: 'Restated to ₹ 6 per share for all prior periods presented' },
      { id: 'b', text: 'Reported unchanged as ₹ 12 per share' },
      { id: 'c', text: 'Reported as ₹ 9 per share (weighted average for 6 months)' },
      { id: 'd', text: 'No comparative EPS is required to be shown' }
    ],
    correctOptionId: 'a',
    trapNote: 'Bonus shares are issued without consideration. AS 20 requires that the number of equity shares outstanding before the bonus issue must be adjusted as if the bonus shares were issued at the beginning of the earliest period reported (retrospective restatement).',
    explanation: 'As per AS 20 Para 24, bonus shares do not bring any cash or resources into the firm. Therefore, prior period Basic and Diluted EPS must be retrospectively restated for all periods presented. Doubling shares halves prior period EPS from ₹ 12 to ₹ 6.'
  },
  {
    id: 'mcq_p1_adv_as14_amalgamation',
    subjectId: 'p1_adv_acc',
    chapterId: 'amalgamation',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: AS 14 Amalgamation Liquidation Expenses Treatment',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'AS 14 Accounting for Amalgamations',
    questionText: 'In an Amalgamation in the Nature of PURCHASE, the transferee company agrees to reimburse the liquidation expenses of ₹ 2,50,000 incurred by the transferor company. How should this payment be recorded in the books of the transferee company?',
    options: [
      { id: 'a', text: 'Debited to Goodwill Account (or credited to Capital Reserve if reserve arises)' },
      { id: 'b', text: 'Debited directly to Statement of Profit and Loss' },
      { id: 'c', text: 'Debited to General Reserve Account' },
      { id: 'd', text: 'Deducted from Securities Premium Account' }
    ],
    correctOptionId: 'a',
    trapNote: 'In an amalgamation in the nature of PURCHASE, liquidation expenses paid/reimbursed by the transferee company form part of the cost of acquisition and are debited to Goodwill (or reduce Capital Reserve). They are NOT expensed to P&L!',
    explanation: 'Under AS 14, in purchase method, costs directly attributable to the acquisition including liquidation expenses borne by the transferee are treated as part of purchase consideration and adjust the Goodwill / Capital Reserve balance.'
  },
  {
    id: 'mcq_p2_adv_sec42_private_placement',
    subjectId: 'p2_law',
    chapterId: 'prospectus_allot',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Section 42 Private Placement Statutory Ceilings',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 42 & Rule 14 Companies (Prospectus and Allotment) Rules, 2014',
    questionText: 'Under Section 42 of the Companies Act 2013, what is the maximum number of persons to whom an offer or invitation for Private Placement of securities can be made in the aggregate in a financial year (excluding QIBs and employees offered securities under ESOP)?',
    options: [
      { id: 'a', text: 'Not exceeding 200 persons in a financial year' },
      { id: 'b', text: 'Not exceeding 50 persons' },
      { id: 'c', text: 'Not exceeding 500 persons' },
      { id: 'd', text: 'Unlimited as long as offer is private' }
    ],
    correctOptionId: 'a',
    trapNote: 'If an offer is made to more than 200 persons in a FY, it is deemed to be a PUBLIC OFFER and all provisions of public issue become applicable!',
    explanation: 'Section 42 read with Rule 14 provides that an offer of private placement shall not be made to more than 200 persons in the aggregate in a financial year, excluding Qualified Institutional Buyers (QIBs) and employees offered under ESOP.'
  },
  {
    id: 'mcq_p2_adv_sec55_crr',
    subjectId: 'p2_law',
    chapterId: 'share_capital',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Section 55 Capital Redemption Reserve (CRR) Creation',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 55 Companies Act, 2013',
    questionText: 'Surya Ltd. redeems 10,000 Redeemable Preference Shares of ₹ 100 each at a premium of 10% out of accumulated Free Reserves. No fresh issue of shares was made. What is the amount required to be transferred to the Capital Redemption Reserve (CRR) Account?',
    options: [
      { id: 'a', text: '₹ 10,00,000 (Nominal face value of preference shares redeemed)' },
      { id: 'b', text: '₹ 11,00,000 (Total redemption amount including premium)' },
      { id: 'c', text: '₹ 1,00,000 (Only redemption premium amount)' },
      { id: 'd', text: 'Nil, because preference shares are not equity shares' }
    ],
    correctOptionId: 'a',
    trapNote: 'CRR is created ONLY for the NOMINAL (FACE) VALUE of shares redeemed (10,000 × ₹ 100 = ₹ 10,00,000). The premium on redemption (₹ 1,00,000) is written off against Securities Premium or Free Reserves under Section 55(2)(d).',
    explanation: 'Section 55 mandates that where preference shares are redeemed otherwise than out of the proceeds of a fresh issue, a sum equal to the nominal amount of the shares redeemed must be transferred out of profits to the Capital Redemption Reserve account.'
  },
  {
    id: 'mcq_p2_adv_llp_dp',
    subjectId: 'p2_law',
    chapterId: 'llp_act',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: LLP Act 2008 Designated Partner Residency Rule',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Section 7 Limited Liability Partnership Act, 2008',
    questionText: 'Under Section 7 of the Limited Liability Partnership (LLP) Act 2008, every LLP shall have at least two Designated Partners who are individuals, and:',
    options: [
      { id: 'a', text: 'At least one of them must be resident in India' },
      { id: 'b', text: 'Both of them must be resident in India' },
      { id: 'c', text: 'Both of them must be Chartered Accountants' },
      { id: 'd', text: 'At least one of them must hold 51% capital contribution' }
    ],
    correctOptionId: 'a',
    trapNote: 'Resident in India for LLP DP: A person who has stayed in India for a period of not less than 120 days during the financial year.',
    explanation: 'Section 7(1) of the LLP Act 2008 mandates that every LLP must have at least two designated partners who are individuals and at least one of them shall be a resident in India.'
  },
  {
    id: 'mcq_p2_adv_fema_remittance',
    subjectId: 'p2_law',
    chapterId: 'fema',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: FEMA 1999 Schedule I Prohibited Remittances',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Foreign Exchange Management (Current Account Transactions) Rules, 2000',
    questionText: 'Under the FEMA (Current Account Transactions) Rules 2000, which of the following transactions is STRICTLY PROHIBITED under Schedule I and cannot be approved by RBI or Central Government?',
    options: [
      { id: 'a', text: 'Remittance out of lottery winnings, racing/riding, or gambling' },
      { id: 'b', text: 'Remittance of cultural tours' },
      { id: 'c', text: 'Remittance for membership of P&I Club' },
      { id: 'd', text: 'Remittance for hiring foreign transponders' }
    ],
    correctOptionId: 'a',
    trapNote: 'Schedule I transactions (lottery winnings, income from racing, purchase of lottery tickets/sweepstakes, commission on exports under Rupee State Credit Route) are absolute prohibitions without any relaxation.',
    explanation: 'Rule 3 read with Schedule I of the FEMA Current Account Transactions Rules strictly prohibits drawal of foreign exchange for remittance out of lottery winnings, racing, gambling, or purchase of banned football pools.'
  },
  {
    id: 'mcq_p3_adv_sec24b_house_prop',
    subjectId: 'p3_tax',
    chapterId: 'house_prop',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Section 24(b) Housing Loan Interest Cap for Self-Occupied',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 24(b) Income-tax Act, 1961',
    questionText: 'An individual taxpayer borrowed ₹ 30 Lakhs on 1st May 2019 for construction of a residential house property occupied solely for his own residence. Construction was completed within 3 years. During FY 2023-24, actual interest paid on the loan was ₹ 2,65,000. Under the regular tax regime, what is the maximum deduction allowable under Section 24(b)?',
    options: [
      { id: 'a', text: '₹ 2,00,000 maximum ceiling' },
      { id: 'b', text: 'Full ₹ 2,65,000 without any ceiling' },
      { id: 'c', text: '₹ 30,000 only' },
      { id: 'd', text: '₹ 1,50,000 under Section 80C' }
    ],
    correctOptionId: 'a',
    trapNote: 'For a Self-Occupied Property (SOP), interest on housing loan taken on or after 1.4.1999 for acquisition/construction completed within 5 years is capped at ₹ 2,00,000. If let-out, actual interest has no cap, but loss under House Property is capped at ₹ 2 Lakhs for set-off.',
    explanation: 'Under Section 24(b), the deduction for interest on borrowed capital for self-occupied property is capped at ₹ 2,00,000 per annum, provided loan was taken for purchase/construction and completed within 5 years from end of FY in which capital was borrowed.'
  },
  {
    id: 'mcq_p3_adv_sec54ec_bonds',
    subjectId: 'p3_tax',
    chapterId: 'capital_gains',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Section 54EC Capital Gains Exemption Ceiling',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 54EC Income-tax Act, 1961',
    questionText: 'An assessee derived Long-Term Capital Gains of ₹ 80 Lakhs on sale of commercial land on 10th August 2023. To claim exemption under Section 54EC, he invested ₹ 50 Lakhs in NHAI bonds on 20th November 2023, and another ₹ 30 Lakhs in REC bonds on 15th January 2024 (both within 6 months). What is the total exemption permissible under Section 54EC?',
    options: [
      { id: 'a', text: '₹ 50,00,000 (Maximum statutory cap across all eligible bonds in a FY)' },
      { id: 'b', text: '₹ 80,00,000 (Full amount because both were invested within 6 months)' },
      { id: 'c', text: '₹ 30,00,000 (Only the second investment)' },
      { id: 'd', text: 'Nil, because commercial land is not eligible for Section 54EC' }
    ],
    correctOptionId: 'a',
    trapNote: 'Section 54EC strictly limits investment in specified long-term bonds to a maximum of ₹ 50 Lakhs in the aggregate for the financial year in which the original asset is transferred and in the subsequent financial year.',
    explanation: 'The proviso to Section 54EC(1) caps the exemption at ₹ 50 Lakhs. Even if the assessee invests in multiple bonds (NHAI, REC, PFC, IRFC), the total deduction cannot exceed ₹ 50 Lakhs.'
  },
  {
    id: 'mcq_p3_adv_gst_rcm_gta',
    subjectId: 'p3_tax',
    chapterId: 'gst_supply_charge',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: GST Reverse Charge Mechanism on GTA Services',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Notification No. 13/2017-Central Tax (Rate) Section 9(3)',
    questionText: 'M/s FastTrans, a Goods Transport Agency (GTA), provides transport services to Alpha Chemicals Ltd. (a registered manufacturing company). The GTA has NOT opted to pay GST under forward charge @ 12%. Who is liable to pay GST, and at what rate under Reverse Charge Mechanism (RCM)?',
    options: [
      { id: 'a', text: 'Alpha Chemicals Ltd. (recipient) is liable to pay 5% GST under RCM' },
      { id: 'b', text: 'The GTA is liable to pay 18% GST under forward charge' },
      { id: 'c', text: 'Both GTA and recipient pay 2.5% GST each' },
      { id: 'd', text: 'The transaction is 100% exempt from GST' }
    ],
    correctOptionId: 'a',
    trapNote: 'Under RCM, when GTA services are provided to specified persons (including any registered entity, factory, company, body corporate), the recipient is liable to pay GST @ 5% and can claim full ITC on it.',
    explanation: 'As per Notification 13/2017-CT(R), supply of services by a GTA in respect of transportation of goods by road to any factory, registered society, cooperative society, body corporate, or registered person is taxed under Reverse Charge Mechanism (RCM) @ 5% payable by the recipient.'
  },
  {
    id: 'mcq_p4_adv_eoq_doubling',
    subjectId: 'p4_costing',
    chapterId: 'material_cost',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: EOQ Sensitivity to Parameter Variations',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'EOQ Formula Mechanics',
    questionText: 'In a manufacturing unit, if annual demand (A) is quadrupled (multiplied by 4) while ordering cost per order and carrying cost per unit per annum remain unchanged, what happens to the Economic Order Quantity (EOQ)?',
    options: [
      { id: 'a', text: 'EOQ is DOUBLED (multiplied by 2)' },
      { id: 'b', text: 'EOQ is quadrupled (multiplied by 4)' },
      { id: 'c', text: 'EOQ remains unchanged' },
      { id: 'd', text: 'EOQ is halved' }
    ],
    correctOptionId: 'a',
    trapNote: 'EOQ = √(2AO / C). When A is multiplied by 4, EOQ_new = √(2 × 4A × O / C) = √4 × √(2AO / C) = 2 × EOQ. The square root dampens the change!',
    explanation: 'Since annual consumption appears under the square root sign in the Wilson formula EOQ = √(2AO/C), multiplying A by 4 multiplies EOQ by √4 = 2. Hence, EOQ doubles.'
  },
  {
    id: 'mcq_p4_adv_rowan_scheme',
    subjectId: 'p4_costing',
    chapterId: 'employee_cost',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Rowan Incentive Premium Wage Calculation',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Rowan Premium Scheme Earnings Formula',
    questionText: 'Standard time allowed for a manufacturing operation is 10 hours. The standard hourly wage rate is ₹ 60. A skilled worker completes the job in 8 hours. What are the worker’s TOTAL EARNINGS under the Rowan Premium Scheme?',
    options: [
      { id: 'a', text: '₹ 576 (Basic ₹ 480 + Rowan Bonus ₹ 96)' },
      { id: 'b', text: '₹ 540 (Basic ₹ 480 + Halsey 50% Bonus ₹ 60)' },
      { id: 'c', text: '₹ 600 (Standard 10 hours pay)' },
      { id: 'd', text: '₹ 480 (Basic hourly pay only)' }
    ],
    correctOptionId: 'a',
    trapNote: 'Rowan Bonus = (Time Taken / Time Allowed) × Time Saved × Rate = (8 / 10) × 2 × ₹ 60 = 0.8 × 120 = ₹ 96. Total = (8 × 60) + 96 = 480 + 96 = ₹ 576. (Under Halsey 50%, bonus would be 50% × 2 × 60 = ₹ 60, total ₹ 540).',
    explanation: 'Rowan Total Earnings = (Time Taken × Hourly Rate) + [(Time Taken / Time Allowed) × Time Saved × Hourly Rate] = (8 × ₹ 60) + [(8/10) × 2 × ₹ 60] = ₹ 480 + ₹ 96 = ₹ 576.'
  },
  {
    id: 'mcq_p5_adv_sa230_documentation',
    subjectId: 'p5_audit',
    chapterId: 'audit_documentation',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: SA 230 Audit File Assembly Timeline',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'SA 230 Audit Documentation Para A21',
    questionText: 'Under SA 230 (Audit Documentation) and SQC 1, what is the maximum time limit within which the auditor must assemble the final audit file after the date of the auditor’s report?',
    options: [
      { id: 'a', text: 'Ordinarily not more than 60 days after the date of the auditor’s report' },
      { id: 'b', text: 'Within 30 days of the Annual General Meeting (AGM)' },
      { id: 'c', text: 'Within 7 days of signing the report' },
      { id: 'd', text: 'By the end of the subsequent financial year' }
    ],
    correctOptionId: 'a',
    trapNote: 'Do not confuse file assembly (60 days) with retention period (7 years)! Assembly of audit documentation is an administrative process that does not involve the performance of new audit procedures.',
    explanation: 'SA 230 Para A21 provides that an appropriate time limit within which to complete the assembly of the final audit file is ordinarily not more than 60 days after the date of the auditor’s report.'
  },
  {
    id: 'mcq_p5_adv_sa505_negative_confirm',
    subjectId: 'p5_audit',
    chapterId: 'audit_evidence',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: SA 505 Negative External Confirmation Conditions',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'SA 505 External Confirmations Para 15',
    questionText: 'Under SA 505, why does a "Negative External Confirmation Request" provide substantially less persuasive audit evidence than a positive confirmation request?',
    options: [
      { id: 'a', text: 'Because the failure to receive a response does not explicitly verify that the third party received the request or verified the balance' },
      { id: 'b', text: 'Because negative confirmations are strictly illegal under the Companies Act' },
      { id: 'c', text: 'Because negative confirmations can be sent only via postal telegraph' },
      { id: 'd', text: 'Because management is legally forbidden from approving negative requests' }
    ],
    correctOptionId: 'a',
    trapNote: 'In a negative confirmation, the recipient replies ONLY if they disagree. Thus, no response could mean they agree, or it could mean the letter was lost in post or discarded in the waste bin!',
    explanation: 'SA 505 Para A23 states that negative confirmations provide less persuasive evidence because unreturned requests could mean the confirming party did not receive the request, overlooked it, or did not verify the figures.'
  },
  {
    id: 'mcq_p5_adv_sa560_subsequent_events',
    subjectId: 'p5_audit',
    chapterId: 'audit_evidence',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: SA 560 Adjusting vs Non-Adjusting Subsequent Events',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'SA 560 Subsequent Events & AS 4',
    questionText: 'A key trade debtor owing ₹ 18 Lakhs at the Balance Sheet date (31st March) went bankrupt on 18th April due to prolonged deteriorating solvency existing prior to year-end. How should this event occurring before approval of financial statements be treated under SA 560 and AS 4?',
    options: [
      { id: 'a', text: 'Adjusting Event: Requires adjustment to the carrying amount of trade receivables at 31st March' },
      { id: 'b', text: 'Non-Adjusting Event: Requires only a disclosure in the Board’s Report' },
      { id: 'c', text: 'Ignored completely because bankruptcy occurred after 31st March' },
      { id: 'd', text: 'Requires immediate restatement of tax returns filed 2 years ago' }
    ],
    correctOptionId: 'a',
    trapNote: 'Under AS 4 and SA 560, events that provide additional evidence of conditions that EXISTED at the balance sheet date are Adjusting Events. The bankruptcy of a customer whose financial health was already deteriorating before 31st March is a classic Adjusting Event.',
    explanation: 'Subsequent events providing evidence of conditions that existed on the reporting date require financial adjustments (AS 4 / SA 560). Since debtor solvency had been deteriorating prior to 31st March, provision for doubtful debts must be adjusted.'
  },
  {
    id: 'mcq_p6_adv_operating_cycle',
    subjectId: 'p6_fm_sm',
    chapterId: 'fm_working_capital',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Working Capital Net Operating Cycle Computation',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Working Capital Cycle Mechanics',
    questionText: 'A manufacturing firm has Raw Material Holding Period = 45 days, Work-in-Progress Conversion Period = 18 days, Finished Goods Storage Period = 22 days, Debtors Collection Period = 35 days, and Creditors Payment Period = 40 days. What is the Net Operating Cycle of the firm?',
    options: [
      { id: 'a', text: '80 days (Gross Operating Cycle 120 days - Creditors 40 days)' },
      { id: 'b', text: '120 days (Gross Operating Cycle without deducting creditors)' },
      { id: 'c', text: '160 days (Sum of all periods including creditors)' },
      { id: 'd', text: '62 days' }
    ],
    correctOptionId: 'a',
    trapNote: 'Net Operating Cycle = Gross Operating Cycle (RM + WIP + FG + Debtors) - Creditors Payment Period = (45 + 18 + 22 + 35) - 40 = 120 - 40 = 80 days.',
    explanation: 'Gross Operating Cycle = 45 + 18 + 22 + 35 = 120 days. Net Operating Cycle (Cash Conversion Cycle) = Gross Operating Cycle - Creditors Deferral Period = 120 - 40 = 80 days.'
  },
  {
    id: 'mcq_p6_adv_financial_bep',
    subjectId: 'p6_fm_sm',
    chapterId: 'fm_leverages',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: Financial Break-Even Point with Preference Dividend',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Financial Break-Even Point Formula',
    questionText: 'Delta Ltd. has Annual Interest on Debt of ₹ 12 Lakhs and 10% Preference Share Capital of ₹ 40 Lakhs (Annual Preference Dividend = ₹ 4 Lakhs). Corporate tax rate is 25%. What is the Financial Break-Even Point (EBIT level where EPS = 0)?',
    options: [
      { id: 'a', text: '₹ 17.33 Lakhs [Interest ₹ 12L + Pref Div ₹ 4L / (1 - 0.25)]' },
      { id: 'b', text: '₹ 16.00 Lakhs [Direct sum of Interest ₹ 12L + Pref Div ₹ 4L]' },
      { id: 'c', text: '₹ 12.00 Lakhs [Interest component only]' },
      { id: 'd', text: '₹ 20.00 Lakhs' }
    ],
    correctOptionId: 'a',
    trapNote: 'Financial BEP = Interest + [Preference Dividend / (1 - Tax Rate)]. Preference dividends are paid out of AFTER-TAX profits, so they must be grossed up by (1 - T)! ₹ 4L / 0.75 = ₹ 5.33L. Total = 12 + 5.33 = ₹ 17.33 Lakhs.',
    explanation: 'Financial Break-Even Point is the level of EBIT that covers all fixed financial charges. Since preference dividends are post-tax, pre-tax EBIT needed to pay preference dividend is ₹ 4 Lakhs / (1 - 0.25) = ₹ 5.33 Lakhs. Total Financial BEP = ₹ 12L + ₹ 5.33L = ₹ 17.33 Lakhs.'
  },
  {
    id: 'mcq_p6_adv_mckinsey_7s',
    subjectId: 'p6_fm_sm',
    chapterId: 'sm_exec',
    type: 'mcq',
    importance: 'HIGH',
    source: 'ICAI Exam Style: McKinsey 7S Framework Hard vs Soft Elements',
    marks: 2,
    difficulty: 'Examiner Favorite',
    icaiReference: 'McKinsey 7S Framework Classification',
    questionText: 'Under the McKinsey 7S Framework used in strategic implementation, which three elements are classified as HARD ELEMENTS (easily identified, managed, and changed)?',
    options: [
      { id: 'a', text: 'Strategy, Structure, and Systems' },
      { id: 'b', text: 'Shared Values, Style, and Staff' },
      { id: 'c', text: 'Skills, Staff, and Shared Values' },
      { id: 'd', text: 'Style, Systems, and Structure' }
    ],
    correctOptionId: 'a',
    trapNote: 'Hard Elements (Cold/Tangible): Strategy, Structure, Systems. Soft Elements (Warm/Intangible): Shared Values (center), Style, Staff, Skills.',
    explanation: 'In McKinsey 7S, the 3 Hard elements are Strategy, Structure, and Systems because leadership can directly influence them through organization charts, formal processes, and plans. The 4 Soft elements are Shared Values, Skills, Staff, and Style.'
  },

  // January 2027 syllabus-coverage additions. Original practice questions, not official ICAI questions.
  {
    id: 'mcq_jan27_p1_as22_01',
    subjectId: 'p1_adv_acc',
    chapterId: 'as_taxes_prov',
    type: 'mcq',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'AS 22 - Accounting for Taxes on Income',
    questionText: 'For the year, depreciation charged in the books is ₹ 1,50,000, while depreciation allowable under the Income-tax Act is ₹ 2,00,000. Assuming the difference is a timing difference and the applicable tax rate is 30%, what deferred tax balance arises under AS 22?',
    options: [
      { id: 'a', text: 'Deferred Tax Asset of ₹ 15,000' },
      { id: 'b', text: 'Deferred Tax Liability of ₹ 15,000' },
      { id: 'c', text: 'Deferred Tax Asset of ₹ 50,000' },
      { id: 'd', text: 'No deferred tax arises' }
    ],
    correctOptionId: 'b',
    trapNote: 'Tax depreciation exceeds book depreciation now, reducing current taxable income. The timing difference reverses in future and creates a deferred tax liability.',
    explanation: 'Tax depreciation exceeds book depreciation by ₹ 50,000. This reduces taxable income in the current period but will reverse in future periods, creating a taxable timing difference. Deferred tax liability = ₹ 50,000 × 30% = ₹ 15,000.'
  },
  {
    id: 'mcq_jan27_p2_prelim_01',
    subjectId: 'p2_law',
    chapterId: 'prelim_incorp',
    type: 'mcq',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 2,
    difficulty: 'Beginner / Foundation',
    icaiReference: 'Section 3(1)(b), Companies Act, 2013',
    questionText: 'What is the minimum number of persons required to form a private company under Section 3 of the Companies Act, 2013?',
    options: [
      { id: 'a', text: 'One person' },
      { id: 'b', text: 'Two persons' },
      { id: 'c', text: 'Three persons' },
      { id: 'd', text: 'Seven persons' }
    ],
    correctOptionId: 'b',
    trapNote: 'One person may form an OPC; two or more persons may form a private company; seven or more persons may form a public company.',
    explanation: 'Section 3(1)(b) provides that a private company may be formed by two or more persons subscribing their names to the memorandum and complying with the registration requirements.'
  },
  {
    id: 'mcq_jan27_p3_ifos_01',
    subjectId: 'p3_tax',
    chapterId: 'ifos_clubbing',
    type: 'mcq',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Section 64(1A) read with Section 10(32), Income-tax Act, 1961',
    questionText: 'A minor child earns bank interest of ₹ 30,000 during the previous year. The parent whose total income (before including the minor child\'s income) is higher is the mother. Assuming no statutory exception applies, what amount is included in the mother\'s total income after the exemption under Section 10(32)?',
    options: [
      { id: 'a', text: '₹ 30,000' },
      { id: 'b', text: '₹ 28,500' },
      { id: 'c', text: '₹ 1,500' },
      { id: 'd', text: 'NIL' }
    ],
    correctOptionId: 'b',
    trapNote: 'Minor child income is generally clubbed with the parent whose total income is higher, but the exemption under Section 10(32) is ₹ 1,500 per child.',
    explanation: 'Under Section 64(1A), the minor child\'s income is clubbed with the income of the parent whose total income is higher before clubbing. Section 10(32) allows an exemption of ₹ 1,500. Taxable amount = ₹ 30,000 - ₹ 1,500 = ₹ 28,500.'
  },
  {
    id: 'mcq_jan27_p3_via_01',
    subjectId: 'p3_tax',
    chapterId: 'deductions_vi_a',
    type: 'mcq',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Section 115BAC read with Section 80CCD(2), Income-tax Act, 1961',
    questionText: 'For AY 2026-27, an employee opts for the default new tax regime under Section 115BAC. Which of the following deductions is generally available, subject to the applicable statutory limit?',
    options: [
      { id: 'a', text: 'Deduction for the employee\'s own PPF contribution under Section 80C' },
      { id: 'b', text: 'Deduction for mediclaim premium under Section 80D' },
      { id: 'c', text: 'Deduction for the employer\'s contribution to the employee\'s NPS account under Section 80CCD(2)' },
      { id: 'd', text: 'Deduction for donations under Section 80G' }
    ],
    correctOptionId: 'c',
    trapNote: 'Do not confuse the employee\'s own NPS contribution under Section 80CCD(1B) with the employer\'s contribution under Section 80CCD(2).',
    explanation: 'Under the default new tax regime in Section 115BAC, the specified deduction for the employer\'s contribution to the employee\'s NPS account under Section 80CCD(2) remains available, subject to the statutory limit. The listed deductions under Sections 80C, 80D and 80G are not generally available under this regime.'
  },
  {
    id: 'mcq_jan27_p4_service_01',
    subjectId: 'p4_costing',
    chapterId: 'service_costing',
    type: 'mcq',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Service / Operating Costing - Passenger Kilometres',
    questionText: 'A transport operator runs 5 buses, each having 40 seats. Average occupancy is 75%. Each bus travels 120 km per day for 25 days in a month. What is the total passenger-kilometres for the month?',
    options: [
      { id: 'a', text: '300,000 passenger-km' },
      { id: 'b', text: '450,000 passenger-km' },
      { id: 'c', text: '600,000 passenger-km' },
      { id: 'd', text: '750,000 passenger-km' }
    ],
    correctOptionId: 'b',
    trapNote: 'Passenger-kilometres use occupied seats, not total seats: buses × seats × occupancy × distance × days.',
    explanation: 'Passenger-kilometres = 5 buses × 40 seats × 75% occupancy × 120 km × 25 days = 450,000 passenger-km.'
  },
  {
    id: 'mcq_jan27_p5_automated_01',
    subjectId: 'p5_audit',
    chapterId: 'risk_assessment',
    type: 'mcq',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Audit in an Automated Environment - Test Data',
    questionText: 'An auditor wants to test whether an accounting application correctly rejects purchase invoices with invalid vendor codes. Which audit technique is most directly suited to this objective?',
    options: [
      { id: 'a', text: 'Test data containing both valid and invalid vendor codes' },
      { id: 'b', text: 'Only inspect the printed trial balance' },
      { id: 'c', text: 'Obtain a management representation without testing the application' },
      { id: 'd', text: 'Recalculate depreciation manually' }
    ],
    correctOptionId: 'a',
    trapNote: 'Test data is designed to test programmed controls by processing controlled input through the client\'s application and comparing actual results with expected results.',
    explanation: 'The auditor can use test data containing valid and invalid vendor codes to determine whether the application accepts valid transactions and rejects invalid ones. The auditor should compare the system\'s actual processing with the expected results and control behaviour.'
  },
  {
    id: 'mcq_jan27_p5_special_01',
    subjectId: 'p5_audit',
    chapterId: 'audit_banks',
    type: 'mcq',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Audit of Banks - Income Recognition and Asset Classification',
    questionText: 'For a non-agricultural term loan, the principal or interest remains overdue for more than 90 days. Under the RBI prudential norms generally applied in bank audits, how should the account ordinarily be classified?',
    options: [
      { id: 'a', text: 'Standard asset' },
      { id: 'b', text: 'Non-performing asset (NPA)' },
      { id: 'c', text: 'Fixed asset' },
      { id: 'd', text: 'Contingent liability only' }
    ],
    correctOptionId: 'b',
    trapNote: 'The 90-day overdue norm is the general rule for non-agricultural term loans; agricultural advances have crop-season based norms.',
    explanation: 'Under the general RBI prudential norm for non-agricultural term loans, an account becomes an NPA when interest and/or instalment of principal remains overdue for a period of more than 90 days, subject to the applicable RBI directions and exceptions.'
  },
  {
    id: 'mcq_jan27_p6_capstruct_01',
    subjectId: 'p6_fm_sm',
    chapterId: 'fm_capital_struct',
    type: 'mcq',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Financial Management - EBIT-EPS Indifference Point',
    questionText: 'A company is considering two financing plans. Plan A has 1,00,000 equity shares and no debt. Plan B has 50,000 equity shares and debt of ₹ 10,00,000 carrying 10% annual interest. Ignore tax and preference dividend. At what level of EBIT will EPS be equal under both plans?',
    options: [
      { id: 'a', text: '₹ 1,00,000' },
      { id: 'b', text: '₹ 1,50,000' },
      { id: 'c', text: '₹ 2,00,000' },
      { id: 'd', text: '₹ 2,50,000' }
    ],
    correctOptionId: 'c',
    trapNote: 'At indifference, EBIT / 1,00,000 = (EBIT - ₹1,00,000) / 50,000.',
    explanation: 'Interest under Plan B = ₹ 10,00,000 × 10% = ₹ 1,00,000. Equating EPS: EBIT/1,00,000 = (EBIT - 1,00,000)/50,000. Solving gives EBIT = ₹ 2,00,000.'
  },

  {
    id: 'mcq_jan27_p1_framework_01',
    subjectId: 'p1_adv_acc',
    chapterId: 'as_framework',
    type: 'mcq',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 2,
    difficulty: 'Beginner / Foundation',
    icaiReference: 'Framework for Preparation and Presentation of Financial Statements',
    questionText: 'Which of the following best describes an important purpose of the Framework for Preparation and Presentation of Financial Statements?',
    options: [
      { id: 'a', text: 'To assist in the development of accounting standards and in resolving accounting issues not dealt with by a specific standard' },
      { id: 'b', text: 'To prescribe a separate detailed accounting treatment for every possible transaction' },
      { id: 'c', text: 'To replace all Accounting Standards whenever there is a conflict' },
      { id: 'd', text: 'To determine the income-tax rates applicable to an entity' }
    ],
    correctOptionId: 'a',
    trapNote: 'The Framework guides standard-setting and interpretation; it is not itself a substitute for a specific Accounting Standard.',
    explanation: 'The Framework assists the standard-setter in developing and revising Accounting Standards, assists preparers in applying standards and dealing with issues not covered by a specific standard, and assists users in interpreting financial statements. It does not override a specific Accounting Standard.'
  },
  {
    id: 'mcq_jan27_p3_resstatus_01',
    subjectId: 'p3_tax',
    chapterId: 'res_status',
    type: 'mcq',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 2,
    difficulty: 'Standard ICAI',
    icaiReference: 'Section 6(1), Income-tax Act, 1961 - Residential Status of an Individual',
    questionText: 'Ms. Nisha, an Indian citizen, leaves India on 1 October 2025 to take up employment outside India. She was physically present in India for 183 days during the previous year 2025-26. Based on the basic residence test under Section 6(1), what is her residential status for AY 2026-27?',
    options: [
      { id: 'a', text: 'Non-resident, because she left India during the previous year' },
      { id: 'b', text: 'Resident, because her stay in India is at least 182 days' },
      { id: 'c', text: 'Resident only if she stayed in India for 365 days in the previous year' },
      { id: 'd', text: 'Residential status cannot be determined from days of stay' }
    ],
    correctOptionId: 'b',
    trapNote: 'For an Indian citizen leaving India during the previous year for employment outside India, the relevant basic threshold is 182 days, not the general 60-day alternative.',
    explanation: 'An Indian citizen leaving India during the previous year for employment outside India is covered by the exception in Section 6(1). The relevant basic condition is stay in India for 182 days or more. Ms. Nisha stayed for 183 days and is therefore resident under the basic test for AY 2026-27. The additional ROR/RNOR tests must be considered separately.'
  },
  ...PAPER56_EXTRA_MCQS,
];

export const DESCRIPTIVE_DATABASE: DescriptiveQuestion[] = [
  // Paper 2: Law - CSR Section 135 (High Importance)
  {
    id: 'desc_p2_csr_01',
    subjectId: 'p2_law',
    chapterId: 'accounts_csr',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'ICAI May 2024 Exam (Q2b - 6 Marks)',
    sourceYear: 'May 2024',
    marks: 6,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Section 135 of Companies Act, 2013 & Companies (CSR Policy) Rules, 2014',
    questionText: `AB Technologies Ltd. has reported the following financial parameters as on 31st March 2023:
- Net Worth: ₹ 420 Crores
- Turnover: ₹ 950 Crores
- Net Profit: ₹ 6.2 Crores (calculated under Section 198)

The net profits for the preceding three financial years were:
- FY 2020-21: ₹ 4.5 Crores
- FY 2021-22: ₹ 5.5 Crores
- FY 2022-23: ₹ 6.5 Crores

Required:
(i) Examine whether the company is required to constitute a Corporate Social Responsibility (CSR) Committee for FY 2023-24 under Section 135(1).
(ii) Calculate the minimum amount the company is required to spend on CSR activities for FY 2023-24.
(iii) State what happens if the company fails to spend the required amount on an ongoing project.`,
    rubrics: [
      {
        step: 'Applicability Analysis under Section 135(1)',
        marks: 2,
        expectedKeywords: ['Section 135(1)', 'Net worth >= 500 Crores', 'Turnover >= 1000 Crores', 'Net profit >= 5 Crores', 'preceding financial year'],
        mandatoryCitations: ['Section 135(1)', 'Section 135'],
        description: 'Mention the 3 threshold criteria and evaluate that Net Profit of ₹ 6.2 Cr exceeds ₹ 5 Cr threshold, hence CSR is applicable.'
      },
      {
        step: 'Calculation of Minimum CSR Expenditure',
        marks: 2,
        expectedKeywords: ['2%', 'average net profits', 'three immediately preceding financial years', '5.5 Crores', '11 Lakhs', '0.11 Crores'],
        description: 'Calculate average net profit = (4.5 + 5.5 + 6.5) / 3 = ₹ 5.50 Crores. 2% of ₹ 5.50 Cr = ₹ 11 Lakhs.'
      },
      {
        step: 'Treatment of Unspent CSR for Ongoing Project',
        marks: 2,
        expectedKeywords: ['Section 135(6)', '30 days', 'Unspent Corporate Social Responsibility Account', 'three financial years', 'Fund specified in Schedule VII'],
        mandatoryCitations: ['Section 135(6)'],
        description: 'State transfer to special bank account within 30 days from end of FY, and spend within 3 FYs, failing which transfer to Schedule VII fund within 30 days.'
      }
    ],
    suggestedAnswer: `(i) Applicability of CSR Committee [Section 135(1)]:
As per Section 135(1) of the Companies Act, 2013, every company having:
- Net worth of ₹ 500 Crore or more, OR
- Turnover of ₹ 1000 Crore or more, OR
- Net profit of ₹ 5 Crore or more
during the immediately preceding financial year shall constitute a Corporate Social Responsibility (CSR) Committee of the Board.
In the given case of AB Technologies Ltd.:
- Net Worth is ₹ 420 Crores (< ₹ 500 Cr)
- Turnover is ₹ 950 Crores (< ₹ 1000 Cr)
- Net Profit for FY 2022-23 is ₹ 6.2 Crores, which exceeds the statutory threshold of ₹ 5 Crores.
Conclusion: AB Technologies Ltd. is mandatorily required to constitute a CSR Committee for FY 2023-24.

(ii) Computation of Minimum CSR Expenditure [Section 135(5)]:
As per Section 135(5), the Board shall ensure that the company spends, in every financial year, at least 2% of the average net profits of the company made during the three immediately preceding financial years.
1. Net Profits of preceding 3 years:
   FY 2020-21: ₹ 4.50 Crores
   FY 2021-22: ₹ 5.50 Crores
   FY 2022-23: ₹ 6.50 Crores
   Total Net Profit = ₹ 16.50 Crores
2. Average Net Profit = ₹ 16.50 Crores / 3 = ₹ 5.50 Crores
3. Minimum CSR Spend = 2% of ₹ 5.50 Crores = ₹ 0.11 Crores (or ₹ 11 Lakhs).

(iii) Treatment of Unspent Amount for Ongoing Project [Section 135(6)]:
If the company fails to spend the allocated amount pursuant to an ongoing project:
1. The unspent amount (₹ 11 Lakhs or remaining portion) must be transferred to a special account opened in a scheduled bank called "Unspent Corporate Social Responsibility Account" within 30 days from the end of the financial year (i.e. by 30th April).
2. The amount must be spent on the ongoing project within 3 financial years from the date of transfer.
3. If not spent within 3 financial years, the remaining balance must be transferred to a Fund specified in Schedule VII within 30 days of the end of the third financial year.`
  },

  // Paper 4: Costing - Standard Costing Variance (High Importance)
  {
    id: 'desc_p4_variance_01',
    subjectId: 'p4_costing',
    chapterId: 'standard_costing',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'ICAI Nov 2023 Exam (Q3a - 10 Marks)',
    sourceYear: 'Nov 2023',
    marks: 10,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Standard Costing - Material & Labour Variances',
    questionText: `Delta Chemical Ltd. manufactures a single product "Chem-X". The standard cost details per unit of output are as follows:
- Material A: 4 kg @ ₹ 50 per kg = ₹ 200
- Material B: 6 kg @ ₹ 30 per kg = ₹ 180
Standard Input = 10 kg; Standard Loss = 10%; Standard Output = 9 kg.

During the month of October 2023, the actual production was 1,800 kg of Chem-X.
Actual consumption of materials was:
- Material A: 900 kg @ ₹ 52 per kg = ₹ 46,800
- Material B: 1,300 kg @ ₹ 28 per kg = ₹ 36,400

Required:
Calculate:
(i) Material Cost Variance (MCV)
(ii) Material Price Variance (MPV)
(iii) Material Usage Variance (MUV)
(iv) Material Mix Variance (MMV)
(v) Material Yield Variance (MYV)
Also verify the mathematical reconciliation between the variances.`,
    rubrics: [
      {
        step: 'Standard Quantity (SQ) calculation for actual output',
        marks: 2,
        expectedKeywords: ['SQ for actual output', '1800 kg', 'Material A: 800 kg', 'Material B: 1200 kg'],
        description: 'For 9 kg output, Material A = 4 kg, B = 6 kg. For 1,800 kg output: SQ(A) = (1800/9)*4 = 800 kg; SQ(B) = (1800/9)*6 = 1200 kg.'
      },
      {
        step: 'Calculation of Material Cost, Price & Usage Variances',
        marks: 4,
        expectedKeywords: ['MCV = ₹ 6,800 A', 'MPV(A) = ₹ 1,800 A', 'MPV(B) = ₹ 2,600 F', 'Net MPV = ₹ 800 F', 'MUV(A) = ₹ 5,000 A', 'MUV(B) = ₹ 3,000 A', 'Net MUV = ₹ 7,600 A', 'Adverse', 'Favourable'],
        description: 'Standard formula applications: MPV = AQ*(SP - AP); MUV = SP*(SQ - AQ); MCV = SC - AC.'
      },
      {
        step: 'Calculation of Mix and Yield Variances & Reconciliation',
        marks: 4,
        expectedKeywords: ['Total Actual Quantity = 2200 kg', 'Revised Standard Quantity (RSQ)', 'RSQ(A) = 880 kg', 'RSQ(B) = 1320 kg', 'MMV = ₹ 400 A', 'MYV = ₹ 7,200 A', 'Reconciliation'],
        description: 'Calculate RSQ based on standard ratio 4:6. MMV = SP*(RSQ - AQ). MYV = SP*(SQ - RSQ). Verify MCV = MPV + MUV.'
      }
    ],
    suggestedAnswer: `WORKING NOTES:
1. Standard Input for Actual Output of 1,800 kg:
   Standard Output from 10 kg input = 9 kg.
   Total Standard Input required = 1,800 × (10 / 9) = 2,000 kg.
   Standard Quantity for Actual Output:
   - Material A: 2,000 × (4 / 10) = 800 kg
   - Material B: 2,000 × (6 / 10) = 1,200 kg

2. Actual Input = 900 kg (A) + 1,300 kg (B) = 2,200 kg.
3. Revised Standard Quantity (RSQ) [Actual input in standard proportion 4 : 6]:
   - Material A: 2,200 × (4 / 10) = 880 kg
   - Material B: 2,200 × (6 / 10) = 1,320 kg

CALCULATION OF VARIANCES:

1. Material Price Variance (MPV) = Actual Quantity × (Standard Price - Actual Price)
   - Material A = 900 × (₹ 50 - ₹ 52) = ₹ 1,800 (Adverse)
   - Material B = 1,300 × (₹ 30 - ₹ 28) = ₹ 2,600 (Favourable)
   Total MPV = ₹ 800 (Favourable)

2. Material Usage Variance (MUV) = Standard Price × (Standard Quantity - Actual Quantity)
   - Material A = ₹ 50 × (800 - 900) = ₹ 5,000 (Adverse)
   - Material B = ₹ 30 × (1,200 - 1,300) = ₹ 3,000 (Adverse)
   Total MUV = ₹ 8,000 (Adverse) [Note: 800*50 + 1200*30 = 76000 vs 900*50 + 1300*30 = 84000 => ₹ 8,000 (A)]

3. Material Cost Variance (MCV) = Standard Cost - Actual Cost
   Standard Cost = (800 × ₹ 50) + (1,200 × ₹ 30) = ₹ 40,000 + ₹ 36,000 = ₹ 76,000
   Actual Cost = ₹ 46,800 + ₹ 36,400 = ₹ 83,200
   Total MCV = ₹ 76,000 - ₹ 83,200 = ₹ 7,200 (Adverse)

4. Material Mix Variance (MMV) = Standard Price × (Revised Standard Quantity - Actual Quantity)
   - Material A = ₹ 50 × (880 - 900) = ₹ 1,000 (Adverse)
   - Material B = ₹ 30 × (1,320 - 1,300) = ₹ 600 (Favourable)
   Total MMV = ₹ 400 (Adverse)

5. Material Yield Variance (MYV) = Standard Price × (Standard Quantity - Revised Standard Quantity)
   - Material A = ₹ 50 × (800 - 880) = ₹ 4,000 (Adverse)
   - Material B = ₹ 30 × (1,200 - 1,320) = ₹ 3,600 (Adverse)
   Total MYV = ₹ 7,600 (Adverse)

RECONCILIATION:
- MCV = MPV + MUV => ₹ 7,200 (A) = ₹ 800 (F) + ₹ 8,000 (A) [Verified]
- MUV = MMV + MYV => ₹ 8,000 (A) = ₹ 400 (A) + ₹ 7,600 (A) [Verified]`
  },

  // Paper 5: Audit - SA 705 Audit Opinions (High Importance)
  {
    id: 'desc_p5_sa705_01',
    subjectId: 'p5_audit',
    chapterId: 'audit_report',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'ICAI May 2024 Exam (Q4a - 5 Marks)',
    sourceYear: 'May 2024',
    marks: 5,
    difficulty: 'Examiner Favorite',
    icaiReference: 'SA 705 (Revised) Modifications to the Opinion in the Independent Auditor’s Report',
    questionText: `CA. Ananya is the statutory auditor of Zenith Retail Ltd. During the audit for the financial year ended 31st March 2024, she observed that the company has not provided for bad and doubtful debts amounting to ₹ 45 Lakhs on receivables, despite substantial legal disputes with those debtors. The profit before tax of the company is ₹ 38 Lakhs. The management refuses to create any provision or adjust the financial statements.

Explain the type of audit opinion CA. Ananya should issue as per SA 705 (Revised), detailing the conditions under which such opinion is warranted, and the wording of the Opinion section.`,
    rubrics: [
      {
        step: 'Evaluation of Materiality and Pervasiveness',
        marks: 2,
        expectedKeywords: ['SA 705', 'Material', 'Pervasive', 'profit turns into loss', 'fundamental to users'],
        mandatoryCitations: ['SA 705'],
        description: 'Mention that unprovided bad debts of ₹ 45 Lakhs exceeds PBT of ₹ 38 Lakhs, turning profit into loss, thus material and pervasive.'
      },
      {
        step: 'Choice of Audit Opinion (Adverse Opinion)',
        marks: 2,
        expectedKeywords: ['Adverse Opinion', 'sufficient appropriate audit evidence', 'financial statements do not give a true and fair view'],
        description: 'Conclude that an Adverse Opinion is required because evidence is obtained and misstatement is both material and pervasive.'
      },
      {
        step: 'Basis for Adverse Opinion & Heading',
        marks: 1,
        expectedKeywords: ['Basis for Adverse Opinion', 'substantive explanation', 'quantification of effect'],
        description: 'State requirement to include "Basis for Adverse Opinion" section immediately following Adverse Opinion section.'
      }
    ],
    suggestedAnswer: `1. Provision of SA 705 (Revised):
As per SA 705 (Revised) "Modifications to the Opinion in the Independent Auditor's Report":
- An auditor shall express an Adverse Opinion when the auditor, having obtained sufficient appropriate audit evidence, concludes that misstatements, individually or in the aggregate, are BOTH material and pervasive to the financial statements.
- A misstatement is pervasive when it is not confined to specific elements, represents a substantial proportion of the financial statements, or is fundamental to users' understanding.

2. Application to Facts of Zenith Retail Ltd:
- Profit Before Tax reported by the company = ₹ 38 Lakhs.
- Unprovided doubtful debts = ₹ 45 Lakhs.
- If the required provision is made, the reported profit of ₹ 38 Lakhs will convert into a Net Loss of ₹ 7 Lakhs.
- This misstatement alters the fundamental financial position from profitability to loss and substantially impacts the Balance Sheet (Current Assets / Debtors) and Statement of Profit and Loss.
- Therefore, the misstatement is both MATERIAL and PERVASIVE to the financial statements.

3. Opinion to be Issued:
CA. Ananya must issue an ADVERSE OPINION.

4. Reporting Requirements:
- Use heading: "Adverse Opinion".
- State that because of the significance of the matter described in the "Basis for Adverse Opinion" section, the accompanying financial statements do not give a true and fair view in conformity with the accounting principles generally accepted in India.
- Include a "Basis for Adverse Opinion" section immediately following the Opinion section, clearly quantifying the effect on trade receivables, profit before tax, and reserves.`
  },

  // Paper 1: AS 16 Borrowing Costs (High Importance)
  {
    id: 'desc_p1_as16_01',
    subjectId: 'p1_adv_acc',
    chapterId: 'as_ppe_dep',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'RTP Nov 2024 (5 Marks)',
    sourceYear: 'Nov 2024',
    marks: 5,
    difficulty: 'Examiner Favorite',
    icaiReference: 'AS 16 Borrowing Costs - Para 3, 6 & 10',
    questionText: `Aura Infrastructures Ltd. borrowed ₹ 60,00,000 from ICICI Bank on 1st April 2023 at 11% p.a. to finance the construction of a customized toll bridge (a qualifying asset). The construction commenced on 1st May 2023. During the year:
- Funds temporarily pending deployment were placed in short-term bank fixed deposits and earned interest income of ₹ 72,000.
- Normal technical interruptions occurred for 12 days due to monsoon curing of concrete.
- In addition to specific borrowing, company had general borrowings of ₹ 1,00,00,000 at 12% p.a. Out of general funds, ₹ 15,00,000 was utilized for the bridge on 1st October 2023.
The bridge was ready for intended use on 31st March 2024.

Calculate:
(i) Borrowing cost to be capitalized from Specific Borrowing.
(ii) Borrowing cost to be capitalized from General Borrowing.
(iii) Total cost capitalized to the Qualifying Asset.`,
    rubrics: [
      {
        step: 'Specific Borrowing Cost Capitalization under AS 16',
        marks: 2,
        expectedKeywords: ['Commencement from 1st May 2023', '11 months', 'Interest: ₹ 60,00,000 * 11% * 11/12', '₹ 6,05,000', 'Less interest income ₹ 72,000', 'Net: ₹ 5,33,000'],
        mandatoryCitations: ['AS 16'],
        description: 'Capitalization commences only when activities necessary to prepare asset are in progress (from 1st May, 11 months). Deduct temporary interest income.'
      },
      {
        step: 'General Borrowing Cost Capitalization',
        marks: 2,
        expectedKeywords: ['Capitalization rate 12%', '6 months', '15,00,000 * 12% * 6/12', '₹ 90,000'],
        description: 'General funds deployed for 6 months (Oct to March) @ 12% = ₹ 90,000.'
      },
      {
        step: 'Total Capitalized Amount & Normal Interruption Note',
        marks: 1,
        expectedKeywords: ['Total: ₹ 6,23,000', 'Normal technical delay not suspended'],
        description: 'State that normal interruptions necessary for construction (concrete curing) do not require suspension. Total = ₹ 5,33,000 + ₹ 90,000 = ₹ 6,23,000.'
      }
    ],
    suggestedAnswer: `1. Provisions of AS 16 "Borrowing Costs":
- Capitalization commences when: (a) expenditure on asset is being incurred, (b) borrowing costs are being incurred, and (c) activities necessary to prepare the asset are in progress.
- Specific Borrowings: Capitalize actual borrowing costs incurred during the period less any investment income on temporary investment of those borrowings.
- General Borrowings: Capitalize by applying capitalization rate to expenditure incurred from general borrowings.
- Suspension: Capitalization is suspended during extended abnormal interruptions; normal technical delays (like concrete curing) do not require suspension.

2. Specific Borrowing Capitalization:
- Construction commenced on 1st May 2023, hence capitalization is for 11 months (1st May 2023 to 31st March 2024).
- Interest incurred = ₹ 60,00,000 × 11% × (11/12) = ₹ 5,50,000
- Less: Temporary investment income earned = ₹ 72,000
- Net Specific Borrowing Cost Capitalized = ₹ 5,50,000 - ₹ 72,000 = ₹ 4,78,000
(Note: Interest for April ₹ 55,000 is charged to P&L as activities had not commenced).

3. General Borrowing Capitalization:
- General expenditure incurred on 1st October 2023 = ₹ 15,00,000
- Period deployed = 6 months (1st Oct 2023 to 31st March 2024)
- Capitalization Rate = 12%
- General Borrowing Cost Capitalized = ₹ 15,00,000 × 12% × (6/12) = ₹ 90,000

4. Total Borrowing Cost Capitalized:
- Specific Borrowing Cost = ₹ 4,78,000
- General Borrowing Cost = ₹ 90,000
- Total Borrowing Cost Added to Qualifying Asset = ₹ 5,68,000.`
  },

  // Paper 3: Tax - Capital Gains Sec 54 (High Importance)
  {
    id: 'desc_p3_capgains_01',
    subjectId: 'p3_tax',
    chapterId: 'capital_gains',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'January 2027 Exam-Scope Practice Variant (AY 2026-27)',
    sourceYear: 'January 2027',
    marks: 7,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Sections 45, 48, 50C, 54 and 112, Income-tax Act, 1961',
    questionText: `Mr. Rajesh (resident individual, aged 45 years) sold a residential house property in Delhi on 15th December 2025 for an agreed consideration of ₹ 85,00,000. The Stamp Duty Value (SDV) on the date of registration was ₹ 98,00,000. He had purchased the house on 10th June 2011 for ₹ 25,00,000. Brokerage paid on sale was 1% of the agreed consideration.

On 20th March 2026, Mr. Rajesh purchased a new residential apartment in Noida for ₹ 40,00,000 and deposited ₹ 15,00,000 in the Capital Gains Account Scheme (CGAS) before the due date of filing his return for AY 2026-27.

Cost Inflation Index: FY 2011-12 = 184; FY 2025-26 = 376. Assume the assessee uses the indexed-cost computation available for a qualifying land/building acquired before 23rd July 2024. The question asks for capital-gain computation, not the final tax comparison under Section 112.

Required:
Compute the taxable Long-Term Capital Gain for AY 2026-27 after considering Section 50C and exemption under Section 54.`,
    rubrics: [
      {
        step: 'Full Value of Consideration under Section 50C',
        marks: 2,
        expectedKeywords: ['110% of ₹ 85,00,000 = ₹ 93,50,000', 'SDV ₹ 98,00,000 exceeds 110%', 'Full Value of Consideration = ₹ 98,00,000'],
        mandatoryCitations: ['Section 50C'],
        description: 'Since SDV exceeds 110% of actual consideration, adopt ₹ 98,00,000 as full value of consideration.'
      },
      {
        step: 'Transfer Expenses and Indexed Cost',
        marks: 3,
        expectedKeywords: ['Brokerage = ₹ 85,000', 'CII 376 / 184', 'Indexed Cost = ₹ 51,08,696', 'LTCG before Section 54 = ₹ 46,06,304'],
        mandatoryCitations: ['Section 48'],
        description: 'Deduct brokerage of ₹ 85,000 and indexed cost of ₹ 51,08,696 from full value of consideration.'
      },
      {
        step: 'Section 54 Exemption and Taxable LTCG',
        marks: 2,
        expectedKeywords: ['Investment = ₹ 40,00,000', 'CGAS = ₹ 15,00,000', 'Exemption restricted to LTCG ₹ 46,06,304', 'Taxable LTCG = NIL'],
        mandatoryCitations: ['Section 54'],
        description: 'Eligible investment totals ₹ 55,00,000, but exemption cannot exceed LTCG of ₹ 46,06,304. Taxable LTCG is NIL.'
      }
    ],
    suggestedAnswer: `COMPUTATION OF TAXABLE LONG-TERM CAPITAL GAINS (AY 2026-27)

1. Full Value of Consideration [Section 50C]:
   Actual consideration = ₹ 85,00,000
   Stamp Duty Value = ₹ 98,00,000
   110% of actual consideration = ₹ 93,50,000
   Since SDV of ₹ 98,00,000 exceeds ₹ 93,50,000, full value of consideration = ₹ 98,00,000.

2. Transfer Expenses [Section 48]:
   Brokerage = 1% of ₹ 85,00,000 = ₹ 85,000
   Net consideration after transfer expenses = ₹ 97,15,000

3. Indexed Cost of Acquisition [Section 48]:
   Cost of acquisition = ₹ 25,00,000
   Indexed cost = ₹ 25,00,000 × 376 / 184 = ₹ 51,08,696
   LTCG before Section 54 = ₹ 97,15,000 - ₹ 51,08,696 = ₹ 46,06,304

4. Exemption under Section 54:
   New residential house purchased = ₹ 40,00,000
   Amount deposited in CGAS = ₹ 15,00,000
   Total eligible investment = ₹ 55,00,000
   Exemption is restricted to the amount of LTCG: ₹ 46,06,304.

5. Taxable Long-Term Capital Gain:
   ₹ 46,06,304 - ₹ 46,06,304 = NIL.`
  },

  // Paper 6: FM - Capital Budgeting (High Importance)
  {
    id: 'desc_p6_capbudg_01',
    subjectId: 'p6_fm_sm',
    chapterId: 'fm_cap_budgeting',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'ICAI Nov 2022 Exam (Q1 - 10 Marks)',
    sourceYear: 'Nov 2022',
    marks: 10,
    difficulty: 'Examiner Favorite',
    icaiReference: 'Capital Budgeting - NPV & Profitability Index',
    questionText: `Apex Engineering Ltd. is considering the acquisition of a CNC Machine. The machine costs ₹ 25,00,000 with installation charges of ₹ 1,00,000. Working capital required at the beginning is ₹ 4,00,000, which will be released at the end of Year 5. The useful life of the machine is 5 years with a salvage value of ₹ 2,00,000.

The expected Annual Earnings Before Depreciation and Tax (EBDT) are:
- Year 1: ₹ 8,00,000
- Year 2: ₹ 9,50,000
- Year 3: ₹ 11,00,000
- Year 4: ₹ 10,00,000
- Year 5: ₹ 8,50,000

The company provides straight-line depreciation. The corporate income tax rate is 25%. The cost of capital is 12%.
Discount factors @ 12%:
Year 1: 0.893 | Year 2: 0.797 | Year 3: 0.712 | Year 4: 0.636 | Year 5: 0.567

Required:
(i) Compute the Initial Cash Outflow.
(ii) Compute the Annual Cash Flow After Tax (CFAT) for Years 1 to 5.
(iii) Compute the Net Present Value (NPV) and Profitability Index (PI).
(iv) Advise the management whether the project should be accepted.`,
    rubrics: [
      {
        step: 'Initial Cash Outflow Calculation',
        marks: 2,
        expectedKeywords: ['Initial Outflow', 'Cost 25,00,000', 'Installation 1,00,000', 'Working Capital 4,00,000', 'Total: ₹ 30,00,000'],
        description: 'Total Initial Outlay = Machine (25L) + Installation (1L) + Initial Working Capital (4L) = ₹ 30,00,000.'
      },
      {
        step: 'Calculation of Annual Depreciation & CFAT',
        marks: 4,
        expectedKeywords: ['Depreciation = (26,00,000 - 2,00,000)/5 = ₹ 4,80,000', 'Tax 25%', 'CFAT = (EBDT - Dep)*(1 - t) + Dep', 'Terminal cash flow in Year 5: Salvage 2L + WC Release 4L = 6L'],
        description: 'Calculate straight line depreciation = ₹ 4,80,000 p.a. Compute annual CFAT for each year.'
      },
      {
        step: 'NPV, PI and Recommendation',
        marks: 4,
        expectedKeywords: ['Present Value of Inflows', 'NPV > 0', 'Profitability Index > 1', 'Accept the project'],
        description: 'Discount CFAT at 12%. Calculate NPV = PV of Inflows - Initial Outflow. Calculate PI. Recommend acceptance.'
      }
    ],
    suggestedAnswer: `WORKING NOTES:
1. Initial Cash Outflow (at t = 0):
   Cost of CNC Machine = ₹ 25,00,000
   Installation Charges = ₹ 1,00,000
   Total Capitalized Asset Cost = ₹ 26,00,000
   Working Capital Required = ₹ 4,00,000
   Total Initial Outlay (t=0) = ₹ 30,00,000

2. Annual Depreciation (SLM):
   Asset Cost = ₹ 26,00,000
   Less: Salvage Value = ₹ 2,00,000
   Depreciable Amount = ₹ 24,00,000
   Useful Life = 5 Years
   Annual Depreciation = ₹ 24,00,000 / 5 = ₹ 4,80,000 p.a.

3. Annual Operating Cash Flow After Tax (CFAT):
   CFAT = (EBDT - Depreciation) × (1 - Tax Rate) + Depreciation

   - Year 1: (₹ 8,00,000 - 4,80,000) × 0.75 + 4,80,000 = ₹ 2,40,000 + 4,80,000 = ₹ 7,20,000
   - Year 2: (₹ 9,50,000 - 4,80,000) × 0.75 + 4,80,000 = ₹ 3,52,500 + 4,80,000 = ₹ 8,32,500
   - Year 3: (₹ 11,00,000 - 4,80,000) × 0.75 + 4,80,000 = ₹ 4,65,000 + 4,80,000 = ₹ 9,45,000
   - Year 4: (₹ 10,00,000 - 4,80,000) × 0.75 + 4,80,000 = ₹ 3,90,000 + 4,80,000 = ₹ 8,70,000
   - Year 5 Operating CFAT: (₹ 8,50,000 - 4,80,000) × 0.75 + 4,80,000 = ₹ 7,57,500

4. Terminal Year Cash Flow (at t = 5):
   Operating CFAT = ₹ 7,57,500
   Add: Salvage Value realized = ₹ 2,00,000
   Add: Recovery of Working Capital = ₹ 4,00,000
   Total Year 5 Cash Inflow = ₹ 13,57,500

5. PRESENT VALUE CALCULATION (@ 12%):
   - Year 1: ₹ 7,20,000 × 0.893 = ₹ 6,42,960
   - Year 2: ₹ 8,32,500 × 0.797 = ₹ 6,63,503
   - Year 3: ₹ 9,45,000 × 0.712 = ₹ 6,72,840
   - Year 4: ₹ 8,70,000 × 0.636 = ₹ 5,53,320
   - Year 5: ₹ 13,57,500 × 0.567 = ₹ 7,69,703
   Total Present Value of Cash Inflows = ₹ 33,02,326

6. NET PRESENT VALUE (NPV):
   NPV = Total PV of Inflows - Initial Outflow
   NPV = ₹ 33,02,326 - ₹ 30,00,000 = + ₹ 3,02,326

7. PROFITABILITY INDEX (PI):
   PI = PV of Inflows / Initial Outflow = ₹ 33,02,326 / ₹ 30,00,000 = 1.10

CONCLUSION & RECOMMENDATION:
Since the Net Present Value is positive (+ ₹ 3,02,326) and the Profitability Index exceeds 1 (PI = 1.10), the acquisition of the CNC Machine is financially viable and should be accepted by Apex Engineering Ltd.`
  },

  // Paper 2: Law - General Clauses Act (Low Importance - Never repeats once answered)
  {
    id: 'desc_p2_gca_01',
    subjectId: 'p2_law',
    chapterId: 'general_clauses',
    type: 'descriptive',
    importance: 'LOW',
    source: 'ICAI May 2022 Exam (Q5b - 4 Marks)',
    sourceYear: 'May 2022',
    marks: 4,
    difficulty: 'Standard ICAI',
    icaiReference: 'Section 10 of General Clauses Act, 1897',
    questionText: `State the provisions of Section 10 of the General Clauses Act, 1897 regarding "Computation of Time". A legal appeal was required to be filed in court on 15th August (a national public holiday). The appellant filed the appeal on 16th August when the court reopened. Examine whether the filing is within limitation.`,
    rubrics: [
      {
        step: 'Statement of Section 10 General Clauses Act',
        marks: 2,
        expectedKeywords: ['Section 10', 'Computation of Time', 'court or office closed on last day', 'done on the next day'],
        mandatoryCitations: ['Section 10'],
        description: 'Quote Section 10: Where any act is directed to be done on a day the court/office is closed, it shall be considered done if done on the next day.'
      },
      {
        step: 'Application and Validity',
        marks: 2,
        expectedKeywords: ['15th August is closed holiday', '16th August reopening', 'validly filed within limitation'],
        description: 'Apply to facts: Since 15th August is a national holiday, filing on 16th August is fully valid within limitation.'
      }
    ],
    suggestedAnswer: `1. Provision of Section 10 of General Clauses Act, 1897:
Under Section 10 of the General Clauses Act, 1897, where by any Central Act or Regulation, any act or proceeding is directed or allowed to be done or taken in any court or office on a certain day or within a prescribed period, then, if the court or office is closed on that day or the last day of the prescribed period, the act or proceeding shall be considered as done or taken in due time if it is done or taken on the next day on which the court or office is open.

2. Application to Given Case:
- The last date for filing the legal appeal fell on 15th August, which is a declared national public holiday (Independence Day), on which courts are closed.
- The appellant filed the appeal on the immediately following working day, 16th August, upon the reopening of the court.

3. Conclusion:
Applying the statutory rule under Section 10, the appeal filed on 16th August is legally valid, effective, and considered filed well within the period of limitation.`
  },

  // Original January 2027 practice questions for syllabus chapters previously without mapped questions.
  {
    id: 'desc_jan27_p1_cfs_01',
    subjectId: 'p1_adv_acc',
    chapterId: 'cfs',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 8,
    difficulty: 'Standard ICAI',
    icaiReference: 'AS 21 - Consolidated Financial Statements',
    questionText: 'P Ltd acquired 80% of the equity shares of S Ltd on 1 April 2025 for ₹ 14,00,000. On that date, S Ltd had equity share capital of ₹ 10,00,000 and reserves of ₹ 2,00,000. On 31 March 2026, S Ltd had reserves of ₹ 5,00,000. Assume there are no fair value adjustments, inter-company balances or unrealised profits. Compute (i) goodwill on consolidation and (ii) minority interest at 31 March 2026.',
    rubrics: [
      {
        step: 'Net assets at acquisition and goodwill',
        marks: 4,
        expectedKeywords: ['Net assets at acquisition ₹ 12,00,000', 'Parent share 80% = ₹ 9,60,000', 'Goodwill = ₹ 4,40,000'],
        mandatoryCitations: ['AS 21'],
        description: 'Compute net assets at acquisition, parent share, and goodwill arising on consolidation.'
      },
      {
        step: 'Minority interest at reporting date',
        marks: 4,
        expectedKeywords: ['Net assets at reporting date ₹ 15,00,000', 'Minority interest 20%', 'Minority interest = ₹ 3,00,000'],
        mandatoryCitations: ['AS 21'],
        description: 'Apply the minority shareholders percentage to the subsidiary net assets at the reporting date.'
      }
    ],
    suggestedAnswer: '1. Net assets of S Ltd on acquisition (1 April 2025):\nEquity share capital ₹ 10,00,000 + reserves ₹ 2,00,000 = ₹ 12,00,000.\nParent share = 80% × ₹ 12,00,000 = ₹ 9,60,000.\nGoodwill on consolidation = Cost of investment ₹ 14,00,000 - parent share of net assets ₹ 9,60,000 = ₹ 4,40,000.\n\n2. Net assets of S Ltd on reporting date (31 March 2026):\nEquity share capital ₹ 10,00,000 + closing reserves ₹ 5,00,000 = ₹ 15,00,000.\nMinority interest = 20% × ₹ 15,00,000 = ₹ 3,00,000.'
  },
  {
    id: 'desc_jan27_p2_charges_01',
    subjectId: 'p2_law',
    chapterId: 'charges',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 6,
    difficulty: 'Standard ICAI',
    icaiReference: 'Sections 77 and 78, Companies Act, 2013',
    questionText: 'A Ltd creates a charge over its plant and machinery in favour of a bank to secure a term loan. The company does not register the charge with the Registrar of Companies. Subsequently, A Ltd enters liquidation. Explain the company\'s statutory duty to register the charge and the effect of non-registration on the rights of the secured creditor, liquidator and other creditors.',
    rubrics: [
      {
        step: 'Company\'s duty and time limit',
        marks: 2,
        expectedKeywords: ['Section 77', 'within 30 days of creation', 'particulars and instrument of charge'],
        mandatoryCitations: ['Section 77'],
        description: 'State the company\'s obligation to register the charge and file the prescribed particulars and instrument within the statutory period.'
      },
      {
        step: 'Effect of non-registration',
        marks: 3,
        expectedKeywords: ['not taken into account by liquidator', 'not taken into account by any other creditor', 'underlying debt remains payable'],
        mandatoryCitations: ['Section 77(3)'],
        description: 'Explain that an unregistered charge is not recognised against the liquidator or other creditors, while the underlying debt obligation is not extinguished.'
      },
      {
        step: 'Charge-holder remedy',
        marks: 1,
        expectedKeywords: ['Section 78', 'charge-holder may apply for registration'],
        mandatoryCitations: ['Section 78'],
        description: 'Mention the charge-holder\'s statutory ability to apply for registration if the company fails to do so, subject to the Act.'
      }
    ],
    suggestedAnswer: '1. Duty to register [Section 77]: A company creating a charge on its property or assets, or any of its undertakings, must register the prescribed particulars of the charge together with the instrument creating or evidencing it with the Registrar of Companies within 30 days of its creation, subject to the statutory provisions permitting delayed registration.\n\n2. Consequence of non-registration [Section 77(3)]: A charge which is not registered shall not be taken into account by the liquidator or any other creditor. Therefore, the bank cannot rely on the unregistered charge to claim secured-creditor priority against the liquidator and other creditors. However, non-registration does not affect the contract or obligation to repay the money secured by the charge; the debt remains payable.\n\n3. Application by charge-holder [Section 78]: If the company fails to register the charge within the prescribed period, the person in whose favour the charge is created may apply to the Registrar for registration, subject to the Act and prescribed procedure.'
  },
  {
    id: 'desc_jan27_p3_gst_exempt_01',
    subjectId: 'p3_tax',
    chapterId: 'gst_exemptions',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 6,
    difficulty: 'Standard ICAI',
    icaiReference: 'Entry 74, Notification No. 12/2017-Central Tax (Rate), as amended',
    questionText: 'A clinical establishment provides diagnosis, treatment and care to in-patients through qualified medical professionals and paramedics. Explain the general GST exemption available to these healthcare services. Also state the important room-rent exception applicable to rooms other than Intensive Care Unit (ICU), Critical Care Unit (CCU), Intensive Cardiac Care Unit (ICCU) or Neonatal Intensive Care Unit (NICU).',
    rubrics: [
      {
        step: 'General healthcare exemption',
        marks: 3,
        expectedKeywords: ['healthcare services', 'clinical establishment', 'authorised medical practitioner', 'paramedics', 'Entry 74'],
        mandatoryCitations: ['Notification No. 12/2017-Central Tax (Rate)'],
        description: 'Identify the exemption for qualifying healthcare services supplied by a clinical establishment, authorised medical practitioner or paramedics.'
      },
      {
        step: 'Room-rent exception',
        marks: 3,
        expectedKeywords: ['room charges exceeding ₹ 5,000 per day per patient', 'other than ICU/CCU/ICCU/NICU', 'taxable at applicable rate'],
        mandatoryCitations: ['Notification No. 12/2017-Central Tax (Rate), Entry 74'],
        description: 'Explain the exclusion for specified non-ICU room accommodation charges exceeding the prescribed daily threshold.'
      }
    ],
    suggestedAnswer: 'Qualifying healthcare services provided by a clinical establishment, an authorised medical practitioner or paramedics are generally exempt under Entry 74 of Notification No. 12/2017-Central Tax (Rate), as amended. Healthcare services include diagnosis, treatment or care for illness, injury, deformity, abnormality or pregnancy in a recognised system of medicine.\n\nImportant exception: the exemption does not cover services by way of providing room accommodation (other than ICU, CCU, ICCU or NICU) where the room charges exceed ₹ 5,000 per day per patient. Such room accommodation is taxable at the applicable GST rate. The facts of each supply and the current wording of the notification must be checked before determining the final tax treatment.'
  },
  {
    id: 'desc_jan27_p4_costsheet_01',
    subjectId: 'p4_costing',
    chapterId: 'cost_sheet',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 8,
    difficulty: 'Standard ICAI',
    icaiReference: 'Cost Accounting - Cost Sheet',
    questionText: 'The following information relates to the production of a company for a period: Direct materials ₹ 2,40,000; direct wages ₹ 1,20,000; direct expenses ₹ 40,000; factory overheads ₹ 60,000; opening work-in-progress ₹ 20,000; closing work-in-progress ₹ 10,000; office and administration overheads relating to production ₹ 30,000; and selling and distribution overheads ₹ 20,000. There is no opening or closing finished-goods inventory. Prepare a cost sheet showing prime cost, works cost, cost of production and cost of sales.',
    rubrics: [
      {
        step: 'Prime cost',
        marks: 2,
        expectedKeywords: ['Direct materials ₹ 2,40,000', 'Direct wages ₹ 1,20,000', 'Direct expenses ₹ 40,000', 'Prime Cost ₹ 4,00,000'],
        description: 'Add direct materials, direct wages and direct expenses.'
      },
      {
        step: 'Works cost',
        marks: 2,
        expectedKeywords: ['Factory overheads ₹ 60,000', 'Opening WIP ₹ 20,000', 'Closing WIP ₹ 10,000', 'Works Cost ₹ 4,70,000'],
        description: 'Add factory overheads and opening WIP, then deduct closing WIP.'
      },
      {
        step: 'Cost of production and cost of sales',
        marks: 4,
        expectedKeywords: ['Administration overheads ₹ 30,000', 'Cost of Production ₹ 5,00,000', 'Selling and distribution overheads ₹ 20,000', 'Cost of Sales ₹ 5,20,000'],
        description: 'Add production administration overheads to works cost and selling/distribution overheads to cost of production.'
      }
    ],
    suggestedAnswer: 'COST SHEET\n\nPrime Cost:\nDirect materials ₹ 2,40,000\nDirect wages ₹ 1,20,000\nDirect expenses ₹ 40,000\nPrime Cost = ₹ 4,00,000\n\nWorks Cost:\nPrime cost ₹ 4,00,000\nAdd: Factory overheads ₹ 60,000\nAdd: Opening work-in-progress ₹ 20,000\nLess: Closing work-in-progress (₹ 10,000)\nWorks Cost = ₹ 4,70,000\n\nCost of Production:\nWorks cost ₹ 4,70,000\nAdd: Office and administration overheads relating to production ₹ 30,000\nCost of Production = ₹ 5,00,000\n\nCost of Sales:\nCost of production ₹ 5,00,000\nAdd: Selling and distribution overheads ₹ 20,000\nCost of Sales = ₹ 5,20,000. There is no finished-goods stock adjustment.'
  },
  {
    id: 'desc_jan27_p4_budget_01',
    subjectId: 'p4_costing',
    chapterId: 'budgetary_control',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 6,
    difficulty: 'Standard ICAI',
    icaiReference: 'Budgetary Control - Flexible Budget',
    questionText: 'A company prepares a flexible budget. Fixed costs are ₹ 1,20,000 per period. Variable cost is ₹ 50 per unit. Semi-variable cost is ₹ 30,000 at 2,000 units, comprising a fixed component of ₹ 10,000 and a variable component of ₹ 10 per unit. Prepare the flexible budget for 1,600 units.',
    rubrics: [
      {
        step: 'Separate fixed and variable elements',
        marks: 2,
        expectedKeywords: ['Fixed costs ₹ 1,20,000', 'Semi-variable fixed component ₹ 10,000', 'Variable cost ₹ 50 per unit', 'Semi-variable variable cost ₹ 10 per unit'],
        description: 'Separate the fixed and variable elements of the semi-variable cost.'
      },
      {
        step: 'Flexible budget at 1,600 units',
        marks: 4,
        expectedKeywords: ['Variable cost ₹ 80,000', 'Semi-variable variable element ₹ 16,000', 'Total flexible budget ₹ 2,26,000'],
        description: 'Apply variable rates to 1,600 units and add fixed costs.'
      }
    ],
    suggestedAnswer: 'FLEXIBLE BUDGET FOR 1,600 UNITS\nFixed costs ₹ 1,20,000\nVariable cost: 1,600 units × ₹ 50 = ₹ 80,000\nSemi-variable fixed component ₹ 10,000\nSemi-variable variable component: 1,600 units × ₹ 10 = ₹ 16,000\nTotal flexible budget = ₹ 1,20,000 + ₹ 80,000 + ₹ 10,000 + ₹ 16,000 = ₹ 2,26,000.'
  },
  {
    id: 'desc_jan27_p5_audit_fs_01',
    subjectId: 'p5_audit',
    chapterId: 'audit_fs_items',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 8,
    difficulty: 'Standard ICAI',
    icaiReference: 'SA 500, SA 501 and SA 540 - Audit Evidence and Inventory Valuation',
    questionText: 'Inventory is a material item in the financial statements of Delta Ltd. At year-end, the entity reports finished goods at cost even though certain items are slow-moving and may be obsolete. Explain the principal audit procedures the auditor should perform to obtain evidence regarding (i) existence and condition of inventory and (ii) valuation of inventory, including net realisable value.',
    rubrics: [
      {
        step: 'Existence and condition',
        marks: 3,
        expectedKeywords: ['attend physical inventory count', 'observe management procedures', 'test counts', 'inspect condition'],
        mandatoryCitations: ['SA 501'],
        description: 'Explain attendance at physical count, observation, test counts and inspection for damage or obsolescence.'
      },
      {
        step: 'Valuation and cost',
        marks: 3,
        expectedKeywords: ['test costing records', 'purchase invoices', 'cost formula', 'lower of cost and NRV'],
        mandatoryCitations: ['SA 500'],
        description: 'Test cost build-up, supporting invoices, cost formula and appropriate allocation of overheads.'
      },
      {
        step: 'Net realisable value and presentation',
        marks: 2,
        expectedKeywords: ['selling price after reporting date', 'costs to complete and sell', 'write-down for obsolete inventory'],
        mandatoryCitations: ['AS 2'],
        description: 'Assess subsequent selling prices and costs to complete/sell, and evaluate write-downs where NRV is below cost.'
      }
    ],
    suggestedAnswer: '1. Existence and condition: The auditor should attend the physical inventory count where inventory is material, observe management\'s count instructions and procedures, inspect inventory, perform independent test counts and trace test counts to the final inventory records. Damaged, slow-moving and obsolete items should be specifically identified.\n\n2. Valuation and cost: The auditor should test selected inventory costs to supplier invoices and cost records, verify the cost formula is consistently applied, and assess whether production overheads are allocated appropriately.\n\n3. Net realisable value: For slow-moving or obsolete items, inspect post-year-end sales invoices, current selling prices, costs to complete and costs necessary to make the sale. Under AS 2, inventory is measured at the lower of cost and net realisable value. Where NRV is below cost, verify that an appropriate write-down has been recorded and disclosed.'
  },
  {
    id: 'desc_jan27_p6_sm_intro_01',
    subjectId: 'p6_fm_sm',
    chapterId: 'sm_intro',
    type: 'descriptive',
    importance: 'HIGH',
    source: 'Original January 2027 Practice Question (not an official ICAI question)',
    marks: 6,
    difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Management - Introduction and Levels of Strategy',
    questionText: 'Define strategic management and explain the three principal levels of strategy in an organisation: corporate-level strategy, business-level strategy and functional-level strategy. Use a brief example to show how the three levels should align.',
    rubrics: [
      {
        step: 'Meaning of strategic management',
        marks: 2,
        expectedKeywords: ['long-term direction', 'formulation', 'implementation', 'evaluation'],
        description: 'Explain strategic management as the process of setting long-term direction and formulating, implementing and evaluating strategies.'
      },
      {
        step: 'Three levels of strategy',
        marks: 3,
        expectedKeywords: ['corporate level', 'business level', 'functional level'],
        description: 'Distinguish organisation-wide scope, competitive approach of a business unit and department-level action plans.'
      },
      {
        step: 'Alignment example',
        marks: 1,
        expectedKeywords: ['consistent objectives', 'alignment'],
        description: 'Show how functional actions support the business strategy and corporate direction.'
      }
    ],
    suggestedAnswer: 'Strategic management is the process of determining an organisation\'s long-term direction, analysing its environment and resources, formulating strategies, implementing them and evaluating results.\n\n1. Corporate-level strategy: Determines the overall scope and direction of the organisation, including the businesses or markets in which it should operate.\n2. Business-level strategy: Determines how a particular business unit will compete in its chosen market, for example through cost leadership or differentiation.\n3. Functional-level strategy: Converts the business strategy into action plans for functions such as marketing, finance, operations and human resources.\n\nExample: If the corporate strategy is to expand into a new region, the business strategy may be differentiation through superior service, while marketing, operations and HR prepare regional campaigns, service capacity and staff training respectively. The three levels must be aligned.'
  },
  ...PAPER56_EXTRA_DESCRIPTIVES,
];
