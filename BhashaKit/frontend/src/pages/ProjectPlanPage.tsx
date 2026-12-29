import React, { useMemo, useState } from 'react';
import { CalendarRange, Diamond, Network, Users, Target } from 'lucide-react';
import { PROJECT_STAKEHOLDERS, computeCpmSchedule } from '../data/projectPlanData';
import { MermaidDiagram } from '../components/MermaidDiagram';

export const ProjectPlanPage: React.FC = () => {
  const [tab, setTab] = useState<'gantt' | 'cpm' | 'network' | 'scope'>('gantt');
  const { computed, projectDurationDays, criticalPathIds, criticalPathStdDev, criticalPathVariance } =
    useMemo(() => computeCpmSchedule(), []);

  const networkMermaid = useMemo(() => {
    const lines = ['flowchart LR'];
    computed.forEach((t) => {
      const label = t.isMilestone
        ? `${t.id}{{"${t.id}: Day ${t.ef}<br/>${t.name.replace(' (Milestone)', '')}"}}`
        : `${t.id}["${t.id} (${t.durationDays}d) | ES:${t.es} EF:${t.ef}<br/>LS:${t.ls} LF:${t.lf} | TF:${t.totalFloat}"]`;
      lines.push(`  ${label}`);
    });
    computed.forEach((t) => {
      t.predecessors.forEach((p) => {
        const edgeStyle = t.isCritical && criticalPathIds.includes(p) ? '==>' : '-->';
        lines.push(`  ${p} ${edgeStyle} ${t.id}`);
      });
    });
    lines.push('  classDef crit fill:#1e3a8a,stroke:#f43f5e,stroke-width:2.5px,color:#fff;');
    lines.push('  classDef norm fill:#0f172a,stroke:#475569,stroke-width:1.5px,color:#cbd5e1;');
    computed.forEach((t) => {
      lines.push(`  class ${t.id} ${t.isCritical ? 'crit' : 'norm'};`);
    });
    return lines.join('\n');
  }, [computed, criticalPathIds]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <CalendarRange className="h-6 w-6 text-blue-400" />
            Project Management (2-Week Release Cycle • PERT/CPM)
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Internally consistent WBS, Forward/Backward Pass, Gantt Chart, and Critical Path across 10 working days (2 weeks).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'gantt' as const, label: 'Gantt Chart & WBS' },
            { id: 'cpm' as const, label: 'CPM / PERT Table' },
            { id: 'network' as const, label: 'Network Diagram' },
            { id: 'scope' as const, label: 'Scope & Stakeholders' },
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

      {/* Key Schedule Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="text-xs text-slate-400">Release Cycle Duration</p>
          <p className="mt-1 text-2xl font-bold text-white">{projectDurationDays} working days</p>
          <p className="text-[11px] text-emerald-400 mt-0.5">Exact 2-week sprint cycle</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="text-xs text-slate-400">Critical Path</p>
          <p className="mt-1 text-sm font-mono font-bold text-rose-300">{criticalPathIds.join(' → ')}</p>
          <p className="text-[11px] text-slate-400 mt-1">Zero total float on all CP nodes</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="text-xs text-slate-400">Zero-Duration Milestones</p>
          <p className="mt-1 text-2xl font-bold text-blue-300">
            {computed.filter((t) => t.isMilestone).length} Gates
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">M1 (Day 0), M2 (Day 8), M3 (Day 10)</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="text-xs text-slate-400">PERT Uncertainty (CP σ / σ²)</p>
          <p className="mt-1 text-2xl font-bold text-indigo-300">±{criticalPathStdDev} days</p>
          <p className="text-[11px] text-slate-400 mt-0.5">Variance σ² = {criticalPathVariance}</p>
        </div>
      </div>

      {/* TAB: GANTT */}
      {tab === 'gantt' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-white">Interactive 10-Working-Day Gantt Chart</h2>
            <div className="flex items-center gap-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-rose-500" /> Critical Path (TF = 0)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-blue-500" /> Non-Critical (TF &gt; 0)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Diamond className="h-3 w-3 text-amber-400 fill-amber-400" /> 0-Day Milestone
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[760px] space-y-2">
              {/* Day Header */}
              <div className="grid grid-cols-12 gap-2 text-[11px] font-mono text-slate-400 pb-2 border-b border-slate-800">
                <div className="col-span-4">WBS • Task Name</div>
                <div className="col-span-8 grid grid-cols-10 text-center">
                  {Array.from({ length: 10 }, (_, idx) => (
                    <span key={idx}>D{idx + 1}</span>
                  ))}
                </div>
              </div>

              {computed.map((task) => {
                const startPct = (task.es / projectDurationDays) * 100;
                const widthPct = (task.durationDays / projectDurationDays) * 100;
                const floatPct = (task.totalFloat / projectDurationDays) * 100;
                return (
                  <div
                    key={task.id}
                    className="grid grid-cols-12 gap-2 items-center py-1.5 rounded-lg hover:bg-slate-800/40 px-1"
                  >
                    <div className="col-span-4 pr-2">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-blue-400">{task.wbsCode}</span>
                        <span className="text-xs font-medium text-slate-100 truncate" title={task.name}>
                          {task.id}: {task.name}
                        </span>
                      </div>
                    </div>

                    <div className="col-span-8 relative h-7 rounded-md bg-slate-950/90 border border-slate-800/70">
                      {/* Grid Lines */}
                      <div className="absolute inset-0 grid grid-cols-10 pointer-events-none">
                        {Array.from({ length: 10 }, (_, i) => (
                          <div key={i} className="border-r border-slate-800/50 last:border-r-0" />
                        ))}
                      </div>

                      {task.isMilestone ? (
                        <div
                          style={{ left: `calc(${startPct}% - 7px)` }}
                          className="absolute top-1.5 flex items-center"
                          title={`${task.name} (Day ${task.ef})`}
                        >
                          <Diamond className="h-4 w-4 text-amber-400 fill-amber-400" />
                        </div>
                      ) : (
                        <>
                          {task.totalFloat > 0 && (
                            <div
                              style={{
                                left: `${startPct + widthPct}%`,
                                width: `${floatPct}%`,
                              }}
                              className="absolute top-2.5 h-2 rounded-r bg-slate-700/60 border border-dashed border-slate-500"
                              title={`Total Float: ${task.totalFloat}d`}
                            />
                          )}
                          <div
                            style={{ left: `${startPct}%`, width: `${widthPct}%` }}
                            className={`absolute top-1 h-5 rounded-md flex items-center justify-center text-[10px] font-bold text-white shadow ${
                              task.isCritical ? 'bg-gradient-to-r from-rose-600 to-rose-500' : 'bg-blue-600'
                            }`}
                            title={`${task.id}: ES=${task.es}, EF=${task.ef}, TF=${task.totalFloat}`}
                          >
                            {task.durationDays}d
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB: CPM / PERT TABLE */}
      {tab === 'cpm' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden">
          <div className="p-4 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white">
              Forward Pass, Backward Pass, Float & PERT Table (TE = (O + 4M + P) / 6)
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="px-3 py-3">ID</th>
                  <th className="px-3 py-3">Task / Milestone</th>
                  <th className="px-3 py-3">Pred</th>
                  <th className="px-3 py-3">Dur (d)</th>
                  <th className="px-3 py-3">O/M/P</th>
                  <th className="px-3 py-3">TE</th>
                  <th className="px-3 py-3">ES</th>
                  <th className="px-3 py-3">EF</th>
                  <th className="px-3 py-3">LS</th>
                  <th className="px-3 py-3">LF</th>
                  <th className="px-3 py-3">TF</th>
                  <th className="px-3 py-3">Critical</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {computed.map((t) => (
                  <tr key={t.id} className={t.isCritical ? 'bg-rose-950/20' : 'hover:bg-slate-800/30'}>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-400">{t.id}</td>
                    <td className="px-3 py-2.5 text-slate-200 font-medium">{t.name}</td>
                    <td className="px-3 py-2.5 font-mono text-slate-400">
                      {t.predecessors.length ? t.predecessors.join(', ') : '—'}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-white">{t.durationDays}</td>
                    <td className="px-3 py-2.5 font-mono text-slate-400">
                      {t.optimisticDays}/{t.mostLikelyDays}/{t.pessimisticDays}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-indigo-300">{t.pertExpected}</td>
                    <td className="px-3 py-2.5 font-mono">{t.es}</td>
                    <td className="px-3 py-2.5 font-mono">{t.ef}</td>
                    <td className="px-3 py-2.5 font-mono">{t.ls}</td>
                    <td className="px-3 py-2.5 font-mono">{t.lf}</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-amber-300">{t.totalFloat}</td>
                    <td className="px-3 py-2.5">
                      {t.isCritical ? (
                        <span className="rounded-full bg-rose-500/20 border border-rose-500/40 px-2 py-0.5 text-[10px] font-bold text-rose-300">
                          CRITICAL
                        </span>
                      ) : (
                        <span className="text-slate-500">No</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: NETWORK DIAGRAM */}
      {tab === 'network' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Network className="h-4 w-4 text-rose-400" />
              Activity-on-Node (AoN) CPM Network Diagram
            </h2>
            <span className="text-xs text-rose-300 font-semibold">Red borders = Critical Path (TF = 0)</span>
          </div>
          <MermaidDiagram code={networkMermaid} />
        </div>
      )}

      {/* TAB: SCOPE & STAKEHOLDERS */}
      {tab === 'scope' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Target className="h-4 w-4 text-blue-400" /> Project Objectives & Scope
            </h2>
            <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
              <li>Expand e-commerce shopping application from 2 baseline languages (EN, HI) to 8 Indian languages (adding MR, TA, TE, BN, KN, GU).</li>
              <li>Translate and review all 14,000 UI interface strings per new language (56 translator-days + 16.8 reviewer-days) within Release Cycle 1 (10 working days).</li>
              <li>Initiate MT + Human Review pipeline for 20,000 top product descriptions across 6 languages (800 reviewer-days total across prioritized waves).</li>
              <li>Maintain regional checkout completion rates within 5% of the Hindi checkout completion baseline.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Users className="h-4 w-4 text-indigo-400" /> Stakeholder Matrix
            </h2>
            <div className="space-y-2.5">
              {PROJECT_STAKEHOLDERS.map((s) => (
                <div key={s.role} className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 text-xs">
                  <div className="flex justify-between font-semibold text-white">
                    <span>{s.role}</span>
                    <span className="text-blue-400">{s.engagement}</span>
                  </div>
                  <p className="mt-1 text-slate-400">{s.responsibility}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
