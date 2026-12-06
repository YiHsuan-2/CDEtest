import { Question, QuestionType } from '../types/study';

export interface ParsedQuestionDraft {
  chapterId: number;
  type: QuestionType;
  prompt: string;
  options?: string[];
  answer: string;
  explanation: string;
  topic?: string;
  keyPoints?: string[];
}

export interface ParseResult {
  items: ParsedQuestionDraft[];
  warnings: string[];
}

// Unified label regexes supporting plain labels (`答案：`) and bracketed labels (`【答案】：`, `[答案]：`, `【解析】：`, etc.)
const ANSWER_TAG_PREFIX =
  /^(?:[\[【《]\s*)?(?:標準答案|參考答案|正確答案|答案|解答|Answer|Ans)(?:\s*[\]】》])?\s*[:：]?\s*(.*)$/i;
const ANSWER_TAG_TEST =
  /^(?:[\[【《]\s*(?:標準答案|參考答案|正確答案|答案|解答|Answer|Ans)\s*[\]】》]\s*[:：]?|(?:標準答案|參考答案|正確答案|答案|解答|Answer|Ans)\s*[:：])/i;

const EXPLANATION_TAG_PREFIX =
  /^(?:[\[【《]\s*)?(?:詳解|解析|題解|說明|解說|Explanation)(?:\s*[\]】》])?\s*[:：]?\s*(.*)$/i;
const EXPLANATION_TAG_TEST =
  /^(?:[\[【《]\s*(?:詳解|解析|題解|說明|解說|Explanation)\s*[\]】》]\s*[:：]?|(?:詳解|解析|題解|說明|解說|Explanation)\s*[:：])/i;

const TOPIC_TAG_PREFIX =
  /^(?:[\[【《]\s*)?(?:考點|主題|知識點|分類|標籤|Topic)(?:\s*[\]】》])?\s*[:：]?\s*(.+)$/i;
const TOPIC_TAG_TEST =
  /^(?:[\[【《]\s*(?:考點|主題|知識點|分類|標籤|Topic)\s*[\]】》]\s*[:：]?|(?:考點|主題|知識點|分類|標籤|Topic)\s*[:：])/i;

const KEYPOINTS_TAG_PREFIX =
  /^(?:[\[【《]\s*)?(?:關鍵字|重點|得分點|KeyPoints)(?:\s*[\]】》])?\s*[:：]?\s*(.+)$/i;
const KEYPOINTS_TAG_TEST =
  /^(?:[\[【《]\s*(?:關鍵字|重點|得分點|KeyPoints)\s*[\]】》]\s*[:：]?|(?:關鍵字|重點|得分點|KeyPoints)\s*[:：])/i;

const CHAPTER_TAG_PREFIX =
  /^(?:[\[【《]\s*)?(?:章節|Chapter)(?:\s*[\]】》])?\s*[:：]?\s*(?:第)?(\d+)/i;

// Matches `(A) ...`, `（A）...`, `[A] ...`, `A. ...`, `A、...`, `A) ...`, `A）...`
const SINGLE_OPTION_REGEX =
  /^(?:[(（\[]\s*([A-Fa-f])\s*[)）\]]|([A-Fa-f])[.．、)）])\s*(.+)$/;

// Inline tags that may appear mid-line (e.g. appended to option D or after answer)
const INLINE_TAG_SPLIT_REGEX =
  /(?=[\[【《]\s*(?:標準答案|參考答案|正確答案|答案|解答|詳解|解析|題解|說明|考點|主題|知識點|關鍵字|重點|章節)\s*[\]】》]|(?:^|\s)(?:標準答案|參考答案|正確答案|答案|解答|詳解|解析|題解)\s*[:：])/g;

/**
 * Extracts all unique valid option letters (A-F) from an MCQ answer string in sorted order.
 * Examples: "(C)" -> ["C"], "(A)(B)(C)(E)" -> ["A", "B", "C", "E"], "A, C, D" -> ["A", "C", "D"]
 */
