import { useRef, useState } from 'react';
import { CheckCircle2, ChevronRight, Download, Upload, X } from 'lucide-react';
import { ALL_LESSONS, CURRICULUM } from '../data';
import type { ProgressState } from '../data/types';

interface SidebarProps {
  activeLessonId: string;
  progress: ProgressState;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectLesson: (lessonId: string) => void;
  onExportProgress: () => void;
  onImportProgress: (rawJson: string) => string | null;
}

export function Sidebar({
  activeLessonId,
  progress,
  mobileOpen,
  onCloseMobile,
  onSelectLesson,
  onExportProgress,
  onImportProgress,
}: SidebarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMsg, setImportMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const totalCount = ALL_LESSONS.length;
  const doneCount = ALL_LESSONS.filter((l) => progress.completed[l.id]).length;
  const pct = Math.round((doneCount / totalCount) * 100);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const err = onImportProgress(text);
      setImportMsg(
        err
          ? { ok: false, text: err }
          : { ok: true, text: 'Progres berhasil diimpor.' },
      );
    } catch {
      setImportMsg({ ok: false, text: 'Gagal membaca file backup.' });
    } finally {
      e.target.value = '';
    }
  }

  const content = (
    <div className="flex flex-col h-full">
      {/* Progress summary */}
      <div className="p-4 border-b border-[var(--border-subtle)] space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[var(--fg-primary)]">Progres Belajar</span>
          <span className="font-mono tabular-nums text-[var(--fg-secondary)]">
            {doneCount}/{totalCount} bab ({pct}%)
          </span>
        </div>
        <div
          className="h-1.5 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Persentase penyelesaian bab"
        >
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Module Accordions using native <details>/<summary> (no heading inside summary per MWG) */}
      <nav aria-label="Daftar Modul dan Bab" className="flex-1 overflow-y-auto p-3 space-y-1.5">
        {CURRICULUM.map((mod) => {
          const modDone = mod.lessons.filter((l) => progress.completed[l.id]).length;
          return (
            <details key={mod.id} className="mod-details rounded-lg" open>
              <summary className="flex items-center gap-2 px-2 py-2 rounded-md text-xs font-semibold text-[var(--fg-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
                <ChevronRight
                  className="mod-chevron w-3.5 h-3.5 text-[var(--fg-muted)] shrink-0"
                  aria-hidden="true"
                />
                <span className="flex-1 truncate">{mod.title}</span>
                <span className="font-mono text-[11px] tabular-nums text-[var(--fg-muted)] shrink-0">
                  {modDone}/{mod.lessons.length}
                </span>
              </summary>

              <ul className="m-0 pl-4 pr-1 py-1 list-none space-y-0.5">
                {mod.lessons.map((lesson) => {
                  const isActive = lesson.id === activeLessonId;
                  const isDone = Boolean(progress.completed[lesson.id]);
                  return (
                    <li key={lesson.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectLesson(lesson.id);
                          onCloseMobile();
                        }}
                        aria-current={isActive ? 'page' : undefined}
                        className={`btn-press w-full text-left px-2.5 py-2 rounded-md text-xs flex items-start gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                          isActive
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                            : 'text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)]'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[var(--ok)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <span className="font-mono text-[11px] tabular-nums text-[var(--fg-muted)] w-4 shrink-0 mt-0.5">
                            {String(lesson.order).padStart(2, '0')}
                          </span>
                        )}
                        <span className="leading-snug">{lesson.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </details>
          );
        })}
      </nav>

      {/* Backup / Restore controls */}
      <div className="p-3 border-t border-[var(--border-subtle)] space-y-2">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={onExportProgress}
            className="btn-press inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-press inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Import</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Import file JSON progres"
          />
        </div>
        {importMsg && (
          <p
            role="status"
            className={`m-0 text-[11px] ${importMsg.ok ? 'text-[var(--ok)]' : 'text-[var(--err)]'}`}
          >
            {importMsg.text}
          </p>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sticky sidebar */}
      <aside className="hidden lg:block w-[290px] shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] sticky top-14 h-[calc(100dvh-3.5rem)]">
        {content}
      </aside>

      {/* Mobile overlay drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside
            aria-label="Navigasi Modul Mobile"
            className="relative z-10 w-[min(300px,85vw)] h-full bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] flex flex-col"
          >
            <div className="flex items-center justify-between px-4 h-14 border-b border-[var(--border-subtle)]">
              <span className="text-sm font-semibold">Kurikulum Rust Tahap 1</span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Tutup menu"
                className="btn-press p-1.5 rounded-md text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{content}</div>
          </aside>
        </div>
      )}
    </>
  );
}
