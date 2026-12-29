import { ComputedCpmTask, WbsTask } from '../types';

export interface Stakeholder {
  role: string;
  responsibility: string;
  engagement: string;
}

export const PROJECT_STAKEHOLDERS: Stakeholder[] = [
  {
    role: 'Product & Release Manager',
    responsibility: 'Owns 2-week release cadence, checkout parity target (≤5% vs Hindi), and go/no-go gates.',
    engagement: 'Daily standups & Sprint Sign-off',
  },
  {
    role: 'Frontend & i18n Engineers',
    responsibility: 'Build 8-language switcher, FallbackResolver, Noto Sans typography, and responsive layouts.',
    engagement: 'Sprint Execution & Integration',
  },
  {
    role: 'Regional Translators (6 Teams)',
    responsibility: 'Translate 14,000 UI strings per language (@ 1,500 strings/translator-day).',
    engagement: 'Translation Studio Execution',
  },
  {
    role: 'Linguistic & Catalog Reviewers',
    responsibility: 'Review UI strings (30% effort) and post-edit MT product descriptions (@ 150/reviewer-day).',
    engagement: 'Quality Verification & Rework',
  },
  {
    role: 'QA & Testing Team',
    responsibility: 'Execute BVA, ECT, Decision Table fallback tests, cross-script layout QA, and DRE tracking.',
    engagement: 'Pre-Release Gate & Regression',
  },
  {
    role: 'End-User Shoppers (8 Regions)',
    responsibility: 'Shop, add to cart, and complete checkout in their native regional script.',
    engagement: 'UAT & Checkout Telemetry',
  },
];

export const WBS_TASKS: WbsTask[] = [
  {
    id: 'M1',
    wbsCode: '1.0',
    name: 'Project Kickoff & Scope Freeze (Milestone)',
    isMilestone: true,
    durationDays: 0,
    optimisticDays: 0,
    mostLikelyDays: 0,
    pessimisticDays: 0,
    predecessors: [],
    owner: 'Release Manager',
    deliverable: 'Signed Charter & 8-Language Scope Baseline',
    progressPct: 100,
  },
  {
    id: 'T1',
    wbsCode: '1.1',
    name: 'SRS, Glossary & i18n Key Audit (14,000 keys)',
    isMilestone: false,
    durationDays: 1,
    optimisticDays: 0.5,
    mostLikelyDays: 1,
    pessimisticDays: 1.5,
    predecessors: ['M1'],
    owner: 'Requirements & i18n Lead',
    deliverable: 'IEEE 830 SRS + Locked 14,000 Key Catalog',
    progressPct: 100,
  },
  {
    id: 'T2',
    wbsCode: '2.1',
    name: 'Frontend i18n Shell & Fallback Engine',
    isMilestone: false,
    durationDays: 3,
    optimisticDays: 2,
    mostLikelyDays: 3,
    pessimisticDays: 4,
    predecessors: ['T1'],
    owner: 'Frontend Engineering',
    deliverable: '8-Language Switcher & FallbackResolver',
    progressPct: 100,
  },
  {
    id: 'T3',
    wbsCode: '3.1',
    name: 'UI String Translation (14,000 × 6 langs; 2 trans/lang)',
    isMilestone: false,
    durationDays: 5,
    optimisticDays: 4,
    mostLikelyDays: 5,
    pessimisticDays: 6,
    predecessors: ['T1'],
    owner: '6 Regional Translator Teams',
    deliverable: '84,000 Translated UI Strings (56 trans-days)',
    progressPct: 96,
  },
  {
    id: 'T4',
    wbsCode: '3.2',
    name: 'MT Pipeline + Wave-1 Top Catalog Review',
    isMilestone: false,
    durationDays: 3,
    optimisticDays: 2,
    mostLikelyDays: 3,
    pessimisticDays: 4,
    predecessors: ['T1'],
    owner: 'MT Pipeline + Catalog Reviewers',
    deliverable: 'Wave-1 Top SKUs Verified (@150/reviewer-day)',
    progressPct: 88,
  },
  {
    id: 'T5',
    wbsCode: '3.3',
    name: 'UI Translation Review (30% effort; 2 rev/lang)',
    isMilestone: false,
    durationDays: 2,
    optimisticDays: 1.5,
    mostLikelyDays: 2,
    pessimisticDays: 2.5,
    predecessors: ['T3'],
    owner: '6 Linguistic Reviewers',
    deliverable: '16.8 Reviewer-Days Cultural & Context QA',
    progressPct: 85,
  },
  {
    id: 'T6',
    wbsCode: '2.2',
    name: 'Indic Typography & Responsive Overflow Guard',
    isMilestone: false,
    durationDays: 2,
    optimisticDays: 1,
    mostLikelyDays: 2,
    pessimisticDays: 3,
    predecessors: ['T2'],
    owner: 'UI/UX & Frontend Team',
    deliverable: 'Noto Sans Stack + 0px Overflow CSS',
    progressPct: 100,
  },
  {
    id: 'T7',
    wbsCode: '2.3',
    name: 'Localized Cart, Checkout & Telemetry Integration',
    isMilestone: false,
    durationDays: 2,
    optimisticDays: 1.5,
    mostLikelyDays: 2,
    pessimisticDays: 2.5,
    predecessors: ['T2', 'T4'],
    owner: 'Full-Stack Storefront Team',
    deliverable: 'End-to-End 8-Language Checkout Flow',
    progressPct: 95,
  },
  {
    id: 'M2',
    wbsCode: '4.0',
    name: 'Content Freeze & Staging Integration Gate (Milestone)',
    isMilestone: true,
    durationDays: 0,
    optimisticDays: 0,
    mostLikelyDays: 0,
    pessimisticDays: 0,
    predecessors: ['T5', 'T6', 'T7'],
    owner: 'Release Manager',
    deliverable: 'Frozen Staging Build for System QA',
    progressPct: 80,
  },
  {
    id: 'T8',
    wbsCode: '4.1',
    name: 'System Testing (BVA, ECT, Decision Table & Script QA)',
    isMilestone: false,
    durationDays: 1,
    optimisticDays: 0.5,
    mostLikelyDays: 1,
    pessimisticDays: 1.5,
    predecessors: ['M2'],
    owner: 'QA Engineering',
    deliverable: 'Test Execution Report & Defect Log',
    progressPct: 90,
  },
  {
    id: 'T9',
    wbsCode: '4.2',
    name: 'Regression, DRE Gate (≥90%) & Release Packaging',
    isMilestone: false,
    durationDays: 1,
    optimisticDays: 0.5,
    mostLikelyDays: 1,
    pessimisticDays: 1.5,
    predecessors: ['T8'],
    owner: 'QA & Release Engineering',
    deliverable: 'DRE=92% Verified & Production Bundle',
    progressPct: 85,
  },
  {
    id: 'M3',
    wbsCode: '5.0',
    name: 'Two-Week Release Cycle Production Go-Live (Milestone)',
    isMilestone: true,
    durationDays: 0,
    optimisticDays: 0,
    mostLikelyDays: 0,
    pessimisticDays: 0,
    predecessors: ['T9'],
    owner: 'Release Manager',
    deliverable: 'Release Cycle 1 Live (Day 10 / Week 2)',
    progressPct: 75,
  },
];