export function parseAnswerLetters(raw: string): string[] {
  const matches = raw.toUpperCase().match(/[A-F]/g);
  if (!matches || matches.length === 0) return [];
  return Array.from(new Set(matches)).sort();
}

export function normalizeMcqAnswer(raw: string): string {
  const letters = parseAnswerLetters(raw);
  return letters.length > 0 ? letters.join('') : raw.trim().toUpperCase();
}

export function formatMcqAnswerDisplay(raw: string): string {
  const letters = parseAnswerLetters(raw);
  if (letters.length === 0) return raw.trim();
  return letters.map((l) => `(${l})`).join('');
}

const LEADING_PROMPT_NOISE_REGEX =
  /^(?:Q\s*\d+[.．、:：)）\s]+|第\s*\d+\s*題[.．、:：\s]*|[(（]\d+[)）]\s*|\d+[.．](?!\d)\s*|\d+[、)）]\s*|[\[【《]\s*(?:單選題|複選題|多選題|單選|複選|多選|選擇題|題目|問題)\s*[\]】》]\s*[:：]?\s*|[(（]\s*(?:單選題|複選題|多選題|單選|複選|多選)\s*[)）]\s*[:：]?\s*|(?:單選題|複選題|多選題|題目|問題)\s*[:：]\s*|[.．、]\s+)/i;

const TRAILING_PROMPT_TYPE_HINT_REGEX =
  /\s*(?:[(（]\s*(?:單選題?|複選題?|多選題?)\s*[)）]|[\[【《]\s*(?:單選題?|複選題?|多選題?)\s*[\]】》])\s*$/;

/**
 * Cleans leading question numbering, leading 【單選題】/【複選題】 prefixes,
 * and trailing （複選）/（單選） tags from question prompts.
 */
export function cleanPromptText(text: string): string {
  let cleaned = text.trim();
  // Repeatedly strip stacked prefixes like "1. 【單選題】..."
  let prev = '';
  while (cleaned !== prev) {
    prev = cleaned;
    cleaned = cleaned.replace(LEADING_PROMPT_NOISE_REGEX, '').trim();
  }
  // Repeatedly strip trailing type tags like "？（複選）"
  prev = '';
  while (cleaned !== prev) {
    prev = cleaned;
    cleaned = cleaned.replace(TRAILING_PROMPT_TYPE_HINT_REGEX, '').trim();
  }
  return cleaned;
}

function splitInlineTags(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .flatMap((line) => {
      const trimmed = line.trim();
      if (!trimmed) return [''];
      // Insert line breaks before embedded tags like `【答案】：(C) 【解析】：...` or `(D) xxx 【答案】：(C)`
      const parts = trimmed
        .split(INLINE_TAG_SPLIT_REGEX)
        .map((p) => p.trim())
        .filter(Boolean);
      return parts.length > 0 ? parts : [trimmed];
    })
    .join('\n');
}

function isOptionLine(line: string): boolean {
  return SINGLE_OPTION_REGEX.test(line.trim());
}

function isFirstOptionA(line: string): boolean {
  const m = line.trim().match(SINGLE_OPTION_REGEX);
  if (!m) return false;
  return (m[1] || m[2] || '').toUpperCase() === 'A';
}

function isQuestionStart(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return false;
  if (
    ANSWER_TAG_TEST.test(trimmed) ||
    EXPLANATION_TAG_TEST.test(trimmed) ||
    TOPIC_TAG_TEST.test(trimmed) ||
    KEYPOINTS_TAG_TEST.test(trimmed) ||
    isOptionLine(trimmed)
  ) {
    return false;
  }
  return (
    /^(?:Q\s*\d+[.．、:：)）\s]|第\s*\d+\s*題[.．、:：\s]?|[(（]\d+[)）]\s*|\d+[.．](?!\d)\s*|\d+[、)）]\s*|[\[【《]?\s*(?:題目|問題)\s*[\]】》]?\s*[:：]|[.．、]\s+\S)/i.test(
      trimmed
    )
  );
}

