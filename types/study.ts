export type QuestionType = 'mcq' | 'qa';

export type QuestionTypeFilter = 'all' | 'mcq' | 'qa';

export type PracticeSourceFilter = 'all' | 'unanswered' | 'mistakes' | 'flagged';

export type MasteryStatus = 'unseen' | 'wrong' | 'partial' | 'mastered';

export interface Chapter {
  id: number; // 1 to 30
  title: string;
  description: string;
  sections?: string[];
  updatedAt: number;
}

export interface Question {
  id: string;
  chapterId: number;
  type: QuestionType;
  prompt: string;
  /** Options for MCQ (index 0 -> A, 1 -> B, etc.) */
  options?: string[];
  /** For MCQ: 'A' | 'B' | 'C' | 'D' ...; For QA: standard model answer text */
  answer: string;
  /** Detailed explanation provided by user */
  explanation: string;
  /** Optional concept/topic tag for automatic mistake grouping */
  topic?: string;
  /** Optional key points for Q&A self-check highlighting */
  keyPoints?: string[];
  /** Whether this question is part of starter demo data */
  isSample?: boolean;
  createdAt: number;
}

export interface QuestionAttemptRecord {
  questionId: string;
  chapterId: number;
  type: QuestionType;
  attempts: number;
  correctCount: number;
  wrongCount: number;
  consecutiveCorrect: number;
  status: MasteryStatus;
  /** Last selected option letter (MCQ) or typed draft answer (QA) */
  lastUserAnswer?: string;
  /** Whether currently active in the mistake notebook */
  inMistakeBook: boolean;
  /** User bookmarked/flagged this question */
  flagged: boolean;
  /** User's personal review notes on this question */
  personalNote?: string;
  lastAttemptAt: number;
}

export interface StudySessionLog {
  id: string;
  dateKey: string; // YYYY-MM-DD
  chapterIds: number[];
  typeFilter: QuestionTypeFilter;
  totalQuestions: number;
  correctCount: number;
  partialCount: number;
  wrongCount: number;
  durationSeconds: number;
  completedAt: number;
}

export interface PracticeConfig {
  chapterIds: number[];
  typeFilter: QuestionTypeFilter;
  sourceFilter: PracticeSourceFilter;
  limit: number; // 0 = all matching
}

export interface ChapterStats {
  chapter: Chapter;
  totalQuestions: number;
  mcqCount: number;
  qaCount: number;
  attemptedCount: number;
  masteredCount: number;
  partialCount: number;
  mistakeCount: number;
  accuracyRate: number; // 0-100
  completionRate: number; // 0-100
}

export type AppView = 'overview' | 'practice' | 'mistakes';

export interface RoundAnswerRecord {
  questionId: string;
  status: Exclude<MasteryStatus, 'unseen'>;
  userAnswer?: string;
  answeredAt: number;
}

export interface PracticeRoundState {
  roundId: string;
  scopeKey: string;
  roundNumber: number;
  config: PracticeConfig;
  /** Full Fisher-Yates shuffled sequence of unique question_ids for this round */
  deckQuestionIds: string[];
  /** Question IDs dealt into the current practice batch/session */
  sessionQuestionIds: string[];
  /** Current position index inside sessionQuestionIds */
  sessionIndex: number;
  /** All unique question_ids already drawn/shown during this round */
  servedQuestionIds: string[];
  /** Per-question answer outcomes recorded during this round */
  answeredById: Record<string, RoundAnswerRecord>;
  /** Whether the entire round deck has been completed */
  roundCompleted: boolean;
  /** Accumulated elapsed seconds for the current session */
  elapsedSeconds: number;
  startedAt: number;
  updatedAt: number;
}

export interface RoundIntegrityReport {
  totalBankQuestions: number;
  servedCount: number;
  unservedCount: number;
  answeredCount: number;
  unansweredCount: number;
  correctCount: number;
  partialCount: number;
  wrongCount: number;
  duplicateIds: string[];
  missingIds: string[];
  extraIds: string[];
  isValid: boolean;
}

export interface FairnessTestReport {
  iterations: number;
  questionCount: number;
  duplicateRounds: number;
  missingRounds: number;
  expectedCountPerCell: number;
  firstPosMin: number;
  firstPosMax: number;
  firstPosChiSquare: number;
  firstPosPValue: number;
  matrixChiSquare: number;
  matrixDf: number;
  matrixPValue: number;
  minMeanPosition: number;
  maxMeanPosition: number;
  expectedMeanPosition: number;
  maxMeanPosZScore: number;
  durationMs: number;
  passed: boolean;
}

