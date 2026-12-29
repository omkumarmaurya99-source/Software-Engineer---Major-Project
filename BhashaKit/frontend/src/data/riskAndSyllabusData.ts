import { IssueItem, RiskItem, SyllabusMappingRow } from '../types';

export const RISK_REGISTER: RiskItem[] = [
  {
    id: 'RSK-01',
    title: 'Translation Vendor Delivery Delays',
    description:
      'External regional language agencies fail to sustain 1,500 strings/translator-day or 150 product descriptions/reviewer-day, threatening the 2-week release cycle.',
    category: 'Vendor',
    probability: 4,
    impact: 5,
    owner: 'Release Manager',
    mitigation:
      'Split 14,000 strings across 2 parallel translators per language, lock glossaries on Day 1, and enforce daily Studio throughput checkpoints.',
    monitoring:
      'Track daily strings moved to In Review in Translation Studio; trigger alert if daily burn drops >15% below target.',
    managementResponse:
      'Activate pre-vetted backup linguistic reviewers and fall back unpublished keys to Hindi (hi) via Decision Table Rule R5 so release deadline holds.',
    linkedReqOrModule: 'FR-05, T3, T4, T5',
  },
  {
    id: 'RSK-02',
    title: 'Regional-Language Layout Breakage & Clipping',
    description:
      'Indic scripts with longer words or taller diacritics (e.g., Tamil +28%, Telugu +24%, Kannada +22% expansion) overflow fixed-width buttons, cards, or mobile headers.',
    category: 'Technical',
    probability: 4,
    impact: 4,
    owner: 'UI/UX & Frontend Lead',
    mitigation:
      'Enforce flexible CSS flex/grid wrapping, Noto Sans script line-heights, and automated BVA length/width checks (max 120 chars; 120–320px container bounds).',
    monitoring:
      'Run automated overflow & BVA checks on every Translation Studio submission before allowing Approved status.',
    managementResponse:
      'Reject overflowing translations back to In Translation (State Diagram rework loop) with concise wording hints.',
    linkedReqOrModule: 'FR-08, NFR-04, T6',
  },
  {
    id: 'RSK-03',
    title: 'Checkout Drop-Off Exceeding 5% Threshold vs Hindi',
    description:
      'Confusing payment/address terminology or untranslated error prompts cause checkout completion in a new language to fall >5% below the Hindi baseline.',
    category: 'UX / Business',
    probability: 3,
    impact: 5,
    owner: 'Product & UX Lead',
    mitigation:
      'Prioritize Checkout & Cart strings as Must Have (MoSCoW), use familiar UPI/COD labels, and conduct native-speaker usability walkthroughs.',
    monitoring:
      'Monitor per-language checkout funnel conversion daily against the 5% parity band (≥64.98% vs 68.4% demo Hindi baseline).',
    managementResponse:
      'Hotfix checkout microcopy within 24h and temporarily surface bilingual English+Regional payment cues where drop-off spikes.',
    linkedReqOrModule: 'NFR-01, FR-04, T7',
  },
  {
    id: 'RSK-04',
    title: 'Machine Translation Semantic Errors in Product Specs',
    description:
      'Raw MT output mistranslates units, electrical ratings, or apparel sizing (e.g., "unpolished dal" or "pressure cooker litres") before human review.',
    category: 'Quality',
    probability: 3,
    impact: 4,
    owner: 'Catalog Review Lead',
    mitigation:
      'Require 100% human post-edit review at 150 descriptions/reviewer-day and visibly tag unverified items as MT Draft.',
    monitoring:
      'Sample 10% of approved product descriptions for technical unit accuracy and track customer return reasons.',
    managementResponse:
      'Hold high-liability Electronics/Grocery SKUs in MT Draft until human reviewer sign-off.',
    linkedReqOrModule: 'FR-03, T4',
  },
  {
    id: 'RSK-05',
    title: '20,000-Product Review Bottleneck vs 2-Week Release Cadence',
    description:
      '800 reviewer-days (20,000 × 6 / 150) cannot fit into a single 10-working-day sprint with small review teams.',
    category: 'Schedule',
    probability: 4,
    impact: 3,
    owner: 'Project Manager',
    mitigation:
      'Deliver all 14,000 UI strings in Release Cycle 1 while rolling out 20,000 product descriptions in prioritized revenue waves across 2-week cycles (or scale reviewers).',
    monitoring:
      'Review Sprint velocity and remaining catalog backlog in the Effort Estimation Calculator at every sprint boundary.',
    managementResponse:
      'Re-allocate reviewer capacity from completed languages (e.g., Bengali/Marathi) or adjust wave size in the next 2-week sprint.',
    linkedReqOrModule: 'FR-10, FR-11',
  },
  {
    id: 'RSK-06',
    title: 'Inconsistent Glossaries Across Six Regional Teams',
    description:
      'Different translators translate core e-commerce terms ("Cart", "Cash on Delivery", "Wishlist") differently within the same language.',
    category: 'Quality',
    probability: 3,
    impact: 3,
    owner: 'Linguistic QA Lead',
    mitigation:
      'Freeze a standardized 200-term glossary during Task T1 before translation begins.',
    monitoring:
      'Automated key consistency checks during UI Review (Task T5).',
    managementResponse:
      'Batch-update inconsistent keys in Translation Studio and bump language pack patch version.',
    linkedReqOrModule: 'FR-07, T1, T5',
  },
  {
    id: 'RSK-07',
    title: 'Font Rendering & Diacritic Clipping on Older Devices',
    description:
      'Low-cost Android browsers lack full glyph support for Kannada/Telugu conjuncts, rendering boxes (tofu) or clipped vowel marks.',
    category: 'Technical',
    probability: 2,
    impact: 4,
    owner: 'Frontend Engineering',
    mitigation:
      'Bundle explicit Noto Sans Indic webfont subsets with generous line-height (1.5+) and fallback system font stacks.',
    monitoring:
      'Test across Chrome, Safari, and Android WebView during System Testing (Task T8).',
    managementResponse:
      'Self-host subsetted WOFF2 Noto fonts for affected scripts.',
    linkedReqOrModule: 'NFR-03, T6, T8',
  },
];

