import { useEffect, useMemo, useState } from 'react';
import { Menu, Play } from 'lucide-react';
import {
  AppView,
  Chapter,
  MasteryStatus,
  PracticeConfig,
  PracticeRoundState,
  Question,
  QuestionAttemptRecord,
  RoundIntegrityReport,
  StudySessionLog,
} from './types/study';
import {
  clearSampleDataOnly,
  loadInitialState,
  resetAllProgress,
  saveAttempt,
  saveSessionLog,
} from './lib/db';
import { computeAllChapterStats } from './lib/stats';
import {
  advanceRoundIndex,
  buildRoundScopeKey,
  checkRoundIntegrity,
  clearAllStoredRounds,
  createFreshRound,
  getEligibleQuestionPool,
  loadActiveRoundScopeKey,
  loadStoredRounds,
  recordAnswerInRound,
  saveActiveRoundScopeKey,
  saveStoredRounds,
  startOrResumeRound,
} from './lib/randomEngine';
import { Sidebar } from './components/Sidebar';
import { OverviewView } from './components/OverviewView';
import { PracticeHubView } from './components/PracticeHubView';
import { PracticeSessionView } from './components/PracticeSessionView';
import { MistakeAnalysisView } from './components/MistakeAnalysisView';

function createEmptyAttempt(
  question: Question,
  patch: Partial<QuestionAttemptRecord>
): QuestionAttemptRecord {
  return {
    questionId: question.id,
    chapterId: question.chapterId,
    type: question.type,
    attempts: 0,
    correctCount: 0,
    wrongCount: 0,
    consecutiveCorrect: 0,
    status: 'unseen',
    inMistakeBook: false,
    flagged: false,
    lastAttemptAt: Date.now(),
    ...patch,
  };
}

