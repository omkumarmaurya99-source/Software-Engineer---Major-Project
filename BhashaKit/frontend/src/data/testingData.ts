import { TestCase } from '../types';

export interface BvaRow {
  id: string;
  field: string;
  boundaryType: string;
  testValue: string;
  expectedValid: boolean;
  reason: string;
}

export const BVA_STRING_LENGTH_CASES: BvaRow[] = [
  { id: 'BVA-S1', field: 'CTA Button String (1–120 chars)', boundaryType: 'Min - 1', testValue: '0 chars ("")', expectedValid: false, reason: 'Empty translation rejected' },
  { id: 'BVA-S2', field: 'CTA Button String (1–120 chars)', boundaryType: 'Min', testValue: '1 char ("अ")', expectedValid: true, reason: 'Minimum valid non-empty glyph' },
  { id: 'BVA-S3', field: 'CTA Button String (1–120 chars)', boundaryType: 'Min + 1', testValue: '2 chars ("ख़")', expectedValid: true, reason: 'Valid short label' },
  { id: 'BVA-S4', field: 'CTA Button String (1–120 chars)', boundaryType: 'Nominal', testValue: '18 chars ("कार्टमध्ये टाका")', expectedValid: true, reason: 'Typical Marathi button label' },
  { id: 'BVA-S5', field: 'CTA Button String (1–120 chars)', boundaryType: 'Max - 1', testValue: '119 chars', expectedValid: true, reason: 'Fits within upper bound' },
  { id: 'BVA-S6', field: 'CTA Button String (1–120 chars)', boundaryType: 'Max', testValue: '120 chars', expectedValid: true, reason: 'Exact upper boundary allowed' },
  { id: 'BVA-S7', field: 'CTA Button String (1–120 chars)', boundaryType: 'Max + 1', testValue: '121 chars', expectedValid: false, reason: 'Exceeds maxLength; triggers overflow rework' },
];

export const BVA_LAYOUT_WIDTH_CASES: BvaRow[] = [
  { id: 'BVA-W1', field: 'Mobile CTA Container Width (120–320 px)', boundaryType: 'Min - 1', testValue: '119 px', expectedValid: false, reason: 'Tamil/Telugu label wraps awkwardly or clips' },
  { id: 'BVA-W2', field: 'Mobile CTA Container Width (120–320 px)', boundaryType: 'Min', testValue: '120 px', expectedValid: true, reason: 'Minimum safe mobile button width' },
  { id: 'BVA-W3', field: 'Mobile CTA Container Width (120–320 px)', boundaryType: 'Min + 1', testValue: '121 px', expectedValid: true, reason: 'Valid safe width' },
  { id: 'BVA-W4', field: 'Mobile CTA Container Width (120–320 px)', boundaryType: 'Nominal', testValue: '220 px', expectedValid: true, reason: 'Standard card action width' },
  { id: 'BVA-W5', field: 'Mobile CTA Container Width (120–320 px)', boundaryType: 'Max - 1', testValue: '319 px', expectedValid: true, reason: 'Fits 375px mobile viewport with padding' },
  { id: 'BVA-W6', field: 'Mobile CTA Container Width (120–320 px)', boundaryType: 'Max', testValue: '320 px', expectedValid: true, reason: 'Exact safe max inside 375px viewport' },
  { id: 'BVA-W7', field: 'Mobile CTA Container Width (120–320 px)', boundaryType: 'Max + 1', testValue: '321 px', expectedValid: false, reason: 'Causes horizontal overflow on compact screens' },
];

export interface EctPartition {
  id: string;
  parameter: string;
  partitionType: 'Valid Equivalence Class' | 'Invalid Equivalence Class';
  classRule: string;
  representativeInput: string;
  expectedOutcome: string;
}

export const ECT_PARTITIONS: EctPartition[] = [
  {
    id: 'ECT-1',
    parameter: 'Language Code Selector',
    partitionType: 'Valid Equivalence Class',
    classRule: 'code ∈ {en, hi, mr, ta, te, bn, kn, gu}',
    representativeInput: '"ta" (Tamil)',
    expectedOutcome: 'Switches storefront UI & catalog to Tamil within ≤300ms',
  },
  {
    id: 'ECT-2',
    parameter: 'Language Code Selector',
    partitionType: 'Invalid Equivalence Class',
    classRule: 'code ∉ supported 8 codes (e.g., "fr", "xx")',
    representativeInput: '"fr"',
    expectedOutcome: 'Rejects unsupported code and falls back safely to Hindi/English',
  },
  {
    id: 'ECT-3',
    parameter: 'Language Code Selector',
    partitionType: 'Invalid Equivalence Class',
    classRule: 'Empty, null, or malformed script injection',
    representativeInput: '"" or "<script>"',
    expectedOutcome: 'Sanitized & ignored; retains active valid language state',
  },
  {
    id: 'ECT-4',
    parameter: 'Shopping Cart Quantity',
    partitionType: 'Valid Equivalence Class',
    classRule: 'Integer 1 ≤ qty ≤ 10',
    representativeInput: '3',
    expectedOutcome: 'Updates line-item quantity and recalculates INR subtotal',
  },
  {
    id: 'ECT-5',
    parameter: 'Shopping Cart Quantity',
    partitionType: 'Invalid Equivalence Class',
    classRule: 'qty ≤ 0 (zero or negative)',
    representativeInput: '0 or -2',
    expectedOutcome: 'Blocked by stepper / removes item cleanly; never negative total',
  },
  {
    id: 'ECT-6',
    parameter: 'Shopping Cart Quantity',
    partitionType: 'Invalid Equivalence Class',
    classRule: 'qty > 10 or non-integer',
    representativeInput: '12 or 1.5',
    expectedOutcome: 'Clamped / rejected with max-quantity per order validation',
  },
];