/**
 * Smart plain-text parser supporting pasted text & .txt/.md files.
 * Handles formats including:
 * - `. 題目...` or `1. 題目...` or `Q1:` or `第1題：`
 * - `(A)` / `（A）` / `A.` / `A、` / `A)` options (multi-line or inline)
 * - `【答案】：(C)`, `[答案]：C`, `答案：C`, `解答：...`
 * - `【解析】：...`, `[解析]：...`, `【詳解】：...`, `詳解：...`
 */
export function parseSmartText(
  rawText: string,
  defaultChapterId: number,
  forcedType: 'auto' | QuestionType = 'auto'
): ParseResult {
  const normalizedText = splitInlineTags(rawText).trim();
  if (!normalizedText) return { items: [], warnings: [] };

  const warnings: string[] = [];
  const items: ParsedQuestionDraft[] = [];

  let activeSectionType: 'auto' | QuestionType = forcedType;
  let activeSectionTopic = '';

  const lines = normalizedText.split('\n');
  const rawBlocks: {
    lines: string[];
    sectionHint: 'auto' | QuestionType;
    sectionTopic: string;
  }[] = [];
  let currentBlock: string[] = [];

  const isDashDelimiter = (line: string): boolean => /^-{3,}$|^_{3,}$/.test(line.trim());
  const isEqualsBanner = (line: string): boolean => /^={5,}$/.test(line.trim());

  const extractPartHeaderTopic = (line: string): string | null => {
    const trimmed = line.trim();
    // Matches `【第一部分：主題名稱（第 1–10 題）】` or `【第 1 部分：主題】`
    const m = trimmed.match(/^[\[【《]\s*第[一二三四五六七八九十百\d]+(?:部分|單元|節|篇)\s*[:：]\s*(.+?)\s*[\]】》]$/);
    if (!m) return null;
    // Strip trailing `（第 1–10 題）` or `(1-10題)`
    return m[1].replace(/[（(]\s*第?\s*\d+\s*[-–—~～]\s*\d+\s*題?\s*[)）]\s*$/, '').trim();
  };

  const isMetadataBannerBlock = (blockLines: string[]): boolean => {
    const joined = blockLines.join('\n');
    const hasAnswer = blockLines.some((l) => ANSWER_TAG_TEST.test(l.trim()));
    const hasOpt = blockLines.some((l) => isOptionLine(l.trim()));
    if (hasAnswer || hasOpt) return false;
    return /(?:模擬題庫|題庫編製完成|題庫統計|題型統計|總題數\s*[:：]|複選題題號|單選題題號|命題依據|資料來源|題數\s*[:：]|核心教材)/.test(
      joined
    );
  };

  const blockHasAnswerOrExp = (block: string[]): boolean =>
    block.some((l) => ANSWER_TAG_TEST.test(l.trim()) || EXPLANATION_TAG_TEST.test(l.trim()));

  const findNextNonEmptyLine = (startIdx: number): string => {
    for (let j = startIdx + 1; j < lines.length; j++) {
      const t = lines[j].trim();
      if (t) return t;
    }
    return '';
  };

  const flushBlock = () => {
    const cleaned = currentBlock.filter((l) => l.trim().length > 0);
    if (cleaned.length > 0 && !isMetadataBannerBlock(cleaned)) {
      rawBlocks.push({
        lines: cleaned,
        sectionHint: activeSectionType,
        sectionTopic: activeSectionTopic,
      });
    }
    currentBlock = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();

    if (/^[\[【《]?\s*(?:選擇題|單選題|複選題|多選題|MCQ)\s*[\]】》]?$/i.test(trimmed)) {
      flushBlock();
      if (forcedType === 'auto') activeSectionType = 'mcq';
      continue;
    }
    if (/^[\[【《]?\s*(?:問答題|申論題|簡答題|Q&A|QA)\s*[\]】》]?$/i.test(trimmed)) {
      flushBlock();
      if (forcedType === 'auto') activeSectionType = 'qa';
      continue;
    }

    const partTopic = extractPartHeaderTopic(trimmed);
    if (partTopic) {
      flushBlock();
      activeSectionTopic = partTopic;
      continue;
    }

    if (isEqualsBanner(trimmed) || isDashDelimiter(trimmed)) {
      flushBlock();
      continue;
    }
    if (!trimmed) {
      if (blockHasAnswerOrExp(currentBlock)) {
        flushBlock();
      }
      continue;
    }

    if (currentBlock.length > 0) {
      const alreadyDone = blockHasAnswerOrExp(currentBlock);
      const isTag =
        ANSWER_TAG_TEST.test(trimmed) ||
        EXPLANATION_TAG_TEST.test(trimmed) ||
        TOPIC_TAG_TEST.test(trimmed) ||
        KEYPOINTS_TAG_TEST.test(trimmed) ||
        CHAPTER_TAG_PREFIX.test(trimmed);

      if (isQuestionStart(trimmed)) {
        flushBlock();
      } else if (alreadyDone && !isTag && !isOptionLine(trimmed)) {
        // Look ahead: if next non-empty line is option (A), this line starts a new question!
        const nextLine = findNextNonEmptyLine(i);
        if (isFirstOptionA(nextLine)) {
          flushBlock();
        }
      }
    }

    currentBlock.push(trimmed);
  }
  flushBlock();

  rawBlocks.forEach((block, idx) => {
    const promptLines: string[] = [];
    const options: string[] = [];
    const answerLines: string[] = [];
    const explanationLines: string[] = [];
    let topic = block.sectionTopic;
    let keyPoints: string[] = [];
    let chapterId = defaultChapterId;

    let mode: 'prompt' | 'option' | 'answer' | 'explanation' = 'prompt';

    for (const rawLine of block.lines) {
      let line = rawLine.trim();
      if (!line) continue;

      // Chapter override inside block: `章節：3` or `【章節】：3`
      const chMatch = line.match(CHAPTER_TAG_PREFIX);
      if (chMatch) {
        const parsedCh = parseInt(chMatch[1], 10);
        if (parsedCh >= 1 && parsedCh <= 30) chapterId = parsedCh;
        continue;
      }

      // Topic / concept tag
      if (TOPIC_TAG_TEST.test(line)) {
        const topicMatch = line.match(TOPIC_TAG_PREFIX);
        if (topicMatch) {
          topic = topicMatch[1].trim();
          continue;
        }
      }

      // Key points for Q&A
      if (KEYPOINTS_TAG_TEST.test(line)) {
        const kpMatch = line.match(KEYPOINTS_TAG_PREFIX);
        if (kpMatch) {
          keyPoints = kpMatch[1]
            .split(/[,，、;；/]/)
            .map((s) => s.trim())
            .filter(Boolean);
          continue;
        }
      }

      // Answer marker (`【答案】：(C)`, `答案：B`, `[解答]：...`)
      if (ANSWER_TAG_TEST.test(line)) {
        const ansMatch = line.match(ANSWER_TAG_PREFIX);
        mode = 'answer';
        if (ansMatch && ansMatch[1].trim()) {
          answerLines.push(ansMatch[1].trim());
        }
        continue;
      }

      // Explanation marker (`【解析】：...`, `【詳解】：...`, `解析：...`)
      if (EXPLANATION_TAG_TEST.test(line)) {
        const expMatch = line.match(EXPLANATION_TAG_PREFIX);
        mode = 'explanation';
        if (expMatch && expMatch[1].trim()) {
          explanationLines.push(expMatch[1].trim());
        }
        continue;
      }

      // Check single option prefix first so vertical option lines like
      // `(B) ...（A、D、E、K）...` or `(D) 以上 (A) 與 (B) 皆正確` are never falsely split.
      const optMatch = line.match(SINGLE_OPTION_REGEX);
      const optLetter = optMatch ? (optMatch[1] || optMatch[2] || '').toUpperCase() : '';

      // Inline multiple options on a single line like `(A) xxx (B) yyy (C) zzz (D) www`
      const canTryInlineOptions =
        mode !== 'answer' &&
        mode !== 'explanation' &&
        options.length === 0 &&
        (!optMatch || optLetter === 'A');

      if (canTryInlineOptions) {
        const inlineAMatch = line.match(/(?:[(（]A[)）]|(?<![A-Za-z(（])A[.．、)）])/);
        const inlineBMatch = line.match(/(?:[(（]B[)）]|(?<![A-Za-z(（])B[.．、)）])/);
        if (
          inlineAMatch &&
          inlineBMatch &&
          inlineAMatch.index !== undefined &&
          inlineBMatch.index !== undefined &&
          inlineAMatch.index < inlineBMatch.index
        ) {
          const splitParts = line
            .split(/(?=(?:[(（][A-F][)）]|(?<![A-Za-z(（])[A-F][.．、)）]\s*))/)
            .map((p) => p.trim())
            .filter(Boolean);
          const matchedOpts = splitParts
            .map((part) => part.match(SINGLE_OPTION_REGEX))
            .filter((m): m is RegExpMatchArray => Boolean(m));
          const letters = matchedOpts.map((m) => (m[1] || m[2] || '').toUpperCase());
          const isSequentialFromA =
            matchedOpts.length >= 2 &&
            letters.every((letter, idx) => letter === String.fromCharCode(65 + idx));

          if (isSequentialFromA) {
            for (const part of splitParts) {
              const partOpt = part.match(SINGLE_OPTION_REGEX);
              if (partOpt) {
                options.push(partOpt[3].trim());
                mode = 'option';
              } else if (mode === 'prompt') {
                promptLines.push(promptLines.length === 0 ? cleanPromptText(part) : part);
              }
            }
            continue;
          }
        }
      }

      // Single option line: `(A) ...`, `（A）...`, `A. ...`, `A、...`, `A) ...`
      if (optMatch && mode !== 'answer' && mode !== 'explanation') {
        options.push(optMatch[3].trim());
        mode = 'option';
        continue;
      }

      // Clean leading numbering/dot on first prompt line
      if (mode === 'prompt' && promptLines.length === 0) {
        line = cleanPromptText(line);
      }

      if (mode === 'prompt') {
        promptLines.push(line);
      } else if (mode === 'option' && options.length > 0) {
        options[options.length - 1] += ` ${line}`;
      } else if (mode === 'answer') {
        answerLines.push(line);
      } else if (mode === 'explanation') {
        explanationLines.push(line);
      }
    }

    const prompt = cleanPromptText(promptLines.join('\n'));
    if (!prompt) {
      warnings.push(`第 ${idx + 1} 區塊缺少題目內容，已略過。`);
      return;
    }

    const detectedType: QuestionType =
      forcedType !== 'auto'
        ? forcedType
        : block.sectionHint !== 'auto'
          ? block.sectionHint
          : options.length >= 2
            ? 'mcq'
            : 'qa';

    let answer = answerLines.join('\n').trim();
    if (detectedType === 'mcq') {
      answer = answer ? normalizeMcqAnswer(answer) : 'A';
      if (options.length < 2) {
        warnings.push(`第 ${idx + 1} 題「${prompt.slice(0, 18)}…」為選擇題但選項不足 2 個，請確認格式。`);
      }
    } else if (!answer) {
      warnings.push(`第 ${idx + 1} 題「${prompt.slice(0, 18)}…」尚未偵測到解答欄位，請於匯入後補充。`);
      answer = '（待補充標準解答）';
    }

    items.push({
      chapterId,
      type: detectedType,
      prompt,
      options: detectedType === 'mcq' ? options.slice(0, 6) : undefined,
      answer,
      explanation: explanationLines.join('\n').trim() || '（無額外詳解）',
      topic: topic || undefined,
      keyPoints: keyPoints.length > 0 ? keyPoints : undefined,
    });
  });

  return { items, warnings };
}

