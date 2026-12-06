import {
  Chapter,
  Question,
  QuestionAttemptRecord,
  StudySessionLog,
} from '../types/study';
import {
  CHAPTER_TITLES_VERSION,
  createInitialChapters,
  createSampleAttempts,
  createSampleQuestions,
} from '../data/seedChapters';
import {
  CHAPTER_3_BANK_VERSION,
  CHAPTER_3_QUESTIONS,
} from '../data/chapter3Questions';
import {
  CHAPTER_4_BANK_VERSION,
  CHAPTER_4_QUESTIONS,
} from '../data/chapter4Questions';
import {
  CHAPTER_5_BANK_VERSION,
  CHAPTER_5_QUESTIONS,
} from '../data/chapter5Questions';
import {
  CHAPTER_6_BANK_VERSION,
  CHAPTER_6_QUESTIONS,
} from '../data/chapter6Questions';
import { sanitizeQuestion } from './parser';

const DB_NAME = 'StudyMasteryBankDB_v1';
const DB_VERSION = 1;

const STORES = {
  CHAPTERS: 'chapters',
  QUESTIONS: 'questions',
  ATTEMPTS: 'attempts',
  SESSIONS: 'sessions',
  META: 'meta',
} as const;

export interface FullStudyState {
  chapters: Chapter[];
  questions: Question[];
  attempts: Record<string, QuestionAttemptRecord>;
  sessions: StudySessionLog[];
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORES.CHAPTERS)) {
        db.createObjectStore(STORES.CHAPTERS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.QUESTIONS)) {
        const qStore = db.createObjectStore(STORES.QUESTIONS, { keyPath: 'id' });
        qStore.createIndex('chapterId', 'chapterId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORES.ATTEMPTS)) {
        db.createObjectStore(STORES.ATTEMPTS, { keyPath: 'questionId' });
      }
      if (!db.objectStoreNames.contains(STORES.SESSIONS)) {
        db.createObjectStore(STORES.SESSIONS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.META)) {
        db.createObjectStore(STORES.META, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function getAllFromStore<T>(db: IDBDatabase, storeName: string): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result as T[]);
    req.onerror = () => reject(req.error);
  });
}