export interface DecisionTableRule {
  ruleId: string;
  c1TargetPublished: 'Y' | 'N';
  c2HindiPublished: 'Y' | 'N';
  c3EnglishExists: 'Y' | 'N';
  actionTaken: string;
  badgeShown: string;
  qaAlertLogged: boolean;
}

export const FALLBACK_DECISION_TABLE: DecisionTableRule[] = [
  { ruleId: 'R1', c1TargetPublished: 'Y', c2HindiPublished: 'Y', c3EnglishExists: 'Y', actionTaken: 'Render Target Language String', badgeShown: 'Native', qaAlertLogged: false },
  { ruleId: 'R2', c1TargetPublished: 'Y', c2HindiPublished: 'Y', c3EnglishExists: 'N', actionTaken: 'Render Target Language String', badgeShown: 'Native', qaAlertLogged: false },
  { ruleId: 'R3', c1TargetPublished: 'Y', c2HindiPublished: 'N', c3EnglishExists: 'Y', actionTaken: 'Render Target Language String', badgeShown: 'Native', qaAlertLogged: false },
  { ruleId: 'R4', c1TargetPublished: 'Y', c2HindiPublished: 'N', c3EnglishExists: 'N', actionTaken: 'Render Target Language String', badgeShown: 'Native', qaAlertLogged: false },
  { ruleId: 'R5', c1TargetPublished: 'N', c2HindiPublished: 'Y', c3EnglishExists: 'Y', actionTaken: 'Fallback to Published Hindi (hi)', badgeShown: 'HI Fallback', qaAlertLogged: true },
  { ruleId: 'R6', c1TargetPublished: 'N', c2HindiPublished: 'Y', c3EnglishExists: 'N', actionTaken: 'Fallback to Published Hindi (hi)', badgeShown: 'HI Fallback', qaAlertLogged: true },
  { ruleId: 'R7', c1TargetPublished: 'N', c2HindiPublished: 'N', c3EnglishExists: 'Y', actionTaken: 'Fallback to English Source (en)', badgeShown: 'EN Fallback', qaAlertLogged: true },
  { ruleId: 'R8', c1TargetPublished: 'N', c2HindiPublished: 'N', c3EnglishExists: 'N', actionTaken: 'Render [missing:key] & Raise Critical QA Error', badgeShown: 'Missing Key', qaAlertLogged: true },
];