export const ACTIVE_ISSUE_LOG: IssueItem[] = [
  {
    id: 'ISS-01',
    title: 'Kannada "Proceed to Checkout" CTA overflows 220px mobile button',
    severity: 'High',
    status: 'In Progress',
    affectedLanguage: 'Kannada (kn)',
    owner: 'Rohan Gowda / Meera Rao',
    resolutionSummary: 'Marked Rejected in Studio; shortening phrase to fit within 24-char CTA budget.',
  },
  {
    id: 'ISS-02',
    title: 'Kannada demo checkout completion (64.9%) sits 0.08% below strict 64.98% relative target',
    severity: 'High',
    status: 'Open',
    affectedLanguage: 'Kannada (kn)',
    owner: 'Product & UX Lead',
    resolutionSummary: 'Scheduled microcopy simplification in Release Cycle 1 hotfix before final sign-off.',
  },
  {
    id: 'ISS-03',
    title: 'Grocery & Flask MT product descriptions awaiting human reviewer sign-off',
    severity: 'Medium',
    status: 'In Progress',
    affectedLanguage: 'All 6 New Languages',
    owner: 'Catalog Review Team',
    resolutionSummary: 'Flagged as "MT Draft (In Review)" on Product Cards until reviewer approval.',
  },
  {
    id: 'ISS-04',
    title: 'Tamil header category pill line-height slightly tight on 375px viewport',
    severity: 'Low',
    status: 'Resolved',
    affectedLanguage: 'Tamil (ta)',
    owner: 'Frontend Engineering',
    resolutionSummary: 'Applied flex-wrap and Noto Sans Tamil line-height adjustment; verified zero overflow.',
  },
];

export const LESSONS_LEARNED: string[] = [
  'Separating UI String release (56 translator-days + 16.8 reviewer-days) from full 20,000-SKU catalog post-editing (800 reviewer-days) keeps the 2-week release cycle realistic and low-risk.',
  'Automated BVA length checks inside the Translation Studio prevent expensive layout bugs before human QA even starts.',
  'Deterministic Hindi-first fallback (Decision Table R5) protects shopper checkout flows whenever a regional string is still in rework.',
  'Tracking checkout parity explicitly against the Hindi baseline forces UX focus on payment and address microcopy rather than just raw string counts.',
];

