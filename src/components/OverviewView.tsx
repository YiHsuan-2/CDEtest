import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileWarning,
  Play,
  Search,
} from 'lucide-react';
import {
  ChapterStats,
  PracticeConfig,
  QuestionTypeFilter,
  StudySessionLog,
} from '../types/study';
import { formatDuration } from '../lib/stats';

interface OverviewViewProps {
  chapterStats: ChapterStats[];
  sessions: StudySessionLog[];
  hasSampleQuestions: boolean;
  onStartPractice: (config: PracticeConfig) => void;
  onOpenMistakes: (chapterId: number) => void;
  onClearSampleData: () => void;
}

type ChapterListFilter = 'all' | 'mistakes';

export const OverviewView: React.FC<OverviewViewProps> = ({
  chapterStats,
  sessions,
  hasSampleQuestions,
  onStartPractice,
  onOpenMistakes,
  onClearSampleData,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [listFilter, setListFilter] = useState<ChapterListFilter>('all');
  const [quickTypeFilter, setQuickTypeFilter] = useState<QuestionTypeFilter>('all');

  const totals = useMemo(() => {
    let totalQuestions = 0;
    let totalMcq = 0;
    let totalQa = 0;
    let totalAttempted = 0;
    let totalMastered = 0;
    let totalPartial = 0;
    let totalMistakes = 0;
    let populatedChapters = 0;

    for (const s of chapterStats) {
      totalQuestions += s.totalQuestions;
      totalMcq += s.mcqCount;
      totalQa += s.qaCount;
      totalAttempted += s.attemptedCount;
      totalMastered += s.masteredCount;
      totalPartial += s.partialCount;
      totalMistakes += s.mistakeCount;
      if (s.totalQuestions > 0) populatedChapters++;
    }

    const completionRate =
      totalQuestions > 0 ? Math.round((totalAttempted / totalQuestions) * 100) : 0;
    const accuracyRate =
      totalAttempted > 0
        ? Math.round(((totalMastered + totalPartial * 0.5) / totalAttempted) * 100)
        : 0;

    return {
      totalQuestions,
      totalMcq,
      totalQa,
      totalAttempted,
      totalMastered,
      totalMistakes,
      populatedChapters,
      completionRate,
      accuracyRate,
    };
  }, [chapterStats]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return chapterStats.filter((s) => {
      if (listFilter === 'mistakes' && s.mistakeCount === 0) return false;
      if (q) {
        const sectionsText = (s.chapter.sections || []).join(' ');
        const chStr = `第${s.chapter.id}章 ${String(s.chapter.id).padStart(2, '0')} ${s.chapter.title} ${sectionsText}`.toLowerCase();
        return chStr.includes(q);
      }
      return true;
    });
  }, [chapterStats, listFilter, searchQuery]);

  const populatedChapterIds = useMemo(
    () => chapterStats.filter((s) => s.totalQuestions > 0).map((s) => s.chapter.id),
    [chapterStats]
  );

  const mistakeChapterIds = useMemo(
    () => chapterStats.filter((s) => s.mistakeCount > 0).map((s) => s.chapter.id),
    [chapterStats]
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-10">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            CDE 自主練習
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            題庫內容與答案取自111年屏東市政府糖尿病共照網題庫、2022年台灣糖尿病照護指引、2025台灣GDM照護、2026 ADA guideline
          </p>
        </div>

        {hasSampleQuestions && (
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onClearSampleData}
              className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              清空範例題目
            </button>
          </div>
        )}
      </section>

      {/* Primary KPI Row - Flat hairline divided bar (no nested card sandwiches) */}
      <section className="bg-white border border-slate-200 rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="p-6 space-y-1.5">
          <p className="text-xs font-medium text-slate-500">總題庫量（已建檔章節）</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold font-mono tabular-nums text-slate-900">
              {totals.totalQuestions}
            </span>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              / {totals.populatedChapters} / 30 章
            </span>
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            選擇 {totals.totalMcq} 題 · 問答 {totals.totalQa} 題
          </p>
        </div>

        <div className="p-6 space-y-1.5">
          <p className="text-xs font-medium text-slate-500">整體學習完成度</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold font-mono tabular-nums text-slate-900">
              {totals.completionRate}%
            </span>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              已練 {totals.totalAttempted} 題
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mt-2">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${totals.completionRate}%` }}
            />
          </div>
        </div>

        <div className="p-6 space-y-1.5">
          <p className="text-xs font-medium text-slate-500">平均掌握／正確率</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold font-mono tabular-nums text-emerald-700">
              {totals.accuracyRate}%
            </span>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              精熟 {totals.totalMastered} 題
            </span>
          </div>
          <p className="text-xs text-slate-500">依選擇對錯與問答自評計算</p>
        </div>

        <div className="p-6 space-y-1.5">
          <p className="text-xs font-medium text-slate-500">待複習錯題存量</p>
          <div className="flex items-baseline gap-2">
            <span
              className={`text-3xl font-bold font-mono tabular-nums ${
                totals.totalMistakes > 0 ? 'text-rose-600' : 'text-slate-900'
              }`}
            >
              {totals.totalMistakes}
            </span>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              分布於 {mistakeChapterIds.length} 章
            </span>
          </div>
          <button
            type="button"
            disabled={totals.totalMistakes === 0}
            onClick={() =>
              onStartPractice({
                chapterIds: mistakeChapterIds,
                typeFilter: quickTypeFilter,
                sourceFilter: 'mistakes',
                limit: 0,
              })
            }
            className="text-xs font-medium text-blue-700 hover:text-blue-800 disabled:text-slate-400 inline-flex items-center gap-1 pt-0.5"
          >
            <span>立即重練全部錯題</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Quick Practice Mode Switcher + 30-Chapter Heatmap Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <h2 className="text-base font-semibold text-slate-900">
            30 章節熟練度矩陣與快速啟動
          </h2>

          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto"
            role="group"
            aria-label="快速練習題型切換"
          >
            {(
              [
                { value: 'all', label: '綜合題型' },
                { value: 'mcq', label: '僅選擇題' },
                { value: 'qa', label: '僅問答題' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setQuickTypeFilter(opt.value)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  quickTypeFilter === opt.value
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 30-Chapter Compact Visual Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2">
          {chapterStats.map((s) => {
            const hasQs = s.totalQuestions > 0;
            const hasFilteredQs =
              quickTypeFilter === 'all'
                ? s.totalQuestions > 0
                : quickTypeFilter === 'mcq'
                  ? s.mcqCount > 0
                  : s.qaCount > 0;

            let toneClass = 'bg-slate-50 border-slate-200 text-slate-400 hover:border-slate-300';
            let statusWord = '未匯入';

            if (hasQs) {
              if (s.mistakeCount > 0) {
                toneClass =
                  'bg-rose-50/70 border-rose-200 text-rose-900 hover:border-rose-400';
                statusWord = `${s.mistakeCount}錯`;
              } else if (s.completionRate === 100 && s.accuracyRate >= 80) {
                toneClass =
                  'bg-emerald-50/80 border-emerald-200 text-emerald-900 hover:border-emerald-400';
                statusWord = `${s.accuracyRate}%`;
              } else if (s.attemptedCount > 0) {
                toneClass =
                  'bg-blue-50/70 border-blue-200 text-blue-900 hover:border-blue-400';
                statusWord = `${s.completionRate}%`;
              } else {
                toneClass =
                  'bg-white border-slate-300 text-slate-800 hover:border-blue-500';
                statusWord = `${s.totalQuestions}題`;
              }
            }

            return (
              <button
                key={s.chapter.id}
                type="button"
                disabled={!hasFilteredQs}
                title={`第 ${String(s.chapter.id).padStart(2, '0')} 章：${s.chapter.title}（選擇 ${s.mcqCount} / 問答 ${s.qaCount}）`}
                onClick={() => {
                  onStartPractice({
                    chapterIds: [s.chapter.id],
                    typeFilter: quickTypeFilter,
                    sourceFilter: 'all',
                    limit: 0,
                  });
                }}
                className={`flex flex-col items-start justify-between p-2.5 rounded-lg border text-left transition-colors disabled:cursor-default ${toneClass}`}
              >
                <span className="text-xs font-mono font-semibold tabular-nums">
                  Ch.{String(s.chapter.id).padStart(2, '0')}
                </span>
                <span className="text-[11px] font-mono tabular-nums mt-1.5 opacity-85 truncate w-full">
                  {statusWord}
                </span>
              </button>
            );
          })}
        </div>

        {/* Legend & Cross-Chapter Launch */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-4">
            <span>圖例：白底＝已匯入待練</span>
            <span aria-hidden="true">·</span>
            <span className="text-blue-700">藍底＝練習中</span>
            <span aria-hidden="true">·</span>
            <span className="text-rose-700">紅底＝有待修錯題</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-700">綠底＝完成且達標</span>
            <span aria-hidden="true">·</span>
            <span>灰底＝尚未匯入</span>
          </div>

          <button
            type="button"
            disabled={populatedChapterIds.length === 0}
            onClick={() =>
              onStartPractice({
                chapterIds: populatedChapterIds,
                typeFilter: quickTypeFilter,
                sourceFilter: 'all',
                limit: 50,
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:bg-slate-300 transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <Play className="w-3.5 h-3.5 shrink-0" />
            <span>
              跨章隨機 50 題（
              {quickTypeFilter === 'all'
                ? '綜合'
                : quickTypeFilter === 'mcq'
                  ? '僅選擇'
                  : '僅問答'}
              ）
            </span>
          </button>
        </div>
      </section>

      {/* Detailed 30-Chapter Progress Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">學習進度</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              共 30 個章節，檢視每章選擇與問答題數、完成率、正確率與錯題數量。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜尋章節編號或標題..."
                className="pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 w-52"
              />
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'all', label: '全部 30 章' },
                  { id: 'mistakes', label: '有錯題' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setListFilter(tab.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    listFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                <th className="py-3 pl-6 pr-3 w-20">章節</th>
                <th className="py-3 px-3">章節名稱與題型分布</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">進度</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">掌握／正確率</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">待修錯題</th>
                <th className="py-3 pl-3 pr-6 text-right whitespace-nowrap">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredChapters.map((s) => (
                <tr
                  key={s.chapter.id}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="py-3.5 pl-6 pr-3 font-mono text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap align-top">
                    第 {String(s.chapter.id).padStart(2, '0')} 章
                  </td>
                  <td className="py-3.5 px-3 min-w-[260px]">
                    <div className="font-medium text-slate-900">{s.chapter.title}</div>
                    {s.chapter.sections && s.chapter.sections.length > 0 && (
                      <div className="text-xs text-slate-500 mt-1 space-y-0.5">
                        {s.chapter.sections.map((sec) => (
                          <div key={sec}>{sec}</div>
                        ))}
                      </div>
                    )}
                    <div className="text-xs text-slate-500 mt-1 tabular-nums">
                      {s.totalQuestions > 0 ? (
                        <>
                          共 {s.totalQuestions} 題
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          選擇 {s.mcqCount} 題
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          問答 {s.qaCount} 題
                        </>
                      ) : (
                        '尚未匯入題目'
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-right whitespace-nowrap">
                    {s.totalQuestions > 0 ? (
                      <div className="inline-flex flex-col items-end gap-1">
                        <span className="font-mono text-xs tabular-nums text-slate-700">
                          {s.attemptedCount}/{s.totalQuestions}（{s.completionRate}%）
                        </span>
                        <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-600 rounded-full"
                            style={{ width: `${s.completionRate}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 font-mono">—</span>
                    )}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap">
                    {s.attemptedCount > 0 ? (
                      <span
                        className={
                          s.accuracyRate >= 80
                            ? 'text-emerald-700 font-semibold'
                            : s.accuracyRate >= 60
                              ? 'text-amber-700 font-semibold'
                              : 'text-rose-700 font-semibold'
                        }
                      >
                        {s.accuracyRate}%
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="py-3.5 px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap">
                    {s.mistakeCount > 0 ? (
                      <button
                        type="button"
                        onClick={() => onOpenMistakes(s.chapter.id)}
                        className="inline-flex items-center gap-1 text-rose-600 font-semibold hover:text-rose-800"
                      >
                        <FileWarning className="w-3.5 h-3.5" />
                        <span>{s.mistakeCount} 題</span>
                      </button>
                    ) : s.attemptedCount > 0 ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>0 題</span>
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="py-3.5 pl-3 pr-6 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      {s.totalQuestions > 0 ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              onStartPractice({
                                chapterIds: [s.chapter.id],
                                typeFilter: quickTypeFilter,
                                sourceFilter: 'all',
                                limit: 0,
                              })
                            }
                            className="px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors whitespace-nowrap"
                          >
                            練習
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenMistakes(s.chapter.id)}
                            className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap"
                          >
                            錯題解析
                          </button>
                        </>
                      ) : (
                        <span className="text-xs text-slate-400">尚未建題</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredChapters.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-slate-500">
                    沒有符合篩選條件的章節。
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Study Sessions */}
      {sessions.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="text-base font-semibold text-slate-900">近期練習紀錄</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {sessions.slice(0, 6).map((sess) => {
              const typeLabel =
                sess.typeFilter === 'all'
                  ? '綜合題型'
                  : sess.typeFilter === 'mcq'
                    ? '僅選擇題'
                    : '僅問答題';
              const chLabel =
                sess.chapterIds.length === 1
                  ? `第 ${String(sess.chapterIds[0]).padStart(2, '0')} 章`
                  : `跨 ${sess.chapterIds.length} 章`;
              const rate =
                sess.totalQuestions > 0
                  ? Math.round(
                      ((sess.correctCount + sess.partialCount * 0.5) /
                        sess.totalQuestions) *
                        100
                    )
                  : 0;

              return (
                <div
                  key={sess.id}
                  className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 text-sm"
                >
                  <div className="flex items-center gap-3 text-slate-700">
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {sess.dateKey}
                    </span>
                    <span className="font-medium text-slate-900">{chLabel}</span>
                    <span className="text-slate-300" aria-hidden="true">
                      /
                    </span>
                    <span className="text-xs text-slate-600">{typeLabel}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-slate-600">
                    <span>共 {sess.totalQuestions} 題</span>
                    <span className="text-emerald-700">掌握 {sess.correctCount}</span>
                    {sess.partialCount > 0 && (
                      <span className="text-amber-700">部分 {sess.partialCount}</span>
                    )}
                    <span className="text-rose-600">錯題 {sess.wrongCount}</span>
                    <span className="font-semibold text-slate-900">{rate}%</span>
                    <span className="text-slate-400">
                      {formatDuration(sess.durationSeconds)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