/**
 * Algorithmically computes Forward Pass (ES, EF), Backward Pass (LS, LF),
 * Total Float, Free Float, Critical Path, and PERT metrics.
 */
export function computeCpmSchedule(tasks: WbsTask[] = WBS_TASKS): {
  computed: ComputedCpmTask[];
  projectDurationDays: number;
  criticalPathIds: string[];
  criticalPathVariance: number;
  criticalPathStdDev: number;
} {
  const map = new Map<string, ComputedCpmTask>();

  tasks.forEach((t) => {
    const pertExpected = (t.optimisticDays + 4 * t.mostLikelyDays + t.pessimisticDays) / 6;
    const pertStdDev = (t.pessimisticDays - t.optimisticDays) / 6;
    const pertVariance = pertStdDev * pertStdDev;
    map.set(t.id, {
      ...t,
      es: 0,
      ef: 0,
      ls: 0,
      lf: 0,
      totalFloat: 0,
      freeFloat: 0,
      isCritical: false,
      pertExpected: Number(pertExpected.toFixed(2)),
      pertStdDev: Number(pertStdDev.toFixed(3)),
      pertVariance: Number(pertVariance.toFixed(4)),
    });
  });

  // Forward pass (tasks are already in topological order, iterate safely)
  for (const t of tasks) {
    const node = map.get(t.id)!;
    if (t.predecessors.length === 0) {
      node.es = 0;
    } else {
      node.es = Math.max(...t.predecessors.map((pId) => map.get(pId)?.ef ?? 0));
    }
    node.ef = node.es + t.durationDays;
  }

  const projectDurationDays = Math.max(...Array.from(map.values()).map((n) => n.ef));

  // Build successor map
  const successors = new Map<string, string[]>();
  tasks.forEach((t) => successors.set(t.id, []));
  tasks.forEach((t) => {
    t.predecessors.forEach((pId) => {
      successors.get(pId)?.push(t.id);
    });
  });

  // Backward pass
  for (let i = tasks.length - 1; i >= 0; i--) {
    const t = tasks[i];
    const node = map.get(t.id)!;
    const succIds = successors.get(t.id) ?? [];
    if (succIds.length === 0) {
      node.lf = projectDurationDays;
    } else {
      node.lf = Math.min(...succIds.map((sId) => map.get(sId)!.ls));
    }
    node.ls = node.lf - t.durationDays;
    node.totalFloat = Number((node.ls - node.es).toFixed(2));
    if (succIds.length === 0) {
      node.freeFloat = 0;
    } else {
      const minSuccEs = Math.min(...succIds.map((sId) => map.get(sId)!.es));
      node.freeFloat = Number((minSuccEs - node.ef).toFixed(2));
    }
    node.isCritical = Math.abs(node.totalFloat) < 0.001;
  }

  const computed = tasks.map((t) => map.get(t.id)!);
  const criticalNodes = computed.filter((n) => n.isCritical);
  const criticalPathIds = criticalNodes.map((n) => n.id);
  const criticalPathVariance = Number(
    criticalNodes.reduce((acc, n) => acc + n.pertVariance, 0).toFixed(4)
  );
  const criticalPathStdDev = Number(Math.sqrt(criticalPathVariance).toFixed(3));

  return {
    computed,
    projectDurationDays,
    criticalPathIds,
    criticalPathVariance,
    criticalPathStdDev,
  };
}
