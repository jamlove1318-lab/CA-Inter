import { CaseStudyQuestion } from '../types/question';

/** Original integrated practice cases written for January 2027 preparation. */
export const PAPER56_EXTRA_CASE_STUDIES: CaseStudyQuestion[] = [
  {
    id: 'p5x_case_audit_risk_01',
    subjectId: 'p5_audit',
    chapterId: 'risk_assessment',
    title: 'Integrated Audit Case — Northstar Consumer Products Ltd.',
    source: 'Original January 2027 integrated practice case — ICAI syllabus aligned, not an official ICAI case',
    importance: 'HIGH',
    totalMarks: 15,
    scenarioText: `Northstar Consumer Products Ltd. manufactures and sells household appliances through distributors and online channels. You are the statutory auditor for the year ended 31 March 2026. During planning and fieldwork, your team notes the following:

1. The company recorded a 38% increase in revenue in the final ten days of March. Several large dispatches were made under bill-and-hold arrangements and some goods remained in the company’s warehouse.
2. The finance director has administrator access to the accounting system and posted several manual journal entries on 31 March. The entries were approved after posting.
3. The company’s largest debtor has not replied to a positive external confirmation. Management asks the auditor not to contact the customer again because the relationship is sensitive.
4. Inventory is held at two third-party logistics warehouses. One warehouse has provided a statement of quantities, but no information about damaged or obsolete goods.
5. Management has provided a written representation that all liabilities have been recorded, but the audit team has identified an unrecorded legal claim that may be material.
6. The audit team is considering whether the revenue cut-off and inventory valuation matters require modification of the audit opinion.`,
    mcqs: [
      {
        id: 'p5x_case1_mcq1', subjectId: 'p5_audit', chapterId: 'risk_assessment', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 1', marks: 2, difficulty: 'Examiner Favorite',
        icaiReference: 'SA 315 and SA 240',
        questionText: 'Which matter most clearly indicates a risk of material misstatement due to possible premature revenue recognition?',
        options: [
          { id: 'a', text: 'The use of two third-party warehouses' },
          { id: 'b', text: 'A 38% increase in revenue in the final ten days, including bill-and-hold dispatches' },
          { id: 'c', text: 'The company sells through distributors' },
          { id: 'd', text: 'Management has provided a written representation'
          }
        ],
        correctOptionId: 'b',
        trapNote: 'A year-end spike and bill-and-hold arrangements require careful evaluation of transfer of control and cut-off.',
        explanation: 'The unusual year-end revenue increase and bill-and-hold arrangements may indicate premature or fictitious revenue recognition. The auditor should assess the relevant risks and test whether the recognition criteria and cut-off are satisfied.'
      },
      {
        id: 'p5x_case1_mcq2', subjectId: 'p5_audit', chapterId: 'audit_evidence', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 2', marks: 2, difficulty: 'Standard ICAI',
        icaiReference: 'SA 505 — External Confirmations',
        questionText: 'Management refuses further external confirmation of the major debtor. What should the auditor do?',
        options: [
          { id: 'a', text: 'Accept management’s refusal and treat the balance as confirmed' },
          { id: 'b', text: 'Inquire into management’s reasons, evaluate their validity, and perform alternative procedures where appropriate' },
          { id: 'c', text: 'Automatically issue a disclaimer of opinion' },
          { id: 'd', text: 'Remove the debtor from the audit sample'
          }
        ],
        correctOptionId: 'b',
        trapNote: 'Management refusal is not a substitute for evidence; it requires evaluation and further procedures.',
        explanation: 'Under SA 505, the auditor should inquire into management’s reasons for refusing the request, seek evidence about their validity and reasonableness, evaluate implications for risk and perform alternative procedures. If sufficient appropriate evidence cannot be obtained, the auditor considers the effect on the opinion.'
      },
      {
        id: 'p5x_case1_mcq3', subjectId: 'p5_audit', chapterId: 'audit_documentation', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 3', marks: 2, difficulty: 'Examiner Favorite',
        icaiReference: 'SA 230 — Audit Documentation',
        questionText: 'What is the principal documentation concern arising from the finance director’s administrator access and post-posting approvals?',
        options: [
          { id: 'a', text: 'There is no audit risk if the journal entries are balanced' },
          { id: 'b', text: 'The auditor should document the assessed risk, procedures performed, evidence obtained and conclusions regarding management override' },
          { id: 'c', text: 'Only the IT department is responsible for documenting the auditor’s work' },
          { id: 'd', text: 'The auditor may rely only on management representation'
          }
        ],
        correctOptionId: 'b',
        trapNote: 'The audit file must show the reasoning and evidence supporting the auditor’s response to the identified risk.',
        explanation: 'The finance director’s privileged access and approval after posting indicate a potential management-override risk. The auditor documents the risk assessment, journal-entry testing, evidence, significant judgments and conclusions in accordance with SA 230.'
      },
      {
        id: 'p5x_case1_mcq4', subjectId: 'p5_audit', chapterId: 'audit_fs_items', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 4', marks: 2, difficulty: 'Standard ICAI',
        icaiReference: 'SA 501 — Inventory Held by Third Parties',
        questionText: 'The warehouse statement confirms quantities but does not address damaged or obsolete inventory. Which conclusion is most appropriate?',
        options: [
          { id: 'a', text: 'The statement alone proves both existence and valuation' },
          { id: 'b', text: 'The auditor should obtain evidence about condition and valuation through inspection, subsequent sales or other appropriate procedures' },
          { id: 'c', text: 'Inventory held by third parties is outside the scope of audit' },
          { id: 'd', text: 'The auditor should assume all inventory is saleable'
          }
        ],
        correctOptionId: 'b',
        trapNote: 'Quantity confirmation is not sufficient evidence of condition or net realisable value.',
        explanation: 'The auditor must obtain evidence not only of quantities but also of condition and valuation. This may include inspection, third-party confirmation of condition, subsequent sales, ageing reports and assessment of net realisable value.'
      }
    ],
    descriptiveQuestions: [
      {
        id: 'p5x_case1_desc1', subjectId: 'p5_audit', chapterId: 'audit_report', type: 'descriptive', importance: 'HIGH',
        source: 'Original integrated case — application question', marks: 7, difficulty: 'Examiner Favorite',
        icaiReference: 'SA 705, SA 700 and SA 706',
        questionText: 'Explain how the auditor should evaluate the unrecorded legal claim and the revenue cut-off issues when deciding whether a modified opinion is required. Distinguish between a material but not pervasive misstatement, a material and pervasive misstatement, and an inability to obtain sufficient appropriate audit evidence.',
        rubrics: [
          { step: 'Evaluate misstatements and evidence', marks: 2, expectedKeywords: ['sufficient appropriate audit evidence', 'materiality', 'pervasiveness', 'unrecorded liability', 'revenue cut-off'], mandatoryCitations: ['SA 450', 'SA 705'], description: 'Explain the evaluation of identified misstatements and any evidence limitation.' },
          { step: 'Choose the appropriate opinion', marks: 3, expectedKeywords: ['qualified opinion', 'adverse opinion', 'disclaimer of opinion', 'material but not pervasive', 'material and pervasive'], mandatoryCitations: ['SA 705'], description: 'Distinguish the outcomes based on whether evidence is obtained and whether effects are pervasive.' },
          { step: 'Reporting and communication', marks: 2, expectedKeywords: ['Basis for Qualified Opinion', 'Basis for Adverse Opinion', 'Basis for Disclaimer', 'those charged with governance'], mandatoryCitations: ['SA 700', 'SA 705'], description: 'Explain the reporting section and communication requirements.' }
        ],
        suggestedAnswer: 'The auditor should first obtain sufficient appropriate evidence about the legal claim, including legal correspondence, external legal confirmation where appropriate, board minutes and management’s assessment. The auditor should also test revenue cut-off and bill-and-hold arrangements by examining contracts, customer acceptance, dispatch records, storage arrangements and whether control has transferred under the applicable reporting framework. Identified misstatements are accumulated and evaluated under SA 450.\n\nIf sufficient evidence is obtained and the misstatement is material but not pervasive, a qualified opinion is appropriate. If the misstatement is both material and pervasive, an adverse opinion is appropriate. If sufficient appropriate evidence cannot be obtained and the possible effects could be material but not pervasive, a qualified opinion due to limitation of scope is appropriate; if the possible effects could be both material and pervasive, a disclaimer of opinion is appropriate.\n\nThe auditor should describe the matter in the appropriate Basis for Modified Opinion section, quantify the effects where practicable, and communicate significant findings and deficiencies to those charged with governance. A written representation does not replace other audit evidence.'
      }
    ]
  },
  {
    id: 'p6x_case_fm_01',
    subjectId: 'p6_fm_sm',
    chapterId: 'fm_cost_capital',
    title: 'Integrated Financial Management Case — Vistara Mobility Ltd.',
    source: 'Original January 2027 integrated practice case — ICAI syllabus aligned, not an official ICAI case',
    importance: 'HIGH',
    totalMarks: 15,
    scenarioText: `Vistara Mobility Ltd. is evaluating a new electric two-wheeler component project. The finance team has compiled the following information:

1. Existing capital structure at market values: equity ₹60 crore and debt ₹40 crore.
2. Risk-free rate is 6%, expected market return is 14%, and the equity beta of the existing business is 1.20. The new project is assessed as having a beta of 1.50 because its operating risk differs from the existing business.
3. The debt carries a pre-tax cost of 10%. The corporate tax rate is 25%.
4. The new project requires an initial outlay of ₹15 crore. The present value of expected project cash inflows, discounted at the project-specific required return, is ₹16.50 crore.
5. The company’s current degree of operating leverage is 1.50 and degree of financial leverage is 1.20.
6. The board wants the investment decision to reflect the project’s risk rather than blindly applying the company’s existing WACC.`,
    mcqs: [
      {
        id: 'p6x_casefm_mcq1', subjectId: 'p6_fm_sm', chapterId: 'fm_cost_capital', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 1', marks: 2, difficulty: 'Examiner Favorite',
        icaiReference: 'CAPM — Project-specific Cost of Equity',
        questionText: 'Using the project beta of 1.50, what is the project-specific cost of equity under CAPM?',
        options: [
          { id: 'a', text: '16.0%' },
          { id: 'b', text: '18.0%' },
          { id: 'c', text: '14.4%' },
          { id: 'd', text: '20.0%'
          }
        ],
        correctOptionId: 'b',
        trapNote: 'Use the project beta, not the existing business beta of 1.20.',
        explanation: 'Project cost of equity = Rf + β(Rm − Rf) = 6% + 1.50(14% − 6%) = 6% + 12% = 18%.'
      },
      {
        id: 'p6x_casefm_mcq2', subjectId: 'p6_fm_sm', chapterId: 'fm_cost_capital', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 2', marks: 2, difficulty: 'Standard ICAI',
        icaiReference: 'WACC — Market Value Weights',
        questionText: 'Using the existing company capital structure and existing business beta of 1.20, what is the company’s WACC?',
        options: [
          { id: 'a', text: '12.36%' },
          { id: 'b', text: '12.84%' },
          { id: 'c', text: '13.20%' },
          { id: 'd', text: '14.00%'
          }
        ],
        correctOptionId: 'a',
        trapNote: 'Existing cost of equity = 6% + 1.20 × 8% = 15.6%; after-tax debt cost = 7.5%.',
        explanation: 'Ke = 6% + 1.20(14% − 6%) = 15.6%. After-tax Kd = 10%(1 − 25%) = 7.5%. WACC = 60% × 15.6% + 40% × 7.5% = 9.36% + 3.00% = 12.36%.'
      },
      {
        id: 'p6x_casefm_mcq3', subjectId: 'p6_fm_sm', chapterId: 'fm_cap_budgeting', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 3', marks: 2, difficulty: 'Standard ICAI',
        icaiReference: 'Investment Decisions — Net Present Value',
        questionText: 'What is the project’s NPV based on the information given?',
        options: [
          { id: 'a', text: 'Negative ₹1.50 crore' },
          { id: 'b', text: 'Zero' },
          { id: 'c', text: 'Positive ₹1.50 crore' },
          { id: 'd', text: 'Positive ₹16.50 crore'
          }
        ],
        correctOptionId: 'c',
        trapNote: 'NPV is the present value of inflows less the initial outlay.',
        explanation: 'NPV = ₹16.50 crore − ₹15.00 crore = positive ₹1.50 crore. A positive NPV indicates value creation at the discount rate used.'
      },
      {
        id: 'p6x_casefm_mcq4', subjectId: 'p6_fm_sm', chapterId: 'fm_leverages', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 4', marks: 2, difficulty: 'Standard ICAI',
        icaiReference: 'Combined Leverage',
        questionText: 'If sales increase by 10%, what is the expected percentage change in EPS, assuming the leverage measures remain constant?',
        options: [
          { id: 'a', text: '12%' },
          { id: 'b', text: '15%' },
          { id: 'c', text: '18%' },
          { id: 'd', text: '20%'
          }
        ],
        correctOptionId: 'c',
        trapNote: 'DCL = DOL × DFL; multiply the combined leverage by the percentage change in sales.',
        explanation: 'DCL = 1.50 × 1.20 = 1.80. Percentage change in EPS = 1.80 × 10% = 18%.'
      }
    ],
    descriptiveQuestions: [
      {
        id: 'p6x_casefm_desc1', subjectId: 'p6_fm_sm', chapterId: 'fm_cost_capital', type: 'descriptive', importance: 'HIGH',
        source: 'Original integrated case — application question', marks: 7, difficulty: 'Examiner Favorite',
        icaiReference: 'Cost of Capital and Investment Decisions',
        questionText: 'Explain why the company should consider a project-specific discount rate rather than automatically using its existing WACC. Calculate the project-specific cost of equity using CAPM and comment on the NPV result given in the case.',
        rubrics: [
          { step: 'Explain project-specific risk', marks: 2, expectedKeywords: ['different business risk', 'project beta', 'existing WACC may misstate risk'], mandatoryCitations: ['CAPM'], description: 'Explain why the existing company WACC may not be appropriate for a project with different risk.' },
          { step: 'Project cost of equity', marks: 2, expectedKeywords: ['6%', '1.50', '8%', '18%'], description: 'Calculate the project-specific cost of equity.' },
          { step: 'NPV interpretation', marks: 3, expectedKeywords: ['₹1.50 crore', 'positive NPV', 'accept', 'required return'], description: 'Interpret the NPV and make a reasoned recommendation.' }
        ],
        suggestedAnswer: 'The existing WACC reflects the average risk of the company’s existing operations. The new project has a different business risk, as indicated by its higher project beta. Using the existing WACC could understate or overstate the required return and lead to an incorrect investment decision. A project-specific discount rate should be used where the project’s risk differs materially from the existing business.\n\nProject cost of equity = Rf + β(Rm − Rf) = 6% + 1.50(14% − 6%) = 18%.\n\nThe project NPV is ₹16.50 crore − ₹15 crore = positive ₹1.50 crore. Since the present value of inflows exceeds the initial investment at the project-specific required return, the project is expected to add value and should be accepted, subject to consideration of other strategic and implementation factors.'
      }
    ]
  },
  {
    id: 'p6x_case_sm_01',
    subjectId: 'p6_fm_sm',
    chapterId: 'sm_analysis',
    title: 'Strategic Management Case — Aranya Foods Ltd.',
    source: 'Original January 2027 integrated practice case — ICAI syllabus aligned, not an official ICAI case',
    importance: 'HIGH',
    totalMarks: 15,
    scenarioText: `Aranya Foods Ltd. is a regional packaged-food company considering expansion into ready-to-eat healthy meals. The board has identified the following developments:

1. Government policy is encouraging food processing and cold-chain investment, while new food-safety labelling rules are expected.
2. Consumers are increasingly seeking convenient, healthier products, but are price-sensitive.
3. Two large national brands are entering the region. The company depends on three specialised packaging suppliers, and changing suppliers would require new product testing.
4. Aranya owns a trusted regional brand, has strong retailer relationships and a proprietary recipe-development process. However, its production planning is fragmented and employee turnover in quality control is high.
5. Management is considering three options: sell existing products in a neighbouring state, launch a new healthy-meal range for existing customers, or enter an unrelated frozen-dessert business in a new region.`,
    mcqs: [
      {
        id: 'p6x_casesm_mcq1', subjectId: 'p6_fm_sm', chapterId: 'sm_analysis', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 1', marks: 2, difficulty: 'Standard ICAI',
        icaiReference: 'PESTEL — Political and Legal Factors',
        questionText: 'The new food-safety labelling rules should primarily be analysed under which PESTEL dimension?',
        options: [
          { id: 'a', text: 'Legal' },
          { id: 'b', text: 'Social' },
          { id: 'c', text: 'Technological' },
          { id: 'd', text: 'Demographic'
          }
        ],
        correctOptionId: 'a',
        trapNote: 'Government policy and regulation can be political/legal; mandatory labelling rules are most directly legal.',
        explanation: 'Mandatory food-safety labelling rules are regulatory requirements and should be analysed primarily under the legal dimension of PESTEL.'
      },
      {
        id: 'p6x_casesm_mcq2', subjectId: 'p6_fm_sm', chapterId: 'sm_analysis', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 2', marks: 2, difficulty: 'Examiner Favorite',
        icaiReference: 'Porter’s Five Forces — Supplier Power',
        questionText: 'Dependence on three specialised packaging suppliers and high switching costs most directly increase which force?',
        options: [
          { id: 'a', text: 'Threat of substitutes' },
          { id: 'b', text: 'Bargaining power of suppliers' },
          { id: 'c', text: 'Bargaining power of buyers' },
          { id: 'd', text: 'Threat of new entrants'
          }
        ],
        correctOptionId: 'b',
        trapNote: 'Supplier concentration and high switching costs strengthen suppliers’ negotiating position.',
        explanation: 'A limited number of specialised suppliers and high switching costs increase supplier bargaining power.'
      },
      {
        id: 'p6x_casesm_mcq3', subjectId: 'p6_fm_sm', chapterId: 'sm_internal', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 3', marks: 2, difficulty: 'Standard ICAI',
        icaiReference: 'Internal Analysis — Resources and Capabilities',
        questionText: 'Which of the following is a weakness identified from the company’s internal environment?',
        options: [
          { id: 'a', text: 'Trusted regional brand' },
          { id: 'b', text: 'Strong retailer relationships' },
          { id: 'c', text: 'Fragmented production planning and high quality-control employee turnover' },
          { id: 'd', text: 'Proprietary recipe-development process'
          }
        ],
        correctOptionId: 'c',
        trapNote: 'Strengths and weaknesses are internal factors; opportunities and threats are external.',
        explanation: 'Fragmented production planning and high employee turnover are internal weaknesses. Brand reputation, retailer relationships and proprietary processes are potential strengths.'
      },
      {
        id: 'p6x_casesm_mcq4', subjectId: 'p6_fm_sm', chapterId: 'sm_choices', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 4', marks: 2, difficulty: 'Standard ICAI',
        icaiReference: 'Ansoff Matrix — Product-Market Growth',
        questionText: 'Launching a new healthy-meal range for the company’s existing customers is which Ansoff strategy?',
        options: [
          { id: 'a', text: 'Market penetration' },
          { id: 'b', text: 'Market development' },
          { id: 'c', text: 'Product development' },
          { id: 'd', text: 'Diversification'
          }
        ],
        correctOptionId: 'c',
        trapNote: 'New product + existing market = product development.',
        explanation: 'Product development involves introducing new products to existing markets or customer groups.'
      }
    ],
    descriptiveQuestions: [
      {
        id: 'p6x_casesm_desc1', subjectId: 'p6_fm_sm', chapterId: 'sm_choices', type: 'descriptive', importance: 'HIGH',
        source: 'Original integrated case — application question', marks: 7, difficulty: 'Examiner Favorite',
        icaiReference: 'Strategic Choices — Ansoff Matrix and Risk',
        questionText: 'Classify the three strategic options under the Ansoff Matrix and compare their relative risk. Recommend which option should receive the most careful feasibility assessment before implementation.',
        rubrics: [
          { step: 'Classify the three options', marks: 3, expectedKeywords: ['market development', 'product development', 'diversification'], description: 'Correctly classify each strategic option.' },
          { step: 'Compare risk', marks: 2, expectedKeywords: ['diversification highest risk', 'new products', 'new markets', 'market development'], description: 'Compare the risk of the strategic alternatives.' },
          { step: 'Recommendation', marks: 2, expectedKeywords: ['feasibility', 'resources', 'capabilities', 'risk assessment'], description: 'Give a justified recommendation based on the case facts.' }
        ],
        suggestedAnswer: 'Selling existing products in a neighbouring state is market development because existing products are being taken to a new market. Launching a new healthy-meal range for existing customers is product development because a new product is offered in an existing market. Entering an unrelated frozen-dessert business in a new region is diversification because both the product and market are new.\n\nDiversification generally carries the highest risk because the organisation moves into unfamiliar products and markets simultaneously. Market development involves a new market but an established product, while product development uses existing customer knowledge but requires successful product innovation. The unrelated frozen-dessert option therefore requires the most extensive feasibility assessment of resources, capabilities, market knowledge, investment and competitive conditions. The final choice should be based on strategic fit and the company’s ability to execute, not on growth potential alone.'
      }
    ]
  },
  {
    id: 'p5x_case_bank_audit_02',
    subjectId: 'p5_audit',
    chapterId: 'audit_banks',
    title: 'Integrated Bank Audit Case — Western Mercantile Bank',
    source: 'Original January 2027 integrated practice case — ICAI syllabus aligned, not an official ICAI case',
    importance: 'HIGH',
    totalMarks: 15,
    scenarioText: `You are part of the statutory branch audit team of Western Mercantile Bank for the year ended 31 March 2026. The branch has a large advances portfolio. Your review identifies these matters:

1. A non-agricultural term loan has an instalment of principal overdue for 104 days. The branch continues to recognise interest income on accrual basis.
2. A cash-credit account has remained continuously above the drawing power for 96 days. The latest stock statement is five months old and no recent stock inspection report is available.
3. The borrower has not submitted updated financial statements, and the account has been renewed without a fresh credit appraisal.
4. The branch manager states that the accounts should remain standard because the borrowers have valuable collateral security.
5. The audit team must assess asset classification, income recognition, drawing power, security and provisioning under the applicable RBI prudential norms.`,
    mcqs: [
      {
        id: 'p5x_casebank_mcq1', subjectId: 'p5_audit', chapterId: 'audit_banks', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 1', marks: 2, difficulty: 'Examiner Favorite',
        icaiReference: 'RBI Prudential Norms — NPA Classification',
        questionText: 'How should the non-agricultural term loan with an instalment overdue for 104 days generally be classified, assuming no exception applies?',
        options: [
          { id: 'a', text: 'Standard asset because collateral is available' },
          { id: 'b', text: 'Non-performing asset, ordinarily initially classified as sub-standard subject to applicable norms' },
          { id: 'c', text: 'Doubtful asset automatically on the 91st day' },
          { id: 'd', text: 'Loss asset automatically on the 91st day'
          }
        ],
        correctOptionId: 'b',
        trapNote: 'More than 90 days overdue generally triggers NPA classification; collateral does not prevent NPA classification.',
        explanation: 'A non-agricultural term loan is generally classified as NPA when principal or interest remains overdue for more than 90 days. It is ordinarily initially classified as sub-standard, subject to the applicable RBI prudential norms.'
      },
      {
        id: 'p5x_casebank_mcq2', subjectId: 'p5_audit', chapterId: 'audit_banks', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 2', marks: 2, difficulty: 'Standard ICAI',
        icaiReference: 'RBI Prudential Norms — Cash Credit and Overdraft Accounts',
        questionText: 'The cash-credit balance has continuously exceeded drawing power for 96 days. What is the principal classification concern?',
        options: [
          { id: 'a', text: 'The account may be out of order and require NPA classification under the applicable RBI criteria' },
          { id: 'b', text: 'The account automatically becomes a loss asset' },
          { id: 'c', text: 'The account must remain standard if the borrower has inventory' },
          { id: 'd', text: 'The auditor should ignore drawing power if the account is secured'
          }
        ],
        correctOptionId: 'a',
        trapNote: 'Continuous excess over sanctioned limit or drawing power for 90 days is a key out-of-order indicator.',
        explanation: 'A cash-credit or overdraft account may be out of order where the outstanding balance continuously exceeds the sanctioned limit or drawing power for 90 days, or other specified RBI criteria are met. The account therefore requires NPA classification assessment.'
      },
      {
        id: 'p5x_casebank_mcq3', subjectId: 'p5_audit', chapterId: 'audit_banks', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 3', marks: 2, difficulty: 'Standard ICAI',
        icaiReference: 'RBI Prudential Norms — Income Recognition',
        questionText: 'How should interest on an account classified as an NPA generally be recognised?',
        options: [
          { id: 'a', text: 'On accrual basis in all cases' },
          { id: 'b', text: 'Only when realised, subject to the applicable RBI directions; unrealised interest should not remain recognised as income' },
          { id: 'c', text: 'At the time the loan is sanctioned' },
          { id: 'd', text: 'Only when collateral is sold'
          }
        ],
        correctOptionId: 'b',
        trapNote: 'NPA interest is generally recognised on realisation, not merely because it has accrued contractually.',
        explanation: 'Under RBI prudential norms, income on NPAs is generally recognised on realisation rather than on accrual. Unrealised interest recognised earlier may need reversal or adjustment in accordance with the applicable directions.'
      },
      {
        id: 'p5x_casebank_mcq4', subjectId: 'p5_audit', chapterId: 'audit_banks', type: 'mcq', importance: 'HIGH',
        source: 'Original integrated case — question 4', marks: 2, difficulty: 'Standard ICAI',
        icaiReference: 'Audit of Bank Advances — Drawing Power',
        questionText: 'Which audit evidence is most directly relevant to verifying the drawing power of the cash-credit account?',
        options: [
          { id: 'a', text: 'Current stock and book-debt statements, eligibility calculations, prescribed margins and supporting inspection evidence' },
          { id: 'b', text: 'Only the borrower’s marketing brochure' },
          { id: 'c', text: 'The previous year’s audit report without current records' },
          { id: 'd', text: 'A management representation without supporting evidence'
          }
        ],
        correctOptionId: 'a',
        trapNote: 'Drawing power must be supported by current eligible security information and correct margin calculations.',
        explanation: 'The auditor verifies current stock and book-debt statements, excludes ineligible items, checks prescribed margins and compares the calculated drawing power with the outstanding balance. Inspection reports and other supporting records are also relevant.'
      }
    ],
    descriptiveQuestions: [
      {
        id: 'p5x_casebank_desc1', subjectId: 'p5_audit', chapterId: 'audit_banks', type: 'descriptive', importance: 'HIGH',
        source: 'Original integrated case — application question', marks: 7, difficulty: 'Examiner Favorite',
        icaiReference: 'Audit of Bank Advances — Classification, Income Recognition and Provisioning',
        questionText: 'Explain the audit procedures the branch auditor should perform in relation to the term loan and cash-credit account. Include asset classification, income recognition, drawing power and provisioning considerations.',
        rubrics: [
          { step: 'Classification and out-of-order assessment', marks: 3, expectedKeywords: ['term loan overdue more than 90 days', 'NPA', 'cash credit out of order', '96 days', 'stale stock statements'], mandatoryCitations: ['RBI prudential norms'], description: 'Apply the NPA and out-of-order criteria to both accounts.' },
          { step: 'Income recognition and evidence', marks: 2, expectedKeywords: ['interest on NPA on realisation', 'reverse unrealised interest', 'sanction documents', 'account operations'], mandatoryCitations: ['RBI prudential norms'], description: 'Explain income recognition and key audit evidence.' },
          { step: 'Drawing power and provisioning', marks: 2, expectedKeywords: ['current stock statements', 'margins', 'eligible security', 'classification-based provision'], mandatoryCitations: ['RBI prudential norms'], description: 'Describe verification of drawing power and provision.' }
        ],
        suggestedAnswer: 'The term-loan instalment is overdue for 104 days. For a non-agricultural term loan, principal or interest overdue for more than 90 days generally results in NPA classification, subject to applicable RBI directions. The availability of collateral does not prevent NPA classification. The auditor should verify due dates, repayments, overdue status and the date on which the account became NPA.\n\nThe cash-credit account has continuously exceeded drawing power for 96 days. The auditor should assess whether it is out of order under RBI criteria, including continuous excess over sanctioned limit or drawing power for 90 days. Stale stock statements and absence of inspection evidence require further procedures and may make the drawing power calculation unreliable. The auditor should examine current stock and book-debt statements, exclude ineligible items, verify margins and inspect supporting security records.\n\nInterest on NPA accounts is generally recognised on realisation rather than accrual. The auditor should verify that unrealised interest is not recognised as income and that any required reversal is recorded. Finally, the auditor verifies asset classification and recalculates the provision required under the applicable RBI prudential norms.'
      }
    ]
  }
];
