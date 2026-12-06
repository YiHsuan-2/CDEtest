import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Eye,
  FileWarning,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  XCircle,
} from 'lucide-react';
import {
  Chapter,
  MasteryStatus,
  PracticeRoundState,
  Question,
  QuestionAttemptRecord,
  RoundIntegrityReport,
} from '../types/study';
import { formatDuration } from '../lib/stats';
import {
  formatMcqAnswerDisplay,
  parseAnswerLetters,
  sanitizeQuestion,
} from '../lib/parser';

interface PracticeSessionViewProps {
  round: PracticeRoundState;
  integrity: RoundIntegrityReport;
  questions: Question[];
  chapters: Chapter[];
  attempts: Record<string, QuestionAttemptRecord>;
  onRecordAnswer: (params: {
    question: Question;
    result: Exclude<MasteryStatus, 'unseen'>;
    userAnswer?: string;
    personalNote?: string;
  }) => void;
  onAdvanceProgress: (nextIndex: number, elapsedSeconds: number) => void;
  onRestartRound: () => void;
  onContinueNextBatch: () => void;
  onToggleFlag: (question: Question) => void;
  onUpdateNote: (question: Question, note: string) => void;
  onCompleteSession: (summary: {
    totalQuestions: number;
    correctCount: number;
    partialCount: number;
    wrongCount: number;
    durationSeconds: number;
  }) => void;
  onExit: () => void;
  onOpenMistakes: (chapterId: number) => void;
  onRetryWrongInSession: (wrongQuestions: Question[]) => void;
}

interface SessionItemResult {
  question: Question;
  status: Exclude<MasteryStatus, 'unseen'>;
  userAnswer?: string;
}

