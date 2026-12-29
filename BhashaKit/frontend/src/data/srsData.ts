import { FunctionalRequirement, NonFunctionalRequirement } from '../types';

export const FUNCTIONAL_REQUIREMENTS: FunctionalRequirement[] = [
  {
    id: 'FR-01',
    title: 'Eight-Language Runtime Selector',
    description:
      'The shopping application shall allow users to switch seamlessly at runtime between English, Hindi, Marathi, Tamil, Telugu, Bengali, Kannada, and Gujarati.',
    moscow: 'Must Have',
    acceptanceCriteria:
      'Selecting any of the 8 languages updates navigation, buttons, product labels, and cart text immediately without page reload and persists across sessions via localStorage.',
    validationMethod: 'Demonstration',
    umlRef: 'UC-01, SEQ-01',
    moduleRef: 'Multilingual Shopping App',
    testCaseIds: ['TC-ECT-01', 'TC-SYS-01'],
  },
  {
    id: 'FR-02',
    title: 'Localized Product Catalog & Search',
    description:
      'The system shall display product titles, categories, badges, and descriptions in the active language and support keyword search and category filtering.',
    moscow: 'Must Have',
    acceptanceCriteria:
      'Filtering by category or searching by product keyword returns accurate matching items with localized prices in INR and stock status.',
    validationMethod: 'Test',
    umlRef: 'UC-02, CLS-01',
    moduleRef: 'Multilingual Shopping App',
    testCaseIds: ['TC-SYS-01', 'TC-INT-01'],
  },
  {
    id: 'FR-03',
    title: 'Localized Product Detail & MT Verification Badge',
    description:
      'The product detail view shall present full translated descriptions, bullet highlights, and indicate whether the copy is Baseline, MT + Human Verified, or MT Draft.',
    moscow: 'Should Have',
    acceptanceCriteria:
      'Clicking View Details opens the product detail panel with translated highlights and accurate verification badge.',
    validationMethod: 'Inspection',
    umlRef: 'UC-02, CLS-01',
    moduleRef: 'Multilingual Shopping App',
    testCaseIds: ['TC-INT-01'],
  },
  {
    id: 'FR-04',
    title: 'Multilingual Cart & Express Checkout Flow',
    description:
      'Shoppers shall be able to add items to cart, adjust quantities (1–10), remove items, complete a localized checkout form, and view a localized order confirmation.',
    moscow: 'Must Have',
    acceptanceCriteria:
      'Subtotal and total update dynamically; invalid quantities are rejected; submitting valid checkout fields produces an order confirmation ID in the chosen language.',
    validationMethod: 'Test',
    umlRef: 'UC-03, SEQ-01',
    moduleRef: 'Multilingual Shopping App',
    testCaseIds: ['TC-ECT-02', 'TC-SYS-02'],
  },
  {
    id: 'FR-05',
    title: 'Deterministic Language Fallback Resolution',
    description:
      'When a UI key is not yet Published in the target regional language, the localization engine shall fall back to Published Hindi (hi), then English (en), or display a tracked key-error placeholder.',
    moscow: 'Must Have',
    acceptanceCriteria:
      'All 8 combinations of target/Hindi/English availability follow the Decision Table rules deterministically without throwing runtime errors.',
    validationMethod: 'Test',
    umlRef: 'SEQ-01, CLS-01',
    moduleRef: 'Translation Studio & Storefront',
    testCaseIds: ['TC-DT-01', 'TC-DT-02'],
  },
  {
    id: 'FR-06',
    title: 'Five-Stage Translation Lifecycle Workflow',
    description:
      'The Translation Management Studio shall enforce the translation lifecycle: Pending → In Translation → In Review → Approved → Published, plus Rejected rework loop back to In Translation.',
    moscow: 'Must Have',
    acceptanceCriteria:
      'Only valid state transitions are permitted per the UML State Diagram; state changes persist in localStorage.',
    validationMethod: 'Test',
    umlRef: 'UC-04, ACT-01, STM-01',
    moduleRef: 'Translation Management Studio',
    testCaseIds: ['TC-INT-02', 'TC-SYS-03'],
  },
  {
    id: 'FR-07',
    title: 'Translator Assignment & Inline Editing',
    description:
      'Localization coordinators shall be able to search/filter string keys by module, language, or status, edit target-script text, and assign translators and reviewers.',
    moscow: 'Should Have',
    acceptanceCriteria:
      'Editing a translation updates character count, triggers length integrity validation, and records updated status and timestamp.',
    validationMethod: 'Demonstration',
    umlRef: 'UC-04, ACT-01',
    moduleRef: 'Translation Management Studio',
    testCaseIds: ['TC-BVA-01'],
  },
  {
    id: 'FR-08',
    title: 'Automated String Length & Layout Integrity Guard',
    description:
      'The platform shall validate translated UI strings against maximum character limits and simulate container pixel widths to flag potential regional-script clipping or overflow.',
    moscow: 'Must Have',
    acceptanceCriteria:
      'Strings exceeding maxLength or containers narrower than 120px / wider than 320px are flagged automatically in Studio and Testing Lab.',
    validationMethod: 'Test',
    umlRef: 'ACT-01, CLS-01',
    moduleRef: 'Translation Studio & Testing Lab',
    testCaseIds: ['TC-BVA-01', 'TC-BVA-02'],
  },
  {
    id: 'FR-09',
    title: 'Executive KPI & Checkout Telemetry Dashboard',
    description:
      'The management dashboard shall visualize total supported languages (8), 14,000 UI strings progress, 20,000 product description coverage, and checkout completion rates compared to the Hindi 5% threshold.',
    moscow: 'Must Have',
    acceptanceCriteria:
      'Charts and KPI cards accurately reflect case study baseline constants and clearly distinguish demonstration telemetry.',
    validationMethod: 'Analysis',
    umlRef: 'UC-05, CLS-01',
    moduleRef: 'Project Dashboard',
    testCaseIds: ['TC-SYS-04'],
  },
  {
    id: 'FR-10',
    title: 'Case Study Effort Estimation Calculator',
    description:
      'The Estimation module shall compute exact translator-days (14,000 × 6 / 1,500 = 56), UI reviewer-days (30% = 16.8), and product reviewer-days (20,000 × 6 / 150 = 800), while allowing what-if resource allocation.',
    moscow: 'Must Have',
    acceptanceCriteria:
      'Changing demonstration team counts recalculates calendar sprint duration without altering the immutable 56 / 16.8 / 800 baseline figures.',
    validationMethod: 'Analysis',
    umlRef: 'UC-05',
    moduleRef: 'Effort Estimation Calculator',
    testCaseIds: ['TC-SYS-04'],
  },
  {
    id: 'FR-11',
    title: 'Interactive PERT/CPM & Two-Week Release Scheduler',
    description:
      'The Project Management module shall compute forward/backward pass (ES, EF, LS, LF, Total Float), highlight the critical path, and render a Gantt chart and network diagram aligned to a 10-working-day (2-week) release cycle.',
    moscow: 'Should Have',
    acceptanceCriteria:
      'Critical path tasks display Total Float = 0 and sum to exactly 10 working days across zero-duration milestones.',
    validationMethod: 'Analysis',
    umlRef: 'UC-05',
    moduleRef: 'Project Management Module',
    testCaseIds: ['TC-INT-03'],
  },
  {
    id: 'FR-12',
    title: 'Software Testing Simulator & Risk Register Export',
    description:
      'The platform shall provide interactive BVA, ECT, Decision Table, and DRE test execution, maintain an RMMM Risk Register with Probability-Impact heatmap, and offer downloadable academic deliverables.',
    moscow: 'Could Have',
    acceptanceCriteria:
      'Users can execute simulated black-box tests, inspect DRE (92.0%), view risk exposure scores, and download SRS/Plan/Estimation/Risk/Test markdown or JSON packages.',
    validationMethod: 'Demonstration',
    umlRef: 'UC-06',
    moduleRef: 'Testing Lab, Risk & Docs Centre',
    testCaseIds: ['TC-BVA-01', 'TC-DT-01'],
  },
];

