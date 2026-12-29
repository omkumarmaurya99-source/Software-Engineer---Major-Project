import React, { useState } from 'react';
import { Calculator, Info, RotateCcw, Users } from 'lucide-react';
import { CASE_STUDY_BASELINE, calculateCaseStudyEffort } from '../data/caseStudyBaseline';

export const EstimationPage: React.FC = () => {
  const [translatorsPerLang, setTranslatorsPerLang] = useState(2);
  const [uiReviewersPerLang, setUiReviewersPerLang] = useState(2);
  const [productReviewersPerLang, setProductReviewersPerLang] = useState(4);

  const baseline = calculateCaseStudyEffort(1, 1, 1);
  const scenario = calculateCaseStudyEffort(translatorsPerLang, uiReviewersPerLang, productReviewersPerLang);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Calculator className="h-6 w-6 text-blue-400" />
          Effort Estimation Calculator (Case Study 148)
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Exact formula-driven calculations preserving the immutable official baseline while allowing interactive demonstration staffing scenarios.
        </p>
      </div>

      {/* Immutable Official Baseline Cards */}
      <div className="rounded-2xl border border-blue-500/30 bg-blue-950/20 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-blue-300">
            Part A: Official Case Study Baseline (Immutable Figures)
          </h2>
          <span className="text-xs text-slate-400">Translator-days & Reviewer-days kept strictly separate</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* UI Translation */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-2">
            <p className="text-xs font-semibold text-blue-400 uppercase">1. Interface String Translation</p>
            <p className="text-3xl font-extrabold text-white">
              {baseline.uiTranslatorDaysTotal.toFixed(2)}{' '}
              <span className="text-sm font-normal text-slate-400">translator-days</span>
            </p>
            <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-slate-300 space-y-1">
              <p>Total Strings = {CASE_STUDY_BASELINE.interfaceStringsPerLanguage.toLocaleString()} × {CASE_STUDY_BASELINE.newLanguagesCount} = {baseline.totalUiStrings.toLocaleString()}</p>
              <p>Per Lang = 14,000 / 1,500 = {baseline.uiTranslatorDaysPerLang.toFixed(2)} days</p>
              <p className="text-emerald-400 font-semibold">Total = 84,000 / 1,500 = 56.00 translator-days</p>
            </div>
          </div>

          {/* UI Review */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-2">
            <p className="text-xs font-semibold text-indigo-400 uppercase">2. Interface String Review (30%)</p>
            <p className="text-3xl font-extrabold text-white">
              {baseline.uiReviewerDaysTotal.toFixed(2)}{' '}
              <span className="text-sm font-normal text-slate-400">reviewer-days</span>
            </p>
            <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-slate-300 space-y-1">
              <p>Review Ratio = 30% of translation time</p>
              <p>Per Lang = 9.3333 × 0.30 = {baseline.uiReviewerDaysPerLang.toFixed(2)} days</p>
              <p className="text-emerald-400 font-semibold">Total = 56 × 0.30 = 16.80 reviewer-days</p>
            </div>
          </div>

          {/* Product Description Review */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-2">
            <p className="text-xs font-semibold text-amber-400 uppercase">3. Product Description Human Review</p>
            <p className="text-3xl font-extrabold text-white">
              {baseline.productReviewerDaysTotal.toFixed(2)}{' '}
              <span className="text-sm font-normal text-slate-400">reviewer-days</span>
            </p>
            <div className="rounded-lg bg-slate-950 p-3 font-mono text-xs text-slate-300 space-y-1">
              <p>Total Desc = 20,000 × 6 = {baseline.totalProductDescriptions.toLocaleString()}</p>
              <p>Per Lang = 20,000 / 150 = {baseline.productReviewerDaysPerLang.toFixed(2)} days</p>
              <p className="text-emerald-400 font-semibold">Total = 120,000 / 150 = 800.00 reviewer-days</p>
            </div>
          </div>
        </div>

        {/* Combined Summary Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 flex items-center justify-between text-xs">
            <span className="text-slate-400">Total Translator-Days</span>
            <strong className="font-mono text-sm text-blue-300">{baseline.totalTranslatorDays.toFixed(2)} translator-days</strong>
          </div>
          <div className="rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 flex items-center justify-between text-xs">
            <span className="text-slate-400">Total Reviewer-Days (16.8 + 800)</span>
            <strong className="font-mono text-sm text-amber-300">{baseline.totalReviewerDays.toFixed(2)} reviewer-days</strong>
          </div>
          <div className="rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 flex items-center justify-between text-xs">
            <span className="text-slate-400">Combined Human Effort</span>
            <strong className="font-mono text-sm text-emerald-300">{baseline.combinedHumanEffortDays.toFixed(2)} person-days</strong>
          </div>
        </div>
      </div>

      {/* Part B: Interactive Demonstration Resource Allocation */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Users className="h-4 w-4 text-indigo-400" />
              Part B: Demonstration Staffing & Two-Week Sprint Simulator
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Adjust parallel team sizes per language to model calendar duration against the 10-working-day release cycle.
            </p>
          </div>
          <button
            onClick={() => {
              setTranslatorsPerLang(2);
              setUiReviewersPerLang(2);
              setProductReviewersPerLang(4);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Recommended Staffing
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-medium">Translators / Language</span>
              <span className="font-mono font-bold text-blue-400">{translatorsPerLang} ({translatorsPerLang * 6} total)</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={translatorsPerLang}
              onChange={(e) => setTranslatorsPerLang(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
            <p className="text-xs text-slate-400">
              Calendar Duration: <strong className="text-white">{scenario.uiTranslationCalendarDays.toFixed(2)} working days</strong>
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-medium">UI Reviewers / Language</span>
              <span className="font-mono font-bold text-indigo-400">{uiReviewersPerLang} ({uiReviewersPerLang * 6} total)</span>
            </div>
            <input
              type="range"
              min={1}
              max={4}
              value={uiReviewersPerLang}
              onChange={(e) => setUiReviewersPerLang(Number(e.target.value))}
              className="w-full accent-indigo-500"
            />
            <p className="text-xs text-slate-400">
              Calendar Duration: <strong className="text-white">{scenario.uiReviewCalendarDays.toFixed(2)} working days</strong>
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-medium">Catalog Reviewers / Language</span>
              <span className="font-mono font-bold text-amber-400">{productReviewersPerLang} ({productReviewersPerLang * 6} total)</span>
            </div>
            <input
              type="range"
              min={1}
              max={16}
              value={productReviewersPerLang}
              onChange={(e) => setProductReviewersPerLang(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
            <p className="text-xs text-slate-400">
              Full 20k Catalog: <strong className="text-white">{scenario.productReviewCalendarDays.toFixed(2)} working days</strong> ({scenario.productSprintsRequired} two-week sprints)
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 flex items-start gap-3 text-xs text-slate-300 leading-relaxed">
          <Info className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-white">Methodological Note (No Unsupported Assumptions):</strong> Machine Translation generation time for the 20,000 product descriptions and financial billing rates are intentionally omitted because the official Case Study 148 brief does not specify MT throughput or currency cost rates. With 2 translators and 2 UI reviewers per language, all 14,000 UI strings finish translation + review in{' '}
            <strong className="text-emerald-400">
              {(scenario.uiTranslationCalendarDays + scenario.uiReviewCalendarDays).toFixed(2)} working days
            </strong>
            , fitting cleanly inside a single 10-day (2-week) release cycle, while the 800 product reviewer-days roll out in prioritized waves across{' '}
            <strong className="text-amber-300">{scenario.productSprintsRequired} release cycle(s)</strong>.
          </div>
        </div>
      </div>
    </div>
  );
};
