import {
  FairnessTestReport,
  MasteryStatus,
  PracticeConfig,
  PracticeRoundState,
  Question,
  QuestionAttemptRecord,
  RoundIntegrityReport,
} from '../types/study';

const ROUNDS_STORAGE_KEY = 'cde_random_rounds_v1';
const ACTIVE_SCOPE_STORAGE_KEY = 'cde_active_round_scope_v1';

// Buffered CSPRNG for fast, unbiased rejection sampling
const RANDOM_BUFFER_SIZE = 4096;
let randomBuffer = new Uint32Array(RANDOM_BUFFER_SIZE);
let randomBufferIndex = RANDOM_BUFFER_SIZE;

function nextUint32(): number {
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues) {
    if (randomBufferIndex >= RANDOM_BUFFER_SIZE) {
      globalThis.crypto.getRandomValues(randomBuffer);
      randomBufferIndex = 0;
    }
    return randomBuffer[randomBufferIndex++];
  }
  return Math.floor(Math.random() * 0x100000000) >>> 0;
}

/**
 * Cryptographically unbiased random integer in [0, maxExclusive - 1]
 * using rejection sampling to eliminate modulo bias completely.
 */
export function unbiasedRandomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;
  const maxUint32 = 0x100000000;
  const limit = maxUint32 - (maxUint32 % maxExclusive);
  let r = nextUint32();
  while (r >= limit) {
    r = nextUint32();
  }
  return r % maxExclusive;
}

/**
 * Pure JavaScript Fisher-Yates (Knuth) Shuffle.
 * Every permutation of length n has exact probability 1 / n!.
 * Does not mutate input, does not add/remove items, and applies zero weighting.
 */
export function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = unbiasedRandomInt(i + 1);
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}

/**
 * Deterministic scope key identifying a practice configuration's question pool.
 * Note: limit is excluded from scopeKey so consecutive batches (e.g., 30 questions at a time)
 * continue drawing without replacement from the same shuffled round deck until exhausted.
 */
export function buildRoundScopeKey(config: PracticeConfig): string {
  const sortedChapters = [...config.chapterIds].sort((a, b) => a - b).join(',');
  return `ch:${sortedChapters}|type:${config.typeFilter}|src:${config.sourceFilter}`;
}

/**
 * Filters the question bank purely by user-selected scope (chapters, type, source).
 * Never sorts, weights, drops, or prefers questions by difficulty, length, topic, or history
 * (except when the user explicitly selects a source filter like 'mistakes' or 'flagged').
 */
export function getEligibleQuestionPool(
  questions: readonly Question[],
  attempts: Record<string, QuestionAttemptRecord>,
  config: PracticeConfig
): Question[] {
  const chSet = new Set(config.chapterIds);
  const seenIds = new Set<string>();
  const eligible: Question[] = [];

  for (const q of questions) {
    if (!chSet.has(q.chapterId)) continue;
    if (config.typeFilter !== 'all' && q.type !== config.typeFilter) continue;
    const rec = attempts[q.id];
    if (config.sourceFilter === 'unanswered' && rec && rec.attempts > 0) continue;
    if (config.sourceFilter === 'mistakes' && !rec?.inMistakeBook) continue;
    if (config.sourceFilter === 'flagged' && !rec?.flagged) continue;
    if (seenIds.has(q.id)) continue;
    seenIds.add(q.id);
    eligible.push(q);
  }

  return eligible;
}

/**
 * Verifies complete integrity of a round against the eligible question pool:
 * - Total bank count
 * - Served vs unserved count in this round
 * - Answered vs unanswered, correct vs wrong counts
 * - Duplicate question_ids
 * - Missing question_ids
 */