export const PROJECT_CLOSURE_NOTE = {
  status: 'Release Cycle 1 Ready for Academic & Staging Sign-Off (Demo Baseline)',
  summary:
    'BhashaKit successfully demonstrates the end-to-end localization architecture across 8 Indian languages, full traceability across 12 FRs and 8 NFRs, mathematically verified effort (56 translator-days, 16.8 UI reviewer-days, 800 product reviewer-days), a 10-day CPM critical path, 92.0% simulated DRE, and active monitoring of Kannada checkout parity prior to production cutover.',
  signOffCriteria: [
    'All 14,000 UI string baseline math & resource allocations verified.',
    'All 5 UML diagrams synchronized with implemented React modules.',
    'Kannada checkout CTA rework (ISS-01) and parity audit (ISS-02) tracked for pre-cutover closure.',
  ],
};

export const SYLLABUS_MAPPING: SyllabusMappingRow[] = [
  { module: 'Module I: Intro to SE', topic: 'Software Characteristics & SDLC Process Models', coverageType: 'Directly Covered', whereUsed: 'Iterative 2-week incremental release model for UI + Catalog waves', websitePage: 'Dashboard & Project Plan', deliverable: 'Deliverable 3 (Project Plan)' },
  { module: 'Module II: Requirements Engg', topic: 'Requirement Engineering Process, Elicitation & Analysis', coverageType: 'Directly Covered', whereUsed: 'Case study stakeholder elicitation & requirement breakdown', websitePage: 'Requirements (SRS)', deliverable: 'Deliverable 1 (SRS)' },
  { module: 'Module II: Requirements Engg', topic: 'Functional & Non-Functional Requirements, SRS & Validation', coverageType: 'Directly Covered', whereUsed: '12 FRs, 8 measurable NFRs, validation methods & traceability matrix', websitePage: 'Requirements (SRS)', deliverable: 'Deliverable 1 (SRS)' },
  { module: 'Module II: Requirements Engg', topic: 'Feasibility Study & Requirement Management', coverageType: 'Directly Covered', whereUsed: '2-week sprint feasibility vs 800 reviewer-day catalog workload', websitePage: 'Effort Calculator & SRS', deliverable: 'Deliverable 1 & 4' },
  { module: 'Module II (Additional)', topic: 'IEEE 830 SRS Structure & MoSCoW Prioritisation', coverageType: 'Additional Industry Technique', whereUsed: 'Standardized SRS sections & Must/Should/Could/Won’t tags', websitePage: 'Requirements (SRS)', deliverable: 'Deliverable 1 (SRS)' },
  { module: 'Module III: Software Design', topic: 'Modular Design, Cohesion, Coupling & Architectural Design', coverageType: 'Directly Covered', whereUsed: 'Decoupled data layer, FallbackResolver, Hybrid Dark/Light UI', websitePage: 'Shopping App & Architecture', deliverable: 'Deliverable 2 (UML Package)' },
  { module: 'Module III: Software Design', topic: 'OOD & UML (Use Case, Class, Sequence, Activity, State)', coverageType: 'Directly Covered', whereUsed: 'All 5 live Mermaid/PlantUML diagrams mapped to storefront & studio', websitePage: 'UML Architecture', deliverable: 'Deliverable 2 (UML Package)' },
  { module: 'Module IV: Testing & QA', topic: 'Verification & Validation, Unit, Integration, System & Acceptance', coverageType: 'Directly Covered', whereUsed: 'Multi-level test suite from key boundary checks to checkout UAT', websitePage: 'Testing Laboratory', deliverable: 'Deliverable 5 (Test Plan)' },
  { module: 'Module IV: Testing & QA', topic: 'Black-Box Test Case Design, SQA & Software Quality Metrics', coverageType: 'Directly Covered', whereUsed: 'BVA, ECT, Decision Table fallback rules & checkout parity metrics', websitePage: 'Testing Laboratory', deliverable: 'Deliverable 5 (Test Plan)' },
  { module: 'Module IV (Additional)', topic: 'Defect Removal Effectiveness (DRE)', coverageType: 'Additional Industry Technique', whereUsed: 'Pre-release vs post-release defect effectiveness formula (92.0%)', websitePage: 'Testing Laboratory', deliverable: 'Deliverable 5 (Test Plan)' },
  { module: 'Module V: Project Mgmt', topic: 'WBS, Scheduling, Gantt Chart, PERT/CPM & Effort Estimation', coverageType: 'Directly Covered', whereUsed: '12-node WBS, Forward/Backward pass, Critical Path & 56/16.8/800 math', websitePage: 'Project Mgmt & Calculator', deliverable: 'Deliverable 3 & 4' },
  { module: 'Module V: Project Mgmt', topic: 'Risk Management, Agile/Scrum 2-Week Sprint & Documentation', coverageType: 'Directly Covered', whereUsed: 'Probability-Impact matrix, 2-week release cycle & 6 deliverables', websitePage: 'Risk Mgmt & Docs Centre', deliverable: 'Deliverable 3 & 6' },
  { module: 'Module V (Additional)', topic: 'RMMM (Risk Mitigation, Monitoring & Management)', coverageType: 'Additional Industry Technique', whereUsed: 'Structured Mitigation, Monitoring, and Management Response columns', websitePage: 'Risk Management', deliverable: 'Deliverable 6 (Risk Register)' },
];

