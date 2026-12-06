import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  FlaskConical,
  Play,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  XCircle,
} from 'lucide-react';
import {
  ChapterStats,
  FairnessTestReport,
  PracticeConfig,
  PracticeRoundState,
  PracticeSourceFilter,
  Question,
  QuestionAttemptRecord,
  QuestionTypeFilter,
} from '../types/study';
import {
  buildRoundScopeKey,
  checkRoundIntegrity,
  getEligibleQuestionPool,
  runRandomFairnessTest,
} from '../lib/randomEngine';

interface PracticeHubViewProps {
  chapterStats: ChapterStats[];
  questions: Question[];
  attempts: Record<string, QuestionAttemptRecord>;
  roundsByScope: Record<string, PracticeRoundState>;
  onLaunchSession: (config: PracticeConfig, forceRestart?: boolean) => void;
}

export const PracticeHubView: React.FC<PracticeHubViewProps> = ({
  chapterStats,
  questions,
  attempts,
  roundsByScope,
  onLaunchSession,
}) => {
  const populatedIds = useMemo(
    () => chapterStats.filter((s) => s.totalQuestions > 0).map((s) => s.chapter.id),
    [chapterStats]
  );

  const [selectedChapters, setSelectedChapters] = useState<number[]>(() =>
    populatedIds.length > 0 ? populatedIds : [1]
  );
  const [typeFilter, setTypeFilter] = useState<QuestionTypeFilter>('all');
  const [sourceFilter, setSourceFilter] = useState<PracticeSourceFilter>('all');
  const [limit, setLimit] = useState<number>(0);

  const [fairnessReport, setFairnessReport] = useState<{
    scopeLabel: string;
    report: FairnessTestReport;
  } | null>(null);
  const [testingFairness, setTestingFairness] = useState(false);

  const toggleChapter = (id: number) => {
    setSelectedChapters((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id].sort((a, b) => a - b)
    );
  };

  const currentConfig: PracticeConfig = useMemo(
    () => ({
      chapterIds: selectedChapters,
      typeFilter,
      sourceFilter,
      limit,
    }),
    [selectedChapters, typeFilter, sourceFilter, limit]
  );

  const matchingQuestions = useMemo(
    () => getEligibleQuestionPool(questions, attempts, currentConfig),
    [questions, attempts, currentConfig]
  );

  const matchingMcq = matchingQuestions.filter((q) => q.type === 'mcq').length;
  const matchingQa = matchingQuestions.filter((q) => q.type === 'qa').length;

  const activeScopeKey = useMemo(() => buildRoundScopeKey(currentConfig), [currentConfig]);
  const savedRound = roundsByScope[activeScopeKey];
  const savedRoundIntegrity = useMemo(() => {
    if (!savedRound || savedRound.roundCompleted) return null;
    const integrity = checkRoundIntegrity(matchingQuestions, savedRound);
    return integrity.isValid ? integrity : null;
  }, [savedRound, matchingQuestions]);

  const remainingToDraw = savedRoundIntegrity
    ? savedRoundIntegrity.unansweredCount
    : matchingQuestions.length;

  const actualCount =
    limit > 0 ? Math.min(limit, remainingToDraw) : remainingToDraw;

  const mistakeChapterIds = useMemo(
    () => chapterStats.filter((s) => s.mistakeCount > 0).map((s) => s.chapter.id),
    [chapterStats]
  );

  const handleRunFairnessTest = (target: 'selected' | 'all') => {
    const pool = target === 'selected' ? matchingQuestions : questions;
    if (pool.length < 2) return;
    setTestingFairness(true);
    window.setTimeout(() => {
      const report = runRandomFairnessTest(pool, 10000);
      setFairnessReport({
        scopeLabel:
          target === 'selected'
            ? `目前選取範圍（${pool.length} 題）`
            : `全題庫（${pool.length} 題）`,
        report,
      });
      setTestingFairness(false);
    }, 20);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          自訂選擇題與問答題練習
        </h1>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {/* Step 1: Question Type */}
        <div className="p-6 space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">1. 選擇題型模式</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              可依學習階段決定只練選擇題、只練問答題，或混合測驗。
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(
              [
                {
                  value: 'all',
                  title: '綜合練習（選擇＋問答）',
                  desc: '同時練習選擇題與問答題，完整檢核該章掌握度。',
                },
                {
                  value: 'mcq',
                  title: '僅練習選擇題',
                  desc: '即時自動判分與詳解對照，適合快速刷題與觀念辨別。',
                },
                {
                  value: 'qa',
                  title: '僅練習問答題',
                  desc: '支援草稿作答、關鍵字比對與三段式掌握度自評。',
                },
              ] as const
            ).map((item) => {
              const active = typeFilter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setTypeFilter(item.value)}
                  className={`p-4 rounded-lg border text-left transition-colors ${
                    active
                      ? 'border-blue-600 bg-blue-50/60 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{item.title}</span>
                    {active && <Check className="w-4 h-4 text-blue-700 shrink-0" />}
                  </div>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{item.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Source & Quantity */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-900">2. 篩選題目來源</h2>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'all', label: '全部題目' },
                  { id: 'unanswered', label: '僅尚未練習' },
                  { id: 'mistakes', label: '僅錯題重練' },
                  { id: 'flagged', label: '僅標記收藏' },
                ] as const
              ).map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => setSourceFilter(src.id)}
                  className={`px-3.5 py-2.5 text-xs font-medium rounded-lg border text-left transition-colors whitespace-nowrap ${
                    sourceFilter === src.id
                      ? 'border-blue-600 bg-blue-50/60 text-blue-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {src.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-900">3. 單次題數與隨機出題機制</h2>
            <div className="flex flex-wrap items-center gap-2">
              {[0, 10, 20, 30, 50, 100].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setLimit(n)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border font-mono tabular-nums transition-colors whitespace-nowrap ${
                    limit === n
                      ? 'border-blue-600 bg-blue-50/60 text-blue-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {n === 0 ? '全部' : `${n} 題`}
                </button>
              ))}
            </div>
            <div className="flex items-start gap-2 pt-1 text-xs text-slate-600 leading-relaxed">
              <Shuffle className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">出題模式：完全隨機</strong>
                （Fisher-Yates 無偏差洗牌，每輪每題只出現一次，全輪完成或手動重新洗牌才開啟下一輪）。
              </span>
            </div>
          </div>
        </div>

        {/* Step 3: Chapter Range Selector (1-30) */}
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                4. 勾選練習章節範圍（已選 {selectedChapters.length} / 30 章）
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                可單選一章專攻 50–100 題，或跨多章全題庫均勻洗牌模擬考試。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSelectedChapters(populatedIds)}
                className="px-2.5 py-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                全選已有題庫章節
              </button>
              <button
                type="button"
                disabled={mistakeChapterIds.length === 0}
                onClick={() => {
                  setSelectedChapters(mistakeChapterIds);
                  setSourceFilter('mistakes');
                }}
                className="px-2.5 py-1.5 rounded-md border border-slate-200 text-rose-700 hover:bg-rose-50 disabled:opacity-40 whitespace-nowrap"
              >
                選取有錯題章節
              </button>
              <button
                type="button"
                onClick={() => setSelectedChapters([])}
                className="px-2.5 py-1.5 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 whitespace-nowrap"
              >
                全部取消
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {chapterStats.map((s) => {
              const selected = selectedChapters.includes(s.chapter.id);
              const empty = s.totalQuestions === 0;
              return (
                <button
                  key={s.chapter.id}
                  type="button"
                  onClick={() => toggleChapter(s.chapter.id)}
                  className={`p-2.5 rounded-lg border text-left transition-colors ${
                    selected
                      ? 'border-blue-600 bg-blue-50/70 text-slate-900'
                      : empty
                        ? 'border-slate-100 bg-slate-50/70 text-slate-400 hover:border-slate-200'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-xs font-semibold tabular-nums">
                      第 {String(s.chapter.id).padStart(2, '0')} 章
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-slate-500">
                      {s.totalQuestions}題
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate mt-1">
                    {s.chapter.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Launch Bar */}
        <div className="p-6 bg-slate-50/70 space-y-4">
          {savedRound && savedRoundIntegrity && savedRoundIntegrity.answeredCount > 0 && (
            <div className="p-3.5 rounded-lg bg-blue-50/70 border border-blue-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <p className="font-semibold text-blue-950">
                  已保留進行中的第 {savedRound.roundNumber} 輪完全隨機順序
                </p>
                <p className="text-blue-800 font-mono tabular-nums">
                  總題庫 {savedRoundIntegrity.totalBankQuestions} 題 · 已出題{' '}
                  {savedRoundIntegrity.servedCount} 題 · 尚未出題{' '}
                  {savedRoundIntegrity.unservedCount} 題（答對 {savedRoundIntegrity.correctCount} /
                  答錯 {savedRoundIntegrity.wrongCount}）
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-medium whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5" />
                無重複 · 無遺漏
              </span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-slate-900 tabular-nums">
                符合條件共 {matchingQuestions.length} 題（本次將練習 {actualCount} 題）
              </p>
              <p className="text-xs text-slate-500 tabular-nums">
                包含選擇題 {matchingMcq} 題 · 問答題 {matchingQa} 題
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {savedRound && savedRoundIntegrity && savedRoundIntegrity.answeredCount > 0 && (
                <button
                  type="button"
                  disabled={matchingQuestions.length === 0}
                  onClick={() => onLaunchSession(currentConfig, true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-40 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  <span>重新洗牌開始新一輪</span>
                </button>
              )}

              <button
                type="button"
                disabled={matchingQuestions.length === 0}
                onClick={() => onLaunchSession(currentConfig, false)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:bg-slate-300 transition-colors whitespace-nowrap"
              >
                <Play className="w-4 h-4 shrink-0" />
                <span>
                  {savedRound && savedRoundIntegrity && savedRoundIntegrity.answeredCount > 0
                    ? `繼續第 ${savedRound.roundNumber} 輪練習`
                    : '開始完全隨機練習'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Random Fairness Self-Test (10,000 Full Shuffles) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-slate-900 inline-flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-blue-700 shrink-0" />
              <span>隨機公平性驗證（10,000 次完整洗牌測試）</span>
            </h2>
            <p className="text-xs text-slate-500">
              以純 JavaScript Fisher-Yates Shuffle（搭配 CSPRNG 拒絕採樣）連續執行 10,000 次全題庫洗牌，檢驗各出題位置均勻分布與零重複／零遺漏。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={testingFairness || matchingQuestions.length < 2}
              onClick={() => handleRunFairnessTest('selected')}
              className="px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
            >
              {testingFairness ? '測試執行中...' : '測試目前範圍（10,000 次）'}
            </button>
            <button
              type="button"
              disabled={testingFairness || questions.length < 2}
              onClick={() => handleRunFairnessTest('all')}
              className="px-3.5 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:bg-slate-300 whitespace-nowrap"
            >
              {testingFairness ? '測試執行中...' : '測試全題庫（10,000 次）'}
            </button>
          </div>
        </div>

        {fairnessReport && (
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                {fairnessReport.report.passed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-emerald-700">
                      通過均勻分布與完整性檢定（PASS）
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span className="text-rose-700">檢定未通過（FAIL）</span>
                  </>
                )}
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                對象：{fairnessReport.scopeLabel} · {fairnessReport.report.iterations.toLocaleString()} 次洗牌 · 耗時{' '}
                {fairnessReport.report.durationMs} ms
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-lg divide-y lg:divide-y-0 lg:divide-x divide-slate-200 text-xs">
              <div className="p-3.5 space-y-1">
                <p className="text-slate-500">重複／遺漏輪次</p>
                <p className="font-mono text-base font-bold tabular-nums text-emerald-700">
                  {fairnessReport.report.duplicateRounds} / {fairnessReport.report.missingRounds}
                </p>
                <p className="text-slate-400">每輪全題庫皆完整出現一次</p>
              </div>
              <div className="p-3.5 space-y-1">
                <p className="text-slate-500">首位出現次數（實測 vs 期望）</p>
                <p className="font-mono text-base font-bold tabular-nums text-slate-900">
                  {fairnessReport.report.firstPosMin}–{fairnessReport.report.firstPosMax}
                </p>
                <p className="font-mono text-slate-500 tabular-nums">
                  期望 {fairnessReport.report.expectedCountPerCell} · p = {fairnessReport.report.firstPosPValue}
                </p>
              </div>
              <div className="p-3.5 space-y-1">
                <p className="text-slate-500">全矩陣位置卡方檢定</p>
                <p className="font-mono text-base font-bold tabular-nums text-slate-900">
                  p = {fairnessReport.report.matrixPValue}
                </p>
                <p className="font-mono text-slate-500 tabular-nums">
                  χ² = {fairnessReport.report.matrixChiSquare} (df={fairnessReport.report.matrixDf})
                </p>
              </div>
              <div className="p-3.5 space-y-1">
                <p className="text-slate-500">各題平均位置區間</p>
                <p className="font-mono text-base font-bold tabular-nums text-slate-900">
                  {fairnessReport.report.minMeanPosition}–{fairnessReport.report.maxMeanPosition}
                </p>
                <p className="font-mono text-slate-500 tabular-nums">
                  理論中位 {fairnessReport.report.expectedMeanPosition} · max|z|={fairnessReport.report.maxMeanPosZScore}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