export const NON_FUNCTIONAL_REQUIREMENTS: NonFunctionalRequirement[] = [
  {
    id: 'NFR-01',
    category: 'Quality',
    title: 'Checkout Completion Parity vs Hindi Baseline',
    description:
      'Checkout completion rate in each of the six new languages shall remain within 5% of the Hindi baseline checkout completion rate (≥ 64.98% relative or ≥ 63.40% absolute against a 68.40% demo Hindi baseline).',
    targetMetric: '≤ 5% variance vs Hindi baseline',
    moscow: 'Must Have',
    validationMethod: 'Telemetry Comparison & Funnel Analysis',
    moduleRef: 'Dashboard & Shopping App',
    testCaseIds: ['TC-SYS-02'],
  },
  {
    id: 'NFR-02',
    category: 'Performance',
    title: 'Instant Client-Side Language Switching Latency',
    description:
      'Switching between any of the eight Indian languages in the storefront shall re-render all visible UI strings and product copy within 300 milliseconds.',
    targetMetric: '≤ 300 ms UI switch latency',
    moscow: 'Must Have',
    validationMethod: 'Browser Performance Timing Test',
    moduleRef: 'Multilingual Shopping App',
    testCaseIds: ['TC-SYS-01'],
  },
  {
    id: 'NFR-03',
    category: 'Compatibility',
    title: 'Unicode UTF-8 & Multi-Script Typography Integrity',
    description:
      'All six new Indic scripts (Devanagari, Tamil, Telugu, Bengali, Kannada, Gujarati) shall render with zero missing-glyph boxes (tofu) using Noto Sans font stacks.',
    targetMetric: '100% glyph coverage across 8 scripts',
    moscow: 'Must Have',
    validationMethod: 'Visual Script Inspection across Browsers',
    moduleRef: 'Multilingual Shopping App',
    testCaseIds: ['TC-SYS-01'],
  },
  {
    id: 'NFR-04',
    category: 'Usability',
    title: 'Responsive Layout & Zero Horizontal Overflow',
    description:
      'Product cards, buttons, and checkout forms shall maintain zero horizontal page overflow across viewports from 375px (mobile) to 1440px (desktop), even with 28% text expansion in Tamil/Telugu.',
    targetMetric: '0 px horizontal overflow (375px–1440px)',
    moscow: 'Must Have',
    validationMethod: 'Responsive Viewport & BVA Layout Test',
    moduleRef: 'Shopping App & Testing Lab',
    testCaseIds: ['TC-BVA-02'],
  },
  {
    id: 'NFR-05',
    category: 'Accessibility',
    title: 'WCAG 2.1 AA Colour Contrast Compliance',
    description:
      'All primary text, navigation labels, and CTA buttons in both the dark management sidebar and light e-commerce storefront shall meet WCAG 2.1 AA contrast ratios.',
    targetMetric: '≥ 4.5:1 normal text contrast ratio',
    moscow: 'Should Have',
    validationMethod: 'Design Token Contrast Audit',
    moduleRef: 'Global Hybrid Design System',
    testCaseIds: ['TC-SYS-04'],
  },
  {
    id: 'NFR-06',
    category: 'Reliability',
    title: 'Fallback Resolution & Local Persistence Reliability',
    description:
      'The localization fallback resolver and localStorage state manager (cart, active language, studio workflow) shall handle missing keys or corrupt storage gracefully without application crashes.',
    targetMetric: '100% graceful fallback; 0 uncaught exceptions',
    moscow: 'Must Have',
    validationMethod: 'Decision Table & Fault Injection Test',
    moduleRef: 'Storefront & Studio',
    testCaseIds: ['TC-DT-01', 'TC-DT-02'],
  },
  {
    id: 'NFR-07',
    category: 'Quality',
    title: 'Pre-Release Defect Removal Effectiveness (DRE)',
    description:
      'QA verification gates prior to each two-week release cycle shall achieve a Defect Removal Effectiveness of at least 90% on simulated/tracked localization defects.',
    targetMetric: 'DRE ≥ 90% (Demo achieved: 92.0%)',
    moscow: 'Should Have',
    validationMethod: 'DRE Metric Calculation & Defect Audit',
    moduleRef: 'Software Testing Laboratory',
    testCaseIds: ['TC-SYS-03'],
  },
  {
    id: 'NFR-08',
    category: 'Maintainability',
    title: 'Modular React Architecture & Centralized i18n Schema',
    description:
      'All localization constants, UI strings, and SEPM metrics shall reside in typed TypeScript data modules decoupled from presentation components to permit adding a 9th language without component rewrites.',
    targetMetric: '≤ 1 config file + 1 translation map per new language',
    moscow: 'Could Have',
    validationMethod: 'Code Architecture Inspection',
    moduleRef: 'Frontend Codebase',
    testCaseIds: ['TC-INT-01'],
  },
];
