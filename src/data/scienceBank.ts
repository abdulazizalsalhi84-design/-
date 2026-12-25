import { UNITS_1_TO_3 } from './units1to3';
import { UNITS_4_TO_6 } from './units4to6';
import type {
  LessonData,
  OpenStudyQuestion,
  PlayableQuestion,
  StoredProgress,
  UnitData,
} from '../types/science';

export const ALL_UNITS: UnitData[] = [...UNITS_1_TO_3, ...UNITS_4_TO_6];

export const ALL_LESSONS: Array<LessonData & { unit: UnitData }> = ALL_UNITS.flatMap((unit) =>
  unit.lessons.map((lesson) => ({ ...lesson, unit }))
);

export const ALL_PLAYABLE_QUESTIONS: PlayableQuestion[] = ALL_UNITS.flatMap((unit) =>
  unit.lessons.flatMap((lesson) => lesson.playable)
);

export const ALL_OPEN_QUESTIONS: OpenStudyQuestion[] = ALL_UNITS.flatMap((unit) =>
  unit.lessons.flatMap((lesson) => (lesson.open ? [lesson.open] : []))
);

export function getUnitById(unitId: string): UnitData {
  return ALL_UNITS.find((u) => u.id === unitId) ?? ALL_UNITS[0];
}

export function getQuestionById(id: string): PlayableQuestion | undefined {
  return ALL_PLAYABLE_QUESTIONS.find((q) => q.id === id);
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const PROGRESS_STORAGE_KEY = 'oman_g7_science_quiz_v1';

export const DEFAULT_PROGRESS: StoredProgress = {
  bestScorePercent: 0,
  bestSpeedScore: 0,
  totalQuizzesTaken: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  bestStreak: 0,
  mistakeIds: [],
  masteredOpenIds: [],
  unitScores: {},
  studentName: 'عبدالعزيز الصالحي',
};

export function loadProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      mistakeIds: Array.isArray(parsed.mistakeIds) ? parsed.mistakeIds : [],
      masteredOpenIds: Array.isArray(parsed.masteredOpenIds) ? parsed.masteredOpenIds : [],
      unitScores: parsed.unitScores && typeof parsed.unitScores === 'object' ? parsed.unitScores : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StoredProgress): void {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota errors
  }
}
