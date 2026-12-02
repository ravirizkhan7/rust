import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Code2, Search, ShieldAlert, X } from 'lucide-react';
import { ERROR_GLOSSARY } from '../data';
import { useModalDialog } from '../utils/useModalDialog';

interface ErrorGlossaryDialogProps {
  open: boolean;
  initialFilter?: string;
  onClose: () => void;
  onJumpToLesson: (lessonId: string) => void;
  onTryInSandbox: (code: string) => void;
}

export function ErrorGlossaryDialog({
  open,
  initialFilter = '',
  onClose,
  onJumpToLesson,
  onTryInSandbox,
}: ErrorGlossaryDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [filter, setFilter] = useState(initialFilter);

  useEffect(() => {
    if (open) setFilter(initialFilter);
  }, [open, initialFilter]);

  const onOpened = useCallback(() => {
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  useModalDialog(dialogRef, open, onClose, onOpened);

  const q = filter.trim().toLowerCase();
  const filtered = ERROR_GLOSSARY.filter((e) =>
    !q ? true : `${e.code} ${e.title} ${e.humanMeaning} ${e.analogy}`.toLowerCase().includes(q),
  );

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="glossary-dialog-title"
      style={{ ['--dialog-max-w' as string]: '860px' }}
    >
      <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-xl overflow-hidden flex flex-col max-h-[84dvh]">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
            <h2 id="glossary-dialog-title" className="m-0 text-sm font-semibold tracking-tight">
              Kamus 8 Error Compiler Rust Populer
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end">
            <div className="relative flex-1 sm:w-[240px]">
              <label htmlFor="modal-glossary-search" className="sr-only">
                Cari kode error Rust
              </label>
              <Search
                className="w-3.5 h-3.5 text-[var(--fg-muted)] absolute left-2.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="modal-glossary-search"
                type="search"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Cari E0382, borrow, lifetime..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--fg-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              />
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup Kamus Error"
              className="btn-press p-1.5 rounded-md text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="px-4 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFilter('')}
            className={`btn-press px-2 py-0.5 rounded text-[11px] font-mono border ${
              filter === ''
                ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-[var(--accent)]'
                : 'bg-[var(--bg-surface)] text-[var(--fg-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            Semua ({ERROR_GLOSSARY.length})
          </button>
          {ERROR_GLOSSARY.map((e) => (
            <button
              key={e.code}
              type="button"
              onClick={() => setFilter(e.code)}
              className={`btn-press px-2 py-0.5 rounded text-[11px] font-mono border ${
                filter.toUpperCase() === e.code
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-[var(--accent)]'
                  : 'bg-[var(--bg-surface)] text-[var(--fg-secondary)] border-[var(--border-subtle)] hover:text-[var(--fg-primary)]'
              }`}
            >
              {e.code}
            </button>
          ))}
        </div>

        {/* Scrollable Error Cards */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filtered.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="m-0 text-sm text-[var(--fg-secondary)]">
                Tidak ada kode error yang cocok dengan "{filter}".
              </p>
              <button
                type="button"
                onClick={() => setFilter('')}
                className="btn-press px-3 py-1.5 rounded-md border border-[var(--border-subtle)] text-xs font-medium hover:bg-[var(--bg-subtle)]"
              >
                Tampilkan semua 8 error
              </button>
            </div>
          ) : (
            filtered.map((entry) => (
              <div
                key={entry.code}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded border border-[var(--err-border)] bg-[var(--err-soft)] text-[var(--err)]">
                      {entry.code}
                    </span>
                    <span className="text-sm font-semibold">{entry.title}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onTryInSandbox(`// Coba jalankan untuk melihat ${entry.code}, lalu perbaiki!\n${entry.badCode}`);
                      }}
                      className="btn-press inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--fg-primary)] hover:bg-[var(--bg-subtle)]"
                    >
                      <Code2 className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Coba di Editor</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onJumpToLesson(entry.relatedLessonId);
                      }}
                      className="btn-press inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                    >
                      <span>Buka Bab</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="m-0 text-xs leading-relaxed text-[var(--fg-primary)]">
                  <strong>Bahasa manusia:</strong> {entry.humanMeaning}
                </p>
                <p className="m-0 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  <strong>Analogi:</strong> {entry.analogy}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                  <div className="rounded-lg border border-[var(--err-border)] bg-[var(--bg-code)] p-2.5">
                    <div className="text-[11px] font-semibold text-[var(--err)] mb-1">Penyebab Error</div>
                    <pre className="m-0 text-xs overflow-x-auto leading-relaxed">
                      <code>{entry.badCode}</code>
                    </pre>
                  </div>
                  <div className="rounded-lg border border-[var(--ok-border)] bg-[var(--bg-code)] p-2.5">
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-[var(--ok)] mb-1">
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      <span>Cara Perbaiki</span>
                    </div>
                    <pre className="m-0 text-xs overflow-x-auto leading-relaxed">
                      <code>{entry.fixCode}</code>
                    </pre>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </dialog>
  );
}
