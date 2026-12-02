export type ModuleLevel = 'Nol' | 'Dasar' | 'Inti Rust' | 'Menengah' | 'Junior Ready';

export type LabId =
  | 'ownership'
  | 'borrow-checker'
  | 'option-result'
  | 'framework-selector'
  | 'error-glossary';

export interface AnalogyMapping {
  rust: string;
  analogy: string;
}

export interface Analogy {
  title: string;
  story: string;
  mapping: AnalogyMapping[];
}

export interface CodeExample {
  title: string;
  code: string;
  explanation: string;
  runnable?: boolean;
  language?: 'rust' | 'toml' | 'bash';
}

export interface SectionTable {
  headers: string[];
  rows: string[][];
}

export interface LessonSection {
  heading: string;
  body: string;
  bullets?: string[];
  table?: SectionTable;
  callout?: {
    title: string;
    text: string;
  };
  code?: CodeExample;
}

export interface Pitfall {
  title: string;
  wrongCode: string;
  rightCode: string;
  why: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  subtitle: string;
  readMinutes: number;
  tags: string[];
  analogy: Analogy;
  sections: LessonSection[];
  pitfall: Pitfall;
  labId?: LabId;
  quiz: QuizQuestion[];
  takeaways: string[];
}

export interface CurriculumModule {
  id: string;
  order: number;
  title: string;
  level: ModuleLevel;
  summary: string;
  lessons: Lesson[];
}

export interface ErrorEntry {
  code: string;
  title: string;
  humanMeaning: string;
  analogy: string;
  badCode: string;
  fixCode: string;
  relatedLessonId: string;
}

export interface ProgressState {
  schemaVersion: 1;
  lastLessonId: string;
  completed: Record<string, boolean>;
  quizResults: Record<string, Record<string, number>>;
  updatedAt: string;
}
