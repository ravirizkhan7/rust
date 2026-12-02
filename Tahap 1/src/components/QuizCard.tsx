import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import type { QuizQuestion } from '../data/types';
import { InlineText } from './InlineText';

interface QuizCardProps {
  questions: QuizQuestion[];
  savedAnswers: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIndex: number, isCorrect: boolean) => void;
}

export function QuizCard({ questions, savedAnswers, onSelectAnswer }: QuizCardProps) {
  return (
    <section
      id="sec-kuis"
      aria-labelledby="quiz-heading"
      className="my-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <HelpCircle className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
        <h2 id="quiz-heading" className="text-sm font-semibold tracking-tight m-0">
          Kuis Cek Paham
        </h2>
      </div>

      <div className="p-4 space-y-5">
        {questions.map((q, qIdx) => {
          const picked = savedAnswers[q.id];
          const answered = typeof picked === 'number';
          const isCorrect = answered && picked === q.answerIndex;

          return (
            <div key={q.id} className="space-y-3">
              <p className="m-0 text-sm font-medium leading-relaxed text-[var(--fg-primary)]">
                {questions.length > 1 ? `${qIdx + 1}. ` : ''}
                <InlineText text={q.prompt} />
              </p>

              <div className="space-y-2" role="group" aria-label={`Pilihan soal ${qIdx + 1}`}>
                {q.options.map((opt, idx) => {
                  const selected = picked === idx;
                  const showRight = answered && idx === q.answerIndex;
                  const showWrong = selected && idx !== q.answerIndex;

                  let style =
                    'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--fg-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]';
                  if (showRight) {
                    style = 'border-[var(--ok-border)] bg-[var(--ok-soft)] text-[var(--fg-primary)]';
                  } else if (showWrong) {
                    style = 'border-[var(--err-border)] bg-[var(--err-soft)] text-[var(--fg-primary)]';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onSelectAnswer(q.id, idx, idx === q.answerIndex)}
                      aria-pressed={selected}
                      className={`btn-press w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${style}`}
                    >
                      <span className="font-mono text-xs text-[var(--fg-muted)] mt-0.5 shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="flex-1">{opt}</span>
                      {showRight && (
                        <CheckCircle2 className="w-4 h-4 text-[var(--ok)] shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      {showWrong && (
                        <XCircle className="w-4 h-4 text-[var(--err)] shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  role="status"
                  className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                    isCorrect
                      ? 'border-[var(--ok-border)] bg-[var(--ok-soft)] text-[var(--fg-primary)]'
                      : 'border-[var(--err-border)] bg-[var(--err-soft)] text-[var(--fg-primary)]'
                  }`}
                >
                  <strong>{isCorrect ? 'Benar! ' : 'Belum pas. '}</strong>
                  <InlineText text={q.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
