export type LanguageCode = 'en' | 'hi' | 'mr' | 'ta' | 'te' | 'bn' | 'kn' | 'gu';

export type NewLanguageCode = Exclude<LanguageCode, 'en' | 'hi'>;

export interface LanguageMeta {
  code: LanguageCode;
  name: string;
  nativeName: string;
  script: string;
  status: 'Baseline' | 'Expanding';
  translatorAssigned: string;
  reviewerAssigned: string;
  uiStringsTranslated: number;
  uiStringsReviewed: number;
  uiStringsPublished: number;
  productsReviewed: number;
  demoCheckoutRate: number; // %
  avgExpansionRatio: number; // relative to English length
}

export type TranslationStatus =
  | 'Pending'
  | 'In Translation'
  | 'In Review'
  | 'Approved'
  | 'Published'
  | 'Rejected';

export interface TranslationEntry {
  key: string;
  module: 'Navigation' | 'Catalog' | 'ProductDetail' | 'Cart' | 'Checkout' | 'Confirmation';
  maxLength: number;
  en: string;
  hi: string;
  translations: Record<
    NewLanguageCode,
    {
      text: string;
      status: TranslationStatus;
      translator: string;
      reviewer: string;
      lastUpdated: string;
      reviewNote?: string;
    }
  >;
}

export interface Product {
  id: string;
  sku: string;
  category: 'Electronics' | 'Fashion' | 'Home & Kitchen' | 'Grocery & Staples' | 'Books & Study';
  priceINR: number;
  originalPriceINR: number;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  badge?: string;
  imageGradient: string;
  iconName: string;
  mtStatus: 'MT + Human Verified' | 'MT Draft (In Review)' | 'Baseline En/Hi';
  names: Record<LanguageCode, string>;
  descriptions: Record<LanguageCode, string>;
  highlights: Record<LanguageCode, string[]>;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type MoSCoW = 'Must Have' | 'Should Have' | 'Could Have' | "Won't Have (This Release)";

export interface FunctionalRequirement {
  id: string;
  title: string;
  description: string;
  moscow: MoSCoW;
  acceptanceCriteria: string;
  validationMethod: 'Inspection' | 'Demonstration' | 'Test' | 'Analysis';
  umlRef: string;
  moduleRef: string;
  testCaseIds: string[];
}

export interface NonFunctionalRequirement {
  id: string;
  category: 'Performance' | 'Usability' | 'Reliability' | 'Compatibility' | 'Accessibility' | 'Maintainability' | 'Quality';
  title: string;
  description: string;
  targetMetric: string;
  moscow: MoSCoW;
  validationMethod: string;
  moduleRef: string;
  testCaseIds: string[];
}

export interface WbsTask {
  id: string;
  wbsCode: string;
  name: string;
  isMilestone: boolean;
  durationDays: number;
  optimisticDays: number;
  mostLikelyDays: number;
  pessimisticDays: number;
  predecessors: string[];
  owner: string;
  deliverable: string;
  progressPct: number;
}

export interface ComputedCpmTask extends WbsTask {
  es: number;
  ef: number;
  ls: number;
  lf: number;
  totalFloat: number;
  freeFloat: number;
  isCritical: boolean;
  pertExpected: number;
  pertStdDev: number;
  pertVariance: number;
}

export interface TestCase {
  id: string;
  technique: 'BVA' | 'ECT' | 'Decision Table' | 'Integration' | 'System';
  title: string;
  requirementId: string;
  inputSummary: string;
  expectedResult: string;
  simulatedActual: string;
  status: 'Pass' | 'Fail';
  notes: string;
}

export interface RiskItem {
  id: string;
  title: string;
  description: string;
  category: 'Schedule' | 'Technical' | 'Quality' | 'Vendor' | 'UX / Business';
  probability: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  owner: string;
  mitigation: string;
  monitoring: string;
  managementResponse: string;
  linkedReqOrModule: string;
}

export interface IssueItem {
  id: string;
  title: string;
  severity: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Resolved';
  affectedLanguage: string;
  owner: string;
  resolutionSummary: string;
}

export interface SyllabusMappingRow {
  module: string;
  topic: string;
  coverageType: 'Directly Covered' | 'Additional Industry Technique';
  whereUsed: string;
  websitePage: string;
  deliverable: string;
}