export const FORMAL_TEST_CASES: TestCase[] = [
  {
    id: 'TC-BVA-01',
    technique: 'BVA',
    title: 'UI String Character Length Boundary Validation',
    requirementId: 'FR-07, FR-08',
    inputSummary: '0, 1, 120, 121 chars on Translation Studio editor',
    expectedResult: '1 & 120 accepted; 0 & 121 flagged invalid',
    simulatedActual: '1 & 120 valid; 0 & 121 rejected with boundary alert',
    status: 'Pass',
    notes: 'Hypothetical QA simulation verified against live validator.',
  },
  {
    id: 'TC-BVA-02',
    technique: 'BVA',
    title: 'Button Container Width Overflow Boundary Check',
    requirementId: 'FR-08, NFR-04',
    inputSummary: '119px, 120px, 320px, 321px width with Tamil CTA text',
    expectedResult: '120–320px fits cleanly; 119px & 321px flagged',
    simulatedActual: '120–320px passed; 119px clipped & 321px overflowed',
    status: 'Pass',
    notes: 'Matches Tamil 28% expansion stress test.',
  },
  {
    id: 'TC-ECT-01',
    technique: 'ECT',
    title: 'Supported vs Unsupported Language Code Partition',
    requirementId: 'FR-01',
    inputSummary: 'Valid="kn" (Kannada); Invalid="fr", ""',
    expectedResult: '"kn" activates Kannada; invalid codes ignored/fallback',
    simulatedActual: '"kn" switched script; "fr" triggered safe fallback',
    status: 'Pass',
    notes: 'Covers 1 valid + 2 invalid partitions.',
  },
  {
    id: 'TC-ECT-02',
    technique: 'ECT',
    title: 'Cart Line-Item Quantity Partition Test',
    requirementId: 'FR-04',
    inputSummary: 'Valid=3; Invalid=0, -1, 12',
    expectedResult: '3 updates subtotal; 0/-1/12 rejected or clamped',
    simulatedActual: 'Qty bounded to [1..10]; invalid inputs prevented',
    status: 'Pass',
    notes: 'Simulated black-box test on Cart module.',
  },
  {
    id: 'TC-DT-01',
    technique: 'Decision Table',
    title: 'Fallback Rule R5 (Target Unpublished, Hindi Published)',
    requirementId: 'FR-05, NFR-06',
    inputSummary: 'C1=N, C2=Y, C3=Y for Kannada key cart.proceed_checkout',
    expectedResult: 'Displays Hindi fallback text and logs missing key warning',
    simulatedActual: 'Hindi fallback rendered cleanly without crash',
    status: 'Pass',
    notes: 'Verified via interactive Decision Table simulator.',
  },
  {
    id: 'TC-DT-02',
    technique: 'Decision Table',
    title: 'Fallback Rule R8 (All Languages Missing)',
    requirementId: 'FR-05, NFR-06',
    inputSummary: 'C1=N, C2=N, C3=N',
    expectedResult: 'Renders deterministic [missing:key] guard & raises QA alert',
    simulatedActual: 'Guard string returned; zero unhandled exceptions',
    status: 'Pass',
    notes: 'Fault-injection boundary test.',
  },
  {
    id: 'TC-INT-01',
    technique: 'Integration',
    title: 'Storefront Search + Category Filter + Localized PDP',
    requirementId: 'FR-02, FR-03, NFR-08',
    inputSummary: 'Filter "Electronics" + switch to Bengali + open PDP',
    expectedResult: 'Filtered products & highlights render in Bengali script',
    simulatedActual: 'All product copy & MT badge rendered in Bengali',
    status: 'Pass',
    notes: 'Component integration check.',
  },
  {
    id: 'TC-INT-02',
    technique: 'Integration',
    title: 'Studio Workflow State Transition & Persistence',
    requirementId: 'FR-06',
    inputSummary: 'Transition In Review -> Rejected -> In Translation -> Approved -> Published',
    expectedResult: 'Only UML-valid transitions allowed; saved to localStorage',
    simulatedActual: 'State machine enforced valid edges & persisted reload',
    status: 'Pass',
    notes: 'Aligned with UML State Diagram STM-01.',
  },
  {
    id: 'TC-INT-03',
    technique: 'Integration',
    title: 'CPM Forward/Backward Pass Mathematical Consistency',
    requirementId: 'FR-11',
    inputSummary: '12-node WBS network across 2-week (10-day) cycle',
    expectedResult: 'Critical path float=0, total duration=10 days',
    simulatedActual: 'M1->T1->T3->T5->M2->T8->T9->M3 = 10d, float=0',
    status: 'Pass',
    notes: 'Verified by unit math check.',
  },
  {
    id: 'TC-SYS-01',
    technique: 'System',
    title: 'End-to-End 8-Language Switch Speed & Script Rendering',
    requirementId: 'FR-01, NFR-02, NFR-03',
    inputSummary: 'Cycle through all 8 languages sequentially',
    expectedResult: 'Switch <300ms; Noto fonts render Devanagari/Tamil/Telugu/Bengali/Kannada/Gujarati',
    simulatedActual: 'Instant React state switch (~12ms); clean script rendering',
    status: 'Pass',
    notes: 'Demonstrated in browser verification.',
  },
  {
    id: 'TC-SYS-02',
    technique: 'System',
    title: 'Localized Checkout Funnel & Parity Threshold Check',
    requirementId: 'FR-04, NFR-01',
    inputSummary: 'Complete checkout in Marathi & compare demo rates vs Hindi (68.4%)',
    expectedResult: 'Order ID generated; all 6 languages within 5% relative (≥64.98%) or flagged',
    simulatedActual: 'Order confirmed; Kannada at 64.9% flagged for UX watch (just below 64.98% strict relative gate, within 5pp absolute)',
    status: 'Pass',
    notes: 'Clearly highlights real governance alert on Kannada demo rate.',
  },
  {
    id: 'TC-SYS-03',
    technique: 'System',
    title: 'DRE Quality Gate Verification (Hypothetical Defect Log)',
    requirementId: 'FR-06, NFR-07',
    inputSummary: 'E = 46 pre-release defects, D = 4 post-release escapes',
    expectedResult: 'DRE = 46 / (46 + 4) × 100% = 92.0% ≥ 90% threshold',
    simulatedActual: 'DRE computed = 92.0% (Gate Met)',
    status: 'Pass',
    notes: 'Hypothetical defect dataset clearly labelled.',
  },
  {
    id: 'TC-SYS-04',
    technique: 'System',
    title: 'Dashboard KPI & Effort Estimation Parity Audit',
    requirementId: 'FR-09, FR-10, NFR-05',
    inputSummary: 'Verify 14k×6/1500=56, 30%=16.8, 20k×6/150=800 across Dashboard & Calculator',
    expectedResult: 'All figures match Case Study 148 baseline across modules',
    simulatedActual: 'Exact match across Dashboard, Calculator, and Docs',
    status: 'Pass',
    notes: 'Cross-module consistency audit.',
  },
];
