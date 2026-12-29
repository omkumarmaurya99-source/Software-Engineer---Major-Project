import React, { useMemo, useState } from 'react';
import {
  Search,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Send,
  UploadCloud,
  AlertTriangle,
  UserCheck,
  Sparkles,
} from 'lucide-react';
import { useBhashaKit } from '../context/BhashaKitContext';
import { LANGUAGES_META, NEW_LANGUAGE_CODES } from '../data/caseStudyBaseline';
import { NewLanguageCode, TranslationStatus } from '../types';

const STATUS_BADGE: Record<TranslationStatus, string> = {
  Pending: 'bg-slate-700/60 text-slate-300 border-slate-600',
  'In Translation': 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  'In Review': 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Approved: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  Published: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Rejected: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
};

export const TranslationStudioPage: React.FC = () => {
  const { studioStrings, updateTranslationText, transitionTranslationStatus, assignTranslator, resetStudioDemo } =
    useBhashaKit();

  const [selectedLang, setSelectedLang] = useState<NewLanguageCode>('kn');
  const [statusFilter, setStatusFilter] = useState<'ALL' | TranslationStatus>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedLangMeta = LANGUAGES_META.find((l) => l.code === selectedLang)!;

  const filteredStrings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return studioStrings.filter((entry) => {
      const t = entry.translations[selectedLang];
      const statusOk = statusFilter === 'ALL' || t.status === statusFilter;
      if (!statusOk) return false;
      if (!q) return true;
      return (
        entry.key.toLowerCase().includes(q) ||
        entry.en.toLowerCase().includes(q) ||
        t.text.toLowerCase().includes(q)
      );
    });
  }, [studioStrings, selectedLang, statusFilter, searchQuery]);

  const langCounts = useMemo(() => {
    const counts: Record<TranslationStatus, number> = {
      Pending: 0,
      'In Translation': 0,
      'In Review': 0,
      Approved: 0,
      Published: 0,
      Rejected: 0,
    };
    studioStrings.forEach((s) => {
      counts[s.translations[selectedLang].status] += 1;
    });
    return counts;
  }, [studioStrings, selectedLang]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Translation Management Studio</h1>
          <p className="text-sm text-slate-400 mt-1">
            Interactive localization lifecycle ({' '}
            <span className="text-blue-300 font-medium">
              Pending → In Translation → In Review → Approved → Published
            </span>{' '}
            ) with BVA length guard & rework loop.
          </p>
        </div>
        <button
          onClick={resetStudioDemo}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-200 transition w-fit"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Studio State
        </button>
      </div>

      {/* 6 New Languages Progress Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {NEW_LANGUAGE_CODES.map((code) => {
          const meta = LANGUAGES_META.find((l) => l.code === code)!;
          const publishedInSample = studioStrings.filter((s) => s.translations[code].status === 'Published').length;
          const isSelected = code === selectedLang;
          return (
            <button
              key={code}
              onClick={() => setSelectedLang(code)}
              className={`rounded-2xl border p-3.5 text-left transition ${
                isSelected
                  ? 'border-blue-500 bg-blue-600/15 shadow-lg shadow-blue-500/10'
                  : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">{meta.nativeName}</span>
                <span className="text-[10px] font-mono uppercase text-slate-400">{code}</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">{meta.name}</p>
              <div className="mt-2.5 flex items-center justify-between text-[11px]">
                <span className="text-emerald-400 font-semibold">
                  {publishedInSample}/{studioStrings.length} pub
                </span>
                <span className="text-slate-500">+{Math.round((meta.avgExpansionRatio - 1) * 100)}% len</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lifecycle Legend & Filter Bar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <UserCheck className="h-4 w-4 text-blue-400" />
            <span>
              Active Team for <strong className="text-white">{selectedLangMeta.name}</strong>: Translator{' '}
              <strong className="text-blue-300">{selectedLangMeta.translatorAssigned}</strong> • Reviewer{' '}
              <strong className="text-indigo-300">{selectedLangMeta.reviewerAssigned}</strong>
            </span>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px]">
            {(['Pending', 'In Translation', 'In Review', 'Approved', 'Published', 'Rejected'] as TranslationStatus[]).map(
              (st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(statusFilter === st ? 'ALL' : st)}
                  className={`rounded-full border px-2.5 py-1 font-medium transition ${
                    statusFilter === st ? 'ring-2 ring-blue-400 ' + STATUS_BADGE[st] : STATUS_BADGE[st]
                  }`}
                >
                  {st} ({langCounts[st]})
                </button>
              )
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="h-4 w-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search key, English source, or regional translation..."
              className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-10 pr-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
          {statusFilter !== 'ALL' && (
            <button
              onClick={() => setStatusFilter('ALL')}
              className="rounded-xl bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700"
            >
              Show All Statuses
            </button>
          )}
        </div>
      </div>

      {/* Translation Catalogue List */}
      <div className="space-y-3">
        {filteredStrings.map((entry) => {
          const item = entry.translations[selectedLang];
          const isEmpty = item.text.trim().length === 0;
          const isTooLong = item.text.length > entry.maxLength;
          const hasLayoutRisk = isEmpty || isTooLong;

          return (
            <div
              key={entry.key}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3 hover:border-slate-700 transition"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-lg border border-blue-500/20">
                    {entry.key}
                  </span>
                  <span className="text-[11px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                    {entry.module}
                  </span>
                  <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE[item.status]}`}>
                    {item.status}
                  </span>
                </div>

                {/* Layout & Length Integrity Check */}
                <div className="flex items-center gap-3 text-xs">
                  <span
                    className={`font-mono ${
                      hasLayoutRisk ? 'text-rose-400 font-semibold' : 'text-emerald-400'
                    }`}
                  >
                    {item.text.length} / {entry.maxLength} chars
                  </span>
                  {hasLayoutRisk ? (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 text-[11px] font-medium text-rose-300">
                      <AlertTriangle className="h-3 w-3" />
                      {isEmpty ? 'Empty (BVA Min Fail)' : 'Length Overflow Risk'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-300">
                      <Sparkles className="h-3 w-3" />
                      Layout Safe
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 space-y-1.5 text-xs">
                  <p className="text-slate-400">
                    <strong className="text-slate-200">EN Source:</strong> {entry.en}
                  </p>
                  <p className="text-slate-400">
                    <strong className="text-slate-200">HI Baseline:</strong> {entry.hi}
                  </p>
                </div>

                <div className="space-y-2">
                  <input
                    type="text"
                    value={item.text}
                    onChange={(e) => updateTranslationText(entry.key, selectedLang, e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                  {item.reviewNote && (
                    <p className="text-[11px] text-amber-300">Note: {item.reviewNote}</p>
                  )}
                </div>
              </div>

              {/* Workflow Actions matching UML State Diagram */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>Translator:</span>
                  <select
                    value={item.translator}
                    onChange={(e) => assignTranslator(entry.key, selectedLang, e.target.value)}
                    className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-200"
                  >
                    <option value={selectedLangMeta.translatorAssigned}>{selectedLangMeta.translatorAssigned}</option>
                    <option value="Backup Vendor Squad">Backup Vendor Squad</option>
                    <option value="In-House Lead">In-House Lead</option>
                  </select>
                  <span className="hidden sm:inline text-slate-500">• Reviewer: {item.reviewer}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {item.status === 'Pending' && (
                    <button
                      onClick={() => transitionTranslationStatus(entry.key, selectedLang, 'In Translation')}
                      className="rounded-lg bg-blue-600 hover:bg-blue-500 px-3 py-1.5 text-xs font-semibold text-white transition"
                    >
                      Start Translation
                    </button>
                  )}
                  {item.status === 'In Translation' && (
                    <button
                      disabled={hasLayoutRisk}
                      onClick={() =>
                        transitionTranslationStatus(
                          entry.key,
                          selectedLang,
                          'In Review',
                          'Submitted for linguistic & script check.'
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 disabled:cursor-not-allowed px-3 py-1.5 text-xs font-semibold text-white transition"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Submit for Review
                    </button>
                  )}
                  {item.status === 'In Review' && (
                    <>
                      <button
                        disabled={hasLayoutRisk}
                        onClick={() =>
                          transitionTranslationStatus(entry.key, selectedLang, 'Approved', 'Approved by reviewer.')
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 px-3 py-1.5 text-xs font-semibold text-white transition"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Approve
                      </button>
                      <button
                        onClick={() =>
                          transitionTranslationStatus(
                            entry.key,
                            selectedLang,
                            'Rejected',
                            'Returned for rework: tighten phrasing or fix script spacing.'
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-rose-600/80 hover:bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Reject
                      </button>
                    </>
                  )}
                  {item.status === 'Rejected' && (
                    <button
                      onClick={() =>
                        transitionTranslationStatus(
                          entry.key,
                          selectedLang,
                          'In Translation',
                          'Reopened for translator correction.'
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-600 hover:bg-blue-500 px-3 py-1.5 text-xs font-semibold text-white transition"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reopen for Rework
                    </button>
                  )}
                  {item.status === 'Approved' && (
                    <button
                      onClick={() =>
                        transitionTranslationStatus(
                          entry.key,
                          selectedLang,
                          'Published',
                          'Published to active language pack.'
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white transition"
                    >
                      <UploadCloud className="h-3.5 w-3.5" />
                      Publish to Storefront
                    </button>
                  )}
                  {item.status === 'Published' && (
                    <button
                      onClick={() =>
                        transitionTranslationStatus(
                          entry.key,
                          selectedLang,
                          'In Review',
                          'Flagged for post-release copy audit.'
                        )
                      }
                      className="rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition"
                    >
                      Flag for Review
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
