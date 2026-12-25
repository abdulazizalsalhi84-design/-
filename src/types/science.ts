export type QuestionType = 'mcq' | 'truefalse' | 'fill' | 'matching';

export type DiagramId =
  | 'flower'
  | 'skeleton'
  | 'arm-muscles'
  | 'particles'
  | 'diffusion'
  | 'syringe'
  | 'convection'
  | 'radiation'
  | 'sneezing'
  | 'plant-cell'
  | 'soil'
  | 'earth-layers'
  | 'earth-orbit'
  | 'planet-graphs';

export interface McqItem {
  id: string;
  unitId: string;
  lessonId: string;
  lessonCode: string;
  lessonTitle: string;
  type: 'mcq';
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  diagram?: DiagramId;
}

export interface TrueFalseItem {
  id: string;
  unitId: string;
  lessonId: string;
  lessonCode: string;
  lessonTitle: string;
  type: 'truefalse';
  prompt: string;
  answer: boolean;
  explanation: string;
  diagram?: DiagramId;
}

export interface FillBlankItem {
  id: string;
  unitId: string;
  lessonId: string;
  lessonCode: string;
  lessonTitle: string;
  type: 'fill';
  prompt: string;
  blanks: string[];
  choices: string[];
  explanation: string;
  diagram?: DiagramId;
}

export interface MatchingItem {
  id: string;
  unitId: string;
  lessonId: string;
  lessonCode: string;
  lessonTitle: string;
  type: 'matching';
  prompt: string;
  pairs: { left: string; right: string }[];
  explanation: string;
  diagram?: DiagramId;
}

export type PlayableQuestion = McqItem | TrueFalseItem | FillBlankItem | MatchingItem;

export interface OpenStudyQuestion {
  id: string;
  lessonCode: string;
  lessonTitle: string;
  unitId: string;
  prompt: string;
  modelAnswer: string;
  diagram?: DiagramId;
}

export interface SummaryPageEntry {
  questionNum: string;
  kind: 'mcq' | 'truefalse' | 'fill' | 'matching' | 'open';
  prompt: string;
  options?: string[];
  answer: string;
}

export interface LessonData {
  id: string;
  code: string;
  title: string;
  pdfPage: number;
  diagram?: DiagramId;
  playable: PlayableQuestion[];
  open?: OpenStudyQuestion;
  summaryItems: SummaryPageEntry[];
}

export interface UnitData {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  color: string;
  softBg: string;
  borderColor: string;
  lessons: LessonData[];
}

export type AppView = 'home' | 'quiz' | 'summary' | 'review';

export type QuizMode = 'exam' | 'unit' | 'lesson' | 'speed' | 'mistakes';

export interface StoredProgress {
  bestScorePercent: number;
  bestSpeedScore: number;
  totalQuizzesTaken: number;
  totalCorrect: number;
  totalAnswered: number;
  bestStreak: number;
  mistakeIds: string[];
  masteredOpenIds: string[];
  unitScores: Record<string, { correct: number; total: number; bestPercent: number }>;
  studentName: string;
}

export const STUDENT_NAME = 'عبدالعزيز الصالحي';
export const STUDENT_PHOTO_URL = '/src/assets/images/abdulaziz_cutout_portrait_1798226359313.jpg';
export const ORIGINAL_PDF_URL = '/assets/aistudio/_______-____-____-______-__-__-____1abcc77a.pdf';
