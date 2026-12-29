import React, { useState } from 'react';
import { GitFork, Code2, RotateCcw, Copy, Check } from 'lucide-react';
import { UML_DIAGRAMS } from '../data/umlDiagramsData';
import { MermaidDiagram } from '../components/MermaidDiagram';

export const UmlPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState(UML_DIAGRAMS[0].id);
  const [sourceMode, setSourceMode] = useState<'mermaid' | 'plantuml'>('mermaid');
  const [customMermaid, setCustomMermaid] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const activeDiagram = UML_DIAGRAMS.find((d) => d.id === selectedId)!;
  const currentMermaidCode = customMermaid[activeDiagram.id] ?? activeDiagram.mermaidCode;

  const handleCopy = () => {
    const text = sourceMode === 'mermaid' ? currentMermaidCode : activeDiagram.plantUmlCode;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <GitFork className="h-6 w-6 text-blue-400" />
          UML Architecture Package (5 Required Diagrams)
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Interactive Mermaid diagrams synchronized with BhashaKit SRS, editable live source, and PlantUML equivalents.
        </p>
      </div>

      {/* Diagram Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {UML_DIAGRAMS.map((d) => (
          <button
            key={d.id}
            onClick={() => setSelectedId(d.id)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition border ${
              selectedId === d.id
                ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {d.title}
          </button>
        ))}
      </div>

      {/* Active Diagram Header & Description */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
                {activeDiagram.umlType}
              </span>
              <span className="font-mono text-xs text-blue-400">SRS: {activeDiagram.srsMapping}</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-white">{activeDiagram.title}</h2>
            <p className="text-xs text-slate-400">{activeDiagram.subtitle}</p>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">{activeDiagram.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {activeDiagram.keyElements.map((el, idx) => (
            <div key={idx} className="rounded-xl bg-slate-950/70 border border-slate-800 px-3.5 py-2 text-xs text-slate-300">
              {el}
            </div>
          ))}
        </div>

        {/* Live Rendered Diagram */}
        <MermaidDiagram code={currentMermaidCode} />

        {/* Editable Source Panel */}
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4 text-blue-400" />
              <span className="text-xs font-semibold text-slate-200">Editable Diagram Source</span>
              <div className="flex rounded-lg bg-slate-900 border border-slate-800 p-0.5 ml-2">
                <button
                  onClick={() => setSourceMode('mermaid')}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                    sourceMode === 'mermaid' ? 'bg-blue-600 text-white' : 'text-slate-400'
                  }`}
                >
                  Mermaid (Live)
                </button>
                <button
                  onClick={() => setSourceMode('plantuml')}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                    sourceMode === 'plantuml' ? 'bg-blue-600 text-white' : 'text-slate-400'
                  }`}
                >
                  PlantUML
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {sourceMode === 'mermaid' && customMermaid[activeDiagram.id] && (
                <button
                  onClick={() =>
                    setCustomMermaid((prev) => {
                      const next = { ...prev };
                      delete next[activeDiagram.id];
                      return next;
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-800 hover:bg-slate-700 px-2.5 py-1 text-[11px] text-slate-200"
                >
                  <RotateCcw className="h-3 w-3" /> Reset Source
                </button>
              )}
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-800 hover:bg-slate-700 px-2.5 py-1 text-[11px] text-slate-200"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Copied' : 'Copy Code'}
              </button>
            </div>
          </div>

          {sourceMode === 'mermaid' ? (
            <textarea
              value={currentMermaidCode}
              onChange={(e) =>
                setCustomMermaid((prev) => ({ ...prev, [activeDiagram.id]: e.target.value }))
              }
              rows={9}
              className="w-full rounded-lg border border-slate-800 bg-slate-900 p-3 font-mono text-xs text-blue-200 focus:border-blue-500 focus:outline-none"
            />
          ) : (
            <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900 p-3 font-mono text-xs text-indigo-200">
              {activeDiagram.plantUmlCode}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};