export function checkRoundIntegrity(
  pool: readonly Question[],
  round: PracticeRoundState
): RoundIntegrityReport {
  const poolIdSet = new Set<string>();
  const duplicateIds: string[] = [];

  for (const q of pool) {
    if (poolIdSet.has(q.id)) {
      duplicateIds.push(q.id);
    } else {
      poolIdSet.add(q.id);
    }
  }

  const deckIdSet = new Set<string>();
  for (const id of round.deckQuestionIds) {
    if (deckIdSet.has(id)) {
      if (!duplicateIds.includes(id)) duplicateIds.push(id);
    } else {
      deckIdSet.add(id);
    }
  }

  const missingIds: string[] = [];
  for (const id of poolIdSet) {
    if (!deckIdSet.has(id)) missingIds.push(id);
  }

  const extraIds: string[] = [];
  for (const id of deckIdSet) {
    if (!poolIdSet.has(id)) extraIds.push(id);
  }

  const servedSet = new Set(round.servedQuestionIds.filter((id) => deckIdSet.has(id)));
  const answeredEntries = Object.values(round.answeredById).filter((r) =>
    deckIdSet.has(r.questionId)
  );
  const correctCount = answeredEntries.filter((r) => r.status === 'mastered').length;
  const partialCount = answeredEntries.filter((r) => r.status === 'partial').length;
  const wrongCount = answeredEntries.filter((r) => r.status === 'wrong').length;
  const answeredCount = answeredEntries.length;
  const totalBankQuestions = poolIdSet.size;
  const servedCount = Math.max(servedSet.size, answeredCount);
  const unservedCount = Math.max(0, totalBankQuestions - servedCount);
  const unansweredCount = Math.max(0, totalBankQuestions - answeredCount);

  return {
    totalBankQuestions,
    servedCount,
    unservedCount,
    answeredCount,
    unansweredCount,
    correctCount,
    partialCount,
    wrongCount,
    duplicateIds,
    missingIds,
    extraIds,
    isValid:
      duplicateIds.length === 0 &&
      missingIds.length === 0 &&
      extraIds.length === 0 &&
      round.deckQuestionIds.length === totalBankQuestions,
  };
}

/**
 * Creates a brand-new round by performing a full Fisher-Yates shuffle over all eligible question_ids.
 */
export function createFreshRound(
  pool: readonly Question[],
  config: PracticeConfig,
  roundNumber: number
): PracticeRoundState {
  const scopeKey = buildRoundScopeKey(config);
  const shuffledIds = fisherYatesShuffle(pool.map((q) => q.id));

  const batchSize =
    config.limit > 0 ? Math.min(config.limit, shuffledIds.length) : shuffledIds.length;
  const sessionQuestionIds = shuffledIds.slice(0, batchSize);
  const initialServed = sessionQuestionIds.length > 0 ? [sessionQuestionIds[0]] : [];
  const now = Date.now();

  return {
    roundId: `round-${now}-${unbiasedRandomInt(100000)}`,
    scopeKey,
    roundNumber,
    config,
    deckQuestionIds: shuffledIds,
    sessionQuestionIds,
    sessionIndex: 0,
    servedQuestionIds: initialServed,
    answeredById: {},
    roundCompleted: false,
    elapsedSeconds: 0,
    startedAt: now,
    updatedAt: now,
  };
}

/**
 * Prepares or resumes a round for a given PracticeConfig:
 * - If forceRestart is true, always creates a new shuffled round.
 * - If an existing incomplete round matches the pool cleanly, resumes it without reshuffling!
 *   - If its previous batch (e.g. 30 questions) was finished but unserved questions remain in the round deck,
 *     deals the next batch from the SAME shuffled deck without replacement.
 *   - If the user exited mid-session, restores the exact sessionQuestionIds and sessionIndex.
 * - If all questions in the round are completed, starts Round N+1 with a fresh Fisher-Yates shuffle.
 */
