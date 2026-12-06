import {
  Chapter,
  ChapterStats,
  Question,
  QuestionAttemptRecord,
} from '../types/study';

export function computeAllChapterStats(
  chapters: Chapter[],
  questions: Question[],
  attempts: Record<string, QuestionAttemptRecord>
): ChapterStats[] {
  const byChapter = new Map<number, Question[]>();
  for (const q of questions) {
    const list = byChapter.get(q.chapterId);
    if (list) list.push(q);
    else byChapter.set(q.chapterId, [q]);
  }

  return chapters.map((chapter) => {
    const qs = byChapter.get(chapter.id) || [];
    let mcqCount = 0;
    let qaCount = 0;
    let attemptedCount = 0;
    let masteredCount = 0;
    let partialCount = 0;
    let mistakeCount = 0;
    let totalCorrectPoints = 0;

    for (const q of qs) {
      if (q.type === 'mcq') mcqCount++;
      else qaCount++;

      const rec = attempts[q.id];
      if (!rec) continue;

      if (rec.attempts > 0) {
        attemptedCount++;
        if (rec.status === 'mastered') {
          masteredCount++;
          totalCorrectPoints += 1;
        } else if (rec.status === 'partial') {
          partialCount++;
          totalCorrectPoints += 0.5;
        }
      }
      if (rec.inMistakeBook) {
        mistakeCount++;
      }
    }

    const totalQuestions = qs.length;
    const completionRate =
      totalQuestions > 0 ? Math.round((attemptedCount / totalQuestions) * 100) : 0;
    const accuracyRate =
      attemptedCount > 0
        ? Math.round((totalCorrectPoints / attemptedCount) * 100)
        : 0;

    return {
      chapter,
      totalQuestions,
      mcqCount,
      qaCount,
      attemptedCount,
      masteredCount,
      partialCount,
      mistakeCount,
      accuracyRate,
      completionRate,
    };
  });
}

export interface TopicMistakeSummary {
  topic: string;
  count: number;
  totalWrongHits: number;
  sharePercent: number;
}

export interface ChapterMistakeReport {
  chapter: Chapter;
  mistakeItems: {
    question: Question;
    record: QuestionAttemptRecord;
  }[];
  mcqMistakes: number;
  qaMistakes: number;
  topicBreakdown: TopicMistakeSummary[];
  highRiskCount: number; // wrongCount >= 2
  summaryAdvice: string;
}

export function buildChapterMistakeReport(
  chapter: Chapter,
  questions: Question[],
  attempts: Record<string, QuestionAttemptRecord>,
  typeFilter: 'all' | 'mcq' | 'qa' = 'all'
): ChapterMistakeReport {
  const chapterQs = questions.filter((q) => q.chapterId === chapter.id);
  const mistakeItems = chapterQs
    .filter((q) => {
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      const rec = attempts[q.id];
      return Boolean(rec && rec.inMistakeBook);
    })
    .map((q) => ({ question: q, record: attempts[q.id] }))
    .sort((a, b) => {
      if (b.record.wrongCount !== a.record.wrongCount) {
        return b.record.wrongCount - a.record.wrongCount;
      }
      return b.record.lastAttemptAt - a.record.lastAttemptAt;
    });

  let mcqMistakes = 0;
  let qaMistakes = 0;
  let highRiskCount = 0;
  const topicMap = new Map<string, { count: number; totalWrongHits: number }>();

  for (const item of mistakeItems) {
    if (item.question.type === 'mcq') mcqMistakes++;
    else qaMistakes++;
    if (item.record.wrongCount >= 2) highRiskCount++;

    const topicName = item.question.topic?.trim() || '未分類考點';
    const existing = topicMap.get(topicName) || { count: 0, totalWrongHits: 0 };
    existing.count += 1;
    existing.totalWrongHits += item.record.wrongCount;
    topicMap.set(topicName, existing);
  }

  const total = mistakeItems.length;
  const topicBreakdown: TopicMistakeSummary[] = Array.from(topicMap.entries())
    .map(([topic, data]) => ({
      topic,
      ...data,
      sharePercent: total > 0 ? Math.round((data.count / total) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count || b.totalWrongHits - a.totalWrongHits);

  let summaryAdvice = '';
  if (total === 0) {
    summaryAdvice = '本章節目前沒有待複習錯題。建議持續完成尚未作答的題目，或定期進行跨章複習以維持記憶。';
  } else {
    const topTopic = topicBreakdown[0];
    const focusPart =
      topTopic && topTopic.topic !== '未分類考點'
        ? `失分最集中於「${topTopic.topic}」（佔本章錯題 ${topTopic.sharePercent}%）。`
        : '';
    const typePart =
      mcqMistakes > 0 && qaMistakes > 0
        ? `包含 ${mcqMistakes} 題選擇題與 ${qaMistakes} 題問答題，建議先透過「僅選擇題」快速修正細節觀念，再切至「僅問答題」重寫核心論點。`
        : mcqMistakes > 0
          ? `目前皆為選擇題（共 ${mcqMistakes} 題），建議重點比對易混淆選項並立即重練。`
          : `目前皆為問答題（共 ${qaMistakes} 題），建議遮蔽解答後以條列式默寫關鍵字，再對照詳解補強。`;
    const highRiskPart =
      highRiskCount > 0 ? `其中有 ${highRiskCount} 題屬於累計錯 2 次以上的高頻盲區，請優先處理。` : '';
    summaryAdvice = `${focusPart}${typePart}${highRiskPart}`;
  }

  return {
    chapter,
    mistakeItems,
    mcqMistakes,
    qaMistakes,
    topicBreakdown,
    highRiskCount,
    summaryAdvice,
  };
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds} 秒`;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return s > 0 ? `${m} 分 ${s} 秒` : `${m} 分鐘`;
}
