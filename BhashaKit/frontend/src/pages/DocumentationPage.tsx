import React, { useState } from 'react';
import { BookOpenCheck, Download, GraduationCap, Table2, FileText } from 'lucide-react';
import { FUNCTIONAL_REQUIREMENTS, NON_FUNCTIONAL_REQUIREMENTS } from '../data/srsData';
import { UML_DIAGRAMS } from '../data/umlDiagramsData';
import { computeCpmSchedule } from '../data/projectPlanData';
import { CASE_STUDY_BASELINE, DEMO_TELEMETRY, calculateCaseStudyEffort } from '../data/caseStudyBaseline';
import { BVA_STRING_LENGTH_CASES, FALLBACK_DECISION_TABLE, FORMAL_TEST_CASES } from '../data/testingData';
import {
  ACTIVE_ISSUE_LOG,
  PROJECT_CLOSURE_NOTE,
  RISK_REGISTER,
  SYLLABUS_MAPPING,
  VIVA_QA,
} from '../data/riskAndSyllabusData';

function downloadMarkdown(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const DocumentationPage: React.FC = () => {
  const [section, setSection] = useState<'deliverables' | 'syllabus' | 'viva'>('deliverables');
  const [activeDeliverable, setActiveDeliverable] = useState<number>(0);

  const effort = calculateCaseStudyEffort(2, 2, 4);
  const cpm = computeCpmSchedule();

  const deliverables = [
    {
      id: 'D1',
      filename: 'BhashaKit_Deliverable_1_SRS.md',
      title: 'Deliverable 1 – IEEE 830 SRS Document',
      summary: 'Introduction, Scope, 12 FRs, 8 Measurable NFRs, MoSCoW, External Interfaces & Traceability Matrix.',
      content: `# Deliverable 1: Software Requirements Specification (IEEE 830 Style)
## Project: BhashaKit – Case Study 148

### 1. Introduction & Scope
BhashaKit expands an existing English & Hindi shopping application into six additional Indian languages (Marathi, Tamil, Telugu, Bengali, Kannada, Gujarati), bringing total support to 8 languages across 14,000 interface strings and 20,000 top product descriptions within a 2-week application release cadence.

### 2. Product Perspective & User Characteristics
- Shoppers across 8 linguistic regions (mobile & desktop browsers).
- Translators & Reviewers operating the Translation Management Studio.
- Release & Project Managers monitoring checkout parity (within 5% of Hindi baseline).

### 3. Functional Requirements (12)
${FUNCTIONAL_REQUIREMENTS.map(
  (f) => `- **${f.id} [${f.moscow}] – ${f.title}**: ${f.description} (Validation: ${f.validationMethod}; UML: ${f.umlRef}; Tests: ${f.testCaseIds.join(', ')})`
).join('\n')}

### 4. Non-Functional Requirements (8 Measurable)
${NON_FUNCTIONAL_REQUIREMENTS.map(
  (n) => `- **${n.id} [${n.category} | ${n.moscow}] – ${n.title}**: ${n.description} (Target: ${n.targetMetric}; Tests: ${n.testCaseIds.join(', ')})`
).join('\n')}`,
    },
    {
      id: 'D2',
      filename: 'BhashaKit_Deliverable_2_UML_Package.md',
      title: 'Deliverable 2 – UML Package (5 Diagrams)',
      summary: 'Use Case, Class, Sequence, Activity, and State Diagrams synchronized with BhashaKit SRS.',
      content: `# Deliverable 2: UML Architecture Package
${UML_DIAGRAMS.map(
  (d) => `## ${d.title}\n- **Type**: ${d.umlType}\n- **SRS Mapping**: ${d.srsMapping}\n- **Description**: ${d.description}\n\n\`\`\`mermaid\n${d.mermaidCode}\n\`\`\``
).join('\n\n')}`,
    },
    {
      id: 'D3',
      filename: 'BhashaKit_Deliverable_3_Project_Plan.md',
      title: 'Deliverable 3 – Project Plan (WBS, Gantt & CPM)',
      summary: '12-node WBS, Forward/Backward Pass, 10-day Critical Path & zero-duration milestones.',
      content: `# Deliverable 3: Project Plan (Two-Week Release Cycle)
- **Project Duration**: ${cpm.projectDurationDays} working days (10-day / 2-week release cycle)
- **Critical Path**: ${cpm.criticalPathIds.join(' -> ')}

## CPM / PERT Schedule Table
${cpm.computed
  .map(
    (t) =>
      `- **${t.id} (${t.wbsCode}) ${t.name}**: Dur=${t.durationDays}d | ES=${t.es}, EF=${t.ef}, LS=${t.ls}, LF=${t.lf} | TF=${t.totalFloat} | Critical=${t.isCritical}`
  )
  .join('\n')}`,
    },
    {
      id: 'D4',
      filename: 'BhashaKit_Deliverable_4_Estimation_Sheet.md',
      title: 'Deliverable 4 – Effort Estimation Sheet',
      summary: 'Exact 56 translator-days, 16.8 UI reviewer-days, and 800 product reviewer-days calculations.',
      content: `# Deliverable 4: Effort Estimation Sheet (Case Study 148 Official Data)
1. **UI Interface String Translation**:
   - Formula: (14,000 strings × 6 languages) / 1,500 strings per translator-day
   - Result: **84,000 / 1,500 = ${effort.uiTranslatorDaysTotal.toFixed(2)} translator-days** (${effort.uiTranslatorDaysPerLang.toFixed(2)} per language)
2. **UI Interface String Review (30%)**:
   - Formula: 56.00 translator-days × 0.30
   - Result: **${effort.uiReviewerDaysTotal.toFixed(2)} reviewer-days** (${effort.uiReviewerDaysPerLang.toFixed(2)} per language)
3. **Product Description Human Review**:
   - Formula: (20,000 products × 6 languages) / 150 descriptions per reviewer-day
   - Result: **120,000 / 150 = ${effort.productReviewerDaysTotal.toFixed(2)} reviewer-days** (${effort.productReviewerDaysPerLang.toFixed(2)} per language)
4. **Combined Human Effort**: 56.00 translator-days + 816.80 reviewer-days = **${effort.combinedHumanEffortDays.toFixed(2)} person-days**
5. **Note**: MT generation productivity and financial cost rates are not invented as they are not provided in Case Study 148.`,
    },
    {
      id: 'D5',
      filename: 'BhashaKit_Deliverable_5_Test_Plan.md',
      title: 'Deliverable 5 – Test Plan & Simulated Evidence',
      summary: 'BVA, ECT, 8-Rule Fallback Decision Table, 13 Test Cases, and Hypothetical DRE (92.0%).',
      content: `# Deliverable 5: Software Test Plan & Simulated Evidence
## Defect Removal Effectiveness (Hypothetical Demo Dataset)
- E (Pre-release defects caught) = ${DEMO_TELEMETRY.drePreReleaseDefects}
- D (Post-release escaped defects) = ${DEMO_TELEMETRY.drePostReleaseDefects}
- Formula: DRE = [E / (E + D)] × 100% = 46 / 50 × 100% = **92.0%**

## Boundary Value Analysis (Sample)
${BVA_STRING_LENGTH_CASES.map((b) => `- ${b.id} (${b.boundaryType}): ${b.testValue} -> ${b.expectedValid ? 'Valid' : 'Invalid'}`).join('\n')}

## Decision Table (Fallback Rules)
${FALLBACK_DECISION_TABLE.map((r) => `- ${r.ruleId}: C1=${r.c1TargetPublished}, C2=${r.c2HindiPublished}, C3=${r.c3EnglishExists} => ${r.actionTaken}`).join('\n')}

## Formal Test Cases (${FORMAL_TEST_CASES.length})
${FORMAL_TEST_CASES.map((tc) => `- **${tc.id} [${tc.technique}]**: ${tc.title} -> Sim ${tc.status}`).join('\n')}`,
    },
    {
      id: 'D6',
      filename: 'BhashaKit_Deliverable_6_Risk_Register.md',
      title: 'Deliverable 6 – Risk Register & Closure Note',
      summary: '7 RMMM Risks (incl. Vendor Delays & Layout Breakage), 4 Active Issues, Lessons & Closure.',
      content: `# Deliverable 6: Risk Register, RMMM & Project Closure Note
## Risks
${RISK_REGISTER.map((r) => `- **${r.id} (P=${r.probability}, I=${r.impact}, Exp=${r.probability * r.impact}) – ${r.title}**: ${r.mitigation}`).join('\n')}

## Active Issues (Separate from Risks)
${ACTIVE_ISSUE_LOG.map((i) => `- **${i.id} [${i.status}]**: ${i.title}`).join('\n')}

## Project Closure Note
${PROJECT_CLOSURE_NOTE.summary}`,
    },
  ];

  const currentDoc = deliverables[activeDeliverable];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <BookOpenCheck className="h-6 w-6 text-blue-400" />
            Documentation Centre, Syllabus Mapping & Viva Prep
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            All 6 academic deliverables synchronized with live website figures, plus Semester III syllabus mapping & Viva Q&A.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'deliverables' as const, label: '6 Academic Deliverables', icon: FileText },
            { id: 'syllabus' as const, label: 'Syllabus Mapping Table', icon: Table2 },
            { id: 'viva' as const, label: 'Viva Q&A Prep', icon: GraduationCap },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setSection(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold border transition ${
                  section === t.id
                    ? 'bg-blue-600 text-white border-blue-500'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* DELIVERABLES */}
      {section === 'deliverables' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-2.5">
            {deliverables.map((d, idx) => (
              <button
                key={d.id}
                onClick={() => setActiveDeliverable(idx)}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  activeDeliverable === idx
                    ? 'border-blue-500 bg-blue-600/15'
                    : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
                }`}
              >
                <span className="font-mono text-xs font-bold text-blue-400">{d.id}</span>
                <h2 className="text-sm font-bold text-white mt-0.5">{d.title}</h2>
                <p className="text-xs text-slate-400 mt-1">{d.summary}</p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-lg font-bold text-white">{currentDoc.title}</h2>
                <p className="text-xs text-slate-400">Generated directly from Case Study {CASE_STUDY_BASELINE.caseStudyNumber} single source of truth</p>
              </div>
              <button
                onClick={() => downloadMarkdown(currentDoc.filename, currentDoc.content)}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2 text-xs font-semibold text-white transition"
              >
                <Download className="h-4 w-4" />
                Download Markdown
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-200 bg-slate-950/80 rounded-xl border border-slate-800 p-4 max-h-[540px] overflow-y-auto">
              {currentDoc.content}
            </pre>
          </div>
        </div>
      )}

      {/* SYLLABUS MAPPING */}
      {section === 'syllabus' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden">
          <div className="p-4 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white">
              Semester III SEPM Syllabus Mapping (Directly Covered vs Additional Techniques)
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase">
                <tr>
                  <th className="px-4 py-3">Module</th>
                  <th className="px-4 py-3">Syllabus Topic</th>
                  <th className="px-4 py-3">Classification</th>
                  <th className="px-4 py-3">Where Applied</th>
                  <th className="px-4 py-3">Website Page</th>
                  <th className="px-4 py-3">Deliverable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {SYLLABUS_MAPPING.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/30">
                    <td className="px-4 py-3 font-semibold text-blue-300">{row.module}</td>
                    <td className="px-4 py-3 text-white font-medium">{row.topic}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          row.coverageType === 'Directly Covered'
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : 'bg-amber-500/15 text-amber-300'
                        }`}
                      >
                        {row.coverageType}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300">{row.whereUsed}</td>
                    <td className="px-4 py-3 text-indigo-300">{row.websitePage}</td>
                    <td className="px-4 py-3 text-slate-300">{row.deliverable}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIVA QA */}
      {section === 'viva' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {VIVA_QA.map((item, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2">
              <span className="inline-block rounded-full bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
                {item.moduleTag}
              </span>
              <h3 className="text-sm font-bold text-white">Q{idx + 1}. {item.q}</h3>
              <p className="text-xs leading-relaxed text-slate-300">{item.a}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