export function startOrResumeRound(
  pool: readonly Question[],
  config: PracticeConfig,
  existingRound: PracticeRoundState | undefined,
  forceRestart = false
): {
  round: PracticeRoundState;
  resumed: boolean;
  integrity: RoundIntegrityReport;
} {
  if (existingRound && !forceRestart && !existingRound.roundCompleted) {
    const integrity = checkRoundIntegrity(pool, existingRound);
    if (integrity.isValid) {
      // Check if current session still has unanswered questions
      const sessionAllAnswered =
        existingRound.sessionQuestionIds.length > 0 &&
        existingRound.sessionQuestionIds.every((id) => Boolean(existingRound.answeredById[id]));

      if (!sessionAllAnswered && existingRound.sessionQuestionIds.length > 0) {
        // Resume mid-session right where user left off
        const firstUnansweredIdx = existingRound.sessionQuestionIds.findIndex(
          (id) => !existingRound.answeredById[id]
        );
        const safeIndex =
          firstUnansweredIdx >= 0
            ? firstUnansweredIdx
            : Math.min(existingRound.sessionIndex, existingRound.sessionQuestionIds.length - 1);
        const currentId = existingRound.sessionQuestionIds[safeIndex];
        const servedSet = new Set(existingRound.servedQuestionIds);
        if (currentId) servedSet.add(currentId);

        const resumedRound: PracticeRoundState = {
          ...existingRound,
          config,
          sessionIndex: safeIndex,
          servedQuestionIds: Array.from(servedSet),
          updatedAt: Date.now(),
        };
        return {
          round: resumedRound,
          resumed: true,
          integrity: checkRoundIntegrity(pool, resumedRound),
        };
      }

      // Previous batch completed; deal next unserved questions from the SAME round deck!
      const remainingInRound = existingRound.deckQuestionIds.filter(
        (id) => !existingRound.answeredById[id]
      );
      if (remainingInRound.length > 0) {
        const batchSize =
          config.limit > 0
            ? Math.min(config.limit, remainingInRound.length)
            : remainingInRound.length;
        const nextSessionIds = remainingInRound.slice(0, batchSize);
        const servedSet = new Set(existingRound.servedQuestionIds);
        if (nextSessionIds[0]) servedSet.add(nextSessionIds[0]);

        const continuedRound: PracticeRoundState = {
          ...existingRound,
          config,
          sessionQuestionIds: nextSessionIds,
          sessionIndex: 0,
          servedQuestionIds: Array.from(servedSet),
          elapsedSeconds: 0,
          startedAt: Date.now(),
          updatedAt: Date.now(),
        };
        return {
          round: continuedRound,
          resumed: true,
          integrity: checkRoundIntegrity(pool, continuedRound),
        };
      }
    }
  }

  const nextRoundNumber = existingRound ? existingRound.roundNumber + 1 : 1;
  const fresh = createFreshRound(pool, config, nextRoundNumber);
  return {
    round: fresh,
    resumed: false,
    integrity: checkRoundIntegrity(pool, fresh),
  };
}

/**
 * Records an answer for a question inside the current round state.
 */
export function recordAnswerInRound(
  round: PracticeRoundState,
  questionId: string,
  status: Exclude<MasteryStatus, 'unseen'>,
  userAnswer?: string
): PracticeRoundState {
  const servedSet = new Set(round.servedQuestionIds);
  servedSet.add(questionId);

  const answeredById = {
    ...round.answeredById,
    [questionId]: {
      questionId,
      status,
      userAnswer,
      answeredAt: Date.now(),
    },
  };

  const roundCompleted = round.deckQuestionIds.every((id) => Boolean(answeredById[id]));

  return {
    ...round,
    servedQuestionIds: Array.from(servedSet),
    answeredById,
    roundCompleted,
    updatedAt: Date.now(),
  };
}

/**
 * Advances the session index and marks the newly displayed question as served in this round.
 */
export function advanceRoundIndex(
  round: PracticeRoundState,
  nextIndex: number,
  elapsedSeconds: number
): PracticeRoundState {
  const clamped = Math.max(0, Math.min(nextIndex, Math.max(0, round.sessionQuestionIds.length - 1)));
  const nextId = round.sessionQuestionIds[clamped];
  const servedSet = new Set(round.servedQuestionIds);
  if (nextId) servedSet.add(nextId);

  return {
    ...round,
    sessionIndex: clamped,
    servedQuestionIds: Array.from(servedSet),
    elapsedSeconds,
    updatedAt: Date.now(),
  };
}

// ---------- LocalStorage Persistence Helpers ----------

export function loadStoredRounds(): Record<string, PracticeRoundState> {
  try {
    const raw = window.localStorage.getItem(ROUNDS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, PracticeRoundState>;
    }
    return {};
  } catch {
    return {};
  }
}