export interface VivaQuestion {
  q: string;
  a: string;
  moduleTag: string;
}

export const VIVA_QA: VivaQuestion[] = [
  {
    moduleTag: 'Case Study Data',
    q: 'Why is product description effort measured in reviewer-days (800) while UI strings use both translator-days (56) and reviewer-days (16.8)?',
    a: 'UI strings (14,000 × 6 = 84,000) are translated manually by human translators at 1,500 strings/translator-day (56 translator-days) and then reviewed at 30% of translation time (16.8 reviewer-days). In contrast, the 20,000 product descriptions × 6 languages (120,000) are first machine-translated and then reviewed by humans at 150 descriptions/reviewer-day, yielding 800 reviewer-days.',
  },
  {
    moduleTag: 'Project Management',
    q: 'How can BhashaKit follow a two-week release cycle if product description review requires 800 reviewer-days?',
    a: 'A 2-week release cycle equals 10 working days. UI translation (56 translator-days) finishes in ~5 days with 2 translators per language, and UI review (16.8 reviewer-days) finishes in ~2 days with 2 reviewers per language. For the 800 product reviewer-days, the team releases in prioritized SKU waves (e.g., Wave 1 top products in Sprint 1) across consecutive 2-week sprints rather than delaying the entire app.',
  },
  {
    moduleTag: 'CPM / PERT',
    q: 'What is the Critical Path in our project schedule and what happens if a critical task slips?',
    a: 'Our Critical Path is M1 → T1 → T3 → T5 → M2 → T8 → T9 → M3, totaling exactly 10 working days with Total Float = 0 on every task on the path. Any delay in UI String Translation (T3) or UI Review (T5) directly delays the 2-week release milestone M3 unless crashed or mitigated.',
  },
  {
    moduleTag: 'Requirements (SRS)',
    q: 'What makes our Non-Functional Requirements (NFRs) valid and testable?',
    a: 'Every NFR includes a concrete numeric threshold and verification method—for example, NFR-01 requires checkout completion within 5% of the Hindi baseline, NFR-02 requires ≤300ms language switching, NFR-04 requires 0px horizontal overflow (375px–1440px), and NFR-07 mandates DRE ≥90%.',
  },
  {
    moduleTag: 'Software Testing',
    q: 'How did you apply Boundary Value Analysis, Equivalence Class Testing, and Decision Tables in BhashaKit?',
    a: 'BVA tests string length boundaries (0, 1, 120, 121 chars) and container widths (119, 120, 320, 321 px). ECT partitions supported vs unsupported language codes and cart quantities (1–10 vs ≤0 or >10). Decision Table testing covers all 2³ = 8 combinations of Target/Hindi/English string availability for deterministic fallback.',
  },
  {
    moduleTag: 'Quality Metrics',
    q: 'How is Defect Removal Effectiveness (DRE) calculated?',
    a: 'DRE = [E / (E + D)] × 100%, where E is defects caught before release and D is defects discovered after release. In our demonstration defect log (E=46, D=4), DRE = 46/50 × 100% = 92.0%, exceeding our 90% NFR-07 target.',
  },
  {
    moduleTag: 'Risk Management',
    q: 'What is the difference between a Risk and an Issue in BhashaKit?',
    a: 'A Risk is an uncertain future event with probability and impact (e.g., RSK-01 Translation Vendor Delay, RSK-02 Regional Layout Breakage), managed via RMMM. An Issue is a problem already occurring right now (e.g., ISS-01 Kannada CTA button overflow or ISS-02 Kannada checkout rate at 64.9%).',
  },
];
