import React from 'react';
import { Link } from 'react-router-dom';
import {
  Languages,
  FileText,
  ShoppingCart,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Layers,
  FlaskConical,
  Clock,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
  Legend,
  Cell,
} from 'recharts';
import {
  CASE_STUDY_BASELINE,
  DEMO_TELEMETRY,
  LANGUAGES_META,
  calculateCaseStudyEffort,
} from '../data/caseStudyBaseline';
import { computeCpmSchedule } from '../data/projectPlanData';
import { RISK_REGISTER, ACTIVE_ISSUE_LOG } from '../data/riskAndSyllabusData';

export const DashboardPage: React.FC = () => {
  const effort = calculateCaseStudyEffort(2, 2, 4);
  const cpm = computeCpmSchedule();

  const expandingLangs = LANGUAGES_META.filter((l) => l.status === 'Expanding');
  const totalTranslatedDemo = expandingLangs.reduce((a, l) => a + l.uiStringsTranslated, 0);
  const totalReviewedDemo = expandingLangs.reduce((a, l) => a + l.uiStringsReviewed, 0);
  const totalPublishedDemo = expandingLangs.reduce((a, l) => a + l.uiStringsPublished, 0);
  const totalProductsReviewedDemo = expandingLangs.reduce((a, l) => a + l.productsReviewed, 0);

  const uiTranslationPct = ((totalTranslatedDemo / effort.totalUiStrings) * 100).toFixed(1);
  const uiReviewPct = ((totalReviewedDemo / effort.totalUiStrings) * 100).toFixed(1);
  const productCoveragePct = ((totalProductsReviewedDemo / effort.totalProductDescriptions) * 100).toFixed(1);
  const dreScore = (
    (DEMO_TELEMETRY.drePreReleaseDefects /
      (DEMO_TELEMETRY.drePreReleaseDefects + DEMO_TELEMETRY.drePostReleaseDefects)) *
    100
  ).toFixed(1);

  const languageChartData = LANGUAGES_META.map((l) => ({
    name: l.name,
    code: l.code.toUpperCase(),
    translatedPct: Number(((l.uiStringsTranslated / CASE_STUDY_BASELINE.interfaceStringsPerLanguage) * 100).toFixed(1)),
    publishedPct: Number(((l.uiStringsPublished / CASE_STUDY_BASELINE.interfaceStringsPerLanguage) * 100).toFixed(1)),
    checkoutRate: l.demoCheckoutRate,
  }));

  const highRisksCount = RISK_REGISTER.filter((r) => r.probability * r.impact >= 15).length;
  const openIssuesCount = ACTIVE_ISSUE_LOG.filter((i) => i.status !== 'Resolved').length;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-[#0d162c] to-indigo-950/60 p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/15 border border-blue-500/30 px-3 py-1 text-xs font-semibold text-blue-300">
              <span>Case Study 148 Executive Control Tower</span>
              <span className="text-slate-400">•</span>
              <span>2-Week Release Cycle</span>
            </div>
            <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-white">
              BhashaKit Multilingual Localization Dashboard
            </h1>
            <p className="mt-1.5 text-sm text-slate-300 max-w-3xl">
              Expanding our shopping application from 2 baseline languages (English & Hindi) to{' '}
              <strong className="text-white">8 Indian languages</strong> across{' '}
              <strong className="text-white">14,000 UI strings</strong> and{' '}
              <strong className="text-white">20,000 top product descriptions</strong>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/storefront"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition"
            >
              <ShoppingCart className="h-4 w-4" />
              Launch 8-Language Store
            </Link>
            <Link
              to="/studio"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-100 transition"
            >
              <Languages className="h-4 w-4" />
              Open Translation Studio
            </Link>
          </div>
        </div>

        {/* Data provenance legend */}
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            <strong className="text-slate-200">Official Case Study Data:</strong> 8 langs, 14,000 strings, 1,500/day, 30% review, 20,000 products, 150/day, 5% checkout target
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <strong className="text-slate-200">Demonstration Telemetry:</strong> Sprint progress bars, checkout funnel rates & defect counts
          </span>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Languages Supported</span>
            <Languages className="h-5 w-5 text-blue-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">{CASE_STUDY_BASELINE.totalLanguagesCount}</span>
            <span className="text-xs text-emerald-400 font-medium">2 Baseline + 6 New</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">EN, HI + MR, TA, TE, BN, KN, GU (Official Scope)</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Interface Strings (6 New)</span>
            <FileText className="h-5 w-5 text-indigo-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">84,000</span>
            <span className="text-xs text-blue-300 font-medium">{uiTranslationPct}% Demo Done</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            14,000 × 6 langs • {effort.uiTranslatorDaysTotal} trans-days • {uiReviewPct}% reviewed ({effort.uiReviewerDaysTotal} rev-days)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Product Descriptions</span>
            <Layers className="h-5 w-5 text-amber-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">120,000</span>
            <span className="text-xs text-amber-300 font-medium">{productCoveragePct}% Wave-1 Reviewed</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            20,000 SKUs × 6 langs • MT + Human Review ({effort.productReviewerDaysTotal} rev-days total)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Quality & DRE (Demo)</span>
            <FlaskConical className="h-5 w-5 text-emerald-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">{dreScore}%</span>
            <span className="text-xs text-emerald-400 font-medium">Target ≥ 90%</span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            46 pre-release caught / 4 post-release • {highRisksCount} high risks • {openIssuesCount} active issues
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* UI String Localization Progress */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-white">UI String Progress by Language (Demo)</h2>
              <p className="text-xs text-slate-400">Percentage of 14,000 interface strings translated vs published</p>
            </div>
            <span className="rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-mono text-slate-300">
              {totalPublishedDemo.toLocaleString()} / 84,000 pub
            </span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={languageChartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} unit="%" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: 12 }}
                  labelStyle={{ color: '#f8fafc', fontWeight: 600 }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="translatedPct" name="Translated %" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="publishedPct" name="Published %" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Checkout Completion vs Hindi Baseline */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-white">Checkout Completion vs 5% Parity Gate (Demo)</h2>
              <p className="text-xs text-slate-400">
                Hindi Baseline: {DEMO_TELEMETRY.hindiCheckoutRatePct}% • Strict 5% Rel Floor:{' '}
                {DEMO_TELEMETRY.targetMinCheckoutRateRelativePct}%
              </p>
            </div>
            <span className="rounded-lg bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 text-[11px] font-medium text-amber-300">
              Kannada @ 64.9% Watch
            </span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={languageChartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[55, 75]} unit="%" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: 12 }}
                  labelStyle={{ color: '#f8fafc', fontWeight: 600 }}
                />
                <ReferenceLine
                  y={DEMO_TELEMETRY.targetMinCheckoutRateRelativePct}
                  stroke="#f59e0b"
                  strokeDasharray="4 4"
                  label={{ value: 'Min 64.98%', fill: '#fbbf24', fontSize: 11, position: 'insideTopRight' }}
                />
                <Bar dataKey="checkoutRate" name="Checkout Completion %" radius={[4, 4, 0, 0]}>
                  {languageChartData.map((entry) => (
                    <Cell
                      key={entry.code}
                      fill={
                        entry.checkoutRate < DEMO_TELEMETRY.targetMinCheckoutRateRelativePct
                          ? '#f59e0b'
                          : entry.code === 'HI'
                          ? '#10b981'
                          : '#3b82f6'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Executive Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Milestones */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-400" />
              2-Week Release Cycle Milestones
            </h3>
            <Link to="/project-plan" className="text-xs text-blue-400 hover:underline flex items-center gap-1">
              CPM Plan <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {cpm.computed
              .filter((t) => t.isMilestone)
              .map((m) => (
                <div key={m.id} className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-blue-400">{m.id} • Day {m.ef}</span>
                    <span className="text-[11px] font-medium text-emerald-400">{m.progressPct}% Ready</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-100">{m.name}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{m.deliverable}</p>
                </div>
              ))}
          </div>
        </div>

        {/* Pending Tasks & Testing Stats */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Active Tasks & QA Metrics
            </h3>
            <Link to="/testing" className="text-xs text-blue-400 hover:underline flex items-center gap-1">
              Test Lab <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between rounded-xl bg-slate-950/70 border border-slate-800 p-3">
              <span className="text-slate-300">Critical Path Duration</span>
              <span className="font-mono font-semibold text-white">{cpm.projectDurationDays} working days</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-950/70 border border-slate-800 p-3">
              <span className="text-slate-300">Formal Test Cases (BVA/ECT/DT/Sys)</span>
              <span className="font-mono font-semibold text-emerald-400">13 / 13 Simulated Pass</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-950/70 border border-slate-800 p-3">
              <span className="text-slate-300">SRS Traceability Coverage</span>
              <span className="font-mono font-semibold text-blue-300">12 FRs + 8 NFRs (100%)</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-950/70 border border-slate-800 p-3">
              <span className="text-slate-300">Remaining Catalog Wave Backlog</span>
              <span className="font-mono font-semibold text-amber-300">101,600 SKUs (Multi-Sprint)</span>
            </div>
          </div>
        </div>

        {/* Risk & Issue Overview */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              Top Risks & Active Issues
            </h3>
            <Link to="/risks" className="text-xs text-blue-400 hover:underline flex items-center gap-1">
              Risk Register <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-2.5">
            {RISK_REGISTER.slice(0, 3).map((r) => (
              <div key={r.id} className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-rose-400">{r.id}</span>
                  <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-semibold text-rose-300">
                    Exposure {r.probability * r.impact}/25
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold text-slate-100">{r.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