export function saveStoredRounds(rounds: Record<string, PracticeRoundState>): void {
  try {
    window.localStorage.setItem(ROUNDS_STORAGE_KEY, JSON.stringify(rounds));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadActiveRoundScopeKey(): string | null {
  try {
    return window.localStorage.getItem(ACTIVE_SCOPE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveActiveRoundScopeKey(scopeKey: string | null): void {
  try {
    if (scopeKey) {
      window.localStorage.setItem(ACTIVE_SCOPE_STORAGE_KEY, scopeKey);
    } else {
      window.localStorage.removeItem(ACTIVE_SCOPE_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors gracefully
  }
}

export function clearAllStoredRounds(): void {
  try {
    window.localStorage.removeItem(ROUNDS_STORAGE_KEY);
    window.localStorage.removeItem(ACTIVE_SCOPE_STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}

// ---------- Statistical Fairness Testing (10,000+ Iterations) ----------

/**
 * Complementary error function erfc(x) using Abramowitz & Stegun 7.1.26 approximation.
 */
function erfc(x: number): number {
  const z = Math.abs(x);
  const t = 1 / (1 + 0.5 * z);
  const r =
    t *
    Math.exp(
      -z * z -
        1.26551223 +
        t *
          (1.00002368 +
            t *
              (0.37409196 +
                t *
                  (0.09678418 +
                    t *
                      (-0.18628806 +
                        t *
                          (0.27886807 +
                            t *
                              (-1.13520398 +
                                t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))
    );
  return x >= 0 ? r : 2 - r;
}

/**
 * Upper-tail p-value for Chi-Square(df) using Wilson-Hilferty cube-root normal approximation
 * (accurate to ~1e-4 for df >= 2).
 */
function chiSquareUpperTailPValue(chi2: number, df: number): number {
  if (df <= 0) return 1;
  if (chi2 <= 0) return 1;
  if (df === 1) {
    return erfc(Math.sqrt(chi2 / 2));
  }
  const z =
    (Math.pow(chi2 / df, 1 / 3) - (1 - 2 / (9 * df))) / Math.sqrt(2 / (9 * df));
  return 0.5 * erfc(z / Math.SQRT2);
}

/**
 * Executes `iterations` (default 10,000) full Fisher-Yates shuffles over the exact question pool:
 * 1. Verifies zero duplicate question_ids and zero missing question_ids on every single round.
 * 2. Counts how often each question appears at each position across all rounds.
 * 3. Runs Pearson's Chi-Square uniformity test on both:
 *    - First-position frequencies (df = n - 1)
 *    - Full question × position matrix (corrected permutation Chi-Square, df = (n - 1)^2)
 * 4. Checks every question's empirical average position against theoretical (n - 1) / 2.
 */
export function runRandomFairnessTest(
  questions: readonly Question[],
  iterations = 10000
): FairnessTestReport {
  const startMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const uniqueIds = Array.from(new Set(questions.map((q) => q.id)));
  const n = uniqueIds.length;

  if (n < 2) {
    const endMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return {
      iterations,
      questionCount: n,
      duplicateRounds: 0,
      missingRounds: 0,
      expectedCountPerCell: iterations,
      firstPosMin: iterations,
      firstPosMax: iterations,
      firstPosChiSquare: 0,
      firstPosPValue: 1,
      matrixChiSquare: 0,
      matrixDf: 0,
      matrixPValue: 1,
      minMeanPosition: 0,
      maxMeanPosition: 0,
      expectedMeanPosition: 0,
      maxMeanPosZScore: 0,
      durationMs: Math.max(1, Math.round(endMs - startMs)),
      passed: n === 1,
    };
  }

  // Index map 0..n-1 for O(1) duplicate/missing & position frequency tracking
  const indices = new Int32Array(n);
  for (let i = 0; i < n; i++) indices[i] = i;

  // Use full N*N matrix when N <= 600, otherwise bucketed positions (B = 100) for memory safety
  const useFullMatrix = n <= 600;
  const cols = useFullMatrix ? n : 100;
  const posCounts = new Uint32Array(n * cols);
  const firstPosCounts = new Uint32Array(n);
  const posSums = new Float64Array(n);
  const seenStamp = new Int32Array(n);

  let duplicateRounds = 0;
  let missingRounds = 0;

  // Working copy for Fisher-Yates shuffle
  const work = new Int32Array(n);

  for (let iter = 1; iter <= iterations; iter++) {
    for (let i = 0; i < n; i++) work[i] = indices[i];

    // Exact Fisher-Yates Shuffle using unbiasedRandomInt
    for (let i = n - 1; i > 0; i--) {
      const j = unbiasedRandomInt(i + 1);
      const tmp = work[i];
      work[i] = work[j];
      work[j] = tmp;
    }

    // Integrity check every single iteration: zero duplicates & zero missing
    let hasDuplicate = false;
    let uniqueSeen = 0;
    for (let pos = 0; pos < n; pos++) {
      const qIdx = work[pos];
      if (seenStamp[qIdx] === iter) {
        hasDuplicate = true;
      } else {
        seenStamp[qIdx] = iter;
        uniqueSeen++;
      }

      posSums[qIdx] += pos;
      if (pos === 0) firstPosCounts[qIdx]++;

      const col = useFullMatrix ? pos : Math.floor((pos * cols) / n);
      posCounts[qIdx * cols + col]++;
    }

    if (hasDuplicate) duplicateRounds++;
    if (uniqueSeen !== n) missingRounds++;
  }

  // 1. First-position uniformity Chi-Square (df = n - 1)
  const expectedFirst = iterations / n;
  let firstPosChiSquare = 0;
  let firstPosMin = Number.POSITIVE_INFINITY;
  let firstPosMax = 0;
  for (let q = 0; q < n; q++) {
    const c = firstPosCounts[q];
    if (c < firstPosMin) firstPosMin = c;
    if (c > firstPosMax) firstPosMax = c;
    const diff = c - expectedFirst;
    firstPosChiSquare += (diff * diff) / expectedFirst;
  }
  const firstPosPValue = chiSquareUpperTailPValue(firstPosChiSquare, n - 1);

  // 2. Full (or bucketed) matrix uniformity Chi-Square
  const expectedCell = iterations / cols;
  let rawMatrixChi2 = 0;
  for (let i = 0; i < posCounts.length; i++) {
    const diff = posCounts[i] - expectedCell;
    rawMatrixChi2 += (diff * diff) / expectedCell;
  }
  // Doubly-stochastic permutation matrix correction: ((n - 1) / n) * X^2 ~ Chi2((n - 1) * (cols - 1))
  const matrixChiSquare = ((n - 1) / n) * rawMatrixChi2;
  const matrixDf = (n - 1) * (cols - 1);
  const matrixPValue = chiSquareUpperTailPValue(matrixChiSquare, matrixDf);

  // 3. Mean position per question check: E[pos] = (n - 1) / 2, Var[pos] = (n^2 - 1) / 12
  const expectedMeanPosition = (n - 1) / 2;
  const seMeanPosition = Math.sqrt((n * n - 1) / (12 * iterations));
  let minMeanPosition = Number.POSITIVE_INFINITY;
  let maxMeanPosition = 0;
  let maxMeanPosZScore = 0;

  for (let q = 0; q < n; q++) {
    const meanPos = posSums[q] / iterations;
    if (meanPos < minMeanPosition) minMeanPosition = meanPos;
    if (meanPos > maxMeanPosition) maxMeanPosition = meanPos;
    const z = Math.abs(meanPos - expectedMeanPosition) / seMeanPosition;
    if (z > maxMeanPosZScore) maxMeanPosZScore = z;
  }

  // Pass criteria:
  // - 0 duplicate rounds, 0 missing rounds
  // - Full matrix & first-position Chi-Square p-value in [0.001, 0.999]
  // - Max standardized mean position deviation < 5.0 (Bonferroni-safe for n <= 3000)
  const passed =
    duplicateRounds === 0 &&
    missingRounds === 0 &&
    matrixPValue >= 0.001 &&
    matrixPValue <= 0.999 &&
    firstPosPValue >= 0.001 &&
    firstPosPValue <= 0.999 &&
    maxMeanPosZScore < 5.0;

  const endMs = typeof performance !== 'undefined' ? performance.now() : Date.now();

  return {
    iterations,
    questionCount: n,
    duplicateRounds,
    missingRounds,
    expectedCountPerCell: Number(expectedCell.toFixed(2)),
    firstPosMin,
    firstPosMax,
    firstPosChiSquare: Number(firstPosChiSquare.toFixed(2)),
    firstPosPValue: Number(firstPosPValue.toFixed(4)),
    matrixChiSquare: Number(matrixChiSquare.toFixed(2)),
    matrixDf,
    matrixPValue: Number(matrixPValue.toFixed(4)),
    minMeanPosition: Number(minMeanPosition.toFixed(2)),
    maxMeanPosition: Number(maxMeanPosition.toFixed(2)),
    expectedMeanPosition: Number(expectedMeanPosition.toFixed(2)),
    maxMeanPosZScore: Number(maxMeanPosZScore.toFixed(2)),
    durationMs: Math.max(1, Math.round(endMs - startMs)),
    passed,
  };
}
