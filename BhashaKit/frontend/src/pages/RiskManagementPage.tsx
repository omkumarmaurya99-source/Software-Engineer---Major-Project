import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2, Lightbulb, FileCheck } from 'lucide-react';
import {
  ACTIVE_ISSUE_LOG,
  LESSONS_LEARNED,
  PROJECT_CLOSURE_NOTE,
  RISK_REGISTER,
} from '../data/riskAndSyllabusData';

export const RiskManagementPage: React.FC = () => {
  const [tab, setTab] = useState<'matrix' | 'issues' | 'closure'>('matrix');

  const sortedRisks = [...RISK_REGISTER].sort(
    (a, b) => b.probability * b.impact - a.probability * a.impact
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <ShieldAlert className="h-6 w-6 text-rose-400" />
            Risk Management (RMMM), Issues & Closure
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Separates uncertain future project risks (with Probability × Impact & RMMM) from active current issues.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'matrix' as const, label: 'Heatmap & RMMM Register' },
            { id: 'issues' as const, label: `Active Issue Log (${ACTIVE_ISSUE_LOG.length})` },
            { id: 'closure' as const, label: 'Lessons & Closure Note' },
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
      </div>

      {tab === 'matrix' && (
        <div className="space-y-6">
          {/* 5x5 Probability-Impact Heatmap */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">5×5 Probability–Impact Risk Heatmap</h2>
            <div className="overflow-x-auto">
              <div className="min-w-[540px]">
                <div className="grid grid-cols-6 gap-1.5 text-center text-xs">
                  <div className="p-2 text-slate-400 font-semibold">Prob ↓ / Imp →</div>
                  {[1, 2, 3, 4, 5].map((imp) => (
                    <div key={imp} className="p-2 font-mono font-bold text-slate-300 bg-slate-950 rounded-lg">
                      I = {imp}
                    </div>
                  ))}
                  {[5, 4, 3, 2, 1].map((prob) => (
                    <React.Fragment key={prob}>
                      <div className="p-2 font-mono font-bold text-slate-300 bg-slate-950 rounded-lg flex items-center justify-center">
                        P = {prob}
                      </div>
                      {[1, 2, 3, 4, 5].map((imp) => {
                        const score = prob * imp;
                        const cellRisks = sortedRisks.filter(
                          (r) => r.probability === prob && r.impact === imp
                        );
                        const bg =
                          score >= 15
                            ? 'bg-rose-500/20 border-rose-500/40 text-rose-200'
                            : score >= 9
                            ? 'bg-amber-500/20 border-amber-500/40 text-amber-200'
                            : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200';
                        return (
                          <div
                            key={`${prob}-${imp}`}
                            className={`min-h-[56px] rounded-lg border p-1.5 flex flex-col items-center justify-center gap-1 ${bg}`}
                          >
                            <span className="text-[10px] font-mono opacity-75">{score}</span>
                            <div className="flex flex-wrap justify-center gap-1">
                              {cellRisks.map((cr) => (
                                <span
                                  key={cr.id}
                                  className="rounded bg-slate-950/80 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white"
                                >
                                  {cr.id}
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Priority-Ranked RMMM Register */}
          <div className="space-y-3">
            {sortedRisks.map((risk, index) => {
              const exposure = risk.probability * risk.impact;
              const badgeColor =
                exposure >= 15
                  ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                  : exposure >= 9
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                  : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
              return (
                <div key={risk.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-lg bg-slate-800 px-2.5 py-1 font-mono text-xs font-bold text-slate-200">
                        Rank #{index + 1}
                      </span>
                      <span className="font-mono text-xs font-bold text-blue-400">{risk.id}</span>
                      <h3 className="text-base font-bold text-white">{risk.title}</h3>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono text-slate-400">
                        P={risk.probability} × I={risk.impact}
                      </span>
                      <span className={`rounded-full border px-2.5 py-0.5 font-bold ${badgeColor}`}>
                        Exposure {exposure}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300">{risk.description}</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3">
                      <p className="font-bold text-blue-300 mb-1">Mitigation</p>
                      <p className="text-slate-300">{risk.mitigation}</p>
                    </div>
                    <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3">
                      <p className="font-bold text-amber-300 mb-1">Monitoring</p>
                      <p className="text-slate-300">{risk.monitoring}</p>
                    </div>
                    <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3">
                      <p className="font-bold text-emerald-300 mb-1">Management Response</p>
                      <p className="text-slate-300">{risk.managementResponse}</p>
                    </div>
                  </div>
                  <div className="text-[11px] text-slate-400 flex flex-wrap gap-4">
                    <span>Owner: <strong className="text-slate-200">{risk.owner}</strong></span>
                    <span>Category: <strong className="text-slate-200">{risk.category}</strong></span>
                    <span>Linked: <strong className="font-mono text-indigo-300">{risk.linkedReqOrModule}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'issues' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm text-amber-300 font-semibold">
            <AlertTriangle className="h-4 w-4" />
            Current Active Issues (Distinct from Future Probability Risks)
          </div>
          <div className="space-y-3">
            {ACTIVE_ISSUE_LOG.map((iss) => (
              <div key={iss.id} className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-amber-400">{iss.id}</span>
                    <h3 className="text-sm font-bold text-white">{iss.title}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">{iss.affectedLanguage}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-semibold ${
                        iss.status === 'Resolved'
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : 'bg-amber-500/15 text-amber-300'
                      }`}
                    >
                      {iss.status}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-300">{iss.resolutionSummary}</p>
                <p className="text-[11px] text-slate-500">Owner: {iss.owner} • Severity: {iss.severity}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'closure' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-400" />
              Lessons Learned
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {LESSONS_LEARNED.map((item, i) => (
                <li key={i} className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 text-xs leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FileCheck className="h-4 w-4 text-emerald-400" />
              Project Closure Note
            </h2>
            <div className="rounded-xl bg-emerald-950/25 border border-emerald-500/30 p-3 text-xs font-semibold text-emerald-300">
              {PROJECT_CLOSURE_NOTE.status}
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{PROJECT_CLOSURE_NOTE.summary}</p>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-400 uppercase">Sign-Off Checklist</p>
              {PROJECT_CLOSURE_NOTE.signOffCriteria.map((c, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
