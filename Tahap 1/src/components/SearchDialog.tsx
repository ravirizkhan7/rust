import { useCallback, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Search, ShieldAlert, X } from 'lucide-react';
import { searchCurriculum, type SearchHit } from '../data';
import { useModalDialog } from '../utils/useModalDialog';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  onSelectLesson: (lessonId: string) => void;
}

const SUGGESTIONS = ['ownership', 'borrowing', 'axum', 'tauri', 'E0382', 'async'];

export function SearchDialog({ open, onClose, onSelectLesson }: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const hits: SearchHit[] = searchCurriculum(query);

  const onOpened = useCallback(() => {
    setActiveIndex(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  useModalDialog(dialogRef, open, onClose, onOpened);

  function choose(hit: SearchHit) {
    setQuery('');
    onSelectLesson(hit.lessonId);
    onClose();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (hits.length ? (i + 1) % hits.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (hits.length ? (i - 1 + hits.length) % hits.length : 0));
    } else if (e.key === 'Enter' && hits[activeIndex]) {
      e.preventDefault();
      choose(hits[activeIndex]);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="search-dialog-title"
    >
      <div
        onKeyDown={handleKeyDown}
        className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-xl overflow-hidden"
      >
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--border-subtle)]">
          <Search className="w-4 h-4 text-[var(--fg-muted)] shrink-0" aria-hidden="true" />
          <label id="search-dialog-title" htmlFor="docs-search-input" className="sr-only">
            Cari materi, analogi, framework, atau kode error Rust
          </label>
          <input
            ref={inputRef}
            id="docs-search-input"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Cari materi, framework (axum, tauri), atau error (E0382)..."
            className="w-full bg-transparent text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian"
            className="btn-press p-1.5 rounded-md text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[min(60dvh,420px)] overflow-y-auto p-2">
          {hits.length === 0 ? (
            <div className="py-8 px-4 text-center space-y-3">
              <p className="m-0 text-sm text-[var(--fg-secondary)]">
                Tidak ditemukan materi untuk "{query}".
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="btn-press px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-xs font-mono text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <ul className="m-0 p-0 list-none space-y-1">
              {hits.map((hit, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={hit.id}>
                    <button
                      type="button"
                      onClick={() => choose(hit)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`btn-press w-full text-left px-3 py-2.5 rounded-lg flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                        isActive ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      {hit.type === 'error' ? (
                        <ShieldAlert className="w-4 h-4 text-[var(--err)] shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <BookOpen className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-[var(--fg-primary)] truncate">
                            {hit.title}
                          </span>
                          <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--fg-muted)] shrink-0">
                            {hit.badge}
                          </span>
                        </div>
                        <p className="m-0 mt-0.5 text-xs text-[var(--fg-secondary)] truncate">
                          {hit.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--fg-muted)] shrink-0 mt-1" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="px-4 py-2 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] flex items-center justify-between text-[11px] text-[var(--fg-muted)]">
          <span>Panah atas/bawah untuk pilih, Enter untuk buka</span>
          <span>Esc untuk tutup</span>
        </div>
      </div>
    </dialog>
  );
}