export const PracticeSessionView: React.FC<PracticeSessionViewProps> = ({
  round,
  integrity,
  questions,
  chapters,
  attempts,
  onRecordAnswer,
  onAdvanceProgress,
  onRestartRound,
  onContinueNextBatch,
  onToggleFlag,
  onUpdateNote,
  onCompleteSession,
  onExit,
  onOpenMistakes,
  onRetryWrongInSession,
}) => {
  const [currentIndex, setCurrentIndex] = useState(() =>
    Math.max(0, Math.min(round.sessionIndex, Math.max(0, questions.length - 1)))
  );
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [mcqSubmitted, setMcqSubmitted] = useState(false);
  const [qaDraft, setQaDraft] = useState('');
  const [qaRevealed, setQaRevealed] = useState(false);
  const [qaEvaluated, setQaEvaluated] = useState<Exclude<MasteryStatus, 'unseen'> | null>(
    null
  );
  const [noteDraft, setNoteDraft] = useState('');
  const [results, setResults] = useState<SessionItemResult[]>(() => {
    const initial: SessionItemResult[] = [];
    for (const q of questions) {
      const saved = round.answeredById[q.id];
      if (saved) {
        initial.push({
          question: q,
          status: saved.status,
          userAnswer: saved.userAnswer,
        });
      }
    }
    return initial;
  });
  const [finished, setFinished] = useState(false);
  const [startTime] = useState(() => Date.now() - (round.elapsedSeconds || 0) * 1000);
  const [elapsedSec, setElapsedSec] = useState(() => round.elapsedSeconds || 0);

  const chapterMap = useMemo(() => {
    const map = new Map<number, Chapter>();
    chapters.forEach((c) => map.set(c.id, c));
    return map;
  }, [chapters]);

  const rawCurrentQuestion = questions[currentIndex];
  const currentQuestion = useMemo(
    () => (rawCurrentQuestion ? sanitizeQuestion(rawCurrentQuestion).question : undefined),
    [rawCurrentQuestion]
  );
  const currentRecord = currentQuestion ? attempts[currentQuestion.id] : undefined;

  const correctLetters = useMemo(
    () =>
      currentQuestion?.type === 'mcq' ? parseAnswerLetters(currentQuestion.answer) : [],
    [currentQuestion]
  );
  const isMultiChoice = correctLetters.length > 1;

  // Restore or reset per-question state when index changes (supports page refresh recovery)
  useEffect(() => {
    if (!currentQuestion) return;
    const savedInRound = round.answeredById[currentQuestion.id];
    if (savedInRound) {
      if (currentQuestion.type === 'mcq') {
        setSelectedOptions(parseAnswerLetters(savedInRound.userAnswer || ''));
        setMcqSubmitted(true);
        setQaDraft('');
        setQaRevealed(false);
        setQaEvaluated(null);
      } else {
        setSelectedOptions([]);
        setMcqSubmitted(false);
        setQaDraft(savedInRound.userAnswer || '');
        setQaRevealed(true);
        setQaEvaluated(savedInRound.status);
      }
    } else {
      setSelectedOptions([]);
      setMcqSubmitted(false);
      setQaDraft('');
      setQaRevealed(false);
      setQaEvaluated(null);
    }
    setNoteDraft(attempts[currentQuestion.id]?.personalNote || '');
  }, [currentIndex, currentQuestion?.id]);

  // Live session timer
  useEffect(() => {
    if (finished) return;
    const timer = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finished, startTime]);

  const isAnswered =
    currentQuestion?.type === 'mcq' ? mcqSubmitted : qaEvaluated !== null;

  const gradeMcqSelection = (pickedLetters: string[]) => {
    if (!currentQuestion || mcqSubmitted || pickedLetters.length === 0) return;
    const sortedPicked = Array.from(new Set(pickedLetters)).sort();
    const pickedStr = sortedPicked.join('');
    const correctStr = correctLetters.join('');
    const isCorrect = pickedStr === correctStr;
    const status: Exclude<MasteryStatus, 'unseen'> = isCorrect ? 'mastered' : 'wrong';

    setSelectedOptions(sortedPicked);
    setMcqSubmitted(true);

    onRecordAnswer({
      question: currentQuestion,
      result: status,
      userAnswer: pickedStr,
      personalNote: noteDraft,
    });

    setResults((prev) => [
      ...prev.filter((r) => r.question.id !== currentQuestion.id),
      { question: currentQuestion, status, userAnswer: pickedStr },
    ]);
  };

  const handleClickMcqOption = (letter: string) => {
    if (!currentQuestion || mcqSubmitted) return;
    if (!isMultiChoice) {
      gradeMcqSelection([letter]);
    } else {
      setSelectedOptions((prev) =>
        prev.includes(letter)
          ? prev.filter((l) => l !== letter)
          : [...prev, letter].sort()
      );
    }
  };

  const handleEvaluateQa = (status: Exclude<MasteryStatus, 'unseen'>) => {
    if (!currentQuestion) return;
    setQaEvaluated(status);
    onRecordAnswer({
      question: currentQuestion,
      result: status,
      userAnswer: qaDraft.trim() || undefined,
      personalNote: noteDraft,
    });
    setResults((prev) => [
      ...prev.filter((r) => r.question.id !== currentQuestion.id),
      { question: currentQuestion, status, userAnswer: qaDraft.trim() || undefined },
    ]);
  };

  const handleNext = () => {
    const durationSeconds = Math.max(1, Math.floor((Date.now() - startTime) / 1000));
    if (currentIndex + 1 < questions.length) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      onAdvanceProgress(nextIdx, durationSeconds);
    } else {
      const correctCount = results.filter((r) => r.status === 'mastered').length;
      const partialCount = results.filter((r) => r.status === 'partial').length;
      const wrongCount = results.filter((r) => r.status === 'wrong').length;
      setElapsedSec(durationSeconds);
      setFinished(true);
      onCompleteSession({
        totalQuestions: questions.length,
        correctCount,
        partialCount,
        wrongCount,
        durationSeconds,
      });
    }
  };

  // Keyboard shortcuts for MCQ & Next
  useEffect(() => {
    if (finished || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')) {
        return;
      }
      if (currentQuestion.type === 'mcq' && !mcqSubmitted) {
        const keyMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          '5': 4,
          '6': 5,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
          e: 4,
          f: 5,
        };
        const idx = keyMap[e.key.toLowerCase()];
        if (
          idx !== undefined &&
          currentQuestion.options &&
          idx < currentQuestion.options.length
        ) {
          e.preventDefault();
          handleClickMcqOption(String.fromCharCode(65 + idx));
        } else if (isMultiChoice && e.key === 'Enter' && selectedOptions.length > 0) {
          e.preventDefault();
          gradeMcqSelection(selectedOptions);
        }
      } else if (isAnswered && (e.key === 'Enter' || e.key === 'ArrowRight')) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    finished,
    currentQuestion,
    mcqSubmitted,
    isMultiChoice,
    selectedOptions,
    isAnswered,
    results,
  ]);

  if (questions.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center space-y-4">
        <p className="text-base font-medium text-slate-900">沒有符合本次設定的練習題目</p>
        <button
          type="button"
          onClick={onExit}
          className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800"
        >
          返回設定
        </button>
      </div>
    );
  }

  // Finished Summary View
  if (finished) {
    const correctCount = results.filter((r) => r.status === 'mastered').length;
    const partialCount = results.filter((r) => r.status === 'partial').length;
    const wrongItems = results.filter((r) => r.status === 'wrong' || r.status === 'partial');
    const strictlyWrong = results.filter((r) => r.status === 'wrong').length;
    const scoreRate = Math.round(
      ((correctCount + partialCount * 0.5) / questions.length) * 100
    );
    const firstChapterId = round.config.chapterIds[0] || questions[0].chapterId;

    return (
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500">本次練習完成報告</p>
            <h1 className="text-2xl font-bold text-slate-900">
              掌握率 {scoreRate}%（共完成 {questions.length} 題）
            </h1>
            <p className="text-sm text-slate-600">
              耗時 {formatDuration(elapsedSec)}
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              {strictlyWrong + partialCount > 0
                ? `有 ${strictlyWrong + partialCount} 題已自動歸檔至各章錯題解析，隨時可檢視詳解並重練。`
                : '本次所有題目皆已完全掌握。'}
            </p>
          </div>

          <div className="grid grid-cols-3 border border-slate-200 rounded-lg divide-x divide-slate-200">
            <div className="p-4">
              <p className="text-xs text-slate-500">完全掌握</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-emerald-700 mt-1">
                {correctCount}
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-slate-500">部分掌握（問答）</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-amber-700 mt-1">
                {partialCount}
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-slate-500">答錯／待複習</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-rose-600 mt-1">
                {strictlyWrong}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="font-medium text-slate-800">
              完全隨機 · 第 {round.roundNumber} 輪進度：已完成 {integrity.answeredCount} /{' '}
              {integrity.totalBankQuestions} 題（尚餘 {integrity.unansweredCount} 題未出題）
            </span>
            <span className="font-mono tabular-nums text-emerald-700">
              {round.roundCompleted
                ? '全輪已完整覆蓋，可開始新一輪重新洗牌'
                : '無重複 · 無遺漏'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {!round.roundCompleted && integrity.unansweredCount > 0 ? (
              <button
                type="button"
                onClick={onContinueNextBatch}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap"
              >
                <ArrowRight className="w-4 h-4 shrink-0" />
                <span>繼續本輪下一批（剩餘 {integrity.unansweredCount} 題）</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onRestartRound}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap"
              >
                <Shuffle className="w-4 h-4 shrink-0" />
                <span>重新洗牌開始第 {round.roundNumber + 1} 輪</span>
              </button>
            )}
            {wrongItems.length > 0 && (
              <button
                type="button"
                onClick={() => onRetryWrongInSession(wrongItems.map((i) => i.question))}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>立即隨機重練本次錯題（{wrongItems.length} 題）</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenMistakes(firstChapterId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap"
            >
              <FileWarning className="w-4 h-4 shrink-0 text-rose-600" />
              <span>查看自動生成的錯題解析</span>
            </button>
            <button
              type="button"
              onClick={onExit}
              className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
            >
              返回總覽
            </button>
          </div>
        </div>

        {wrongItems.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-semibold text-slate-900">
                本次待複習題目速覽（{wrongItems.length} 題）
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {wrongItems.map((item, idx) => (
                <div key={item.question.id} className="p-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums">#{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>第 {String(item.question.chapterId).padStart(2, '0')} 章</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.question.type === 'mcq' ? '選擇題' : '問答題'}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        item.status === 'wrong'
                          ? 'text-rose-600 font-medium'
                          : 'text-amber-700 font-medium'
                      }
                    >
                      {item.status === 'wrong' ? '答錯／需複習' : '部分掌握'}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-900 whitespace-pre-wrap">
                    {item.question.prompt}
                  </p>
                  <p className="text-sm text-emerald-800 whitespace-pre-wrap">
                    <span className="font-semibold">標準解答：</span>
                    {item.question.type === 'mcq'
                      ? formatMcqAnswerDisplay(item.question.answer)
                      : item.question.answer}
                  </p>
                  <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed">
                    <span className="font-semibold text-slate-800">詳解：</span>
                    {item.question.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (!currentQuestion) return null;

  const chapter = chapterMap.get(currentQuestion.chapterId);
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);
  const formattedCorrectAnswer = formatMcqAnswerDisplay(currentQuestion.answer);
  const formattedPickedAnswer = formatMcqAnswerDisplay(selectedOptions.join(''));
  const isMcqExactCorrect =
    mcqSubmitted && selectedOptions.join('') === correctLetters.join('');

  // Keypoint highlight helper for Q&A
  const keyPointMatches =
    currentQuestion.type === 'qa' && currentQuestion.keyPoints
      ? currentQuestion.keyPoints.map((kp) => ({
          keyword: kp,
          matched: qaDraft.toLowerCase().includes(kp.toLowerCase()),
        }))
      : [];

  return (
    <div className="max-w-4xl mx-auto px-6 py-6 space-y-6">
      {/* Top session control bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>暫離並保留進度</span>
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums text-slate-500">
          <span>
            第 {currentIndex + 1} / {questions.length} 題
          </span>
          <span aria-hidden="true">·</span>
          <span>{formatDuration(elapsedSec)}</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={onRestartRound}
            className="inline-flex items-center gap-1 font-sans text-xs font-medium text-slate-600 hover:text-blue-700 transition-colors whitespace-nowrap"
          >
            <Shuffle className="w-3.5 h-3.5 shrink-0" />
            <span>重新洗牌</span>
          </button>
        </div>
      </div>

      {/* Slim progress bar */}
      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all duration-200"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Round Integrity Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-lg bg-slate-100/80 border border-slate-200/80 text-xs text-slate-600">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono tabular-nums">
          <span className="font-sans font-medium text-slate-800">
            完全隨機 · 第 {round.roundNumber} 輪
          </span>
          <span>總題庫 {integrity.totalBankQuestions}</span>
          <span>本輪已出 {integrity.servedCount}</span>
          <span>尚未出 {integrity.unservedCount}</span>
          <span>
            答對 {integrity.correctCount} / 答錯 {integrity.wrongCount}
          </span>
        </div>
        <span
          className={`inline-flex items-center gap-1 font-medium whitespace-nowrap ${
            integrity.isValid ? 'text-emerald-700' : 'text-amber-700'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span>
            {integrity.isValid
              ? '無重複 · 無遺漏'
              : `重複 ${integrity.duplicateIds.length} · 遺漏 ${integrity.missingIds.length}`}
          </span>
        </span>
      </div>

      {/* Main Question Surface */}
      <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        {/* Clean unboxed metadata header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-mono font-semibold text-slate-800">
              第 {String(currentQuestion.chapterId).padStart(2, '0')} 章
            </span>
            {chapter && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate max-w-[220px]">{chapter.title}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="font-medium text-blue-700">
              {currentQuestion.type === 'mcq' ? '選擇題' : '問答題'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[11px] text-slate-400">
              ID: {currentQuestion.id}
            </span>
            {currentQuestion.topic && (
              <>
                <span aria-hidden="true">·</span>
                <span>考點：{currentQuestion.topic}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleFlag(currentQuestion)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              currentRecord?.flagged
                ? 'bg-amber-50 text-amber-800'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
            }`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${currentRecord?.flagged ? 'fill-amber-500 text-amber-600' : ''}`}
            />
            <span>{currentRecord?.flagged ? '已收藏' : '收藏題目'}</span>
          </button>
        </div>

        {/* Question Prompt */}
        <div className="space-y-2">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed whitespace-pre-wrap">
            {currentQuestion.prompt}
          </h2>
        </div>

        {/* MCQ Interaction (Circle for single-answer, Square for multi-answer; no 單選/複選 label text) */}
        {currentQuestion.type === 'mcq' && (
          <div className="space-y-3 pt-1">
            {(currentQuestion.options || []).map((optText, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isSelected = selectedOptions.includes(letter);
              const isCorrectChoice = correctLetters.includes(letter);

              let btnStyle =
                'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-slate-50';
              let indicatorStyle = 'border-slate-300 bg-white';
              let showCheck = false;
              let statusLabel: React.ReactNode = null;

              if (!mcqSubmitted) {
                if (isSelected) {
                  btnStyle = 'border-blue-600 bg-blue-50/50 text-slate-900';
                  indicatorStyle = 'border-blue-600 bg-blue-600 text-white';
                  showCheck = true;
                }
              } else {
                if (isCorrectChoice && isSelected) {
                  btnStyle = 'border-emerald-500 bg-emerald-50/70 text-emerald-950';
                  indicatorStyle = 'border-emerald-600 bg-emerald-600 text-white';
                  showCheck = true;
                  statusLabel = (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      正確答案
                    </span>
                  );
                } else if (isCorrectChoice && !isSelected) {
                  btnStyle = 'border-emerald-400 bg-emerald-50/40 text-emerald-950';
                  indicatorStyle = 'border-emerald-600 bg-white text-emerald-700';
                  statusLabel = (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      {isMultiChoice ? '漏選（正確）' : '正確答案'}
                    </span>
                  );
                } else if (isSelected && !isCorrectChoice) {
                  btnStyle = 'border-rose-500 bg-rose-50/70 text-rose-950';
                  indicatorStyle = 'border-rose-600 bg-rose-600 text-white';
                  showCheck = true;
                  statusLabel = (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                      <XCircle className="w-4 h-4" />
                      {isMultiChoice ? '誤選' : '你的選擇'}
                    </span>
                  );
                } else {
                  btnStyle = 'border-slate-100 bg-slate-50/50 text-slate-400';
                  indicatorStyle = 'border-slate-200 bg-slate-50';
                }
              }

              const shapeClass = isMultiChoice ? 'rounded-[4px]' : 'rounded-full';

              return (
                <button
                  key={letter}
                  type="button"
                  disabled={mcqSubmitted}
                  onClick={() => handleClickMcqOption(letter)}
                  className={`w-full flex items-start justify-between gap-4 p-4 rounded-lg border text-left transition-colors ${btnStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`w-5 h-5 border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${shapeClass} ${indicatorStyle}`}
                    >
                      {showCheck &&
                        (isMultiChoice ? (
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-white" />
                        ))}
                    </span>
                    <span className="font-mono text-sm font-semibold w-6 shrink-0 pt-0.5">
                      ({letter})
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed">{optText}</span>
                  </div>
                  {statusLabel}
                </button>
              );
            })}

            {!mcqSubmitted && isMultiChoice && (
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-400">
                  提示：點選所有符合選項後送出（可使用鍵盤 A–
                  {String.fromCharCode(64 + (currentQuestion.options?.length || 4))} 與 Enter）
                </p>
                <button
                  type="button"
                  disabled={selectedOptions.length === 0}
                  onClick={() => gradeMcqSelection(selectedOptions)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:bg-slate-300 transition-colors whitespace-nowrap"
                >
                  <span>確認送出答案</span>
                </button>
              </div>
            )}

            {!mcqSubmitted && !isMultiChoice && (
              <p className="text-xs text-slate-400 pt-1">
                提示：可使用鍵盤 A–
                {String.fromCharCode(64 + (currentQuestion.options?.length || 4))} 或 1–
                {currentQuestion.options?.length || 4} 快速作答
              </p>
            )}
          </div>
        )}

        {/* Q&A Interaction */}
        {currentQuestion.type === 'qa' && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="qa-draft-input"
                className="block text-xs font-medium text-slate-600"
              >
                作答草稿區（選填，可輸入關鍵重點後對照標準解答）
              </label>
              <textarea
                id="qa-draft-input"
                rows={4}
                value={qaDraft}
                onChange={(e) => setQaDraft(e.target.value)}
                disabled={qaEvaluated !== null}
                placeholder="在此輸入你的回答重點或架構，也可以直接心中作答後點擊下方按鈕核對..."
                className="w-full rounded-lg border border-slate-200 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 disabled:bg-slate-50"
              />
            </div>

            {!qaRevealed && (
              <button
                type="button"
                onClick={() => setQaRevealed(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <Eye className="w-4 h-4 shrink-0" />
                <span>顯示標準解答與詳解</span>
              </button>
            )}
          </div>
        )}

        {/* Revealed Answer & Explanation Block */}
        {(mcqSubmitted || qaRevealed) && (
          <div className="pt-6 border-t border-slate-200 space-y-5">
            {/* MCQ Result Banner */}
            {currentQuestion.type === 'mcq' && mcqSubmitted && (
              <div
                className={`flex items-center gap-2.5 text-sm font-semibold ${
                  isMcqExactCorrect ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {isMcqExactCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>答對了！正確答案為 {formattedCorrectAnswer}</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 shrink-0" />
                    <span>
                      答錯了（你選 {formattedPickedAnswer || '未作答'}，正確答案為{' '}
                      {formattedCorrectAnswer}）— 已自動收錄至本章錯題解析
                    </span>
                  </>
                )}
              </div>
            )}

            {/* Q&A Model Answer & Key Points */}
            {currentQuestion.type === 'qa' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-xs font-semibold text-emerald-800">標準解答</h3>
                  <div className="p-4 rounded-lg bg-emerald-50/60 border border-emerald-200/80 text-sm text-slate-900 leading-relaxed whitespace-pre-wrap">
                    {currentQuestion.answer}
                  </div>
                </div>

                {keyPointMatches.length > 0 && (
                  <div className="space-y-1.5">
                    <h3 className="text-xs font-semibold text-slate-700">
                      核心關鍵點檢核（對照你的草稿）
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                      {keyPointMatches.map((item) => (
                        <span
                          key={item.keyword}
                          className={`inline-flex items-center gap-1 font-medium ${
                            item.matched ? 'text-emerald-700' : 'text-slate-500'
                          }`}
                        >
                          {item.matched ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                          )}
                          <span>{item.keyword}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Detailed Explanation */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold text-slate-700">詳解說明</h3>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                {currentQuestion.explanation}
              </div>
            </div>

            {/* Q&A Self-Evaluation Controls */}
            {currentQuestion.type === 'qa' && (
              <div className="space-y-2.5 pt-1">
                <p className="text-xs font-semibold text-slate-800">
                  請評定你對這題的掌握程度（將同步更新本章學習進度與錯題解析）：
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleEvaluateQa('mastered')}
                    className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                      qaEvaluated === 'mastered'
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-emerald-200 bg-emerald-50/50 text-emerald-800 hover:bg-emerald-100/70'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>完全掌握</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEvaluateQa('partial')}
                    className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                      qaEvaluated === 'partial'
                        ? 'border-amber-600 bg-amber-600 text-white'
                        : 'border-amber-200 bg-amber-50/50 text-amber-900 hover:bg-amber-100/70'
                    }`}
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>部分掌握（保留複習）</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEvaluateQa('wrong')}
                    className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                      qaEvaluated === 'wrong'
                        ? 'border-rose-600 bg-rose-600 text-white'
                        : 'border-rose-200 bg-rose-50/50 text-rose-800 hover:bg-rose-100/70'
                    }`}
                  >
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>需要複習（列入錯題）</span>
                  </button>
                </div>
              </div>
            )}

            {/* Personal review note */}
            {isAnswered && (
              <div className="space-y-1.5 pt-1">
                <label
                  htmlFor="personal-note"
                  className="block text-xs font-medium text-slate-600"
                >
                  個人錯題／複習筆記（自動儲存）
                </label>
                <input
                  id="personal-note"
                  type="text"
                  value={noteDraft}
                  onChange={(e) => {
                    setNoteDraft(e.target.value);
                    onUpdateNote(currentQuestion, e.target.value);
                  }}
                  placeholder="例如：容易與第 2 章公式搞混、需注意題目問的是「錯誤」選項..."
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                />
              </div>
            )}
          </div>
        )}

        {/* Footer Action Bar */}
        {isAnswered && (
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
            <span className="text-xs text-slate-400">按 Enter 或 → 進入下一題</span>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
            >
              <span>
                {currentIndex + 1 < questions.length ? '下一題' : '完成練習並查看結算'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        )}
      </article>
    </div>
  );
};