function resolveSessionQuestions(pool: readonly Question[], ids: readonly string[]): Question[] {
  const qMap = new Map(pool.map((q) => [q.id, q]));
  return ids.map((id) => qMap.get(id)).filter((q): q is Question => Boolean(q));
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [attempts, setAttempts] = useState<Record<string, QuestionAttemptRecord>>({});
  const [sessions, setSessions] = useState<StudySessionLog[]>([]);

  const [currentView, setCurrentView] = useState<AppView>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedMistakeChapterId, setSelectedMistakeChapterId] = useState<number>(1);

  const [roundsByScope, setRoundsByScope] = useState<Record<string, PracticeRoundState>>(() =>
    loadStoredRounds()
  );

  const [activeSession, setActiveSession] = useState<{
    sessionKey: string;
    round: PracticeRoundState;
    questions: Question[];
    integrity: RoundIntegrityReport;
  } | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => setToastMessage(msg);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    let active = true;
    loadInitialState()
      .then((state) => {
        if (!active) return;
        setChapters(state.chapters);
        setQuestions(state.questions);
        setAttempts(state.attempts);
        setSessions(state.sessions);

        // Restore in-progress shuffled practice round if user refreshed mid-session
        const storedRounds = loadStoredRounds();
        setRoundsByScope(storedRounds);
        const activeScopeKey = loadActiveRoundScopeKey();
        if (activeScopeKey && storedRounds[activeScopeKey]) {
          const savedRound = storedRounds[activeScopeKey];
          if (!savedRound.roundCompleted && savedRound.sessionQuestionIds.length > 0) {
            const pool = getEligibleQuestionPool(
              state.questions,
              state.attempts,
              savedRound.config
            );
            const integrity = checkRoundIntegrity(pool, savedRound);
            if (integrity.isValid) {
              const resolved = resolveSessionQuestions(
                state.questions,
                savedRound.sessionQuestionIds
              );
              if (resolved.length === savedRound.sessionQuestionIds.length) {
                setActiveSession({
                  sessionKey: `${savedRound.roundId}-${resolved[0]?.id || '0'}`,
                  round: savedRound,
                  questions: resolved,
                  integrity,
                });
                setCurrentView('practice');
              }
            }
          }
        }

        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const chapterStats = useMemo(
    () => computeAllChapterStats(chapters, questions, attempts),
    [chapters, questions, attempts]
  );

  const totalMistakes = useMemo(
    () => chapterStats.reduce((sum, s) => sum + s.mistakeCount, 0),
    [chapterStats]
  );

  const activeChapterCount = useMemo(
    () => chapterStats.filter((s) => s.totalQuestions > 0).length,
    [chapterStats]
  );

  const hasSampleQuestions = useMemo(
    () => questions.some((q) => q.isSample),
    [questions]
  );

  const persistRound = (updatedRound: PracticeRoundState) => {
    setRoundsByScope((prev) => {
      const next = { ...prev, [updatedRound.scopeKey]: updatedRound };
      saveStoredRounds(next);
      return next;
    });
  };

  const syncActiveRound = (
    updater: (round: PracticeRoundState) => PracticeRoundState
  ) => {
    setActiveSession((prev) => {
      if (!prev) return prev;
      const updatedRound = updater(prev.round);
      const integrityPool =
        updatedRound.config.sourceFilter === 'all'
          ? getEligibleQuestionPool(questions, attempts, updatedRound.config)
          : questions.filter((q) => updatedRound.deckQuestionIds.includes(q.id));
      const integrity = checkRoundIntegrity(
        integrityPool.length > 0 ? integrityPool : prev.questions,
        updatedRound
      );
      persistRound(updatedRound);
      return { ...prev, round: updatedRound, integrity };
    });
  };

  const handleStartPractice = (
    config: PracticeConfig,
    options?: { forceRestart?: boolean }
  ) => {
    const pool = getEligibleQuestionPool(questions, attempts, config);

    if (pool.length === 0) {
      showToast('目前篩選條件下沒有可練習的題目，請調整章節或題型篩選。');
      return;
    }

    const scopeKey = buildRoundScopeKey(config);
    const { round, resumed, integrity } = startOrResumeRound(
      pool,
      config,
      roundsByScope[scopeKey],
      Boolean(options?.forceRestart)
    );

    const sessionQuestions = resolveSessionQuestions(pool, round.sessionQuestionIds);

    persistRound(round);
    saveActiveRoundScopeKey(scopeKey);

    setActiveSession({
      sessionKey: `${round.roundId}-${round.sessionQuestionIds[0] || '0'}-${round.sessionQuestionIds.length}`,
      round,
      questions: sessionQuestions,
      integrity,
    });
    setCurrentView('practice');

    if (options?.forceRestart) {
      showToast(`已重新洗牌開始第 ${round.roundNumber} 輪（共 ${integrity.totalBankQuestions} 題，無重複無遺漏）。`);
    } else if (resumed) {
      showToast(
        `已續接第 ${round.roundNumber} 輪完全隨機進度（已完成 ${integrity.answeredCount}/${integrity.totalBankQuestions} 題）。`
      );
    }
  };

  const handleRecordAnswer = ({
    question,
    result,
    userAnswer,
    personalNote,
  }: {
    question: Question;
    result: Exclude<MasteryStatus, 'unseen'>;
    userAnswer?: string;
    personalNote?: string;
  }) => {
    setAttempts((prev) => {
      const existing = prev[question.id];
      const isMastered = result === 'mastered';
      const isWrong = result === 'wrong';

      const updated: QuestionAttemptRecord = {
        questionId: question.id,
        chapterId: question.chapterId,
        type: question.type,
        attempts: (existing?.attempts || 0) + 1,
        correctCount: (existing?.correctCount || 0) + (isMastered ? 1 : 0),
        wrongCount: (existing?.wrongCount || 0) + (isWrong ? 1 : 0),
        consecutiveCorrect: isMastered ? (existing?.consecutiveCorrect || 0) + 1 : 0,
        status: result,
        lastUserAnswer: userAnswer ?? existing?.lastUserAnswer,
        inMistakeBook: !isMastered,
        flagged: existing?.flagged || false,
        personalNote: personalNote !== undefined ? personalNote : existing?.personalNote,
        lastAttemptAt: Date.now(),
      };

      void saveAttempt(updated);
      return { ...prev, [question.id]: updated };
    });

    syncActiveRound((round) => recordAnswerInRound(round, question.id, result, userAnswer));
  };

  const handleAdvanceRoundProgress = (nextIndex: number, elapsedSeconds: number) => {
    syncActiveRound((round) => advanceRoundIndex(round, nextIndex, elapsedSeconds));
  };

  const handleToggleFlag = (question: Question) => {
    setAttempts((prev) => {
      const existing = prev[question.id];
      const updated = existing
        ? { ...existing, flagged: !existing.flagged }
        : createEmptyAttempt(question, { flagged: true });
      void saveAttempt(updated);
      return { ...prev, [question.id]: updated };
    });
  };

  const handleUpdateNote = (question: Question, note: string) => {
    setAttempts((prev) => {
      const existing = prev[question.id];
      const updated = existing
        ? { ...existing, personalNote: note }
        : createEmptyAttempt(question, { personalNote: note });
      void saveAttempt(updated);
      return { ...prev, [question.id]: updated };
    });
  };

  const handleMarkMistakeResolved = (questionId: string) => {
    setAttempts((prev) => {
      const existing = prev[questionId];
      if (!existing) return prev;
      const updated: QuestionAttemptRecord = {
        ...existing,
        status: 'mastered',
        inMistakeBook: false,
        lastAttemptAt: Date.now(),
      };
      void saveAttempt(updated);
      return { ...prev, [questionId]: updated };
    });
    showToast('已將此題標記為精熟並移出錯題本。');
  };

  const handleCompleteSession = (summary: {
    totalQuestions: number;
    correctCount: number;
    partialCount: number;
    wrongCount: number;
    durationSeconds: number;
  }) => {
    if (!activeSession) return;
    const now = new Date();
    const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')}`;
    const log: StudySessionLog = {
      id: `sess-${Date.now()}`,
      dateKey,
      chapterIds: activeSession.round.config.chapterIds,
      typeFilter: activeSession.round.config.typeFilter,
      ...summary,
      completedAt: Date.now(),
    };
    setSessions((prev) => [log, ...prev]);
    void saveSessionLog(log);
    saveActiveRoundScopeKey(null);
  };

  const handleClearSampleData = async () => {
    const sampleIds = new Set(questions.filter((q) => q.isSample).map((q) => q.id));
    setQuestions((prev) => prev.filter((q) => !q.isSample));
    setAttempts((prev) => {
      const next = { ...prev };
      for (const id of sampleIds) delete next[id];
      return next;
    });
    await clearSampleDataOnly();
    showToast('已清空全部範例題目與範例紀錄。');
  };

  const handleResetAllProgress = async () => {
    await resetAllProgress();
    clearAllStoredRounds();
    setRoundsByScope({});
    setActiveSession(null);
    setAttempts({});
    setSessions([]);
    showToast('已重置所有作答進度、隨機輪次與錯題紀錄（題庫題目皆完整保留）。');
  };

  const viewBreadcrumb = useMemo(() => {
    if (currentView === 'overview') return '學習總覽與 30 章進度';
    if (currentView === 'practice') {
      return activeSession ? '選擇與問答練習中' : '自訂練習設定';
    }
    return '各章自動錯題解析';
  }, [currentView, activeSession]);

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <Sidebar
        currentView={currentView}
        onNavigate={(view) => {
          if (view !== 'practice') {
            saveActiveRoundScopeKey(null);
            setActiveSession(null);
          }
          if (view === 'mistakes') {
            const currentHasMistakes = chapterStats.some(
              (s) => s.chapter.id === selectedMistakeChapterId && s.mistakeCount > 0
            );
            if (!currentHasMistakes) {
              const firstWithMistakes = chapterStats.find((s) => s.mistakeCount > 0);
              if (firstWithMistakes) {
                setSelectedMistakeChapterId(firstWithMistakes.chapter.id);
              }
            }
          }
          setCurrentView(view);
        }}
        totalMistakes={totalMistakes}
        activeChapterCount={activeChapterCount}
        onResetAllProgress={handleResetAllProgress}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Contextual Top Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="開啟主選單"
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-sm font-medium text-slate-500 truncate">
              {viewBreadcrumb}
            </span>
          </div>

          <div className="shrink-0">
            {currentView !== 'practice' && (
              <button
                type="button"
                onClick={() => {
                  saveActiveRoundScopeKey(null);
                  setActiveSession(null);
                  setCurrentView('practice');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 shrink-0" />
                <span>開始練習</span>
              </button>
            )}
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1">
          {loading ? (
            <div className="max-w-5xl mx-auto px-6 py-12 space-y-6">
              <div className="h-8 w-64 bg-slate-200 rounded animate-pulse" />
              <div className="h-28 w-full bg-white border border-slate-200 rounded-xl animate-pulse" />
              <div className="h-72 w-full bg-white border border-slate-200 rounded-xl animate-pulse" />
            </div>
          ) : currentView === 'overview' ? (
            <OverviewView
              chapterStats={chapterStats}
              sessions={sessions}
              hasSampleQuestions={hasSampleQuestions}
              onStartPractice={handleStartPractice}
              onOpenMistakes={(chId) => {
                setSelectedMistakeChapterId(chId);
                setCurrentView('mistakes');
              }}
              onClearSampleData={handleClearSampleData}
            />
          ) : currentView === 'practice' ? (
            activeSession ? (
              <PracticeSessionView
                key={activeSession.sessionKey}
                round={activeSession.round}
                integrity={activeSession.integrity}
                questions={activeSession.questions}
                chapters={chapters}
                attempts={attempts}
                onRecordAnswer={handleRecordAnswer}
                onAdvanceProgress={handleAdvanceRoundProgress}
                onRestartRound={() =>
                  handleStartPractice(activeSession.round.config, { forceRestart: true })
                }
                onContinueNextBatch={() => handleStartPractice(activeSession.round.config)}
                onToggleFlag={handleToggleFlag}
                onUpdateNote={handleUpdateNote}
                onCompleteSession={handleCompleteSession}
                onExit={() => {
                  saveActiveRoundScopeKey(null);
                  setActiveSession(null);
                  setCurrentView('overview');
                }}
                onOpenMistakes={(chId) => {
                  saveActiveRoundScopeKey(null);
                  setActiveSession(null);
                  setSelectedMistakeChapterId(chId);
                  setCurrentView('mistakes');
                }}
                onRetryWrongInSession={(wrongQs) => {
                  const retryConfig: PracticeConfig = {
                    ...activeSession.round.config,
                    sourceFilter: 'mistakes',
                    limit: 0,
                  };
                  const freshRetry = createFreshRound(wrongQs, retryConfig, 1);
                  const retryIntegrity = checkRoundIntegrity(wrongQs, freshRetry);
                  const orderedWrongQs = resolveSessionQuestions(
                    wrongQs,
                    freshRetry.sessionQuestionIds
                  );
                  persistRound(freshRetry);
                  saveActiveRoundScopeKey(freshRetry.scopeKey);
                  setActiveSession({
                    sessionKey: `${freshRetry.roundId}-retry`,
                    round: freshRetry,
                    questions: orderedWrongQs,
                    integrity: retryIntegrity,
                  });
                }}
              />
            ) : (
              <PracticeHubView
                chapterStats={chapterStats}
                questions={questions}
                attempts={attempts}
                roundsByScope={roundsByScope}
                onLaunchSession={(cfg, forceRestart) =>
                  handleStartPractice(cfg, { forceRestart })
                }
              />
            )
          ) : (
            <MistakeAnalysisView
              selectedChapterId={selectedMistakeChapterId}
              onSelectChapter={setSelectedMistakeChapterId}
              chapterStats={chapterStats}
              questions={questions}
              attempts={attempts}
              onStartPractice={handleStartPractice}
              onMarkResolved={handleMarkMistakeResolved}
              onUpdateNote={handleUpdateNote}
            />
          )}
        </main>
      </div>

      {/* Quiet Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm px-4 py-3 rounded-lg bg-slate-900 text-white text-xs font-medium shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
