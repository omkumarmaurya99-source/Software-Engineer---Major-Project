import { LanguageCode, LanguageMeta, NewLanguageCode } from '../types';

/**
 * OFFICIAL CASE STUDY NO. 148 CONSTANTS (IMMUTABLE BASELINE)
 * Clearly separated from demonstration telemetry and user-adjustable resource scenarios.
 */
export const CASE_STUDY_BASELINE = {
  caseStudyNumber: 148,
  projectName: 'BhashaKit – Translating a Shopping App into Eight Indian Languages',
  existingLanguagesCount: 2,
  newLanguagesCount: 6,
  totalLanguagesCount: 8,
  interfaceStringsPerLanguage: 14000,
  translatorProductivityPerDay: 1500, // strings per translator-day
  uiReviewEffortRatio: 0.30, // 30% of translation time
  topProductsCount: 20000,
  productReviewProductivityPerDay: 150, // descriptions per reviewer-day
  checkoutMaxDropPctVsHindi: 5, // Must remain within 5% of Hindi checkout completion rate
  releaseCycleWeeks: 2,
  releaseCycleWorkingDays: 10,
} as const;

export const DEMO_TELEMETRY = {
  hindiCheckoutRatePct: 68.4, // Demonstration baseline (clearly labelled)
  targetMinCheckoutRateRelativePct: Number(
    (68.4 * (1 - CASE_STUDY_BASELINE.checkoutMaxDropPctVsHindi / 100)).toFixed(2)
  ), // 64.98% (within 5% relative)
  targetMinCheckoutRateAbsolutePct: 63.4, // 68.4% - 5.0 pp
  drePreReleaseDefects: 46, // E (Hypothetical demonstration QA defect log)
  drePostReleaseDefects: 4, // D (Hypothetical demonstration UAT/Prod escapes)
} as const;

export const LANGUAGES_META: LanguageMeta[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    script: 'Latin',
    status: 'Baseline',
    translatorAssigned: 'Core Product Team',
    reviewerAssigned: 'UX Writing Lead',
    uiStringsTranslated: 14000,
    uiStringsReviewed: 14000,
    uiStringsPublished: 14000,
    productsReviewed: 20000,
    demoCheckoutRate: 71.2,
    avgExpansionRatio: 1.0,
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    script: 'Devanagari',
    status: 'Baseline',
    translatorAssigned: 'In-House Hindi Team',
    reviewerAssigned: 'Aarav Sharma',
    uiStringsTranslated: 14000,
    uiStringsReviewed: 14000,
    uiStringsPublished: 14000,
    productsReviewed: 20000,
    demoCheckoutRate: 68.4,
    avgExpansionRatio: 1.08,
  },
  {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    script: 'Devanagari',
    status: 'Expanding',
    translatorAssigned: 'Sneha Kulkarni',
    reviewerAssigned: 'Pranav Deshmukh',
    uiStringsTranslated: 14000,
    uiStringsReviewed: 13300,
    uiStringsPublished: 12600,
    productsReviewed: 3400,
    demoCheckoutRate: 66.8,
    avgExpansionRatio: 1.12,
  },
  {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    script: 'Tamil',
    status: 'Expanding',
    translatorAssigned: 'Karthik Subramanian',
    reviewerAssigned: 'Divya Natarajan',
    uiStringsTranslated: 13650,
    uiStringsReviewed: 12100,
    uiStringsPublished: 11200,
    productsReviewed: 2950,
    demoCheckoutRate: 65.4,
    avgExpansionRatio: 1.28,
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    script: 'Telugu',
    status: 'Expanding',
    translatorAssigned: 'Sai Kiran Reddy',
    reviewerAssigned: 'Lakshmi Prasad',
    uiStringsTranslated: 13400,
    uiStringsReviewed: 11800,
    uiStringsPublished: 10900,
    productsReviewed: 2800,
    demoCheckoutRate: 65.9,
    avgExpansionRatio: 1.24,
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    script: 'Bengali',
    status: 'Expanding',
    translatorAssigned: 'Ananya Chatterjee',
    reviewerAssigned: 'Subhajit Roy',
    uiStringsTranslated: 14000,
    uiStringsReviewed: 13600,
    uiStringsPublished: 12950,
    productsReviewed: 3600,
    demoCheckoutRate: 67.1,
    avgExpansionRatio: 1.16,
  },
  {
    code: 'kn',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    script: 'Kannada',
    status: 'Expanding',
    translatorAssigned: 'Rohan Gowda',
    reviewerAssigned: 'Meera Rao',
    uiStringsTranslated: 12900,
    uiStringsReviewed: 10850,
    uiStringsPublished: 9800,
    productsReviewed: 2450,
    demoCheckoutRate: 64.9,
    avgExpansionRatio: 1.22,
  },
  {
    code: 'gu',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    script: 'Gujarati',
    status: 'Expanding',
    translatorAssigned: 'Hetvi Patel',
    reviewerAssigned: 'Nikhil Mehta',
    uiStringsTranslated: 13800,
    uiStringsReviewed: 12900,
    uiStringsPublished: 12100,
    productsReviewed: 3200,
    demoCheckoutRate: 66.5,
    avgExpansionRatio: 1.11,
  },
];

