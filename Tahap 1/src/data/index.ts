import { MODULES_PART_1 } from './modulesPart1';
import { ERROR_GLOSSARY, MODULES_PART_2 } from './modulesPart2';
import type { CurriculumModule, ErrorEntry, Lesson } from './types';

export const CURRICULUM: CurriculumModule[] = [...MODULES_PART_1, ...MODULES_PART_2];

export const ALL_LESSONS: Lesson[] = CURRICULUM.flatMap((mod) => mod.lessons);

export const LESSON_MAP: Map<string, Lesson> = new Map(ALL_LESSONS.map((lesson) => [lesson.id, lesson]));

export const MODULE_MAP: Map<string, CurriculumModule> = new Map(CURRICULUM.map((mod) => [mod.id, mod]));

export { ERROR_GLOSSARY };

export interface SearchHit {
  type: 'lesson' | 'error';
  id: string;
  lessonId: string;
  title: string;
  subtitle: string;
  badge: string;
}

export function searchCurriculum(rawQuery: string): SearchHit[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return [
      ...ALL_LESSONS.slice(0, 5).map((lesson) => ({
        type: 'lesson' as const,
        id: lesson.id,
        lessonId: lesson.id,
        title: lesson.title,
        subtitle: lesson.analogy.title,
        badge: `Bab ${lesson.order}`,
      })),
      ...ERROR_GLOSSARY.slice(0, 3).map((err: ErrorEntry) => ({
        type: 'error' as const,
        id: `err-${err.code}`,
        lessonId: 'm7-kamus-error',
        title: `${err.code} — ${err.title}`,
        subtitle: err.humanMeaning,
        badge: 'Error Compiler',
      })),
    ];
  }

  const hits: Array<{ score: number; hit: SearchHit }> = [];

  for (const err of ERROR_GLOSSARY) {
    const hay = `${err.code} ${err.title} ${err.humanMeaning} ${err.analogy}`.toLowerCase();
    if (hay.includes(query)) {
      const score = err.code.toLowerCase().includes(query) ? 200 : 60;
      hits.push({
        score,
        hit: {
          type: 'error',
          id: `err-${err.code}`,
          lessonId: 'm7-kamus-error',
          title: `${err.code} — ${err.title}`,
          subtitle: err.humanMeaning,
          badge: 'Error Compiler',
        },
      });
    }
  }

  for (const lesson of ALL_LESSONS) {
    const titleLow = lesson.title.toLowerCase();
    const tagsLow = lesson.tags.join(' ').toLowerCase();
    const bodyLow = [
      lesson.subtitle,
      lesson.analogy.title,
      lesson.analogy.story,
      ...lesson.sections.map((s) => `${s.heading} ${s.body}`),
    ]
      .join(' ')
      .toLowerCase();

    let score = 0;
    if (titleLow.includes(query)) score += 90;
    if (tagsLow.includes(query)) score += 75;
    if (bodyLow.includes(query)) score += 35;

    if (score > 0) {
      hits.push({
        score,
        hit: {
          type: 'lesson',
          id: lesson.id,
          lessonId: lesson.id,
          title: lesson.title,
          subtitle: lesson.subtitle,
          badge: `Bab ${lesson.order}`,
        },
      });
    }
  }

  return hits
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((item) => item.hit);
}
