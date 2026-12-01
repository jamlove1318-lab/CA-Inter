import { DescriptiveQuestion, McqQuestion } from '../types/question';

/**
 * Original exam-practice material for CA Intermediate January 2027.
 * These are independently written questions aligned to the applicable ICAI syllabus
 * and observed PYQ/RTP/MTP assessment patterns. They are NOT reproduced ICAI questions.
 */
export const PAPER56_EXTRA_MCQS: McqQuestion[] = [
  // PAPER 5 — AUDITING AND ETHICS
  {
    id: 'p5x_mcq_nature_01', subjectId: 'p5_audit', chapterId: 'audit_nature_sqc', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Nature, Objective and Scope of Audit',
    questionText: 'Which statement best explains why an audit provides reasonable assurance rather than absolute assurance?',
    options: [
      { id: 'a', text: 'The auditor is not required to obtain any external evidence' },
      { id: 'b', text: 'An audit is subject to inherent limitations, including sampling, judgment and the persuasive rather than conclusive nature of much audit evidence' },
      { id: 'c', text: 'The auditor guarantees that no fraud or error exists' },
      { id: 'd', text: 'Management, rather than the auditor, decides the audit opinion'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Reasonable assurance is high but not absolute. An audit is not a guarantee that every material misstatement will be detected.',
    explanation: 'An audit is subject to inherent limitations. Financial reporting involves judgment, audit evidence is often persuasive rather than conclusive, and auditors use sampling and procedures within practical constraints. Therefore, the auditor obtains reasonable assurance, not absolute assurance.'
  },
  {
    id: 'p5x_mcq_strategy_01', subjectId: 'p5_audit', chapterId: 'audit_strategy', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 300 — Planning an Audit of Financial Statements',
    questionText: 'Under SA 300, which of the following is the primary purpose of establishing an overall audit strategy?',
    options: [
      { id: 'a', text: 'To determine the detailed nature, timing and extent of every individual audit procedure without later revision' },
      { id: 'b', text: 'To set the scope, timing and direction of the audit and guide the development of the audit plan' },
      { id: 'c', text: 'To transfer responsibility for the financial statements to the auditor' },
      { id: 'd', text: 'To replace the need for supervision and review'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Overall audit strategy is the high-level direction; the audit plan contains the more detailed procedures.',
    explanation: 'SA 300 requires the auditor to establish an overall audit strategy that sets the scope, timing and direction of the audit and guides the development of the more detailed audit plan. The strategy and plan are updated when necessary.'
  },
  {
    id: 'p5x_mcq_risk_01', subjectId: 'p5_audit', chapterId: 'risk_assessment', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'SA 315 and SA 240 — Risk Assessment and Fraud',
    questionText: 'During risk assessment, the auditor identifies a significant risk of management override of controls. Which response is most appropriate?',
    options: [
      { id: 'a', text: 'Rely exclusively on management representation because management operates the controls' },
      { id: 'b', text: 'Treat the risk as eliminated if no fraud was reported in the previous year' },
      { id: 'c', text: 'Design and perform audit procedures responsive to the assessed risk, including testing journal entries and reviewing accounting estimates for bias' },
      { id: 'd', text: 'Reduce substantive procedures because management override is a control risk'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'Management override is a presumed fraud risk requiring specific audit responses; management representation alone is insufficient.',
    explanation: 'SA 240 recognises management override as a fraud risk present in all entities. The auditor designs procedures including testing journal entries and other adjustments, reviewing accounting estimates for bias, and evaluating significant unusual transactions.'
  },
  {
    id: 'p5x_mcq_evidence_01', subjectId: 'p5_audit', chapterId: 'audit_evidence', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 530 — Audit Sampling',
    questionText: 'An auditor selects every 25th sales invoice after choosing a random starting point. Which sampling method is being used?',
    options: [
      { id: 'a', text: 'Haphazard selection' },
      { id: 'b', text: 'Systematic selection' },
      { id: 'c', text: 'Block selection' },
      { id: 'd', text: 'Monetary-unit selection'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'A fixed interval after a random start is systematic selection.',
    explanation: 'Systematic selection involves dividing the number of sampling units in the population by the sample size to determine a sampling interval, with a random starting point. Selecting every 25th invoice is systematic selection.'
  },
  {
    id: 'p5x_mcq_fsitems_01', subjectId: 'p5_audit', chapterId: 'audit_fs_items', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 500 and SA 501 — Inventory held by third parties',
    questionText: 'A material quantity of the entity’s inventory is held by an independent warehouse. Which procedure is most directly relevant to obtaining evidence about its existence and condition?',
    options: [
      { id: 'a', text: 'Obtain direct confirmation from the warehouse custodian and, where appropriate, perform or arrange inspection or other suitable procedures' },
      { id: 'b', text: 'Accept the inventory listing prepared by management without corroboration' },
      { id: 'c', text: 'Inspect only the entity’s purchase budget' },
      { id: 'd', text: 'Obtain a written representation and perform no further work'
      }
    ],
    correctOptionId: 'a',
    trapNote: 'A third-party confirmation is useful, but its reliability and the need for inspection or other procedures must also be evaluated.',
    explanation: 'For inventory held by third parties, the auditor obtains evidence about existence and condition through confirmation of quantities and condition, inspection or other appropriate procedures depending on the circumstances and assessed risks.'
  },
  {
    id: 'p5x_mcq_docs_01', subjectId: 'p5_audit', chapterId: 'audit_documentation', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'SA 230 — Audit Documentation',
    questionText: 'After the assembly of the final audit file has been completed, the engagement team discovers that a document must be amended to clarify work actually performed before the report date. What should the auditor do?',
    options: [
      { id: 'a', text: 'Delete the original document and replace it without leaving a record' },
      { id: 'b', text: 'Make the change without recording who made it' },
      { id: 'c', text: 'Document the specific reasons for the amendment, when and by whom it was made and reviewed' },
      { id: 'd', text: 'Re-date the auditor’s report automatically'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'Post-assembly changes are not prohibited, but they must be traceable and must not disguise when the work was performed.',
    explanation: 'SA 230 requires the auditor, in exceptional circumstances after final file assembly, to document the specific reasons for making the amendment and when and by whom it was made and reviewed. The documentation must preserve the audit trail.'
  },
  {
    id: 'p5x_mcq_completion_01', subjectId: 'p5_audit', chapterId: 'audit_completion', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 560 — Subsequent Events',
    questionText: 'The auditor becomes aware, after the date of the auditor’s report but before the financial statements are issued, of a fact that may have caused the auditor to amend the report had it been known earlier. What is the auditor’s first course of action under SA 560?',
    options: [
      { id: 'a', text: 'Ignore the fact because the report has already been signed' },
      { id: 'b', text: 'Discuss the matter with management and, where appropriate, those charged with governance, and determine whether the financial statements need amendment' },
      { id: 'c', text: 'Immediately withdraw the report in every case' },
      { id: 'd', text: 'Issue a new audit opinion without examining the circumstances'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'The response depends on whether the financial statements require amendment and whether management takes the necessary action.',
    explanation: 'Under SA 560, when a fact becomes known after the auditor’s report date but before the financial statements are issued, the auditor discusses it with management and, where appropriate, those charged with governance, determines whether amendment is necessary and inquires how management intends to address it.'
  },
  {
    id: 'p5x_mcq_report_01', subjectId: 'p5_audit', chapterId: 'audit_report', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'SA 706 — Emphasis of Matter Paragraphs',
    questionText: 'The auditor wishes to draw users’ attention to a matter appropriately presented or disclosed in the financial statements that is fundamental to users’ understanding of those statements. Which reporting mechanism is appropriate, assuming the matter does not require a modified opinion?',
    options: [
      { id: 'a', text: 'A disclaimer of opinion' },
      { id: 'b', text: 'A qualified opinion' },
      { id: 'c', text: 'An Emphasis of Matter paragraph in accordance with SA 706' },
      { id: 'd', text: 'A Basis for Adverse Opinion paragraph'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'An Emphasis of Matter paragraph does not modify the opinion and is used only for a matter appropriately presented or disclosed.',
    explanation: 'SA 706 permits an Emphasis of Matter paragraph to draw attention to a matter appropriately presented or disclosed in the financial statements that, in the auditor’s judgment, is of such importance that it is fundamental to users’ understanding. It does not modify the audit opinion.'
  },
  {
    id: 'p5x_mcq_entity_01', subjectId: 'p5_audit', chapterId: 'company_audit', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Section 139(6), Companies Act, 2013',
    questionText: 'In a company other than a Government company, the first auditor is not appointed by the Board within 30 days of registration. Who is required to appoint the first auditor, and within what further period?',
    options: [
      { id: 'a', text: 'The Central Government within 60 days' },
      { id: 'b', text: 'The members at an extraordinary general meeting within 90 days' },
      { id: 'c', text: 'The Registrar of Companies within 30 days' },
      { id: 'd', text: 'The Audit Committee within 45 days'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Do not confuse the ordinary company rule under Section 139(6) with the separate CAG appointment process for Government companies under Section 139(7).',
    explanation: 'Under Section 139(6), the Board appoints the first auditor of a company other than a Government company within 30 days of registration. If the Board fails, it informs the members, who appoint the auditor at an extraordinary general meeting within 90 days.'
  },
  {
    id: 'p5x_mcq_bank_01', subjectId: 'p5_audit', chapterId: 'audit_banks', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Audit of Banks — Verification of Drawing Power',
    questionText: 'While auditing a cash-credit account, the auditor finds that the drawing power was computed using stock statements that are several months old. What is the most relevant audit concern?',
    options: [
      { id: 'a', text: 'The drawing power may not reflect current eligible stock and receivables, potentially overstating the available borrowing limit' },
      { id: 'b', text: 'The borrower automatically becomes a standard asset' },
      { id: 'c', text: 'The bank must classify every cash-credit account as an NPA' },
      { id: 'd', text: 'The auditor should ignore drawing power if the account has collateral'
      }
    ],
    correctOptionId: 'a',
    trapNote: 'Drawing power should be based on current eligible security information and the applicable margin, not stale stock statements.',
    explanation: 'For cash-credit and overdraft accounts, the auditor examines whether drawing power is correctly determined from current stock and book-debt statements after applying prescribed margins and exclusions. Stale statements may result in excess drawings and an incorrect assessment of the account.'
  },
  {
    id: 'p5x_mcq_ethics_01', subjectId: 'p5_audit', chapterId: 'audit_ethics', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'Code of Ethics — Independence and Financial Interests',
    questionText: 'A partner in the audit firm holds a direct financial interest in an audit client. Which fundamental independence concern arises most directly?',
    options: [
      { id: 'a', text: 'Self-interest threat' },
      { id: 'b', text: 'Advocacy threat only' },
      { id: 'c', text: 'Familiarity threat only' },
      { id: 'd', text: 'No threat arises if the partner does not work on the engagement'
      }
    ],
    correctOptionId: 'a',
    trapNote: 'A direct financial interest creates a self-interest threat; safeguards cannot make a prohibited direct interest acceptable where the Code requires divestment.',
    explanation: 'A direct financial interest in an audit client creates a self-interest threat to independence. The applicable Code of Ethics requirements must be followed; where a direct interest is prohibited, removing the individual from the engagement alone does not cure the firm-level independence breach.'
  },
  {
    id: 'p5x_mcq_ethics_02', subjectId: 'p5_audit', chapterId: 'audit_ethics', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 210 — Agreeing the Terms of Audit Engagements',
    questionText: 'Which of the following is a necessary precondition for an audit under SA 210?',
    options: [
      { id: 'a', text: 'Management accepts responsibility for preparing the financial statements in accordance with the applicable financial reporting framework' },
      { id: 'b', text: 'The auditor agrees to prepare the financial statements and approve all transactions' },
      { id: 'c', text: 'Management guarantees that no fraud will occur' },
      { id: 'd', text: 'The auditor is permitted to restrict access to selected records'
      }
    ],
    correctOptionId: 'a',
    trapNote: 'Management’s acknowledgement of its responsibilities, including access to information and persons, is central to the preconditions.',
    explanation: 'SA 210 requires the auditor to determine whether the preconditions for an audit are present. These include use of an acceptable financial reporting framework and management acknowledging responsibility for preparation of the financial statements, internal control and providing the auditor access to relevant information and persons.'
  },

  // PAPER 6 — FINANCIAL MANAGEMENT AND STRATEGIC MANAGEMENT
  {
    id: 'p6x_mcq_scope_01', subjectId: 'p6_fm_sm', chapterId: 'fm_scope', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Financial Management — Objectives and Wealth Maximisation',
    questionText: 'Which objective is generally considered superior for financial management because it considers the timing, risk and magnitude of returns?',
    options: [
      { id: 'a', text: 'Maximisation of current-year accounting profit only' },
      { id: 'b', text: 'Maximisation of shareholders’ wealth' },
      { id: 'c', text: 'Maximisation of sales volume regardless of cost' },
      { id: 'd', text: 'Minimisation of taxes without regard to business risk'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Profit maximisation alone may ignore timing and risk; wealth maximisation is forward-looking.',
    explanation: 'Shareholders’ wealth maximisation focuses on the market value of shares and takes account of the timing, risk and magnitude of expected returns. Profit maximisation by itself may ignore these factors.'
  },
  {
    id: 'p6x_mcq_financing_01', subjectId: 'p6_fm_sm', chapterId: 'fm_financing', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Types of Financing — Commercial Paper',
    questionText: 'Which instrument is generally an unsecured money-market instrument issued by a highly rated company to meet short-term funding requirements?',
    options: [
      { id: 'a', text: 'Equity share' },
      { id: 'b', text: 'Commercial paper' },
      { id: 'c', text: 'Perpetual debenture' },
      { id: 'd', text: 'Preference share'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Commercial paper is a short-term unsecured instrument; it is not long-term ownership capital.',
    explanation: 'Commercial paper is an unsecured short-term money-market instrument issued by eligible, creditworthy companies to meet short-term funding needs, subject to applicable regulatory conditions.'
  },
  {
    id: 'p6x_mcq_ratios_01', subjectId: 'p6_fm_sm', chapterId: 'fm_ratios', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Ratio Analysis — Quick Ratio',
    questionText: 'Current assets are ₹ 8,00,000, including inventory of ₹ 1,50,000 and prepaid expenses of ₹ 50,000. Current liabilities are ₹ 5,00,000. What is the quick ratio?',
    options: [
      { id: 'a', text: '1.60 : 1' },
      { id: 'b', text: '1.30 : 1' },
      { id: 'c', text: '1.20 : 1' },
      { id: 'd', text: '1.50 : 1'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'Quick assets exclude both inventory and prepaid expenses.',
    explanation: 'Quick assets = ₹ 8,00,000 − ₹ 1,50,000 − ₹ 50,000 = ₹ 6,00,000. Quick ratio = ₹ 6,00,000 / ₹ 5,00,000 = 1.20 : 1.'
  },
  {
    id: 'p6x_mcq_costcapital_01', subjectId: 'p6_fm_sm', chapterId: 'fm_cost_capital', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Cost of Capital — After-tax Cost of Debt',
    questionText: 'A company has issued 12% debentures at par. Its applicable corporate tax rate is 30%. Ignoring issue costs, what is the after-tax cost of debt?',
    options: [
      { id: 'a', text: '12.0%' },
      { id: 'b', text: '8.4%' },
      { id: 'c', text: '3.6%' },
      { id: 'd', text: '9.6%'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Interest is tax-deductible, so the after-tax cost is Kd × (1 − tax rate).',
    explanation: 'After-tax cost of debt = 12% × (1 − 0.30) = 12% × 0.70 = 8.4%.'
  },
  {
    id: 'p6x_mcq_capstruct_02', subjectId: 'p6_fm_sm', chapterId: 'fm_capital_struct', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'Capital Structure — EBIT-EPS Indifference Point',
    questionText: 'Plan A has 1,00,000 equity shares and no debt. Plan B has 80,000 equity shares and debt carrying annual interest of ₹ 40,000. Ignore tax and preference dividend. At what EBIT will EPS be equal under both plans?',
    options: [
      { id: 'a', text: '₹ 1,00,000' },
      { id: 'b', text: '₹ 1,50,000' },
      { id: 'c', text: '₹ 2,00,000' },
      { id: 'd', text: '₹ 2,50,000'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'Set EBIT / 1,00,000 equal to (EBIT − 40,000) / 80,000.',
    explanation: 'At indifference: EBIT/1,00,000 = (EBIT − 40,000)/80,000. Multiplying through gives 0.8 EBIT = EBIT − 40,000; therefore 0.2 EBIT = 40,000 and EBIT = ₹ 2,00,000.'
  },
  {
    id: 'p6x_mcq_leverage_01', subjectId: 'p6_fm_sm', chapterId: 'fm_leverages', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Leverages — Degree of Operating Leverage',
    questionText: 'A company earns contribution of ₹ 12 lakh and EBIT of ₹ 8 lakh. What is its degree of operating leverage?',
    options: [
      { id: 'a', text: '0.67' },
      { id: 'b', text: '1.25' },
      { id: 'c', text: '1.50' },
      { id: 'd', text: '2.00'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'DOL = Contribution / EBIT, not EBIT / Contribution.',
    explanation: 'Degree of operating leverage = Contribution / EBIT = ₹ 12 lakh / ₹ 8 lakh = 1.50.'
  },
  {
    id: 'p6x_mcq_investment_01', subjectId: 'p6_fm_sm', chapterId: 'fm_cap_budgeting', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Investment Decisions — Net Present Value',
    questionText: 'A project requires an initial investment of ₹ 5,00,000. The present value of its expected future cash inflows, discounted at the required rate of return, is ₹ 5,60,000. What is the NPV and decision under the NPV method?',
    options: [
      { id: 'a', text: 'Negative NPV of ₹ 60,000; reject' },
      { id: 'b', text: 'Zero NPV; indifferent' },
      { id: 'c', text: 'Positive NPV of ₹ 60,000; accept' },
      { id: 'd', text: 'Positive NPV of ₹ 5,60,000; accept'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'NPV = PV of inflows − initial outflow.',
    explanation: 'NPV = ₹ 5,60,000 − ₹ 5,00,000 = +₹ 60,000. A positive NPV indicates that the project is expected to earn more than the required return, so it should be accepted, subject to other relevant considerations.'
  },
  {
    id: 'p6x_mcq_dividend_01', subjectId: 'p6_fm_sm', chapterId: 'fm_dividend', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'Dividend Decisions — Walter Model',
    questionText: 'Under Walter’s model, if the firm’s internal rate of return (r) is greater than its cost of equity (Ke), which dividend policy is theoretically optimal, assuming the model’s conditions hold?',
    options: [
      { id: 'a', text: '100% payout, because retained earnings are costly' },
      { id: 'b', text: 'Zero payout, because earnings should be retained for investment at a return greater than Ke' },
      { id: 'c', text: 'A payout ratio of exactly 50% in every case' },
      { id: 'd', text: 'Dividend policy has no effect on share value under Walter’s model'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'When r > Ke, retention creates value in Walter’s model; when r < Ke, payout is preferred.',
    explanation: 'Walter’s model states that when the firm’s internal rate of return exceeds the cost of equity, retaining earnings for reinvestment maximises share value. The theoretical optimum is a zero payout ratio, subject to the model’s assumptions.'
  },
  {
    id: 'p6x_mcq_wc_01', subjectId: 'p6_fm_sm', chapterId: 'fm_working_capital', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Working Capital — Net Operating Cycle',
    questionText: 'A manufacturer has raw material holding period of 30 days, WIP period of 10 days, finished goods holding period of 20 days, debtors collection period of 40 days and creditors payment period of 25 days. What is the net operating cycle?',
    options: [
      { id: 'a', text: '75 days' },
      { id: 'b', text: '100 days' },
      { id: 'c', text: '125 days' },
      { id: 'd', text: '55 days'
      }
    ],
    correctOptionId: 'a',
    trapNote: 'Add all operating periods and deduct the creditors payment period once.',
    explanation: 'Gross operating cycle = 30 + 10 + 20 + 40 = 100 days. Net operating cycle = 100 − 25 = 75 days.'
  },
  {
    id: 'p6x_mcq_sm_intro_01', subjectId: 'p6_fm_sm', chapterId: 'sm_intro', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Management — Strategic Intent',
    questionText: 'Which statement best describes a strategic vision?',
    options: [
      { id: 'a', text: 'A detailed list of daily operational procedures' },
      { id: 'b', text: 'A statement of the organisation’s desired future position and what it aspires to become' },
      { id: 'c', text: 'A record of last year’s financial transactions' },
      { id: 'd', text: 'A list of statutory filings due in the current month'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Vision is future-oriented aspiration; mission explains the organisation’s present purpose and business.',
    explanation: 'A strategic vision describes the organisation’s desired future state and provides a long-term direction for strategy. It differs from a mission statement, which explains the organisation’s basic purpose and present business.'
  },
  {
    id: 'p6x_mcq_sm_external_01', subjectId: 'p6_fm_sm', chapterId: 'sm_analysis', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'Strategic Analysis — Porter’s Five Forces',
    questionText: 'A manufacturer depends on one specialised supplier. Switching suppliers would require major redesign and certification costs. Which competitive force is most directly strengthened?',
    options: [
      { id: 'a', text: 'Threat of new entrants' },
      { id: 'b', text: 'Bargaining power of suppliers' },
      { id: 'c', text: 'Threat of substitutes' },
      { id: 'd', text: 'Bargaining power of buyers'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'High switching costs and supplier concentration strengthen supplier bargaining power.',
    explanation: 'Supplier concentration and high switching costs increase the bargaining power of suppliers because the buyer has fewer practical alternatives and faces significant costs in changing suppliers.'
  },
  {
    id: 'p6x_mcq_sm_internal_01', subjectId: 'p6_fm_sm', chapterId: 'sm_internal', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Analysis — Core Competence',
    questionText: 'Which characteristic is most important for a resource or capability to qualify as a core competence?',
    options: [
      { id: 'a', text: 'It is easy for competitors to imitate and provides no customer benefit' },
      { id: 'b', text: 'It is a temporary advantage arising only from a one-time discount' },
      { id: 'c', text: 'It provides significant customer value, differentiates the organisation and is difficult for competitors to imitate' },
      { id: 'd', text: 'It is unrelated to the organisation’s products or markets'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'Core competence is not merely a strength; it must contribute to customer value and competitive differentiation and be hard to imitate.',
    explanation: 'A core competence is a distinctive collective learning or capability that contributes significantly to customer value, supports entry into multiple markets and is difficult for competitors to imitate.'
  },
  {
    id: 'p6x_mcq_sm_choices_01', subjectId: 'p6_fm_sm', chapterId: 'sm_choices', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'Strategic Choices — Ansoff Matrix',
    questionText: 'A company launches a completely new product for a customer segment in which it has never operated. Which Ansoff growth strategy does this represent?',
    options: [
      { id: 'a', text: 'Market penetration' },
      { id: 'b', text: 'Market development' },
      { id: 'c', text: 'Product development' },
      { id: 'd', text: 'Diversification'
      }
    ],
    correctOptionId: 'd',
    trapNote: 'New product + new market = diversification.',
    explanation: 'Under the Ansoff Matrix, diversification involves introducing new products into new markets. It generally carries greater risk than market penetration, market development or product development.'
  },
  {
    id: 'p6x_mcq_sm_exec_01', subjectId: 'p6_fm_sm', chapterId: 'sm_exec', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Strategy Implementation — Balanced Scorecard',
    questionText: 'Which of the following is NOT one of the four traditional perspectives of the Balanced Scorecard?',
    options: [
      { id: 'a', text: 'Financial' },
      { id: 'b', text: 'Customer' },
      { id: 'c', text: 'Internal business processes' },
      { id: 'd', text: 'Statutory audit compliance'
      }
    ],
    correctOptionId: 'd',
    trapNote: 'The four perspectives are financial, customer, internal business processes, and learning and growth.',
    explanation: 'The traditional Balanced Scorecard contains financial, customer, internal business process, and learning and growth perspectives. Statutory audit compliance is not a separate traditional perspective, although compliance measures may be included within relevant objectives.'
  },
  {
    id: 'p5x_mcq_materiality_01', subjectId: 'p5_audit', chapterId: 'audit_strategy', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 320 — Materiality in Planning and Performing an Audit',
    questionText: 'An auditor sets performance materiality at an amount lower than overall materiality. What is the principal purpose of doing so?',
    options: [
      { id: 'a', text: 'To eliminate all audit risk' },
      { id: 'b', text: 'To reduce to an appropriately low level the probability that aggregate uncorrected and undetected misstatements exceed materiality' },
      { id: 'c', text: 'To permit the auditor to ignore individually material misstatements' },
      { id: 'd', text: 'To replace the need to accumulate identified misstatements'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Performance materiality is set below overall materiality to address aggregation risk.',
    explanation: 'Performance materiality is the amount or amounts set below materiality for the financial statements as a whole to reduce to an appropriately low level the probability that aggregate uncorrected and undetected misstatements exceed materiality.'
  },
  {
    id: 'p5x_mcq_evidence_02', subjectId: 'p5_audit', chapterId: 'audit_evidence', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 500 — Reliability of Audit Evidence',
    questionText: 'Which item of evidence would ordinarily be considered more reliable, assuming the auditor has no reason to doubt its authenticity?',
    options: [
      { id: 'a', text: 'An internally generated report with no relevant controls tested' },
      { id: 'b', text: 'An oral explanation from the sales manager' },
      { id: 'c', text: 'A direct confirmation received by the auditor from an independent third party' },
      { id: 'd', text: 'A spreadsheet prepared by management without supporting records'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'External evidence obtained directly by the auditor is generally more reliable than internally generated or oral evidence.',
    explanation: 'SA 500 notes that evidence from independent external sources, obtained directly by the auditor, is generally more reliable than internally generated evidence or oral explanations. Reliability still depends on the circumstances and authenticity.'
  },
  {
    id: 'p5x_mcq_sampling_01', subjectId: 'p5_audit', chapterId: 'audit_evidence', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'SA 530 — Audit Sampling and Sampling Risk',
    questionText: 'Which statement best describes sampling risk?',
    options: [
      { id: 'a', text: 'The risk that the auditor selects a sample using an incorrect spreadsheet formula' },
      { id: 'b', text: 'The risk that the conclusion based on a sample may differ from the conclusion if the entire population were subjected to the same audit procedure' },
      { id: 'c', text: 'The risk that management refuses to provide a written representation' },
      { id: 'd', text: 'The risk that the auditor misunderstands an accounting standard'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Sampling risk arises because only a portion of the population is tested; non-sampling risk arises from other reasons.',
    explanation: 'Sampling risk is the risk that the auditor’s conclusion based on a sample may be different from the conclusion that would be reached if the entire population were subjected to the same audit procedure.'
  },
  {
    id: 'p5x_mcq_completion_02', subjectId: 'p5_audit', chapterId: 'audit_completion', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 450 — Evaluation of Misstatements Identified during the Audit',
    questionText: 'At the end of the audit, management refuses to correct several misstatements identified by the auditor. What should the auditor do under SA 450?',
    options: [
      { id: 'a', text: 'Ignore the misstatements if each is individually below materiality' },
      { id: 'b', text: 'Accumulate misstatements other than those that are clearly trivial, communicate them to management and evaluate their effect individually and in aggregate' },
      { id: 'c', text: 'Automatically issue a disclaimer of opinion' },
      { id: 'd', text: 'Delete the misstatements from the audit file'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Misstatements are evaluated individually and in aggregate; individually small items may collectively be material.',
    explanation: 'SA 450 requires the auditor to accumulate misstatements identified during the audit other than those that are clearly trivial, communicate them to management, request correction and evaluate whether uncorrected misstatements are material individually or in aggregate.'
  },
  {
    id: 'p5x_mcq_report_02', subjectId: 'p5_audit', chapterId: 'audit_report', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'SA 705 — Qualified Opinion',
    questionText: 'The auditor has obtained sufficient appropriate audit evidence and concludes that a misstatement is material but not pervasive. Which opinion is appropriate?',
    options: [
      { id: 'a', text: 'Adverse opinion' },
      { id: 'b', text: 'Disclaimer of opinion' },
      { id: 'c', text: 'Qualified opinion' },
      { id: 'd', text: 'Unmodified opinion with no explanation'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'Material but not pervasive misstatement = qualified opinion; material and pervasive misstatement = adverse opinion.',
    explanation: 'Under SA 705, when the auditor has obtained sufficient appropriate audit evidence and concludes that misstatements are material but not pervasive, a qualified opinion is expressed.'
  },
  {
    id: 'p5x_mcq_banks_02', subjectId: 'p5_audit', chapterId: 'audit_banks', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'Audit of Banks — NPA Classification',
    questionText: 'A non-agricultural term loan has an instalment of principal overdue for 95 days. Assuming no specific exception applies, what is the general prudential classification?',
    options: [
      { id: 'a', text: 'Standard asset' },
      { id: 'b', text: 'Sub-standard asset / NPA, subject to the applicable RBI classification rules' },
      { id: 'c', text: 'Doubtful asset automatically after 90 days' },
      { id: 'd', text: 'Loss asset automatically after 90 days'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'More than 90 days overdue generally triggers NPA classification; it does not automatically mean doubtful or loss asset.',
    explanation: 'For a non-agricultural term loan, principal or interest overdue for more than 90 days generally results in NPA classification. The account is ordinarily first classified as sub-standard, subject to applicable RBI prudential norms and exceptions.'
  },
  {
    id: 'p5x_mcq_ethics_03', subjectId: 'p5_audit', chapterId: 'audit_ethics', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'Code of Ethics — Advocacy Threat',
    questionText: 'An audit firm publicly promotes the shares of its audit client and urges investors to purchase them. Which threat to independence is most directly created?',
    options: [
      { id: 'a', text: 'Advocacy threat' },
      { id: 'b', text: 'Self-review threat' },
      { id: 'c', text: 'Familiarity threat' },
      { id: 'd', text: 'Management participation threat'
      }
    ],
    correctOptionId: 'a',
    trapNote: 'Advocacy arises when the auditor promotes a client’s position or interests to the point that objectivity may be compromised.',
    explanation: 'An advocacy threat arises when the auditor promotes, or may be perceived as promoting, a client’s position or interests to the point that objectivity may be, or may be perceived to be, compromised.'
  },
  {
    id: 'p5x_mcq_entity_02', subjectId: 'p5_audit', chapterId: 'company_audit', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'CARO 2020 — Clause 3(i)(c)',
    questionText: 'Under CARO 2020, which matter is specifically reported in relation to title deeds of immovable properties?',
    options: [
      { id: 'a', text: 'Whether title deeds of all immovable properties disclosed in the financial statements are held in the name of the company, subject to stated exceptions' },
      { id: 'b', text: 'Whether every property is insured for replacement value' },
      { id: 'c', text: 'Whether the company has obtained a property valuation in every quarter' },
      { id: 'd', text: 'Whether all properties are free from any mortgage'
      }
    ],
    correctOptionId: 'a',
    trapNote: 'CARO clause 3(i)(c) concerns title deeds and whether they are held in the company’s name, with prescribed reporting particulars for exceptions.',
    explanation: 'Clause 3(i)(c) of CARO 2020 requires reporting whether title deeds of all immovable properties disclosed in the financial statements are held in the name of the company. Where not, prescribed details and reasons are reported, subject to the clause and its exceptions.'
  },
  {
    id: 'p6x_mcq_sm_external_02', subjectId: 'p6_fm_sm', chapterId: 'sm_analysis', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Analysis — PESTEL Framework',
    questionText: 'A new law requires food manufacturers to display additional nutritional information on product packaging. Under PESTEL analysis, this is primarily a:',
    options: [
      { id: 'a', text: 'Legal factor' },
      { id: 'b', text: 'Technological factor' },
      { id: 'c', text: 'Social factor' },
      { id: 'd', text: 'Economic factor'
      }
    ],
    correctOptionId: 'a',
    trapNote: 'A statutory requirement is primarily a legal factor, even if it is introduced through government policy.',
    explanation: 'PESTEL examines political, economic, social, technological, environmental and legal factors. A mandatory law or regulation is primarily a legal factor.'
  },
  {
    id: 'p6x_mcq_sm_external_03', subjectId: 'p6_fm_sm', chapterId: 'sm_analysis', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'Porter’s Five Forces — Threat of Substitutes',
    questionText: 'A new technology allows customers to satisfy the same need through a different product at a lower total cost. Which competitive force is most directly affected?',
    options: [
      { id: 'a', text: 'Bargaining power of suppliers' },
      { id: 'b', text: 'Threat of substitutes' },
      { id: 'c', text: 'Bargaining power of buyers only' },
      { id: 'd', text: 'Threat of new entrants'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'A substitute performs a similar function through a different product or service; it is not simply another brand.',
    explanation: 'The threat of substitutes increases when customers can meet the same need through an alternative product or service, particularly where the substitute offers an attractive price-performance trade-off.'
  },
  {
    id: 'p6x_mcq_sm_internal_02', subjectId: 'p6_fm_sm', chapterId: 'sm_internal', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Analysis — SWOT Analysis',
    questionText: 'In a SWOT analysis, which of the following is normally classified as an internal factor?',
    options: [
      { id: 'a', text: 'A new competitor entering the market' },
      { id: 'b', text: 'A change in government regulation' },
      { id: 'c', text: 'A proprietary production process that gives the company a cost advantage' },
      { id: 'd', text: 'A recession reducing consumer demand'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'Strengths and weaknesses are internal; opportunities and threats are external.',
    explanation: 'A proprietary production process is an internal resource or capability and may be a strength. Competitor entry, regulation and recession are external factors.'
  },
  {
    id: 'p6x_mcq_sm_choices_02', subjectId: 'p6_fm_sm', chapterId: 'sm_choices', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Choices — Ansoff Matrix',
    questionText: 'A company increases sales of its existing products to its existing customers through stronger promotion and wider distribution. Which Ansoff strategy is being followed?',
    options: [
      { id: 'a', text: 'Diversification' },
      { id: 'b', text: 'Product development' },
      { id: 'c', text: 'Market development' },
      { id: 'd', text: 'Market penetration'
      }
    ],
    correctOptionId: 'd',
    trapNote: 'Existing product + existing market = market penetration.',
    explanation: 'Market penetration seeks to increase sales of existing products in existing markets, for example through promotion, pricing, distribution or increased usage.'
  },
  {
    id: 'p6x_mcq_sm_choices_03', subjectId: 'p6_fm_sm', chapterId: 'sm_choices', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'BCG Growth-Share Matrix',
    questionText: 'A strategic business unit has high relative market share in a low-growth market. Which BCG category best describes it?',
    options: [
      { id: 'a', text: 'Star' },
      { id: 'b', text: 'Question Mark' },
      { id: 'c', text: 'Cash Cow' },
      { id: 'd', text: 'Dog'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'High relative market share + low market growth = Cash Cow.',
    explanation: 'A Cash Cow operates in a low-growth market but has high relative market share. It generally generates more cash than it needs for maintaining its position.'
  },
  {
    id: 'p6x_mcq_sm_choices_04', subjectId: 'p6_fm_sm', chapterId: 'sm_choices', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Porter’s Generic Strategies',
    questionText: 'A firm offers a unique product with features valued by a broad range of customers and charges a premium price. Which generic strategy is it pursuing?',
    options: [
      { id: 'a', text: 'Cost leadership' },
      { id: 'b', text: 'Differentiation' },
      { id: 'c', text: 'Cost focus' },
      { id: 'd', text: 'Retrenchment'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Differentiation is based on uniqueness valued by customers; a focus strategy targets a narrow segment.',
    explanation: 'A broad differentiation strategy seeks to offer products or services perceived as unique by a wide market and supported by features customers value, allowing a premium price.'
  },
  {
    id: 'p6x_mcq_sm_exec_02', subjectId: 'p6_fm_sm', chapterId: 'sm_exec', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Control — Premise Control',
    questionText: 'Management periodically reviews whether the assumptions about inflation, customer demand and competitor behaviour on which the strategy was based remain valid. Which type of strategic control is this?',
    options: [
      { id: 'a', text: 'Implementation control' },
      { id: 'b', text: 'Strategic surveillance' },
      { id: 'c', text: 'Premise control' },
      { id: 'd', text: 'Special alert control'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'Premise control tests the continued validity of the assumptions underlying the strategy.',
    explanation: 'Premise control systematically checks whether the assumptions and premises on which a strategy was formulated remain valid. Changes in inflation, demand and competitor behaviour may require a strategic reassessment.'
  }
,
  {
    id: 'p5x_mcq_sampling_02', subjectId: 'p5_audit', chapterId: 'audit_evidence', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 530 — Audit Sampling',
    questionText: 'Which factor would ordinarily require the auditor to increase the sample size when testing a population?',
    options: [
      { id: 'a', text: 'A lower assessed risk of material misstatement' },
      { id: 'b', text: 'A higher tolerable misstatement' },
      { id: 'c', text: 'A higher assessed risk of material misstatement and a lower tolerable misstatement' },
      { id: 'd', text: 'A lower expected rate of deviation in a test of controls'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'Higher risk and lower tolerable misstatement generally require more persuasive evidence and a larger sample.',
    explanation: 'Under SA 530, sample size is influenced by the auditor’s desired level of assurance, assessed risk, tolerable misstatement or deviation, expected misstatement or deviation and other relevant factors. Higher assessed risk and lower tolerable misstatement generally increase sample size.'
  },
  {
    id: 'p5x_mcq_confirmation_02', subjectId: 'p5_audit', chapterId: 'audit_evidence', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'SA 505 — External Confirmations',
    questionText: 'A debtor does not respond to a positive confirmation request. Which procedure is most appropriate as an alternative, depending on the assertion being tested?',
    options: [
      { id: 'a', text: 'Inspect subsequent cash receipts and match them to the specific invoices and customer account' },
      { id: 'b', text: 'Assume the balance is correct because the debtor did not dispute it' },
      { id: 'c', text: 'Remove the balance from the population' },
      { id: 'd', text: 'Obtain only an oral explanation from the credit manager'
      }
    ],
    correctOptionId: 'a',
    trapNote: 'Subsequent receipt testing can support existence and valuation when traced to the specific receivable and invoice.',
    explanation: 'Where a positive confirmation is not returned, the auditor performs alternative procedures that provide relevant and reliable evidence. Inspecting subsequent cash receipts and tracing them to the specific invoices and balances is a common procedure, although the suitability depends on the assertion and facts.'
  },
  {
    id: 'p5x_mcq_subseq_01', subjectId: 'p5_audit', chapterId: 'audit_completion', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 560 — Subsequent Events',
    questionText: 'A material fire occurs at the entity’s factory after the reporting date. The fire was caused by an event that arose entirely after year-end. Under the usual subsequent-event distinction, how is this event treated?',
    options: [
      { id: 'a', text: 'It is always adjusted in the financial statements' },
      { id: 'b', text: 'It is generally a non-adjusting event, but disclosure may be required if material' },
      { id: 'c', text: 'It is ignored in every circumstance' },
      { id: 'd', text: 'It automatically requires an adverse audit opinion'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'A condition arising after the reporting date is generally non-adjusting; materiality may still require disclosure.',
    explanation: 'A fire caused by a new event after the reporting date normally does not provide evidence of a condition existing at the reporting date and is therefore a non-adjusting event. If material, its nature and estimated financial effect are disclosed under the applicable financial reporting framework.'
  },
  {
    id: 'p5x_mcq_auditreport_03', subjectId: 'p5_audit', chapterId: 'audit_report', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 700 — Forming an Opinion and Reporting on Financial Statements',
    questionText: 'Which statement is most appropriate regarding the auditor’s responsibilities section in the auditor’s report?',
    options: [
      { id: 'a', text: 'It states that the auditor is responsible for preparing the financial statements' },
      { id: 'b', text: 'It explains that the auditor’s objective is to obtain reasonable assurance and issue an auditor’s report, and describes the nature of an audit' },
      { id: 'c', text: 'It guarantees that every fraud will be detected' },
      { id: 'd', text: 'It transfers management’s responsibility for internal control to the auditor'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Management remains responsible for the financial statements; the auditor is responsible for the audit and opinion.',
    explanation: 'SA 700 requires the auditor’s report to describe the auditor’s responsibilities, including obtaining reasonable assurance about whether the financial statements as a whole are free from material misstatement and issuing a report that includes the auditor’s opinion.'
  },
  {
    id: 'p5x_mcq_disclaimer_01', subjectId: 'p5_audit', chapterId: 'audit_report', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'SA 705 — Disclaimer of Opinion',
    questionText: 'The auditor is unable to obtain sufficient appropriate audit evidence. The possible effects of undetected misstatements could be both material and pervasive. What opinion is required?',
    options: [
      { id: 'a', text: 'Qualified opinion' },
      { id: 'b', text: 'Adverse opinion' },
      { id: 'c', text: 'Disclaimer of opinion' },
      { id: 'd', text: 'Unmodified opinion'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'Inability to obtain evidence with possible material and pervasive effects leads to a disclaimer, not an adverse opinion.',
    explanation: 'Under SA 705, where the auditor cannot obtain sufficient appropriate audit evidence and concludes that the possible effects of undetected misstatements could be both material and pervasive, the auditor disclaims an opinion.'
  },
  {
    id: 'p5x_mcq_inventory_02', subjectId: 'p5_audit', chapterId: 'audit_fs_items', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 501 — Inventory Held by Third Parties',
    questionText: 'An entity holds a material amount of inventory with an independent warehouse. Which combination of procedures is most likely to provide appropriate evidence?',
    options: [
      { id: 'a', text: 'Only inspect the purchase budget' },
      { id: 'b', text: 'Obtain direct confirmation of quantities and condition and perform inspection or other appropriate procedures where necessary' },
      { id: 'c', text: 'Rely solely on management’s inventory schedule' },
      { id: 'd', text: 'Test only the sales ledger'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Existence, condition and valuation are separate audit assertions; a quantity confirmation alone may not address all of them.',
    explanation: 'For material inventory held by a third party, the auditor obtains evidence about existence and condition through confirmation of quantities and condition, inspection or other appropriate procedures based on the circumstances and assessed risks.'
  },
  {
    id: 'p5x_mcq_estimates_01', subjectId: 'p5_audit', chapterId: 'audit_evidence', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'SA 540 — Auditing Accounting Estimates',
    questionText: 'When auditing an accounting estimate, which procedure is specifically relevant to identifying possible management bias?',
    options: [
      { id: 'a', text: 'A retrospective review of the outcomes of prior-period accounting estimates' },
      { id: 'b', text: 'Accepting the estimate because it was approved by the Board' },
      { id: 'c', text: 'Checking only the arithmetic accuracy of the spreadsheet' },
      { id: 'd', text: 'Obtaining a representation without evaluating assumptions'
      }
    ],
    correctOptionId: 'a',
    trapNote: 'A retrospective review can reveal patterns of optimistic or pessimistic estimation, although it does not automatically question prior judgments.',
    explanation: 'SA 540 requires the auditor to review the outcomes of prior-period accounting estimates or their subsequent re-estimation, where relevant, to assist in identifying and assessing risks of material misstatement due to possible management bias.'
  },
  {
    id: 'p5x_mcq_relatedparty_01', subjectId: 'p5_audit', chapterId: 'audit_fs_items', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'SA 550 — Related Parties',
    questionText: 'The auditor identifies a significant transaction with a related party that is outside the entity’s normal course of business. What is the most appropriate response?',
    options: [
      { id: 'a', text: 'Assume it is at arm’s length because it was approved by management' },
      { id: 'b', text: 'Understand the business rationale, inspect relevant contracts and approvals, and evaluate whether the transaction is properly accounted for and disclosed' },
      { id: 'c', text: 'Ignore it if the amount is paid in cash' },
      { id: 'd', text: 'Treat all related-party transactions as automatically fraudulent'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'An unusual significant related-party transaction requires heightened attention; approval alone does not establish commercial substance or arm’s-length terms.',
    explanation: 'SA 550 requires the auditor to understand the business rationale of significant transactions outside the entity’s normal course of business, inspect relevant agreements and evaluate accounting, disclosure and whether the transaction may indicate fraud.'
  },
  {
    id: 'p6x_mcq_capm_02', subjectId: 'p6_fm_sm', chapterId: 'fm_cost_capital', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Cost of Equity — CAPM',
    questionText: 'The risk-free rate is 7%, expected market return is 15% and the equity beta is 1.25. What is the cost of equity under CAPM?',
    options: [
      { id: 'a', text: '15%' },
      { id: 'b', text: '16%' },
      { id: 'c', text: '17%' },
      { id: 'd', text: '18%'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'CAPM = risk-free rate + beta × market risk premium.',
    explanation: 'Ke = 7% + 1.25(15% − 7%) = 7% + 10% = 17%.'
  },
  {
    id: 'p6x_mcq_wacc_02', subjectId: 'p6_fm_sm', chapterId: 'fm_cost_capital', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'Weighted Average Cost of Capital',
    questionText: 'A company finances itself with 60% equity costing 16% and 40% debt with an after-tax cost of 7.5%. What is its WACC?',
    options: [
      { id: 'a', text: '10.5%' },
      { id: 'b', text: '12.6%' },
      { id: 'c', text: '13.0%' },
      { id: 'd', text: '14.2%'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Use the after-tax cost of debt supplied and apply the market value weights.',
    explanation: 'WACC = (60% × 16%) + (40% × 7.5%) = 9.6% + 3.0% = 12.6%.'
  },
  {
    id: 'p6x_mcq_currentratio_01', subjectId: 'p6_fm_sm', chapterId: 'fm_ratios', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Ratio Analysis — Effect of Transactions on Current Ratio',
    questionText: 'A company has current assets of ₹10 lakh and current liabilities of ₹5 lakh. It pays ₹1 lakh of current liabilities immediately from cash. What is the new current ratio?',
    options: [
      { id: 'a', text: '2.00 : 1' },
      { id: 'b', text: '2.25 : 1' },
      { id: 'c', text: '1.80 : 1' },
      { id: 'd', text: '1.50 : 1'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Both current assets and current liabilities reduce by ₹1 lakh.',
    explanation: 'After payment, current assets = ₹9 lakh and current liabilities = ₹4 lakh. Current ratio = 9/4 = 2.25 : 1.'
  },
  {
    id: 'p6x_mcq_millerorr_01', subjectId: 'p6_fm_sm', chapterId: 'fm_working_capital', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'Cash Management — Miller-Orr Model',
    questionText: 'The Miller-Orr model is primarily used to determine:',
    options: [
      { id: 'a', text: 'The optimal order quantity for raw materials' },
      { id: 'b', text: 'Control limits for cash balances when daily net cash flows are uncertain' },
      { id: 'c', text: 'The optimum credit period for customers' },
      { id: 'd', text: 'The economic life of fixed assets'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Miller-Orr is a stochastic cash management model; EOQ is an inventory model.',
    explanation: 'The Miller-Orr model determines an upper control limit, lower control limit and return point for cash balances where daily net cash flows are uncertain, balancing transaction costs and the opportunity cost of holding cash.'
  },
  {
    id: 'p6x_mcq_securitisation_01', subjectId: 'p6_fm_sm', chapterId: 'fm_financing', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Types of Financing — Securitisation',
    questionText: 'Which statement best describes securitisation of financial assets?',
    options: [
      { id: 'a', text: 'A company converts ordinary equity shares into preference shares' },
      { id: 'b', text: 'A pool of financial assets or receivables is transferred to a special purpose vehicle which issues securities backed by those assets' },
      { id: 'c', text: 'A bank increases its cash reserve without transferring any assets' },
      { id: 'd', text: 'A company replaces all short-term debt with share capital'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Securitisation converts illiquid financial assets into marketable securities through a structured vehicle.',
    explanation: 'In securitisation, a pool of financial assets such as receivables is transferred to a special purpose vehicle (SPV), which finances the purchase by issuing securities backed by the cash flows from the assets.'
  },
  {
    id: 'p6x_mcq_mendelow_01', subjectId: 'p6_fm_sm', chapterId: 'sm_intro', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Examiner Favorite',
    icaiReference: 'Stakeholder Analysis — Mendelow’s Matrix',
    questionText: 'Under Mendelow’s Matrix, how should stakeholders with high power and high interest generally be managed?',
    options: [
      { id: 'a', text: 'Keep informed with minimum communication' },
      { id: 'b', text: 'Monitor with minimal effort' },
      { id: 'c', text: 'Keep satisfied but do not involve them' },
      { id: 'd', text: 'Manage closely and actively engage them'
      }
    ],
    correctOptionId: 'd',
    trapNote: 'High power + high interest = key players; manage closely.',
    explanation: 'Mendelow’s Matrix classifies stakeholders by power and interest. Those with high power and high interest are key players and should be managed closely through active engagement.'
  },
  {
    id: 'p6x_mcq_plc_01', subjectId: 'p6_fm_sm', chapterId: 'sm_choices', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Product Life Cycle — Growth Stage',
    questionText: 'Which condition is most characteristic of the growth stage of the Product Life Cycle?',
    options: [
      { id: 'a', text: 'Sales begin to rise rapidly, competitors enter and the firm may expand distribution and improve the product' },
      { id: 'b', text: 'Sales are negligible and the product is being developed' },
      { id: 'c', text: 'Sales decline steadily and the product is withdrawn' },
      { id: 'd', text: 'The market is fully saturated and growth has stopped'
      }
    ],
    correctOptionId: 'a',
    trapNote: 'Growth follows introduction and is usually marked by rising sales and increasing competition.',
    explanation: 'During the growth stage, sales increase rapidly, customer acceptance improves and competitors enter. Firms often expand distribution, improve product features and invest in marketing to build market share.'
  },
  {
    id: 'p6x_mcq_leadership_01', subjectId: 'p6_fm_sm', chapterId: 'sm_exec', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Leadership',
    questionText: 'Which activity is most closely associated with strategic leadership?',
    options: [
      { id: 'a', text: 'Focusing only on routine daily supervision' },
      { id: 'b', text: 'Anticipating change, envisioning the future, maintaining flexibility and empowering others to create strategic change' },
      { id: 'c', text: 'Avoiding uncertainty by refusing to revise strategy' },
      { id: 'd', text: 'Delegating all strategic decisions to external consultants'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'Strategic leadership is future-oriented and involves shaping direction and enabling change.',
    explanation: 'Strategic leadership involves anticipating, envisioning, maintaining flexibility and empowering others to create strategic change. It helps the organisation deal with complex and uncertain environments.'
  },
  {
    id: 'p6x_mcq_surveillance_01', subjectId: 'p6_fm_sm', chapterId: 'sm_exec', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Control — Strategic Surveillance',
    questionText: 'Management scans a broad range of internal and external events for unexpected developments that may affect the strategy, even when those developments are not directly linked to a specific premise. This is:',
    options: [
      { id: 'a', text: 'Premise control' },
      { id: 'b', text: 'Implementation control' },
      { id: 'c', text: 'Strategic surveillance' },
      { id: 'd', text: 'Operational control'
      }
    ],
    correctOptionId: 'c',
    trapNote: 'Strategic surveillance is broad and general; premise control checks specific assumptions.',
    explanation: 'Strategic surveillance is designed to monitor a broad range of events and information sources to uncover important but unanticipated developments that may threaten or affect the strategy.'
  },
  {
    id: 'p6x_mcq_adl_01', subjectId: 'p6_fm_sm', chapterId: 'sm_choices', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'ADL Matrix — Industry Maturity and Competitive Position',
    questionText: 'The ADL Matrix evaluates a business primarily by considering which two dimensions?',
    options: [
      { id: 'a', text: 'Market growth and relative market share' },
      { id: 'b', text: 'Industry maturity stage and competitive position' },
      { id: 'c', text: 'Product price and product quality' },
      { id: 'd', text: 'Political risk and economic growth'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'ADL combines industry life-cycle maturity with the organisation’s competitive position; BCG uses growth and relative share.',
    explanation: 'The Arthur D. Little (ADL) Matrix analyses strategic business units using industry maturity (life-cycle stage) and competitive position. It helps determine appropriate strategic posture across different combinations.'
  },
  {
    id: 'p6x_mcq_alliance_01', subjectId: 'p6_fm_sm', chapterId: 'sm_choices', type: 'mcq', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 2, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Alliances',
    questionText: 'Which statement best describes a strategic alliance?',
    options: [
      { id: 'a', text: 'Two firms permanently merge into a single legal entity' },
      { id: 'b', text: 'Independent organisations cooperate to pursue shared strategic objectives while remaining separate entities' },
      { id: 'c', text: 'A firm sells all its assets and exits the industry' },
      { id: 'd', text: 'A company acquires every supplier in its value chain'
      }
    ],
    correctOptionId: 'b',
    trapNote: 'A strategic alliance involves cooperation, not necessarily merger or acquisition.',
    explanation: 'A strategic alliance is an arrangement in which independent organisations cooperate to achieve shared strategic objectives while retaining their separate identities and ownership.'
  }
];

export const PAPER56_EXTRA_DESCRIPTIVES: DescriptiveQuestion[] = [
  // PAPER 5
  {
    id: 'p5x_desc_risk_response_01', subjectId: 'p5_audit', chapterId: 'risk_assessment', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Examiner Favorite',
    icaiReference: 'SA 315 and SA 330 — Identifying Risks and Responses to Assessed Risks',
    questionText: 'During the audit of Nova Components Ltd., the auditor identifies (i) a high volume of manual journal entries posted by senior management near year-end, (ii) weak segregation between vendor creation and payment approval, and (iii) a significant increase in revenue recorded in the final week of the year. Explain how the auditor should assess these risks and describe appropriate responses under SA 315 and SA 330.',
    rubrics: [
      { step: 'Identify and assess risks', marks: 3, expectedKeywords: ['risk of material misstatement', 'fraud risk', 'management override', 'revenue recognition', 'significant risk'], mandatoryCitations: ['SA 315', 'SA 240'], description: 'Identify relevant financial statement and assertion-level risks, including fraud considerations and management override.' },
      { step: 'Understand and evaluate controls', marks: 2, expectedKeywords: ['understand internal control', 'design and implementation', 'segregation of duties', 'walkthrough'], mandatoryCitations: ['SA 315'], description: 'Explain the need to understand relevant controls and evaluate their design and implementation.' },
      { step: 'Design audit responses', marks: 3, expectedKeywords: ['substantive procedures', 'test journal entries', 'cut-off testing', 'increase sample size', 'test controls if relying'], mandatoryCitations: ['SA 330', 'SA 240'], description: 'Set out responses that address the assessed risks at assertion level.' }
    ],
    suggestedAnswer: '1. Risk assessment: The auditor should obtain an understanding of the entity and its environment, the applicable financial reporting framework and the system of internal control. The unusual concentration of manual journal entries near year-end indicates a possible management-override risk. Weak segregation between vendor creation and payment approval increases the risk of fictitious vendors and unauthorised payments. The year-end revenue spike creates a risk of premature or fictitious revenue recognition and cut-off errors. Fraud risk factors and significant risks should be evaluated under SA 240 and SA 315.\n\n2. Controls: The auditor should understand the design and implementation of controls over journal approval, vendor-master changes, payment authorisation and revenue cut-off. Walkthroughs and inspection of system logs and approval trails may be appropriate. A control should not be relied upon merely because it exists on paper.\n\n3. Responses: Under SA 330, the auditor should design further audit procedures responsive to the assessed risks. These may include testing journal entries and other adjustments, examining the business rationale for unusual transactions, testing sales cut-off around year-end, matching dispatch records with invoices and subsequent credit notes, testing vendor changes and payment approvals, and performing additional substantive procedures. Where the auditor intends to rely on controls, their operating effectiveness must be tested. The nature, timing and extent of procedures should reflect the assessed risk.',
  },
  {
    id: 'p5x_desc_documentation_01', subjectId: 'p5_audit', chapterId: 'audit_documentation', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 6, difficulty: 'Standard ICAI',
    icaiReference: 'SA 230 — Audit Documentation',
    questionText: 'An audit assistant has prepared working papers that do not identify the items tested, the person who performed the work, the date of completion or the reviewer. After the audit report date, the engagement partner asks the assistant to add the missing information. Explain the essential requirements of audit documentation and the treatment of changes made after the date of the auditor’s report.',
    rubrics: [
      { step: 'Purpose and sufficient documentation', marks: 2, expectedKeywords: ['basis for auditor’s report', 'evidence of audit performed', 'experienced auditor', 'nature timing extent', 'results'], mandatoryCitations: ['SA 230'], description: 'Explain the purpose and minimum content of audit documentation.' },
      { step: 'Identification and review trail', marks: 2, expectedKeywords: ['who performed', 'date completed', 'who reviewed', 'date and extent of review'], mandatoryCitations: ['SA 230'], description: 'State the identification details required for procedures and review.' },
      { step: 'Post-report amendments', marks: 2, expectedKeywords: ['exceptional circumstances', 'reasons', 'when and by whom', 'reviewed'], mandatoryCitations: ['SA 230'], description: 'Explain the documentation required for additions or amendments after the report date.' }
    ],
    suggestedAnswer: 'SA 230 requires audit documentation sufficient to enable an experienced auditor, having no previous connection with the audit, to understand the nature, timing and extent of procedures performed, the results and evidence obtained, and significant matters, conclusions and professional judgments.\n\nThe auditor should record the identifying characteristics of specific items or matters tested, who performed the work and the date it was completed, and who reviewed the work, the date and extent of that review. The working papers should demonstrate appropriate direction, supervision and review.\n\nAfter the date of the auditor’s report, the auditor may add or amend documentation only in appropriate circumstances. The auditor must document the specific reasons for the change and when and by whom it was made and reviewed. The change must not imply that the procedure was performed earlier than it actually was, and no new audit procedure or conclusion may be disguised as a mere administrative amendment.',
  },
  {
    id: 'p5x_desc_completion_01', subjectId: 'p5_audit', chapterId: 'audit_completion', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Examiner Favorite',
    icaiReference: 'SA 560 and SA 570 — Subsequent Events and Going Concern',
    questionText: 'The auditor of Meridian Textiles Ltd. learns before the financial statements are approved that a major customer has entered insolvency proceedings after the reporting date. The customer had been experiencing severe financial difficulty before year-end. The company also plans to close a major production unit and has not prepared a cash-flow forecast for the next twelve months. Explain the audit considerations relating to subsequent events and going concern.',
    rubrics: [
      { step: 'Subsequent event analysis', marks: 3, expectedKeywords: ['condition existed at reporting date', 'adjusting event', 'evidence of impairment', 'adjustment to receivable'], mandatoryCitations: ['SA 560', 'AS 4'], description: 'Distinguish an adjusting event from a non-adjusting event based on conditions at the reporting date.' },
      { step: 'Going concern assessment', marks: 3, expectedKeywords: ['management assessment', 'cash flow forecast', 'material uncertainty', 'plans to mitigate'], mandatoryCitations: ['SA 570'], description: 'Evaluate management’s assessment, relevant forecasts and mitigating plans.' },
      { step: 'Reporting implications', marks: 2, expectedKeywords: ['adequate disclosure', 'material uncertainty related to going concern', 'modified opinion if inadequate'], mandatoryCitations: ['SA 570'], description: 'Explain the reporting outcome depending on the basis used and adequacy of disclosure.' }
    ],
    suggestedAnswer: '1. Subsequent event: The customer’s insolvency after the reporting date is evidence of a condition that existed at the reporting date because serious financial difficulty was already present. It is therefore an adjusting event under the applicable financial reporting framework. The auditor should examine subsequent information, assess recoverability and verify whether the receivable impairment or allowance has been appropriately adjusted. SA 560 requires procedures to identify events requiring adjustment or disclosure up to the auditor’s report date.\n\n2. Going concern: Under SA 570, the auditor evaluates management’s assessment of the entity’s ability to continue as a going concern. The planned closure of a major unit and absence of a cash-flow forecast are indicators requiring further work. The auditor should request management’s assessment, examine cash-flow forecasts for at least the period required by the applicable framework and auditing standard, test key assumptions, consider financing arrangements and assess management’s plans.\n\n3. Reporting: If a material uncertainty exists and is adequately disclosed, the auditor includes the required separate section referring to the material uncertainty related to going concern, while expressing an unmodified opinion. If disclosure is inadequate, a qualified or adverse opinion is required depending on pervasiveness. If the going-concern basis itself is inappropriate, an adverse opinion is required.',
  },
  {
    id: 'p5x_desc_ethics_01', subjectId: 'p5_audit', chapterId: 'audit_ethics', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 6, difficulty: 'Examiner Favorite',
    icaiReference: 'Code of Ethics — Fundamental Principles and Independence',
    questionText: 'The engagement partner holds a direct financial interest in an audit client. During the audit, the client also offers the engagement team expensive hospitality. Identify the ethical and independence concerns and explain the action the firm should take.',
    rubrics: [
      { step: 'Fundamental principles and threats', marks: 2, expectedKeywords: ['integrity', 'objectivity', 'professional competence', 'confidentiality', 'professional behaviour', 'self-interest threat'], mandatoryCitations: ['Code of Ethics'], description: 'Identify the relevant fundamental principles and threats to independence.' },
      { step: 'Evaluate safeguards and prohibitions', marks: 2, expectedKeywords: ['direct financial interest', 'hospitality', 'more than trivial and inconsequential', 'independence'], mandatoryCitations: ['Code of Ethics'], description: 'Explain why the relationship and hospitality must be evaluated under the independence requirements.' },
      { step: 'Appropriate action', marks: 2, expectedKeywords: ['decline or eliminate threat', 'remove individual', 'refuse gift', 'document assessment'], mandatoryCitations: ['Code of Ethics'], description: 'State practical actions and documentation expected from the firm.' }
    ],
    suggestedAnswer: 'The fundamental principles are integrity, objectivity, professional competence and due care, confidentiality and professional behaviour. A partner’s direct financial interest in an audit client creates a self-interest threat and is generally prohibited under the independence requirements. Removing the partner from the engagement does not automatically cure a direct financial interest held by a partner of the firm; the interest must be eliminated or the firm must not undertake or continue the engagement as permitted by the Code.\n\nExpensive hospitality may create a self-interest or familiarity threat. A gift or hospitality that is more than trivial and inconsequential must not be accepted. The firm should refuse or return it and assess whether any other independence threat has arisen.\n\nThe firm must apply the fundamental principles of integrity, objectivity, professional competence and due care, confidentiality and professional behaviour. It should document the assessment and action taken and continue only if the applicable independence requirements are met.',
  },
  {
    id: 'p5x_desc_company_audit_01', subjectId: 'p5_audit', chapterId: 'company_audit', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Standard ICAI',
    icaiReference: 'Sections 139, 140, 143 and 144, Companies Act, 2013',
    questionText: 'A statutory auditor of a listed company resigns during the financial year. Before resignation, the auditor also identifies suspected fraud by an employee involving ₹ 80 lakh. Explain the auditor’s obligations relating to resignation, reporting of fraud and prohibited non-audit services.',
    rubrics: [
      { step: 'Resignation requirements', marks: 2, expectedKeywords: ['Section 140(2)', 'ADT-3', '30 days', 'reasons and relevant facts'], mandatoryCitations: ['Section 140(2)'], description: 'State the filing requirement and applicable time period for a resigning auditor.' },
      { step: 'Fraud reporting', marks: 4, expectedKeywords: ['Section 143(12)', 'less than ₹ 1 crore', 'Board or Audit Committee', '2 days', 'nature of fraud', 'approximate amount', 'parties involved', 'Board’s Report'], mandatoryCitations: ['Section 143(12)', 'Rule 13'], description: 'Apply the reporting route for fraud below the prescribed ₹1 crore threshold.' },
      { step: 'Prohibited services', marks: 2, expectedKeywords: ['Section 144', 'accounting and bookkeeping', 'internal audit', 'management services'], mandatoryCitations: ['Section 144'], description: 'Identify the prohibition on specified non-audit services by the statutory auditor.' }
    ],
    suggestedAnswer: '1. Resignation: Under Section 140(2) of the Companies Act, 2013, an auditor who resigns must file a statement in the prescribed form ADT-3 with the company and the Registrar, and in the case of a Government company with the CAG, within 30 days of resignation, stating the reasons and other relevant facts.\n\n2. Fraud reporting: Since the suspected fraud is ₹80 lakh, i.e. below ₹1 crore, the auditor follows the reporting procedure prescribed for frauds below the threshold under Section 143(12) read with Rule 13. The auditor reports the matter to the Audit Committee constituted under Section 177 or to the Board, as applicable, immediately but not later than two days after knowledge of the fraud. The report specifies the nature and description of the fraud, approximate amount involved and parties involved. Details of frauds reported under this below-threshold route are disclosed in the Board’s Report in accordance with Rule 13(4), including remedial action. The below-threshold route does not require an ADT-4 report to the Central Government.\n\n3. Prohibited services: Section 144 prohibits the statutory auditor from directly or indirectly rendering specified services to the company, including accounting and bookkeeping, internal audit, design and implementation of financial information systems, actuarial services, investment advisory and investment banking services, outsourced financial services and management services. The auditor must ensure independence and comply with the Act.',
  },
  {
    id: 'p5x_desc_bank_01', subjectId: 'p5_audit', chapterId: 'audit_banks', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Examiner Favorite',
    icaiReference: 'Audit of Banks — Advances, Asset Classification and Provisioning',
    questionText: 'During a bank branch audit, the auditor finds (i) a term-loan instalment overdue for 110 days, (ii) a cash-credit account where the outstanding balance has continuously exceeded drawing power for 100 days, and (iii) stock statements not submitted for several months. Explain the audit procedures and the principal classification concerns.',
    rubrics: [
      { step: 'Term loan classification', marks: 2, expectedKeywords: ['more than 90 days', 'non-performing asset', 'subject to applicable RBI directions'], mandatoryCitations: ['RBI prudential norms'], description: 'Apply the general NPA overdue test for a non-agricultural term loan.' },
      { step: 'Cash-credit / overdraft review', marks: 3, expectedKeywords: ['out of order', '90 days', 'drawing power', 'sanctioned limit', 'stock statements', 'regularisation'], mandatoryCitations: ['RBI prudential norms'], description: 'Explain how the auditor assesses whether the account is out of order and whether drawing power is supportable.' },
      { step: 'Audit evidence and provisioning', marks: 3, expectedKeywords: ['sanction documents', 'renewal', 'security inspection', 'classification', 'provisioning', 'income recognition'], mandatoryCitations: ['RBI prudential norms'], description: 'Set out the supporting audit work and consequences for income recognition and provisioning.' }
    ],
    suggestedAnswer: '1. Term loan: For a non-agricultural term loan, where principal or interest remains overdue for more than 90 days, the account is generally classified as an NPA under RBI prudential norms, subject to applicable directions and exceptions. An instalment overdue for 110 days therefore requires NPA classification assessment.\n\n2. Cash-credit account: The auditor should examine whether the account is out of order under the applicable RBI criteria. An account is generally out of order where the outstanding balance continuously exceeds the sanctioned limit or drawing power for 90 days, or where credits are absent/insufficient in the manner prescribed by RBI directions. The auditor should also verify whether stock/book-debt statements are current. Where drawing power is based on stale statements, the auditor should not accept it without further evidence.\n\n3. Audit procedures: Inspect sanction and renewal documents, verify drawing power calculations and margins, examine stock and book-debt statements, inspect security and insurance, review account operations and credits, verify classification and income recognition, and recalculate the required provision under the applicable RBI norms. The auditor should evaluate the effect of incorrect classification or provisioning on the branch financial information.',
  },

  // PAPER 6
  {
    id: 'p6x_desc_wacc_01', subjectId: 'p6_fm_sm', chapterId: 'fm_cost_capital', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Examiner Favorite',
    icaiReference: 'Cost of Capital — Cost of Equity, Cost of Debt and WACC',
    questionText: 'A company has the following long-term financing at market value: equity ₹60 lakh and 10% debentures ₹40 lakh. The risk-free rate is 6%, expected market return is 14%, and the company’s equity beta is 1.25. The corporate tax rate is 25%. Debentures are redeemable at par and may be treated at their stated rate for this question. Calculate (i) cost of equity using CAPM, (ii) after-tax cost of debt and (iii) WACC.',
    rubrics: [
      { step: 'Cost of equity', marks: 2, expectedKeywords: ['CAPM', '6% + 1.25 × 8%', '16%'], mandatoryCitations: ['CAPM'], description: 'Calculate cost of equity using the market risk premium.' },
      { step: 'After-tax cost of debt', marks: 2, expectedKeywords: ['10%', '1 − 25%', '7.5%'], description: 'Calculate the after-tax cost of debt.' },
      { step: 'WACC', marks: 4, expectedKeywords: ['equity weight 60%', 'debt weight 40%', '9.6%', '3.0%', '12.6%'], description: 'Apply market value weights to the respective costs.' }
    ],
    suggestedAnswer: '1. Cost of equity using CAPM: Ke = Rf + β(Rm − Rf) = 6% + 1.25(14% − 6%) = 6% + 10% = 16%.\n\n2. After-tax cost of debt: Kd(1 − t) = 10%(1 − 0.25) = 7.5%.\n\n3. Market value weights: Equity = 60/100 = 60%; Debt = 40/100 = 40%. WACC = (16% × 0.60) + (7.5% × 0.40) = 9.6% + 3.0% = 12.6%.',
  },
  {
    id: 'p6x_desc_capbudget_01', subjectId: 'p6_fm_sm', chapterId: 'fm_cap_budgeting', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 10, difficulty: 'Examiner Favorite',
    icaiReference: 'Investment Decisions — NPV and Profitability Index',
    questionText: 'A project requires machinery costing ₹8,00,000 and installation of ₹40,000. Initial working capital of ₹1,00,000 is required and will be fully recovered at the end of Year 4. Annual cash inflows before tax and depreciation are ₹3,00,000, ₹3,40,000, ₹3,60,000 and ₹3,20,000 respectively. Depreciation is straight-line over four years with nil residual value. Tax rate is 25%, cost of capital is 10%, and discount factors are 0.909, 0.826, 0.751 and 0.683. Ignore tax on sale proceeds. Calculate initial outflow, annual operating cash flows after tax, NPV and PI.',
    rubrics: [
      { step: 'Initial outflow and depreciation', marks: 2, expectedKeywords: ['₹9,40,000', '₹2,10,000', 'depreciation'], description: 'Compute the total initial investment and annual depreciation.' },
      { step: 'Operating cash flows after tax', marks: 4, expectedKeywords: ['EBIT', 'tax 25%', 'add back depreciation', 'CFAT'], description: 'Calculate annual cash flows after tax for all four years.' },
      { step: 'Terminal cash flow', marks: 1, expectedKeywords: ['working capital recovery ₹1,00,000'], description: 'Add recovery of working capital to Year 4.' },
      { step: 'NPV and PI decision', marks: 3, expectedKeywords: ['present value', 'NPV', 'PI', 'accept if positive'], description: 'Discount the cash flows and conclude using NPV and PI.' }
    ],
    suggestedAnswer: 'Initial outflow = Machinery ₹8,00,000 + installation ₹40,000 + working capital ₹1,00,000 = ₹9,40,000. Depreciable cost = ₹8,40,000; annual depreciation = ₹8,40,000 / 4 = ₹2,10,000.\n\nCFAT = (cash inflow before tax and depreciation − depreciation) × (1 − tax rate) + depreciation.\nYear 1: (₹3,00,000 − ₹2,10,000) × 75% + ₹2,10,000 = ₹2,77,500.\nYear 2: (₹3,40,000 − ₹2,10,000) × 75% + ₹2,10,000 = ₹3,07,500.\nYear 3: (₹3,60,000 − ₹2,10,000) × 75% + ₹2,10,000 = ₹3,22,500.\nYear 4: (₹3,20,000 − ₹2,10,000) × 75% + ₹2,10,000 = ₹2,92,500; add working capital recovery ₹1,00,000 = ₹3,92,500.\n\nPV: Year 1 ₹2,77,500 × 0.909 = ₹2,52,248; Year 2 ₹3,07,500 × 0.826 = ₹2,53,995; Year 3 ₹3,22,500 × 0.751 = ₹2,42,198; Year 4 ₹3,92,500 × 0.683 = ₹2,68,078. Total PV ≈ ₹10,16,519. NPV ≈ ₹10,16,519 − ₹9,40,000 = ₹76,519. PI ≈ ₹10,16,519 / ₹9,40,000 = 1.08. Since NPV is positive and PI exceeds 1, accept the project.',
  },
  {
    id: 'p6x_desc_wc_01', subjectId: 'p6_fm_sm', chapterId: 'fm_working_capital', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Standard ICAI',
    icaiReference: 'Management of Working Capital — Operating Cycle and Working Capital Requirement',
    questionText: 'A manufacturing company produces 60,000 units annually. Raw material cost is ₹20 per unit, labour ₹12 per unit and overheads ₹8 per unit. Raw material is held for 30 days, production takes 15 days, finished goods are held for 20 days and customers are allowed 45 days credit. Suppliers allow 30 days credit for raw materials. Assume 360 days in a year and all production is sold. Calculate the net operating cycle and explain two factors that may increase the working capital requirement.',
    rubrics: [
      { step: 'Gross operating cycle', marks: 3, expectedKeywords: ['30 days', '15 days', '20 days', '45 days', '110 days'], description: 'Add the raw material, WIP, finished goods and receivables periods.' },
      { step: 'Net operating cycle', marks: 2, expectedKeywords: ['creditors period 30 days', '80 days'], description: 'Deduct the creditors payment period.' },
      { step: 'Working capital factors', marks: 3, expectedKeywords: ['longer inventory period', 'longer collection period', 'growth in sales', 'seasonality', 'credit terms'], description: 'Explain relevant drivers of working capital requirement.' }
    ],
    suggestedAnswer: 'Gross operating cycle = Raw material holding period 30 days + WIP conversion period 15 days + finished goods storage period 20 days + debtors collection period 45 days = 110 days.\n\nNet operating cycle = Gross operating cycle − Creditors payment period = 110 − 30 = 80 days.\n\nWorking capital requirement may increase where inventory holding or production periods lengthen, customers take longer to pay, sales expand, the business is seasonal, suppliers shorten credit terms, or the entity must maintain higher safety stock. The company should manage inventory, receivables and payables to avoid excessive funds being tied up in operations.',
  },
  {
    id: 'p6x_desc_dividend_01', subjectId: 'p6_fm_sm', chapterId: 'fm_dividend', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 6, difficulty: 'Standard ICAI',
    icaiReference: 'Dividend Decisions — Walter’s Model',
    questionText: 'A company has earnings per share of ₹20, cost of equity of 15% and an internal rate of return of 18%. Using Walter’s model, explain whether the company should retain earnings or distribute them as dividends. State the theoretical optimum payout ratio and explain the reasoning.',
    rubrics: [
      { step: 'Compare r and Ke', marks: 2, expectedKeywords: ['r = 18%', 'Ke = 15%', 'r greater than Ke'], description: 'Compare the internal rate of return with the cost of equity.' },
      { step: 'Optimal payout', marks: 2, expectedKeywords: ['zero payout', 'retain earnings'], description: 'State the theoretical payout policy under Walter’s model.' },
      { step: 'Reasoning and assumptions', marks: 2, expectedKeywords: ['reinvestment earns more', 'share value', 'all equity financing', 'constant r and Ke'], description: 'Explain the economic reasoning and assumptions.' }
    ],
    suggestedAnswer: 'Under Walter’s model, the dividend policy affects the value of the firm because retained earnings can be reinvested. Here r = 18% and Ke = 15%, so r > Ke. The company earns a return on retained earnings greater than the shareholders’ required return. Therefore, it should retain earnings and reinvest them. The theoretical optimum payout ratio is zero. This conclusion follows under Walter’s assumptions, including all-equity financing, constant internal rate of return and cost of equity, and that investment opportunities are financed through retained earnings.',
  },
  {
    id: 'p6x_desc_sm_analysis_01', subjectId: 'p6_fm_sm', chapterId: 'sm_analysis', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Examiner Favorite',
    icaiReference: 'Strategic Analysis — External Environment and Porter’s Five Forces',
    questionText: 'A regional electric-vehicle charging company faces rapid technological change, new government incentives, entry by large energy companies, dependence on a small number of equipment suppliers and customers who can compare prices easily. Apply PESTEL and Porter’s Five Forces to identify the most relevant external opportunities and threats.',
    rubrics: [
      { step: 'PESTEL analysis', marks: 3, expectedKeywords: ['political', 'economic', 'social', 'technological', 'environmental', 'legal'], description: 'Classify the external developments under relevant PESTEL dimensions.' },
      { step: 'Porter’s Five Forces', marks: 3, expectedKeywords: ['new entrants', 'supplier bargaining power', 'buyer bargaining power', 'rivalry', 'substitutes'], description: 'Apply the industry forces to the facts.' },
      { step: 'Strategic implications', marks: 2, expectedKeywords: ['opportunities', 'threats', 'monitor', 'competitive position'], description: 'Draw concise strategic implications from the analysis.' }
    ],
    suggestedAnswer: 'PESTEL: Government incentives are a political/legal opportunity; energy prices, financing costs and customer purchasing power are economic factors; growing acceptance of electric mobility is a social factor; rapid battery and charging technology change is a technological factor; emissions reduction and clean-energy policy are environmental factors; and licensing, safety and electricity regulations are legal factors.\n\nPorter’s Five Forces: Entry by large energy companies increases the threat of new entrants and competitive rivalry. Dependence on a small number of equipment suppliers strengthens supplier bargaining power. Customers comparing prices easily increases buyer bargaining power. Alternative charging methods and changes in battery technology may create substitutes. The company should monitor these forces, build supplier alternatives, differentiate through reliability and network coverage, and use incentives and partnerships to strengthen its position.',
  },
  {
    id: 'p6x_desc_sm_internal_01', subjectId: 'p6_fm_sm', chapterId: 'sm_internal', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 6, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Analysis — Internal Environment, Resources and Capabilities',
    questionText: 'A company has a trusted brand, proprietary software, experienced engineers and a wide distribution network, but suffers from slow decision-making and high employee turnover. Explain how an internal analysis can distinguish resources, capabilities, strengths and weaknesses, and how the company may identify a core competence.',
    rubrics: [
      { step: 'Resources and capabilities', marks: 2, expectedKeywords: ['tangible resources', 'intangible resources', 'capabilities', 'coordination'], description: 'Classify the internal factors appropriately.' },
      { step: 'Strengths and weaknesses', marks: 2, expectedKeywords: ['brand', 'software', 'engineers', 'distribution', 'slow decisions', 'employee turnover'], description: 'Identify the likely strengths and weaknesses.' },
      { step: 'Core competence', marks: 2, expectedKeywords: ['customer value', 'differentiation', 'difficult to imitate', 'multiple markets'], description: 'Explain the criteria for core competence.' }
    ],
    suggestedAnswer: 'Resources are assets available to the organisation. The trusted brand and proprietary software are intangible resources; the distribution network is a physical/organisational resource; experienced engineers are human resources. Capabilities are the organisation’s ability to deploy and coordinate these resources effectively.\n\nThe brand, software, engineers and distribution network may be strengths. Slow decision-making and high employee turnover are weaknesses that may reduce responsiveness and erode organisational knowledge.\n\nA core competence is a distinctive capability that contributes significantly to customer value, differentiates the organisation from competitors and is difficult to imitate. Management should test whether the company’s combination of software, engineering expertise and distribution creates such an advantage and can support more than one product or market.',
  },
  {
    id: 'p6x_desc_sm_choices_01', subjectId: 'p6_fm_sm', chapterId: 'sm_choices', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 6, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Choices — Ansoff Matrix and Diversification',
    questionText: 'A consumer-electronics company plans (i) to sell its existing smart speakers in a new country and (ii) to launch a new home-security product for a customer segment it has never served. Identify the Ansoff strategies in each case and compare their relative risk.',
    rubrics: [
      { step: 'Existing product in new market', marks: 2, expectedKeywords: ['market development', 'existing product', 'new market'], description: 'Identify the first strategy.' },
      { step: 'New product in new market', marks: 2, expectedKeywords: ['diversification', 'new product', 'new market'], description: 'Identify the second strategy.' },
      { step: 'Risk comparison', marks: 2, expectedKeywords: ['diversification generally higher risk', 'unfamiliar product', 'unfamiliar market'], description: 'Compare the relative uncertainty.' }
    ],
    suggestedAnswer: '(i) Selling existing smart speakers in a new country is market development: existing products are taken to new markets. (ii) Launching a new home-security product for a new customer segment is diversification: both the product and market are new. Diversification generally carries the highest risk in the Ansoff Matrix because the organisation enters unfamiliar product and market areas simultaneously, while market development involves an existing product but a new market.',
  },
  {
    id: 'p6x_desc_sm_intent_01', subjectId: 'p6_fm_sm', chapterId: 'sm_intro', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 6, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Management — Vision, Mission and Strategic Intent',
    questionText: 'A start-up states that its vision is “to become the most trusted provider of affordable digital healthcare in India” and its mission is “to connect patients with qualified doctors through accessible technology”. Distinguish between vision and mission and explain how objectives and strategic intent translate these statements into action.',
    rubrics: [
      { step: 'Distinguish vision and mission', marks: 2, expectedKeywords: ['desired future position', 'aspiration', 'present purpose', 'business scope'], description: 'Explain the difference between the future-oriented vision and present purpose expressed by the mission.' },
      { step: 'Strategic intent and objectives', marks: 2, expectedKeywords: ['long-term direction', 'objectives', 'measurable', 'challenging'], description: 'Explain how strategic intent and objectives make the statements actionable.' },
      { step: 'Alignment and implementation', marks: 2, expectedKeywords: ['resources', 'plans', 'measures', 'consistent'], description: 'Show how strategies, resource allocation and performance measures should align.' }
    ],
    suggestedAnswer: 'A vision statement describes the organisation’s desired future position and aspiration. The stated vision describes what the start-up wants to become over the long term. A mission statement explains the organisation’s present purpose, business and the value it seeks to provide; the stated mission explains what the company does and for whom.\n\nStrategic intent provides a long-term direction and sense of purpose. Management should translate it into specific, measurable and challenging objectives, such as geographic reach, patient access, service quality and financial sustainability.\n\nStrategies, budgets, technology investment, recruitment and performance measures should be aligned with the mission and vision. Progress should be reviewed regularly so that day-to-day decisions support the organisation’s long-term direction.'
  },
  {
    id: 'p6x_desc_sm_bsc_01', subjectId: 'p6_fm_sm', chapterId: 'sm_exec', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Examiner Favorite',
    icaiReference: 'Strategy Implementation — Balanced Scorecard and McKinsey 7S',
    questionText: 'A retail company has adopted an online expansion strategy but continues to measure performance only through annual profit. Explain how the Balanced Scorecard can help management monitor implementation of the strategy. Also identify the four hard and soft elements under the McKinsey 7S Framework.',
    rubrics: [
      { step: 'Purpose of Balanced Scorecard', marks: 2, expectedKeywords: ['translate strategy', 'performance measures', 'financial and non-financial', 'strategy implementation'], description: 'Explain how the Balanced Scorecard links strategy to performance measurement.' },
      { step: 'Four perspectives', marks: 4, expectedKeywords: ['financial', 'customer', 'internal business processes', 'learning and growth'], description: 'Identify and apply all four perspectives to the online expansion strategy.' },
      { step: 'McKinsey 7S elements', marks: 2, expectedKeywords: ['strategy', 'structure', 'systems', 'shared values', 'skills', 'staff', 'style'], description: 'Classify the hard and soft elements correctly.' }
    ],
    suggestedAnswer: 'The Balanced Scorecard translates strategy into a balanced set of financial and non-financial objectives and performance measures. It prevents management from relying only on short-term profit and helps monitor whether implementation is producing the intended outcomes.\n\nThe four perspectives are: (1) Financial — online revenue, contribution and return on investment; (2) Customer — customer satisfaction, retention and online service ratings; (3) Internal business processes — order fulfilment time, website uptime and delivery accuracy; and (4) Learning and growth — employee digital skills, training and innovation.\n\nUnder McKinsey 7S, the hard elements are Strategy, Structure and Systems. The soft elements are Shared Values, Skills, Staff and Style. Successful implementation requires alignment among all seven elements.'
  },
  {
    id: 'p6x_desc_sm_bcg_01', subjectId: 'p6_fm_sm', chapterId: 'sm_choices', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Choices — BCG Growth-Share Matrix',
    questionText: 'A diversified company has four strategic business units: (A) high market growth and high relative market share; (B) high market growth and low relative market share; (C) low market growth and high relative market share; and (D) low market growth and low relative market share. Classify each unit under the BCG Matrix and explain the broad strategic implications.',
    rubrics: [
      { step: 'Classify the four SBUs', marks: 4, expectedKeywords: ['A Star', 'B Question Mark', 'C Cash Cow', 'D Dog'], description: 'Correctly classify each SBU using market growth and relative market share.' },
      { step: 'Strategic implications', marks: 3, expectedKeywords: ['invest and build', 'selective investment', 'harvest', 'divest or reposition'], description: 'Explain the typical portfolio strategy for each quadrant.' },
      { step: 'Limitations and judgment', marks: 1, expectedKeywords: ['simplified model', 'cash flow', 'industry context'], description: 'Mention that the matrix is a guide and should be used with wider strategic analysis.' }
    ],
    suggestedAnswer: 'A is a Star (high growth, high relative market share); it may require investment to sustain growth and competitive position. B is a Question Mark (high growth, low share); management must decide whether to invest selectively to build share or exit. C is a Cash Cow (low growth, high share); it generally generates surplus cash that can support other businesses, and may be managed to maintain position or harvest. D is a Dog (low growth, low share); management may consider harvest, divestment or repositioning depending on strategic fit.\n\nThe BCG Matrix is a simplified portfolio tool. Decisions should also consider profitability, cash generation, competitive conditions, synergies, industry life cycle and the organisation’s strategic objectives.'
  },
  {
    id: 'p5x_desc_sampling_01', subjectId: 'p5_audit', chapterId: 'audit_evidence', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Examiner Favorite',
    icaiReference: 'SA 530 — Audit Sampling',
    questionText: 'The auditor is testing a large population of sales invoices. Explain the factors affecting sample size in tests of details, distinguish sampling risk from non-sampling risk, and describe how the auditor evaluates misstatements identified in the sample.',
    rubrics: [
      { step: 'Sample size factors', marks: 3, expectedKeywords: ['assessed risk', 'tolerable misstatement', 'expected misstatement', 'desired assurance', 'population characteristics'], mandatoryCitations: ['SA 530'], description: 'Explain factors that increase or decrease sample size.' },
      { step: 'Sampling and non-sampling risk', marks: 2, expectedKeywords: ['sample conclusion differs', 'entire population', 'inappropriate procedures', 'misinterpretation'], mandatoryCitations: ['SA 530'], description: 'Distinguish the two categories of audit risk.' },
      { step: 'Evaluation of results', marks: 3, expectedKeywords: ['project misstatements', 'investigate nature and cause', 'tolerable misstatement', 'additional procedures'], mandatoryCitations: ['SA 530', 'SA 450'], description: 'Explain evaluation and response to sample results.' }
    ],
    suggestedAnswer: 'Sample size is affected by the auditor’s desired level of assurance, assessed risk of material misstatement, tolerable misstatement, expected misstatement, population characteristics and the extent of other relevant audit evidence. A higher assessed risk or lower tolerable misstatement generally increases sample size, while stronger other evidence may reduce it.\n\nSampling risk is the risk that the conclusion based on a sample differs from the conclusion that would be reached if the entire population were tested. Non-sampling risk arises from reasons unrelated to sampling, such as selecting an inappropriate procedure, failing to recognise an error or misinterpreting evidence.\n\nThe auditor investigates the nature and cause of misstatements, projects misstatements to the population where appropriate, considers whether the sample provides a reasonable basis for conclusions and evaluates the projected and uncorrected misstatements against tolerable misstatement and overall materiality. Additional procedures or expansion of testing may be required.'
  },
  {
    id: 'p5x_desc_reporting_01', subjectId: 'p5_audit', chapterId: 'audit_report', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Examiner Favorite',
    icaiReference: 'SA 700, SA 701 and SA 705 — Auditor Reporting',
    questionText: 'A listed entity has a material litigation matter that is adequately disclosed in the financial statements and, in the auditor’s judgment, is of most significance in the audit. Separately, the auditor identifies an accounting misstatement that is material but not pervasive. Explain the reporting treatment of the key audit matter and the misstatement.',
    rubrics: [
      { step: 'Key Audit Matter', marks: 3, expectedKeywords: ['SA 701', 'matters communicated to those charged with governance', 'most significance', 'separate KAM section'], mandatoryCitations: ['SA 701'], description: 'Explain the identification and reporting of the KAM.' },
      { step: 'Modified opinion', marks: 3, expectedKeywords: ['material but not pervasive', 'qualified opinion', 'Basis for Qualified Opinion'], mandatoryCitations: ['SA 705'], description: 'State the appropriate opinion and basis section.' },
      { step: 'Relationship between KAM and opinion', marks: 2, expectedKeywords: ['KAM not a substitute', 'does not modify opinion', 'modified opinion matter not repeated as KAM'], mandatoryCitations: ['SA 701', 'SA 705'], description: 'Explain the relationship between KAM reporting and a modified opinion.' }
    ],
    suggestedAnswer: 'Under SA 701, a Key Audit Matter is a matter that, in the auditor’s professional judgment, was of most significance in the audit of the current-period financial statements. The auditor determines KAMs from matters communicated with those charged with governance. The litigation may be reported in the KAM section if it meets the criteria and is adequately disclosed; the auditor describes why it was significant and how it was addressed.\n\nThe separate accounting misstatement is material but not pervasive. Under SA 705, the auditor expresses a qualified opinion and includes a Basis for Qualified Opinion section describing the misstatement and its effects, where practicable.\n\nKAM reporting does not replace a modified opinion and does not modify the opinion. The matter giving rise to the modified opinion is reported in the Basis for Qualified Opinion section and is not described again as a KAM in the KAM section. The auditor follows the presentation requirements of SA 701 and SA 705.'
  },
  {
    id: 'p5x_desc_receivables_01', subjectId: 'p5_audit', chapterId: 'audit_fs_items', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Standard ICAI',
    icaiReference: 'Audit of Trade Receivables — Existence, Rights and Valuation',
    questionText: 'Trade receivables form a material part of the financial statements. Several balances are overdue, a number of customers have disputed invoices, and subsequent cash receipts are available for some accounts. Explain the audit procedures relevant to existence, rights and obligations, valuation and presentation.',
    rubrics: [
      { step: 'Existence and confirmation', marks: 3, expectedKeywords: ['positive confirmations', 'alternative procedures', 'subsequent receipts', 'invoice and dispatch evidence'], mandatoryCitations: ['SA 505', 'SA 500'], description: 'Describe procedures to verify existence.' },
      { step: 'Rights and valuation', marks: 3, expectedKeywords: ['legal ownership', 'factoring', 'security or assignment', 'ageing', 'expected credit loss', 'impairment'], description: 'Address rights and recoverability.' },
      { step: 'Presentation and disclosure', marks: 2, expectedKeywords: ['classification', 'related parties', 'concentration', 'allowance', 'disclosure'], description: 'Explain presentation and disclosure checks.' }
    ],
    suggestedAnswer: 'Existence: The auditor may send positive external confirmations for selected balances and control the sending and receipt of requests. For non-responses, perform alternative procedures such as tracing subsequent receipts to bank statements and specific invoices, inspecting dispatch documents and customer correspondence, and examining sales invoices and credit notes. Disputed balances require specific investigation.\n\nRights and valuation: Inspect agreements for factoring, assignment, discounting or security over receivables to establish rights. Review ageing, customer financial condition, disputes, subsequent receipts and historical collection patterns. Evaluate the allowance for expected credit losses or impairment under the applicable framework and test management’s assumptions.\n\nPresentation: Check classification as current or non-current, appropriate offsetting, related-party balances, concentration of credit risk and required disclosures. Assess whether overdue or disputed amounts are adequately provided for and disclosed.'
  },
  {
    id: 'p5x_desc_relatedparty_01', subjectId: 'p5_audit', chapterId: 'audit_fs_items', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 6, difficulty: 'Standard ICAI',
    icaiReference: 'SA 550 — Related Parties',
    questionText: 'During the audit, the auditor discovers a significant transaction with an entity controlled by a director. The transaction is unusual, was not included in the related-party register and was recorded at a price substantially different from comparable market transactions. Explain the auditor’s responsibilities and procedures.',
    rubrics: [
      { step: 'Identify and assess related-party risk', marks: 2, expectedKeywords: ['SA 550', 'management inquiry', 'records and documents', 'fraud risk factors'], mandatoryCitations: ['SA 550'], description: 'Explain identification and risk assessment.' },
      { step: 'Audit procedures', marks: 2, expectedKeywords: ['business rationale', 'contracts', 'approval', 'terms', 'supporting evidence'], mandatoryCitations: ['SA 550'], description: 'Describe procedures for the unusual transaction.' },
      { step: 'Accounting and disclosure', marks: 2, expectedKeywords: ['complete and accurate disclosure', 'arm’s length assertion', 'material misstatement', 'communication'], mandatoryCitations: ['SA 550'], description: 'Explain the evaluation and reporting implications.' }
    ],
    suggestedAnswer: 'Under SA 550, the auditor remains alert for related-party information throughout the audit and makes inquiries of management and those charged with governance, inspects relevant records and evaluates the completeness of related-party identification. The director’s control of the counterparty indicates a related-party relationship.\n\nThe auditor should understand the business rationale, inspect contracts, board minutes and approvals, examine supporting documents, evaluate the commercial substance and compare the terms with available evidence. An unusual transaction outside the normal course of business requires heightened scrutiny and may indicate fraud.\n\nThe auditor evaluates whether the transaction is properly accounted for and whether the nature of the relationship, transaction amount and relevant balances are adequately disclosed. If management has omitted or misstated the related-party information, the auditor communicates the matter and considers the effect on the audit opinion.'
  },
  {
    id: 'p6x_desc_costcapital_pref_01', subjectId: 'p6_fm_sm', chapterId: 'fm_cost_capital', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 10, difficulty: 'Examiner Favorite',
    icaiReference: 'Cost of Capital — WACC with Equity, Preference Shares and Debt',
    questionText: 'A company has the following long-term capital at market value: equity ₹50 lakh, 12% preference shares ₹20 lakh and 10% debentures ₹30 lakh. The current market price per equity share is ₹125 and the expected dividend next year is ₹10 per share, with a constant growth rate of 5%. The preference shares have a face value of ₹100 each, are irredeemable and trade at ₹100 each. The debentures have a face value of ₹100 each, are irredeemable and trade at par. The corporate tax rate is 25%. Calculate the cost of equity using the dividend growth model, cost of preference capital, after-tax cost of debt and WACC.',
    rubrics: [
      { step: 'Cost of equity', marks: 3, expectedKeywords: ['D1 10', 'P0 125', 'g 5%', '13%'], description: 'Calculate Ke using D1/P0 + g.' },
      { step: 'Preference and debt cost', marks: 3, expectedKeywords: ['12%', '10%', '7.5%'], description: 'Calculate preference cost and after-tax debt cost.' },
      { step: 'WACC', marks: 4, expectedKeywords: ['50% equity', '20% preference', '30% debt', '6.5%', '2.4%', '2.25%', '11.15%'], description: 'Apply market value weights and calculate WACC.' }
    ],
    suggestedAnswer: 'Cost of equity under dividend growth model: Ke = D1/P0 + g = ₹10/₹125 + 5% = 8% + 5% = 13%.\n\nCost of preference capital = Preference dividend / Net proceeds = 12% (shares trade at par).\n\nAfter-tax cost of debt = 10%(1 − 25%) = 7.5%.\n\nTotal market value = ₹50 lakh + ₹20 lakh + ₹30 lakh = ₹100 lakh. Weights: Equity 50%, Preference 20%, Debt 30%. WACC = (13% × 50%) + (12% × 20%) + (7.5% × 30%) = 6.5% + 2.4% + 2.25% = 11.15%.'
  },
  {
    id: 'p6x_desc_ratios_01', subjectId: 'p6_fm_sm', chapterId: 'fm_ratios', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Examiner Favorite',
    icaiReference: 'Financial Analysis and Planning — Ratio Analysis',
    questionText: 'The following information relates to Delta Ltd. for the year: Revenue from operations ₹40 lakh; cost of goods sold ₹24 lakh; operating expenses ₹8 lakh; finance cost ₹2 lakh; current assets ₹12 lakh; inventory ₹3 lakh; prepaid expenses ₹1 lakh; current liabilities ₹6 lakh; capital employed ₹20 lakh; EBIT ₹6 lakh. Calculate (i) gross profit ratio, (ii) operating ratio, (iii) quick ratio and (iv) return on capital employed.',
    rubrics: [
      { step: 'Gross profit ratio', marks: 2, expectedKeywords: ['gross profit ₹16 lakh', '40%'], description: 'Calculate gross profit as a percentage of revenue.' },
      { step: 'Operating ratio', marks: 2, expectedKeywords: ['operating cost ₹32 lakh', '80%'], description: 'Calculate cost of goods sold plus operating expenses as a percentage of revenue.' },
      { step: 'Quick ratio', marks: 2, expectedKeywords: ['quick assets ₹8 lakh', '1.33 : 1'], description: 'Exclude inventory and prepaid expenses.' },
      { step: 'ROCE', marks: 2, expectedKeywords: ['EBIT ₹6 lakh', 'capital employed ₹20 lakh', '30%'], description: 'Calculate return on capital employed.' }
    ],
    suggestedAnswer: '1. Gross profit = Revenue ₹40 lakh − COGS ₹24 lakh = ₹16 lakh. Gross profit ratio = 16/40 × 100 = 40%.\n\n2. Operating cost = COGS ₹24 lakh + Operating expenses ₹8 lakh = ₹32 lakh. Operating ratio = 32/40 × 100 = 80%.\n\n3. Quick assets = Current assets ₹12 lakh − Inventory ₹3 lakh − Prepaid expenses ₹1 lakh = ₹8 lakh. Quick ratio = 8/6 = 1.33 : 1.\n\n4. ROCE = EBIT / Capital employed × 100 = 6/20 × 100 = 30%.'
  },
  {
    id: 'p6x_desc_millerorr_01', subjectId: 'p6_fm_sm', chapterId: 'fm_working_capital', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 6, difficulty: 'Standard ICAI',
    icaiReference: 'Cash Management — Miller-Orr Model',
    questionText: 'Explain the Miller-Orr model of cash management. Identify the lower limit, upper limit and return point, and explain how the model balances transaction costs against the opportunity cost of holding cash.',
    rubrics: [
      { step: 'Model purpose and assumptions', marks: 2, expectedKeywords: ['uncertain daily net cash flows', 'transaction cost', 'opportunity cost', 'variance'], description: 'Explain the purpose and key assumptions.' },
      { step: 'Control limits', marks: 2, expectedKeywords: ['lower limit', 'upper limit', 'return point', 'spread'], description: 'Explain the three cash balance levels.' },
      { step: 'Decision rule', marks: 2, expectedKeywords: ['buy securities at upper limit', 'sell securities at lower limit', 'return point'], description: 'Explain the cash adjustment mechanism.' }
    ],
    suggestedAnswer: 'The Miller-Orr model is a stochastic cash management model used where daily net cash flows are uncertain. It balances the fixed transaction cost of buying or selling marketable securities against the opportunity cost of holding cash. The model assumes a specified minimum cash balance, a known transaction cost, an opportunity cost and a variance in daily net cash flows.\n\nThe lower limit is the minimum cash balance set by management. The model calculates an upper control limit and a return point. When the cash balance reaches the upper limit, the firm invests the excess in marketable securities to bring cash back to the return point. When the cash balance reaches the lower limit, the firm sells securities to restore cash to the return point. Within the limits, no transaction is required.'
  },
  {
    id: 'p6x_desc_sm_leadership_01', subjectId: 'p6_fm_sm', chapterId: 'sm_intro', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 8, difficulty: 'Examiner Favorite',
    icaiReference: 'Strategic Management — Strategic Leadership and Stakeholder Management',
    questionText: 'A company is implementing a major digital transformation. Employees fear job losses, suppliers are concerned about new systems, customers expect faster service and regulators require strong data protection. Explain the role of strategic leadership in managing the change and how stakeholder analysis can support implementation.',
    rubrics: [
      { step: 'Strategic leadership role', marks: 3, expectedKeywords: ['anticipate change', 'envision', 'maintain flexibility', 'empower', 'communicate vision'], description: 'Explain the leadership actions required to guide strategic change.' },
      { step: 'Stakeholder identification and analysis', marks: 3, expectedKeywords: ['employees', 'suppliers', 'customers', 'regulators', 'power', 'interest'], description: 'Identify stakeholders and assess their interests and influence.' },
      { step: 'Engagement and implementation', marks: 2, expectedKeywords: ['manage closely', 'keep satisfied', 'keep informed', 'monitor', 'feedback'], description: 'Recommend appropriate stakeholder engagement.' }
    ],
    suggestedAnswer: 'Strategic leadership involves anticipating and interpreting change, developing a compelling vision, maintaining flexibility, making strategic choices and empowering others to implement change. The leader should communicate the purpose of digital transformation, address employee concerns, provide reskilling, secure resources and monitor progress.\n\nStakeholders include employees, suppliers, customers and regulators. Their power and interest should be assessed, for example through Mendelow’s Matrix. High-power/high-interest stakeholders should be managed closely; high-power/low-interest stakeholders kept satisfied; low-power/high-interest stakeholders kept informed; and low-power/low-interest stakeholders monitored.\n\nThe company should engage employees through consultation and training, suppliers through transition planning, customers through service communication and regulators through compliance assurance. Feedback and performance measures should be used to adjust implementation.'
  },
  {
    id: 'p6x_desc_sm_plc_01', subjectId: 'p6_fm_sm', chapterId: 'sm_choices', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 6, difficulty: 'Standard ICAI',
    icaiReference: 'Strategic Choices — Product Life Cycle',
    questionText: 'Explain the four stages of the Product Life Cycle and briefly state the broad marketing or strategic emphasis appropriate at each stage.',
    rubrics: [
      { step: 'Identify stages', marks: 2, expectedKeywords: ['introduction', 'growth', 'maturity', 'decline'], description: 'Identify the four stages in sequence.' },
      { step: 'Strategic emphasis', marks: 3, expectedKeywords: ['build awareness', 'expand distribution', 'defend market share', 'harvest or reposition'], description: 'Explain the broad strategic response at each stage.' },
      { step: 'Limitations', marks: 1, expectedKeywords: ['not every product follows identical pattern', 'external factors'], description: 'Mention that the model is a guide and actual product life cycles vary.' }
    ],
    suggestedAnswer: 'The four stages are introduction, growth, maturity and decline.\n\nIntroduction: sales are low, promotion and customer education are important, and the firm builds awareness and distribution. Growth: sales rise rapidly and competitors enter; the firm improves the product, expands distribution and builds market share. Maturity: sales growth slows and competition is intense; the firm defends share, differentiates, improves efficiency and may seek new uses or segments. Decline: sales and demand fall; the firm may harvest, reposition, focus on a niche or withdraw.\n\nThe Product Life Cycle is a useful planning model but actual life cycles may vary because of technology, customer behaviour, innovation and market conditions.'
  },
  {
    id: 'p6x_desc_sm_control_01', subjectId: 'p6_fm_sm', chapterId: 'sm_exec', type: 'descriptive', importance: 'HIGH',
    source: 'Original Jan 2027 practice question — ICAI syllabus aligned', marks: 6, difficulty: 'Examiner Favorite',
    icaiReference: 'Strategy Implementation and Evaluation — Strategic Control',
    questionText: 'Distinguish between premise control, implementation control, strategic surveillance and special alert control. Give one practical example of each.',
    rubrics: [
      { step: 'Premise and implementation control', marks: 2, expectedKeywords: ['assumptions underlying strategy', 'milestones', 'projects', 'strategic thrusts'], description: 'Distinguish premise and implementation control.' },
      { step: 'Surveillance and special alert control', marks: 2, expectedKeywords: ['broad monitoring', 'unexpected events', 'crisis', 'rapid response'], description: 'Distinguish strategic surveillance and special alert control.' },
      { step: 'Examples', marks: 2, expectedKeywords: ['inflation assumptions', 'project milestone', 'competitor innovation', 'crisis event'], description: 'Provide relevant examples for the control types.' }
    ],
    suggestedAnswer: 'Premise control checks whether the assumptions and premises on which a strategy was based remain valid, for example reviewing whether expected inflation and market demand assumptions still hold. Implementation control evaluates whether strategic projects, milestones and initiatives are proceeding as planned, for example monitoring the rollout of a new distribution network.\n\nStrategic surveillance is broad monitoring of internal and external information to identify unexpected developments that may affect strategy, such as a competitor’s disruptive innovation. Special alert control is a rapid reassessment of strategy triggered by a sudden, unexpected event or crisis, such as a major regulatory ban or natural disaster. These controls help management identify deviations and take timely corrective action.'
  }
];
