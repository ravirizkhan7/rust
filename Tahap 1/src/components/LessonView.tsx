import {
  AlertOctagon,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Lightbulb,
} from 'lucide-react';
import { ALL_LESSONS, MODULE_MAP } from '../data';
import type { Lesson } from '../data/types';
import { CodeBlock } from './CodeBlock';
import { InlineText } from './InlineText';
import { InteractiveLab } from './InteractiveLabs';
import { QuizCard } from './QuizCard';

interface LessonViewProps {
  lesson: Lesson;
  isCompleted: boolean;
  savedQuizAnswers: Record<string, number>;
  onToggleComplete: () => void;
  onSelectQuizAnswer: (questionId: string, optionIndex: number, isCorrect: boolean) => void;
  onNavigate: (lessonId: string) => void;
  onExpandToSandbox: (code: string) => void;
  onOpenErrorGlossary: (errorCode?: string) => void;
}

export function LessonView({
  lesson,
  isCompleted,
  savedQuizAnswers,
  onToggleComplete,
  onSelectQuizAnswer,
  onNavigate,
  onExpandToSandbox,
  onOpenErrorGlossary,
}: LessonViewProps) {
  const mod = MODULE_MAP.get(lesson.moduleId);
  const currentIdx = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIdx > 0 ? ALL_LESSONS[currentIdx - 1] : null;
  const nextLesson = currentIdx < ALL_LESSONS.length - 1 ? ALL_LESSONS[currentIdx + 1] : null;

  const tocItems = [
    { id: 'sec-analogi', label: 'Analogi Cepat' },
    ...lesson.sections.map((s, idx) => ({ id: `sec-part-${idx}`, label: s.heading })),
    ...(lesson.labId ? [{ id: 'sec-lab', label: 'Simulator Interaktif' }] : []),
    { id: 'sec-jebakan', label: 'Jebakan Pemula' },
    { id: 'sec-kuis', label: 'Kuis Cek Paham' },
    { id: 'sec-ringkasan', label: 'Ringkasan Inti' },
  ];

  return (
    <div className="flex-1 min-w-0 flex justify-center">
      <article className="w-full max-w-[880px] px-5 sm:px-8 py-8 pb-24">
        {/* Header Metadata */}
        <header className="pb-6 border-b border-[var(--border-subtle)] space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {mod && (
              <span className="px-2 py-0.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium">
                {mod.level}
              </span>
            )}
            <span className="text-[var(--fg-muted)]">{mod?.title}</span>
            <span className="text-[var(--fg-muted)]">·</span>
            <span className="inline-flex items-center gap-1 text-[var(--fg-muted)] font-mono tabular-nums">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {lesson.readMinutes} menit
            </span>
          </div>

          <h1 className="m-0 text-2xl sm:text-3xl font-semibold tracking-tight leading-tight text-[var(--fg-primary)]">
            <span className="font-mono text-[var(--fg-muted)] mr-2 tabular-nums">
              {String(lesson.order).padStart(2, '0')}.
            </span>
            {lesson.title}
          </h1>

          <p className="m-0 text-sm sm:text-base text-[var(--fg-secondary)] leading-relaxed">
            {lesson.subtitle}
          </p>
        </header>

        {/* Everyday Indonesian Analogy Card */}
        <section
          id="sec-analogi"
          aria-labelledby="analogy-title"
          className="my-6 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-5 space-y-4"
        >
          <div className="flex items-start gap-2.5">
            <Lightbulb className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <h2 id="analogy-title" className="m-0 text-base font-semibold tracking-tight text-[var(--fg-primary)]">
                {lesson.analogy.title}
              </h2>
              <p className="m-0 text-sm leading-relaxed text-[var(--fg-primary)] whitespace-pre-line">
                <InlineText text={lesson.analogy.story} />
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-left">
                  <th className="py-2 px-3 font-semibold text-[var(--fg-primary)]">Istilah Rust</th>
                  <th className="py-2 px-3 font-semibold text-[var(--fg-primary)]">Analogi Sehari-hari</th>
                </tr>
              </thead>
              <tbody>
                {lesson.analogy.mapping.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b last:border-b-0 border-[var(--border-subtle)]"
                  >
                    <td className="py-2 px-3 font-mono font-medium text-[var(--accent)] align-top whitespace-nowrap">
                      {row.rust}
                    </td>
                    <td className="py-2 px-3 text-[var(--fg-secondary)] leading-relaxed">
                      {row.analogy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Main Sections */}
        {lesson.sections.map((section, idx) => (
          <section key={idx} id={`sec-part-${idx}`} className="my-7 space-y-3">
            <h2 className="m-0 text-lg font-semibold tracking-tight text-[var(--fg-primary)]">
              {section.heading}
            </h2>
            <p className="m-0 text-sm sm:text-[15px] leading-relaxed text-[var(--fg-secondary)]">
              <InlineText text={section.body} />
            </p>

            {section.bullets && (
              <ul className="my-3 pl-5 space-y-1.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                {section.bullets.map((b, i) => (
                  <li key={i}>
                    <InlineText text={b} />
                  </li>
                ))}
              </ul>
            )}

            {section.table && (
              <div className="my-4 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <table className="w-full border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-left">
                      {section.table.headers.map((h, i) => (
                        <th key={i} className="py-2.5 px-3.5 font-semibold text-[var(--fg-primary)]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="border-b last:border-b-0 border-[var(--border-subtle)]"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-2.5 px-3.5 leading-relaxed align-top ${
                              cIdx === 0
                                ? 'font-mono font-medium text-[var(--fg-primary)]'
                                : 'text-[var(--fg-secondary)]'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.callout && (
              <div className="my-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 space-y-1">
                <div className="text-xs font-semibold text-[var(--fg-primary)]">{section.callout.title}</div>
                <p className="m-0 text-xs sm:text-sm leading-relaxed text-[var(--fg-secondary)]">
                  <InlineText text={section.callout.text} />
                </p>
              </div>
            )}

            {section.code && (
              <CodeBlock
                title={section.code.title}
                code={section.code.code}
                language={section.code.language ?? 'rust'}
                runnable={section.code.runnable}
                explanation={section.code.explanation}
                onExpandToSandbox={onExpandToSandbox}
                onOpenErrorGlossary={onOpenErrorGlossary}
              />
            )}
          </section>
        ))}

        {/* Embedded Interactive Lab */}
        {lesson.labId && (
          <div id="sec-lab">
            <InteractiveLab
              labId={lesson.labId}
              onJumpToLesson={onNavigate}
              onExpandToSandbox={onExpandToSandbox}
              onOpenErrorGlossary={onOpenErrorGlossary}
            />
          </div>
        )}

        {/* Beginner Pitfall: Wrong vs Right */}
        <section
          id="sec-jebakan"
          aria-labelledby="pitfall-heading"
          className="my-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
            <AlertOctagon className="w-4 h-4 text-[var(--err)]" aria-hidden="true" />
            <h2 id="pitfall-heading" className="m-0 text-sm font-semibold tracking-tight">
              {lesson.pitfall.title}
            </h2>
          </div>

          <div className="p-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-lg border border-[var(--err-border)] bg-[var(--bg-code)] overflow-hidden">
                <div className="px-3 py-1.5 border-b border-[var(--err-border)] bg-[var(--err-soft)] text-xs font-semibold text-[var(--err)]">
                  Sering Bikin Error
                </div>
                <pre className="m-0 p-3 text-xs overflow-x-auto leading-relaxed">
                  <code>{lesson.pitfall.wrongCode}</code>
                </pre>
              </div>

              <div className="rounded-lg border border-[var(--ok-border)] bg-[var(--bg-code)] overflow-hidden">
                <div className="px-3 py-1.5 border-b border-[var(--ok-border)] bg-[var(--ok-soft)] text-xs font-semibold text-[var(--ok)]">
                  Cara Benar di Rust
                </div>
                <pre className="m-0 p-3 text-xs overflow-x-auto leading-relaxed">
                  <code>{lesson.pitfall.rightCode}</code>
                </pre>
              </div>
            </div>

            <p className="m-0 text-xs sm:text-sm leading-relaxed text-[var(--fg-secondary)]">
              <strong className="text-[var(--fg-primary)]">Kenapa?</strong>{' '}
              <InlineText text={lesson.pitfall.why} />
            </p>
          </div>
        </section>

        {/* Comprehension Quiz */}
        <QuizCard
          questions={lesson.quiz}
          savedAnswers={savedQuizAnswers}
          onSelectAnswer={onSelectQuizAnswer}
        />

        {/* Key Takeaways */}
        <section
          id="sec-ringkasan"
          className="my-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-2.5"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
            <BookmarkCheck className="w-4 h-4 text-[var(--ok)]" aria-hidden="true" />
            <span>Poin Inti yang Wajib Nempel</span>
          </div>
          <ul className="m-0 pl-5 space-y-1.5 text-sm leading-relaxed text-[var(--fg-primary)]">
            {lesson.takeaways.map((point, idx) => (
              <li key={idx}>
                <InlineText text={point} />
              </li>
            ))}
          </ul>
        </section>

        {/* Footer Navigation & Mark Done */}
        <footer className="mt-10 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div>
            {prevLesson && (
              <button
                type="button"
                onClick={() => onNavigate(prevLesson.id)}
                className="btn-press w-full sm:w-auto inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-[180px]">{prevLesson.title}</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleComplete}
            aria-pressed={isCompleted}
            className={`btn-press inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              isCompleted
                ? 'border-[var(--ok-border)] bg-[var(--ok-soft)] text-[var(--ok)]'
                : 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)] hover:opacity-90'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{isCompleted ? 'Bab Selesai (Klik untuk Batal)' : 'Tandai Bab Selesai'}</span>
          </button>

          <div>
            {nextLesson && (
              <button
                type="button"
                onClick={() => onNavigate(nextLesson.id)}
                className="btn-press w-full sm:w-auto inline-flex items-center justify-end gap-2 px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--fg-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span className="truncate max-w-[180px]">{nextLesson.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </footer>
      </article>

      {/* Right On-Page TOC (Desktop XL) */}
      <aside className="hidden xl:block w-[220px] shrink-0 px-4 py-8 sticky top-14 h-[calc(100dvh-3.5rem)] overflow-y-auto">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)] mb-2.5">
          Di Halaman Ini
        </div>
        <ul className="m-0 p-0 list-none space-y-1.5 border-l border-[var(--border-subtle)] pl-3">
          {tocItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="block text-xs text-[var(--fg-muted)] hover:text-[var(--fg-primary)] leading-snug py-0.5 transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
