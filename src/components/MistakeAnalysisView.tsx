import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  FileWarning,
  Play,
  XCircle,
} from 'lucide-react';
import {
  ChapterStats,
  PracticeConfig,
  Question,
  QuestionAttemptRecord,
  QuestionTypeFilter,
} from '../types/study';
import { buildChapterMistakeReport } from '../lib/stats';
import { parseAnswerLetters } from '../lib/parser';

interface MistakeAnalysisViewProps {
  selectedChapterId: number;
  onSelectChapter: (chapterId: number) => void;
  chapterStats: ChapterStats[];
  questions: Question[];
  attempts: Record<string, QuestionAttemptRecord>;
  onStartPractice: (config: PracticeConfig) => void;
  onMarkResolved: (questionId: string) => void;
  onUpdateNote: (question: Question, note: string) => void;
}

export const MistakeAnalysisView: React.FC<MistakeAnalysisViewProps> = ({
  selectedChapterId,
  onSelectChapter,
  chapterStats,
  questions,
  attempts,
  onStartPractice,
  onMarkResolved,
  onUpdateNote,
}) => {
  const [typeFilter, setTypeFilter] = useState<QuestionTypeFilter>('all');

  const selectedStat =
    chapterStats.find((s) => s.chapter.id === selectedChapterId) || chapterStats[0];

  const report = useMemo(() => {
    if (!selectedStat) return null;
    return buildChapterMistakeReport(
      selectedStat.chapter,
      questions,
      attempts,
      typeFilter
    );
  }, [selectedStat, questions, attempts, typeFilter]);

  if (!report) return null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
      {/* Header & Actions */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-mono text-slate-500 tabular-nums">
              第 {String(report.chapter.id).padStart(2, '0')} 章 · 自動生成錯題解析報告
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {report.chapter.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <select
              aria-label="切換章節"
              value={selectedStat.chapter.id}
              onChange={(e) => onSelectChapter(Number(e.target.value))}
              className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 max-w-[220px]"
            >
              {chapterStats.map((s) => (
                <option key={s.chapter.id} value={s.chapter.id}>
                  第 {String(s.chapter.id).padStart(2, '0')} 章：{s.chapter.title}
                  {s.mistakeCount > 0 ? `（${s.mistakeCount} 題錯題）` : ''}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={report.mistakeItems.length === 0}
              onClick={() =>
                onStartPractice({
                  chapterIds: [report.chapter.id],
                  typeFilter,
                  sourceFilter: 'mistakes',
                  limit: 0,
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:bg-slate-300 transition-colors whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 shrink-0" />
              <span>重練本章錯題</span>
            </button>
          </div>
        </div>

            {/* Type Filter Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    { value: 'all', label: '全部題型' },
                    { value: 'mcq', label: '僅選擇題' },
                    { value: 'qa', label: '僅問答題' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setTypeFilter(tab.value)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      typeFilter === tab.value
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="text-xs text-slate-500 font-mono tabular-nums">
                本章總題數 {selectedStat.totalQuestions} · 本章正確率 {selectedStat.accuracyRate}%
              </div>
            </div>

            {/* Diagnostic Summary Strip */}
            <div className="grid grid-cols-3 border border-slate-200 rounded-lg divide-x divide-slate-200">
              <div className="p-4">
                <p className="text-xs text-slate-500">待複習錯題數</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-rose-600 mt-1">
                  {report.mistakeItems.length}
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs text-slate-500">選擇／問答分布</p>
                <p className="text-base sm:text-lg font-semibold font-mono tabular-nums text-slate-900 mt-1.5">
                  選擇 {report.mcqMistakes} · 問答 {report.qaMistakes}
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs text-slate-500">高頻盲區（錯 ≥ 2 次）</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-amber-700 mt-1">
                  {report.highRiskCount}
                </p>
              </div>
            </div>

            {/* Auto-generated Diagnostic Advice */}
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
              <h2 className="text-xs font-semibold text-slate-800">自動學習診斷摘要</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{report.summaryAdvice}</p>
            </div>

            {/* Topic Weakness Breakdown */}
            {report.topicBreakdown.length > 0 && (
              <div className="space-y-3 pt-1">
                <h2 className="text-xs font-semibold text-slate-800">本章失分考點排行</h2>
                <div className="space-y-2.5">
                  {report.topicBreakdown.map((t) => (
                    <div key={t.topic} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-800">{t.topic}</span>
                        <span className="font-mono tabular-nums text-slate-500">
                          {t.count} 題（{t.sharePercent}%）· 累計失誤 {t.totalWrongHits} 次
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-rose-500 rounded-full"
                          style={{ width: `${t.sharePercent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Detailed Mistake List */}
          {report.mistakeItems.length === 0 ? (
            <section className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h2 className="text-base font-semibold text-slate-900">
                本章節目前沒有待處理錯題
              </h2>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                當你在練習中答錯選擇題，或將問答題評定為「部分掌握／需要複習」時，系統會自動收錄至此並彙整解析。
              </p>
            </section>
          ) : (
            <section className="space-y-4">
              {report.mistakeItems.map(({ question, record }, idx) => (
                <article
                  key={question.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        錯題 #{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-blue-700">
                        {question.type === 'mcq' ? '選擇題' : '問答題'}
                      </span>
                      {question.topic && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>考點：{question.topic}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-rose-700 font-mono tabular-nums font-medium">
                        <FileWarning className="w-3.5 h-3.5" />
                        累計失誤 {record.wrongCount} 次
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onMarkResolved(question.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-md transition-colors whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>標記已精熟（移出錯題本）</span>
                    </button>
                  </div>

                  {/* Question Stem */}
                  <h3 className="text-base font-semibold text-slate-900 leading-relaxed whitespace-pre-wrap">
                    {question.prompt}
                  </h3>

                  {/* MCQ Options Comparison */}
                  {question.type === 'mcq' && question.options && (() => {
                    const correctSet = new Set(parseAnswerLetters(question.answer));
                    const pickedSet = new Set(parseAnswerLetters(record.lastUserAnswer || ''));
                    const isMulti = correctSet.size > 1;
                    const shapeClass = isMulti ? 'rounded-[3px]' : 'rounded-full';
                    return (
                      <div className="space-y-1.5 text-sm">
                        {question.options.map((opt, oIdx) => {
                          const letter = String.fromCharCode(65 + oIdx);
                          const isCorrect = correctSet.has(letter);
                          const wasPicked = pickedSet.has(letter);
                          const isLastWrong = wasPicked && !isCorrect;
                          const isMissed = isMulti && isCorrect && !wasPicked;
                          return (
                            <div
                              key={letter}
                              className={`flex items-start justify-between gap-3 px-3.5 py-2 rounded-lg border ${
                                isCorrect
                                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                                  : isLastWrong
                                    ? 'bg-rose-50/70 border-rose-200 text-rose-950'
                                    : 'bg-white border-slate-100 text-slate-700'
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className={`w-4 h-4 mt-1 border-2 shrink-0 ${shapeClass} ${
                                    isCorrect
                                      ? 'border-emerald-600 bg-emerald-600/15'
                                      : isLastWrong
                                        ? 'border-rose-500 bg-rose-500/15'
                                        : 'border-slate-300 bg-white'
                                  }`}
                                />
                                <span className="font-mono font-semibold shrink-0">
                                  ({letter})
                                </span>
                                <span>{opt}</span>
                              </div>
                              {isCorrect && (
                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  {isMissed ? '上次漏選（正確）' : '正確'}
                                </span>
                              )}
                              {isLastWrong && (
                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                                  <XCircle className="w-3.5 h-3.5" />
                                  上次誤選
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}

                  {/* Q&A User Last Attempt */}
                  {question.type === 'qa' && record.lastUserAnswer && (
                    <div className="p-3.5 rounded-lg bg-rose-50/50 border border-rose-200/80 space-y-1">
                      <p className="text-xs font-semibold text-rose-800">你上次的作答草稿</p>
                      <p className="text-sm text-slate-800 whitespace-pre-wrap">
                        {record.lastUserAnswer}
                      </p>
                    </div>
                  )}

                  {/* Standard Answer (for QA) */}
                  {question.type === 'qa' && (
                    <div className="p-3.5 rounded-lg bg-emerald-50/60 border border-emerald-200/80 space-y-1">
                      <p className="text-xs font-semibold text-emerald-800">標準解答</p>
                      <p className="text-sm text-slate-900 whitespace-pre-wrap leading-relaxed">
                        {question.answer}
                      </p>
                    </div>
                  )}

                  {/* Explanation */}
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                    <p className="text-xs font-semibold text-slate-700">詳解說明</p>
                    <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                      {question.explanation}
                    </p>
                  </div>

                  {/* Personal Correction Note */}
                  <div className="space-y-1">
                    <label
                      htmlFor={`note-${question.id}`}
                      className="block text-xs font-medium text-slate-600"
                    >
                      個人訂正筆記
                    </label>
                    <input
                      id={`note-${question.id}`}
                      type="text"
                      value={record.personalNote || ''}
                      onChange={(e) => onUpdateNote(question, e.target.value)}
                      placeholder="記錄你當時為什麼答錯、或需要特別提醒自己的關鍵字..."
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                    />
                  </div>
                </article>
              ))}
            </section>
          )}
    </div>
  );
};