function waitForTx(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function putManyInStore<T>(
  db: IDBDatabase,
  storeName: string,
  items: T[]
): Promise<void> {
  const tx = db.transaction(storeName, 'readwrite');
  const store = tx.objectStore(storeName);
  for (const item of items) {
    store.put(item);
  }
  return waitForTx(tx);
}

function clearStore(db: IDBDatabase, storeName: string): Promise<void> {
  const tx = db.transaction(storeName, 'readwrite');
  tx.objectStore(storeName).clear();
  return waitForTx(tx);
}

function deleteQuestionIds(db: IDBDatabase, ids: Iterable<string>): Promise<void> {
  const tx = db.transaction([STORES.QUESTIONS, STORES.ATTEMPTS], 'readwrite');
  const qStore = tx.objectStore(STORES.QUESTIONS);
  const aStore = tx.objectStore(STORES.ATTEMPTS);
  for (const id of ids) {
    qStore.delete(id);
    aStore.delete(id);
  }
  return waitForTx(tx);
}

export async function loadInitialState(): Promise<FullStudyState> {
  const db = await openDB();
  let chapters = await getAllFromStore<Chapter>(db, STORES.CHAPTERS);
  let questions = await getAllFromStore<Question>(db, STORES.QUESTIONS);
  let attemptList = await getAllFromStore<QuestionAttemptRecord>(db, STORES.ATTEMPTS);
  const sessions = await getAllFromStore<StudySessionLog>(db, STORES.SESSIONS);
  const metaList = await getAllFromStore<{ key: string; value: boolean | number }>(
    db,
    STORES.META
  );
  const initialized = metaList.some((m) => m.key === 'seeded' && m.value === true);
  const titleVersionEntry = metaList.find((m) => m.key === 'chapterTitlesVersion');
  const currentTitleVersion =
    typeof titleVersionEntry?.value === 'number' ? titleVersionEntry.value : 1;
  const builtInChapterBanks: {
    chapterId: number;
    metaKey: string;
    version: number;
    questions: Question[];
  }[] = [
    {
      chapterId: 3,
      metaKey: 'ch3BankVersion',
      version: CHAPTER_3_BANK_VERSION,
      questions: CHAPTER_3_QUESTIONS,
    },
    {
      chapterId: 4,
      metaKey: 'ch4BankVersion',
      version: CHAPTER_4_BANK_VERSION,
      questions: CHAPTER_4_QUESTIONS,
    },
    {
      chapterId: 5,
      metaKey: 'ch5BankVersion',
      version: CHAPTER_5_BANK_VERSION,
      questions: CHAPTER_5_QUESTIONS,
    },
    {
      chapterId: 6,
      metaKey: 'ch6BankVersion',
      version: CHAPTER_6_BANK_VERSION,
      questions: CHAPTER_6_QUESTIONS,
    },
  ];

  if (!initialized && chapters.length === 0) {
    chapters = createInitialChapters();
    questions = createSampleQuestions();
    attemptList = createSampleAttempts();
    await putManyInStore(db, STORES.CHAPTERS, chapters);
    await putManyInStore(db, STORES.QUESTIONS, questions);
    await putManyInStore(db, STORES.ATTEMPTS, attemptList);
    await putManyInStore(db, STORES.META, [
      { key: 'seeded', value: true },
      { key: 'chapterTitlesVersion', value: CHAPTER_TITLES_VERSION },
      ...builtInChapterBanks.map((b) => ({ key: b.metaKey, value: b.version })),
    ]);
  } else {
    if (currentTitleVersion < CHAPTER_TITLES_VERSION) {
      chapters = createInitialChapters();
      await putManyInStore(db, STORES.CHAPTERS, chapters);
      await putManyInStore(db, STORES.META, [
        { key: 'chapterTitlesVersion', value: CHAPTER_TITLES_VERSION },
      ]);
    }

    for (const bank of builtInChapterBanks) {
      const versionEntry = metaList.find((m) => m.key === bank.metaKey);
      const currentVersion =
        typeof versionEntry?.value === 'number' ? versionEntry.value : 0;

      if (currentVersion < bank.version) {
        const oldIds = new Set(
          questions.filter((q) => q.chapterId === bank.chapterId).map((q) => q.id)
        );
        if (oldIds.size > 0) {
          await deleteQuestionIds(db, oldIds);
        }
        await putManyInStore(db, STORES.QUESTIONS, bank.questions);
        await putManyInStore(db, STORES.META, [
          { key: bank.metaKey, value: bank.version },
        ]);
        questions = [
          ...questions.filter((q) => q.chapterId !== bank.chapterId),
          ...bank.questions,
        ];
        attemptList = attemptList.filter((a) => !oldIds.has(a.questionId));
      }
    }
  }

  // Automatically sanitize all existing questions in IndexedDB so leaked 【答案】/【解析】 or leading dots are repaired everywhere
  const repairedQuestions: Question[] = [];
  questions = questions.map((q) => {
    const res = sanitizeQuestion(q);
    if (res.changed) repairedQuestions.push(res.question);
    return res.question;
  });
  if (repairedQuestions.length > 0) {
    await putManyInStore(db, STORES.QUESTIONS, repairedQuestions);
  }

  chapters.sort((a, b) => a.id - b.id);
  sessions.sort((a, b) => b.completedAt - a.completedAt);

  const attempts: Record<string, QuestionAttemptRecord> = {};
  for (const rec of attemptList) {
    attempts[rec.questionId] = rec;
  }

  return { chapters, questions, attempts, sessions };
}

export async function clearSampleDataOnly(): Promise<void> {
  const db = await openDB();
  const allQuestions = await getAllFromStore<Question>(db, STORES.QUESTIONS);
  const ids = allQuestions.filter((q) => q.isSample).map((q) => q.id);
  if (ids.length > 0) await deleteQuestionIds(db, ids);
}

export async function saveAttempt(record: QuestionAttemptRecord): Promise<void> {
  const db = await openDB();
  await putManyInStore(db, STORES.ATTEMPTS, [record]);
}

export async function saveSessionLog(session: StudySessionLog): Promise<void> {
  const db = await openDB();
  await putManyInStore(db, STORES.SESSIONS, [session]);
}

export async function resetAllProgress(): Promise<void> {
  const db = await openDB();
  await clearStore(db, STORES.ATTEMPTS);
  await clearStore(db, STORES.SESSIONS);
}