export const NEW_LANGUAGE_CODES: NewLanguageCode[] = ['mr', 'ta', 'te', 'bn', 'kn', 'gu'];
export const ALL_LANGUAGE_CODES: LanguageCode[] = ['en', 'hi', 'mr', 'ta', 'te', 'bn', 'kn', 'gu'];

export interface EffortCalculationResult {
  totalUiStrings: number;
  uiTranslatorDaysPerLang: number;
  uiTranslatorDaysTotal: number;
  uiReviewerDaysPerLang: number;
  uiReviewerDaysTotal: number;
  totalProductDescriptions: number;
  productReviewerDaysPerLang: number;
  productReviewerDaysTotal: number;
  totalTranslatorDays: number;
  totalReviewerDays: number;
  combinedHumanEffortDays: number;
  // Demonstration schedule duration under resource allocation
  uiTranslationCalendarDays: number;
  uiReviewCalendarDays: number;
  productReviewCalendarDays: number;
  productSprintsRequired: number;
}

export function calculateCaseStudyEffort(
  translatorsPerLang = 2,
  uiReviewersPerLang = 2,
  productReviewersPerLang = 4
): EffortCalculationResult {
  const b = CASE_STUDY_BASELINE;
  const totalUiStrings = b.interfaceStringsPerLanguage * b.newLanguagesCount; // 84,000
  const uiTranslatorDaysPerLang = b.interfaceStringsPerLanguage / b.translatorProductivityPerDay; // 9.3333...
  const uiTranslatorDaysTotal = totalUiStrings / b.translatorProductivityPerDay; // 56.0
  const uiReviewerDaysPerLang = uiTranslatorDaysPerLang * b.uiReviewEffortRatio; // 2.8
  const uiReviewerDaysTotal = uiTranslatorDaysTotal * b.uiReviewEffortRatio; // 16.8

  const totalProductDescriptions = b.topProductsCount * b.newLanguagesCount; // 120,000
  const productReviewerDaysPerLang = b.topProductsCount / b.productReviewProductivityPerDay; // 133.3333...
  const productReviewerDaysTotal = totalProductDescriptions / b.productReviewProductivityPerDay; // 800.0

  const totalTranslatorDays = uiTranslatorDaysTotal; // 56.0
  const totalReviewerDays = uiReviewerDaysTotal + productReviewerDaysTotal; // 816.8
  const combinedHumanEffortDays = totalTranslatorDays + totalReviewerDays; // 872.8

  const safeT = Math.max(1, translatorsPerLang);
  const safeUiR = Math.max(1, uiReviewersPerLang);
  const safeProdR = Math.max(1, productReviewersPerLang);

  const uiTranslationCalendarDays = uiTranslatorDaysPerLang / safeT;
  const uiReviewCalendarDays = uiReviewerDaysPerLang / safeUiR;
  const productReviewCalendarDays = productReviewerDaysPerLang / safeProdR;
  const productSprintsRequired = Math.ceil(productReviewCalendarDays / b.releaseCycleWorkingDays);

  return {
    totalUiStrings,
    uiTranslatorDaysPerLang,
    uiTranslatorDaysTotal,
    uiReviewerDaysPerLang,
    uiReviewerDaysTotal,
    totalProductDescriptions,
    productReviewerDaysPerLang,
    productReviewerDaysTotal,
    totalTranslatorDays,
    totalReviewerDays,
    combinedHumanEffortDays,
    uiTranslationCalendarDays,
    uiReviewCalendarDays,
    productReviewCalendarDays,
    productSprintsRequired,
  };
}