/**
 * Automatically sanitizes & repairs any Question object (including previously imported ones)
 * so that embedded `【答案】`/`【解析】`/`答案：`/`解析：` or leading `. ` never leak into
 * the prompt or MCQ options, ensuring only clean options show before answering.
 */
export function sanitizeQuestion(q: Question): { question: Question; changed: boolean } {
  const hasLeakedTag = (str: string) =>
    /[\[【《]\s*(?:標準答案|參考答案|正確答案|答案|解答|詳解|解析|題解|說明)\s*[\]】》]|(?:^|[\s\n])(?:標準答案|參考答案|正確答案|答案|解答|詳解|解析|題解)\s*[:：]/i.test(
      str
    );

  const hasEmbeddedMcqInPrompt =
    q.type === 'qa' &&
    /(?:[(（]A[)）]|^A[.．、)）])/m.test(q.prompt) &&
    /(?:[(（]B[)）]|^B[.．、)）])/m.test(q.prompt);

  const optionHasLeak = (q.options || []).some((o) => hasLeakedTag(o));
  const promptHasLeak = hasLeakedTag(q.prompt) || hasEmbeddedMcqInPrompt;
  const cleanedPromptPreview = cleanPromptText(q.prompt);
  const promptHasDirtyLead = cleanedPromptPreview !== q.prompt;

  // Also strip duplicated option prefix like "(A) xxx" stored inside options[0]
  const optionHasDupPrefix = (q.options || []).some((o) => SINGLE_OPTION_REGEX.test(o.trim()));
  const normalizedAns = q.type === 'mcq' ? normalizeMcqAnswer(q.answer) : q.answer.trim();
  const answerNeedsNorm = q.type === 'mcq' && q.answer.trim() !== normalizedAns;

  if (
    !optionHasLeak &&
    !promptHasLeak &&
    !promptHasDirtyLead &&
    !optionHasDupPrefix &&
    !answerNeedsNorm
  ) {
    return { question: q, changed: false };
  }

  // Reconstruct raw text and re-parse cleanly if tags leaked into prompt or options
  if (optionHasLeak || promptHasLeak) {
    const pieces: string[] = [q.prompt];
    if (q.options && q.options.length > 0) {
      q.options.forEach((opt, i) => {
        const letter = String.fromCharCode(65 + i);
        const trimmedOpt = opt.trim();
        pieces.push(SINGLE_OPTION_REGEX.test(trimmedOpt) ? trimmedOpt : `(${letter}) ${trimmedOpt}`);
      });
    }
    const rawCombined = pieces.join('\n');
    const reparsed = parseSmartText(rawCombined, q.chapterId, 'auto');
    if (reparsed.items.length > 0) {
      const first = reparsed.items[0];
      const existingExpIsMeaningful =
        q.explanation && q.explanation !== '（無額外詳解）' && !hasLeakedTag(q.explanation);
      const nextExp =
        first.explanation && first.explanation !== '（無額外詳解）'
          ? first.explanation
          : existingExpIsMeaningful
            ? q.explanation
            : '（無額外詳解）';

      const nextAns =
        first.type === 'mcq'
          ? normalizeMcqAnswer(first.answer || q.answer)
          : first.answer && first.answer !== '（待補充標準解答）'
            ? first.answer
            : q.answer;

      const cleaned: Question = {
        ...q,
        type: first.type,
        prompt: cleanPromptText(first.prompt),
        options: first.type === 'mcq' ? first.options : undefined,
        answer: nextAns,
        explanation: nextExp,
        topic: first.topic || q.topic,
        keyPoints: first.keyPoints || q.keyPoints,
      };
      return { question: cleaned, changed: true };
    }
  }

  // Clean minor formatting issues (leading `. `, 【單選題】/【複選題】/（複選）, duplicate `(A)` inside options, `(C)` -> `C`, `(A)(B)` -> `AB`)
  const cleanedOptions = q.options?.map((o) => {
    const m = o.trim().match(SINGLE_OPTION_REGEX);
    return m ? m[3].trim() : o.trim();
  });

  const cleaned: Question = {
    ...q,
    prompt: cleanedPromptPreview,
    options: q.type === 'mcq' ? cleanedOptions : undefined,
    answer: normalizedAns,
  };

  return { question: cleaned, changed: true };
}
