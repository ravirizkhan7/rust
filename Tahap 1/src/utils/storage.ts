import type { ProgressState } from '../data/types';

export const PROGRESS_STORAGE_KEY = 'rust_tahap1_state_v1';
export const COLOR_SCHEME_KEY = 'color-scheme';

export function createDefaultProgress(firstLessonId: string): ProgressState {
  return {
    schemaVersion: 1,
    lastLessonId: firstLessonId,
    completed: {},
    quizResults: {},
    updatedAt: new Date().toISOString(),
  };
}

export function parseProgressPayload(raw: unknown, validLessonIds: Set<string>, fallbackId: string): ProgressState | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Record<string, unknown>;
  if (data.schemaVersion !== 1) return null;

  const completed: Record<string, boolean> = {};
  if (data.completed && typeof data.completed === 'object') {
    for (const [id, val] of Object.entries(data.completed as Record<string, unknown>)) {
      if (validLessonIds.has(id) && val === true) {
        completed[id] = true;
      }
    }
  }

  const quizResults: Record<string, Record<string, number>> = {};
  if (data.quizResults && typeof data.quizResults === 'object') {
    for (const [lessonId, answers] of Object.entries(data.quizResults as Record<string, unknown>)) {
      if (!validLessonIds.has(lessonId) || !answers || typeof answers !== 'object') continue;
      const cleanAnswers: Record<string, number> = {};
      for (const [qId, idx] of Object.entries(answers as Record<string, unknown>)) {
        if (typeof idx === 'number' && Number.isInteger(idx) && idx >= 0) {
          cleanAnswers[qId] = idx;
        }
      }
      quizResults[lessonId] = cleanAnswers;
    }
  }

  const lastLessonId =
    typeof data.lastLessonId === 'string' && validLessonIds.has(data.lastLessonId)
      ? data.lastLessonId
      : fallbackId;

  return {
    schemaVersion: 1,
    lastLessonId,
    completed,
    quizResults,
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString(),
  };
}

export function loadProgress(validLessonIds: Set<string>, fallbackId: string): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createDefaultProgress(fallbackId);
    const parsed = parseProgressPayload(JSON.parse(raw), validLessonIds, fallbackId);
    return parsed ?? createDefaultProgress(fallbackId);
  } catch {
    return createDefaultProgress(fallbackId);
  }
}

export function saveProgress(state: ProgressState): boolean {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

/**
 * Two-state dark mode toggle following MWG dark-mode-toggle:
 * switches to opposite of currently rendered scheme, and removes the override
 * when returning to the current OS preference so future OS changes still apply.
 */
export function applyColorSchemeMeta(scheme: 'light' | 'dark' | null): void {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = scheme ?? 'light dark';
  }
}

export function toggleColorScheme(): 'light' | 'dark' | null {
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const systemScheme = systemDark ? 'dark' : 'light';
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(COLOR_SCHEME_KEY);
  } catch {
    stored = null;
  }

  const rendered = stored === 'light' || stored === 'dark' ? stored : systemScheme;
  const target = rendered === 'dark' ? 'light' : 'dark';
  const nextStored = target === systemScheme ? null : target;

  applyColorSchemeMeta(nextStored);
  try {
    if (nextStored === null) {
      localStorage.removeItem(COLOR_SCHEME_KEY);
    } else {
      localStorage.setItem(COLOR_SCHEME_KEY, nextStored);
    }
  } catch {
    // Ignore storage block; meta override still applies for current session.
  }
  return nextStored;
}
