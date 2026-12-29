import React, { useState } from 'react';
import { FlaskConical, Play, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import {
  BVA_LAYOUT_WIDTH_CASES,
  BVA_STRING_LENGTH_CASES,
  ECT_PARTITIONS,
  FALLBACK_DECISION_TABLE,
  FORMAL_TEST_CASES,
} from '../data/testingData';
import { ALL_LANGUAGE_CODES, DEMO_TELEMETRY } from '../data/caseStudyBaseline';

export const TestingLabPage: React.FC = () => {
  const [tab, setTab] = useState<'bva' | 'ect' | 'dt' | 'dre' | 'cases'>('bva');

  // Interactive BVA state
  const [bvaStringInput, setBvaStringInput] = useState('कार्टमध्ये टाका');
  const [bvaWidthPx, setBvaWidthPx] = useState(220);

  // Interactive ECT state
  const [ectLangInput, setEctLangInput] = useState('ta');
  const [ectQtyInput, setEctQtyInput] = useState('3');

  // Interactive Decision Table state
  const [c1Target, setC1Target] = useState<'Y' | 'N'>('N');
  const [c2Hindi, setC2Hindi] = useState<'Y' | 'N'>('Y');
  const [c3English, setC3English] = useState<'Y' | 'N'>('Y');

  // Interactive DRE state (starts at clearly labelled hypothetical demo baseline)
  const [preDefectsE, setPreDefectsE] = useState<number>(DEMO_TELEMETRY.drePreReleaseDefects);
  const [postDefectsD, setPostDefectsD] = useState<number>(DEMO_TELEMETRY.drePostReleaseDefects);

  // Simulated suite run feedback
  const [suiteExecutedAt, setSuiteExecutedAt] = useState<string | null>(null);

  const bvaStrValid = bvaStringInput.length >= 1 && bvaStringInput.length <= 120;
  const bvaWidthValid = bvaWidthPx >= 120 && bvaWidthPx <= 320;

  const ectLangValid = ALL_LANGUAGE_CODES.includes(ectLangInput.trim() as never);
  const parsedQty = Number(ectQtyInput);
  const ectQtyValid = Number.isInteger(parsedQty) && parsedQty >= 1 && parsedQty <= 10;

  const matchedRule = FALLBACK_DECISION_TABLE.find(
    (r) => r.c1TargetPublished === c1Target && r.c2HindiPublished === c2Hindi && r.c3EnglishExists === c3English
  )!;

  const drePct =
    preDefectsE + postDefectsD > 0 ? ((preDefectsE / (preDefectsE + postDefectsD)) * 100).toFixed(1) : '0.0';

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <FlaskConical className="h-6 w-6 text-blue-400" />
            Software Testing & Quality Laboratory
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Interactive Black-Box Test Design (BVA, ECT, Decision Table) and Defect Removal Effectiveness (DRE) using clearly labelled simulated test data.
          </p>
        </div>

        <button
          onClick={() => setSuiteExecutedAt(new Date().toLocaleTimeString())}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-xs font-bold text-white shadow-md transition w-fit"
        >
          <Play className="h-4 w-4" />
          Run Simulated Test Suite (13 Cases)
        </button>
      </div>

      {suiteExecutedAt && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-4 py-3 text-xs text-emerald-200 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            Simulated verification suite completed at <strong>{suiteExecutedAt}</strong>: 13/13 demonstration test cases passed (simulated QA environment, not production traffic).
          </span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'bva' as const, label: 'Boundary Value Analysis' },
          { id: 'ect' as const, label: 'Equivalence Class Testing' },
          { id: 'dt' as const, label: 'Decision Table (Fallback)' },
          { id: 'dre' as const, label: 'DRE Quality Metric' },
          { id: 'cases' as const, label: `Formal Test Cases (${FORMAL_TEST_CASES.length})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold border transition ${
              tab === t.id
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* BVA */}
      {tab === 'bva' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
              <h2 className="text-sm font-bold text-white">Live String Length Boundary Tester (1–120 chars)</h2>
              <input
                type="text"
                value={bvaStringInput}
                onChange={(e) => setBvaStringInput(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white"
                placeholder="Type test string..."
              />
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-slate-400">Length: {bvaStringInput.length} chars</span>
                <span className={`font-semibold flex items-center gap-1 ${bvaStrValid ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {bvaStrValid ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                  {bvaStrValid ? 'VALID (Within [1..120])' : 'INVALID (Boundary Violation)'}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
              <div className="flex justify-between text-sm font-bold text-white">
                <span>Live Layout Width Boundary Tester (120–320 px)</span>
                <span className="font-mono text-blue-400">{bvaWidthPx} px</span>
              </div>
              <input
                type="range"
                min={100}
                max={340}
                value={bvaWidthPx}
                onChange={(e) => setBvaWidthPx(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
              <div className="rounded-xl bg-slate-950 p-3 border border-slate-800 overflow-hidden">
                <div
                  style={{ width: `${bvaWidthPx}px` }}
                  className={`rounded-lg px-3 py-2 text-xs font-bold text-center truncate transition-all ${
                    bvaWidthValid ? 'bg-blue-600 text-white' : 'bg-rose-600 text-white'
                  }`}
                >
                  செக்அவுட் செல்லவும் (CTA Preview)
                </div>
              </div>
              <p className={`text-xs font-semibold ${bvaWidthValid ? 'text-emerald-400' : 'text-rose-400'}`}>
                {bvaWidthValid
                  ? 'VALID: Fits mobile container bounds [120px..320px]'
                  : 'INVALID: Outside [120px..320px] (clipping or viewport overflow)'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden">
            <div className="p-4 border-b border-slate-800 text-sm font-bold text-white">
              Boundary Value Analysis Matrix (String Length & Layout Width)
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 text-slate-400 uppercase">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Field</th>
                    <th className="px-4 py-3">Boundary</th>
                    <th className="px-4 py-3">Test Value</th>
                    <th className="px-4 py-3">Expected</th>
                    <th className="px-4 py-3">Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {[...BVA_STRING_LENGTH_CASES, ...BVA_LAYOUT_WIDTH_CASES].map((row) => (
                    <tr key={row.id} className="hover:bg-slate-800/30">
                      <td className="px-4 py-2.5 font-mono text-blue-400 font-bold">{row.id}</td>
                      <td className="px-4 py-2.5 text-slate-300">{row.field}</td>
                      <td className="px-4 py-2.5 font-mono text-indigo-300">{row.boundaryType}</td>
                      <td className="px-4 py-2.5 font-mono text-white">{row.testValue}</td>
                      <td className="px-4 py-2.5">
                        <span className={row.expectedValid ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
                          {row.expectedValid ? 'Valid' : 'Invalid'}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-slate-400">{row.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ECT */}
      {tab === 'ect' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
              <h2 className="text-sm font-bold text-white">Interactive Language Code Partition Tester</h2>
              <input
                type="text"
                value={ectLangInput}
                onChange={(e) => setEctLangInput(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white font-mono"
                placeholder="e.g., ta, mr, fr, <script>"
              />
              <p className={`text-xs font-semibold ${ectLangValid ? 'text-emerald-400' : 'text-rose-400'}`}>
                {ectLangValid
                  ? `Valid Partition: "${ectLangInput.trim()}" is one of the 8 supported Indian languages.`
                  : `Invalid Partition: "${ectLangInput}" rejected; fallback engine guards storefront.`}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
              <h2 className="text-sm font-bold text-white">Interactive Cart Quantity Partition Tester (1–10)</h2>
              <input
                type="text"
                value={ectQtyInput}
                onChange={(e) => setEctQtyInput(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white font-mono"
                placeholder="e.g., 3, 0, -1, 15, 1.5"
              />
              <p className={`text-xs font-semibold ${ectQtyValid ? 'text-emerald-400' : 'text-rose-400'}`}>
                {ectQtyValid
                  ? `Valid Partition: Quantity ${parsedQty} accepted by cart stepper.`
                  : `Invalid Partition: "${ectQtyInput}" rejected (must be integer 1..10).`}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden">
            <div className="p-4 border-b border-slate-800 text-sm font-bold text-white">
              Equivalence Class Partitions
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 text-slate-400 uppercase">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Parameter</th>
                    <th className="px-4 py-3">Partition Type</th>
                    <th className="px-4 py-3">Rule</th>
                    <th className="px-4 py-3">Sample Input</th>
                    <th className="px-4 py-3">Expected Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {ECT_PARTITIONS.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-800/30">
                      <td className="px-4 py-2.5 font-mono text-blue-400 font-bold">{p.id}</td>
                      <td className="px-4 py-2.5 text-white font-medium">{p.parameter}</td>
                      <td className="px-4 py-2.5">
                        <span
                          className={
                            p.partitionType.startsWith('Valid')
                              ? 'text-emerald-400 font-semibold'
                              : 'text-rose-400 font-semibold'
                          }
                        >
                          {p.partitionType}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-slate-300">{p.classRule}</td>
                      <td className="px-4 py-2.5 font-mono text-amber-300">{p.representativeInput}</td>
                      <td className="px-4 py-2.5 text-slate-300">{p.expectedOutcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* DECISION TABLE */}
      {tab === 'dt' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Interactive Fallback Rule Simulator (2³ = 8 Combinations)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'C1: Target Language Published?', val: c1Target, set: setC1Target },
                { label: 'C2: Hindi (hi) Fallback Published?', val: c2Hindi, set: setC2Hindi },
                { label: 'C3: English (en) Source Exists?', val: c3English, set: setC3English },
              ].map((cond) => (
                <div key={cond.label} className="rounded-xl bg-slate-950 border border-slate-800 p-3 flex items-center justify-between">
                  <span className="text-xs text-slate-300">{cond.label}</span>
                  <div className="flex rounded-lg bg-slate-900 p-0.5 border border-slate-800">
                    {(['Y', 'N'] as const).map((opt) => (
                      <button
                        key={opt}
                        onClick={() => cond.set(opt)}
                        className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                          cond.val === opt ? 'bg-blue-600 text-white' : 'text-slate-400'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-blue-500/30 bg-blue-950/30 p-4 text-xs space-y-1">
              <p className="text-blue-300 font-bold">
                Matched Rule: {matchedRule.ruleId} • Badge: {matchedRule.badgeShown}
              </p>
              <p className="text-white text-sm font-semibold">{matchedRule.actionTaken}</p>
              <p className="text-slate-400">
                QA Alert Logged: {matchedRule.qaAlertLogged ? 'Yes (Missing/Unpublished Key Warning)' : 'No'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 text-slate-400 uppercase">
                  <tr>
                    <th className="px-4 py-3">Rule</th>
                    <th className="px-4 py-3">C1: Target Pub</th>
                    <th className="px-4 py-3">C2: Hindi Pub</th>
                    <th className="px-4 py-3">C3: English Exists</th>
                    <th className="px-4 py-3">Action</th>
                    <th className="px-4 py-3">QA Alert</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {FALLBACK_DECISION_TABLE.map((r) => (
                    <tr
                      key={r.ruleId}
                      className={r.ruleId === matchedRule.ruleId ? 'bg-blue-950/40' : 'hover:bg-slate-800/30'}
                    >
                      <td className="px-4 py-2.5 font-mono font-bold text-blue-400">{r.ruleId}</td>
                      <td className="px-4 py-2.5 font-mono">{r.c1TargetPublished}</td>
                      <td className="px-4 py-2.5 font-mono">{r.c2HindiPublished}</td>
                      <td className="px-4 py-2.5 font-mono">{r.c3EnglishExists}</td>
                      <td className="px-4 py-2.5 text-slate-200 font-medium">{r.actionTaken}</td>
                      <td className="px-4 py-2.5 text-slate-400">{r.qaAlertLogged ? 'Yes' : 'No'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* DRE */}
      {tab === 'dre' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-5">
          <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-950/20 p-3.5 text-xs text-amber-200">
            <AlertCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Hypothetical Demonstration Defect Log:</strong> Since BhashaKit is an academic case study without live production user telemetry, the defect counts below (E=46, D=4) represent a clearly labelled simulated QA dataset.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2">
              <label className="text-xs font-semibold text-slate-300">Pre-Release Defects Caught (E)</label>
              <input
                type="number"
                min={0}
                max={200}
                value={preDefectsE}
                onChange={(e) => setPreDefectsE(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-lg text-white"
              />
              <p className="text-[11px] text-slate-400">Unit + Integration + System + Layout QA</p>
            </div>

            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2">
              <label className="text-xs font-semibold text-slate-300">Post-Release Escaped Defects (D)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={postDefectsD}
                onChange={(e) => setPostDefectsD(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-lg text-white"
              />
              <p className="text-[11px] text-slate-400">Reported during UAT / Post-Cutover</p>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-blue-950/60 to-indigo-950/60 border border-blue-500/30 p-4 flex flex-col justify-center">
              <p className="text-xs font-semibold text-blue-300 uppercase">Computed DRE</p>
              <p className="mt-1 text-4xl font-extrabold text-white">{drePct}%</p>
              <p className="mt-1 text-xs font-mono text-emerald-300">
                DRE = [{preDefectsE} / ({preDefectsE} + {postDefectsD})] × 100%
              </p>
            </div>
          </div>
        </div>
      )}

      {/* FORMAL TEST CASES */}
      {tab === 'cases' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase">
                <tr>
                  <th className="px-4 py-3">Test ID</th>
                  <th className="px-4 py-3">Technique</th>
                  <th className="px-4 py-3">Title & Req Mapping</th>
                  <th className="px-4 py-3">Inputs</th>
                  <th className="px-4 py-3">Expected vs Simulated Result</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {FORMAL_TEST_CASES.map((tc) => (
                  <tr key={tc.id} className="hover:bg-slate-800/30">
                    <td className="px-4 py-3 font-mono font-bold text-blue-400">{tc.id}</td>
                    <td className="px-4 py-3 text-indigo-300 font-semibold">{tc.technique}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-white">{tc.title}</p>
                      <p className="text-[11px] text-slate-400 font-mono">{tc.requirementId}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-300">{tc.inputSummary}</td>
                    <td className="px-4 py-3 text-slate-300">
                      <p>{tc.expectedResult}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">Sim: {tc.simulatedActual}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 font-semibold text-emerald-300">
                        Sim {tc.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
