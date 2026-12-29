import React, { useState } from 'react';
import { FileCheck2, Filter, CheckCircle2, Layers } from 'lucide-react';
import { FUNCTIONAL_REQUIREMENTS, NON_FUNCTIONAL_REQUIREMENTS } from '../data/srsData';
import { MoSCoW } from '../types';

const MOSCOW_STYLE: Record<MoSCoW, string> = {
  'Must Have': 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  'Should Have': 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'Could Have': 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  "Won't Have (This Release)": 'bg-slate-700/50 text-slate-300 border-slate-600',
};

export const RequirementsPage: React.FC = () => {
  const [tab, setTab] = useState<'fr' | 'nfr' | 'matrix'>('fr');
  const [moscowFilter, setMoscowFilter] = useState<'ALL' | MoSCoW>('ALL');

  const filteredFrs = FUNCTIONAL_REQUIREMENTS.filter(
    (r) => moscowFilter === 'ALL' || r.moscow === moscowFilter
  );
  const filteredNfrs = NON_FUNCTIONAL_REQUIREMENTS.filter(
    (r) => moscowFilter === 'ALL' || r.moscow === moscowFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <FileCheck2 className="h-6 w-6 text-blue-400" />
            Requirements Engineering (IEEE 830 SRS)
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Exactly <strong className="text-white">12 Functional Requirements</strong> and{' '}
            <strong className="text-white">8 measurable Non-Functional Requirements</strong> with MoSCoW prioritisation & traceability.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'fr' as const, label: `Functional (${FUNCTIONAL_REQUIREMENTS.length})` },
            { id: 'nfr' as const, label: `Non-Functional (${NON_FUNCTIONAL_REQUIREMENTS.length})` },
            { id: 'matrix' as const, label: 'Traceability Matrix' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition border ${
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

      {/* Summary Counts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="text-xs text-slate-400">Functional Requirements</p>
          <p className="mt-1 text-2xl font-bold text-white">{FUNCTIONAL_REQUIREMENTS.length}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="text-xs text-slate-400">Non-Functional (Testable)</p>
          <p className="mt-1 text-2xl font-bold text-white">{NON_FUNCTIONAL_REQUIREMENTS.length}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="text-xs text-slate-400">Must Have (MoSCoW)</p>
          <p className="mt-1 text-2xl font-bold text-rose-300">
            {FUNCTIONAL_REQUIREMENTS.filter((r) => r.moscow === 'Must Have').length +
              NON_FUNCTIONAL_REQUIREMENTS.filter((r) => r.moscow === 'Must Have').length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="text-xs text-slate-400">Traceability Coverage</p>
          <p className="mt-1 text-2xl font-bold text-emerald-400">100%</p>
        </div>
      </div>

      {tab !== 'matrix' && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 flex items-center gap-1 mr-1">
            <Filter className="h-3.5 w-3.5" /> MoSCoW Filter:
          </span>
          {(['ALL', 'Must Have', 'Should Have', 'Could Have'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMoscowFilter(m)}
              className={`rounded-full px-3 py-1 text-xs font-medium border transition ${
                moscowFilter === m
                  ? 'bg-blue-600 text-white border-blue-500'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      )}

      {tab === 'fr' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredFrs.map((fr) => (
            <div key={fr.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold text-blue-400">{fr.id}</span>
                  <h2 className="text-base font-bold text-white mt-0.5">{fr.title}</h2>
                </div>
                <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold shrink-0 ${MOSCOW_STYLE[fr.moscow]}`}>
                  {fr.moscow}
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{fr.description}</p>
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 text-xs space-y-1.5">
                <p className="text-slate-300">
                  <strong className="text-emerald-400">Acceptance Criteria:</strong> {fr.acceptanceCriteria}
                </p>
                <div className="flex flex-wrap gap-3 text-slate-400 pt-1">
                  <span>Validation: <strong className="text-slate-200">{fr.validationMethod}</strong></span>
                  <span>UML: <strong className="text-blue-300">{fr.umlRef}</strong></span>
                  <span>Tests: <strong className="text-indigo-300">{fr.testCaseIds.join(', ')}</strong></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'nfr' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredNfrs.map((nfr) => (
            <div key={nfr.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-400">{nfr.id}</span>
                    <span className="text-[11px] rounded bg-slate-800 px-2 py-0.5 text-slate-300">{nfr.category}</span>
                  </div>
                  <h2 className="text-base font-bold text-white mt-1">{nfr.title}</h2>
                </div>
                <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold shrink-0 ${MOSCOW_STYLE[nfr.moscow]}`}>
                  {nfr.moscow}
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{nfr.description}</p>
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 text-xs space-y-1.5">
                <p className="text-emerald-300 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Measurable Target: {nfr.targetMetric}
                </p>
                <div className="flex flex-wrap gap-3 text-slate-400">
                  <span>Validation: <strong className="text-slate-200">{nfr.validationMethod}</strong></span>
                  <span>Tests: <strong className="text-indigo-300">{nfr.testCaseIds.join(', ')}</strong></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'matrix' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden">
          <div className="p-4 border-b border-slate-800 flex items-center gap-2">
            <Layers className="h-4 w-4 text-blue-400" />
            <h2 className="text-sm font-bold text-white">Requirements Traceability Matrix (FR-01..FR-12 & NFR-01..NFR-08)</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Req ID</th>
                  <th className="px-4 py-3">Requirement Title</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Website Module</th>
                  <th className="px-4 py-3">UML / Metric</th>
                  <th className="px-4 py-3">Test Case IDs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {FUNCTIONAL_REQUIREMENTS.map((fr) => (
                  <tr key={fr.id} className="hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-mono font-bold text-blue-400">{fr.id}</td>
                    <td className="px-4 py-3 text-slate-200 font-medium">{fr.title}</td>
                    <td className="px-4 py-3 text-slate-300">{fr.moscow}</td>
                    <td className="px-4 py-3 text-slate-300">{fr.moduleRef}</td>
                    <td className="px-4 py-3 font-mono text-indigo-300">{fr.umlRef}</td>
                    <td className="px-4 py-3 font-mono text-emerald-400">{fr.testCaseIds.join(', ')}</td>
                  </tr>
                ))}
                {NON_FUNCTIONAL_REQUIREMENTS.map((nfr) => (
                  <tr key={nfr.id} className="hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-mono font-bold text-indigo-400">{nfr.id}</td>
                    <td className="px-4 py-3 text-slate-200 font-medium">{nfr.title}</td>
                    <td className="px-4 py-3 text-slate-300">{nfr.moscow}</td>
                    <td className="px-4 py-3 text-slate-300">{nfr.moduleRef}</td>
                    <td className="px-4 py-3 text-amber-300">{nfr.targetMetric}</td>
                    <td className="px-4 py-3 font-mono text-emerald-400">{nfr.testCaseIds.join(', ')}</td>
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
