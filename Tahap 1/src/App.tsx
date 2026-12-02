import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookMarked, Menu, Moon, Search, ShieldAlert, Sun } from 'lucide-react';
import { ErrorGlossaryDialog } from './components/ErrorGlossaryDialog';
import { FloatingEditor } from './components/FloatingEditor';
import { LessonView } from './components/LessonView';
import { SearchDialog } from './components/SearchDialog';
import { Sidebar } from './components/Sidebar';
import { ALL_LESSONS, LESSON_MAP } from './data';
import type { ProgressState } from './data/types';
import {
  applyColorSchemeMeta,
  COLOR_SCHEME_KEY,
  loadProgress,
  parseProgressPayload,
  saveProgress,
  toggleColorScheme,
} from './utils/storage';

const FIRST_LESSON_ID = ALL_LESSONS[0].id;

function resolveInitialLessonId(savedLastId: string): string {
  const hashId = window.location.hash.replace(/^#/, '');
  if (hashId && LESSON_MAP.has(hashId)) return hashId;
  if (LESSON_MAP.has(savedLastId)) return savedLastId;
  return FIRST_LESSON_ID;
}

export function App() {
  const validIds = useMemo(() => new Set(ALL_LESSONS.map((l) => l.id)), []);
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress(validIds, FIRST_LESSON_ID));
  const [activeLessonId, setActiveLessonId] = useState<string>(() =>
    resolveInitialLessonId(progress.lastLessonId),
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [glossaryFilter, setGlossaryFilter] = useState('');
  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [sandboxSeed, setSandboxSeed] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);

  const activeLesson = LESSON_MAP.get(activeLessonId) ?? ALL_LESSONS[0];

  const updateProgress = useCallback((updater: (prev: ProgressState) => ProgressState) => {
    setProgress((prev) => {
      const next = { ...updater(prev), updatedAt: new Date().toISOString() };
      const ok = saveProgress(next);
      setStorageWarning(!ok);
      return next;
    });
  }, []);

  const navigateTo = useCallback(
    (lessonId: string) => {
      const targetId = LESSON_MAP.has(lessonId) ? lessonId : FIRST_LESSON_ID;
      setActiveLessonId(targetId);
      if (window.location.hash !== `#${targetId}`) {
        window.history.replaceState(null, '', `#${targetId}`);
      }
      updateProgress((prev) => ({ ...prev, lastLessonId: targetId }));
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [updateProgress],
  );

  const openGlossary = useCallback((errorCode = '') => {
    setGlossaryFilter(errorCode);
    setGlossaryOpen(true);
  }, []);

  const openSandboxWithCode = useCallback((code: string) => {
    setSandboxSeed(code);
    setSandboxOpen(true);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, '');
      if (hashId && LESSON_MAP.has(hashId)) {
        setActiveLessonId(hashId);
      } else if (hashId) {
        navigateTo(FIRST_LESSON_ID);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [navigateTo]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === COLOR_SCHEME_KEY) {
        const val = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null;
        applyColorSchemeMeta(val);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  function handleToggleComplete() {
    updateProgress((prev) => {
      const completed = { ...prev.completed };
      if (completed[activeLesson.id]) {
        delete completed[activeLesson.id];
      } else {
        completed[activeLesson.id] = true;
      }
      return { ...prev, completed };
    });
  }

  function handleSelectQuizAnswer(questionId: string, optionIndex: number, isCorrect: boolean) {
    updateProgress((prev) => {
      const lessonAnswers = { ...(prev.quizResults[activeLesson.id] ?? {}), [questionId]: optionIndex };
      const completed = isCorrect
        ? { ...prev.completed, [activeLesson.id]: true }
        : prev.completed;
      return {
        ...prev,
        completed,
        quizResults: { ...prev.quizResults, [activeLesson.id]: lessonAnswers },
      };
    });
  }

  function handleExportProgress() {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'rust-tahap1-progress.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleImportProgress(rawJson: string): string | null {
    try {
      const parsed = parseProgressPayload(JSON.parse(rawJson), validIds, FIRST_LESSON_ID);
      if (!parsed) {
        return 'File bukan backup progres Rust Tahap 1 yang valid (schemaVersion tidak ditemukan).';
      }
      setProgress(parsed);
      saveProgress(parsed);
      setActiveLessonId(parsed.lastLessonId);
      return null;
    } catch {
      return 'Format JSON tidak valid. Pastikan file berasal dari tombol Export.';
    }
  }

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--bg-canvas)] text-[var(--fg-primary)]">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-30 h-14 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-sm">
        <div className="h-full px-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu modul"
              className="lg:hidden btn-press p-2 -ml-1 rounded-md text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => navigateTo(FIRST_LESSON_ID)}
              className="btn-press flex items-center gap-2 text-left rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span className="w-7 h-7 rounded-lg bg-[var(--accent)] text-[var(--accent-fg)] grid place-items-center shrink-0">
                <BookMarked className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="leading-tight min-w-0">
                <div className="text-sm font-semibold tracking-tight truncate">Belajar Rust</div>
                <div className="text-[11px] text-[var(--fg-muted)] font-mono">Tahap 1 · Nol ke Junior</div>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari materi atau kode error"
              className="btn-press inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Cari materi / error...</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => openGlossary('')}
              aria-label="Buka Kamus Error Rust"
              data-testid="navbar-glossary-btn"
              className="btn-press inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span className="hidden sm:inline">Kamus Error</span>
            </button>

            <button
              type="button"
              onClick={() => toggleColorScheme()}
              data-testid="theme-toggle"
              className="btn-press h-9 w-9 grid place-items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span className="theme-icon-to-dark items-center">
                <Moon className="w-4 h-4" aria-hidden="true" />
                <span className="sr-only">Ganti ke tema gelap</span>
              </span>
              <span className="theme-icon-to-light items-center">
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span className="sr-only">Ganti ke tema terang</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {storageWarning && (
        <div
          role="status"
          className="px-4 py-2 text-xs bg-[var(--err-soft)] border-b border-[var(--err-border)] text-[var(--err)] text-center"
        >
          Penyimpanan browser diblokir. Progres tetap tercatat selama tab terbuka (gunakan Export untuk cadangan).
        </div>
      )}

      {/* Main 3-Zone Documentation Shell */}
      <div className="flex-1 flex min-w-0">
        <Sidebar
          activeLessonId={activeLesson.id}
          progress={progress}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onSelectLesson={navigateTo}
          onExportProgress={handleExportProgress}
          onImportProgress={handleImportProgress}
        />

        <main className="flex-1 min-w-0 flex">
          <LessonView
            lesson={activeLesson}
            isCompleted={Boolean(progress.completed[activeLesson.id])}
            savedQuizAnswers={progress.quizResults[activeLesson.id] ?? {}}
            onToggleComplete={handleToggleComplete}
            onSelectQuizAnswer={handleSelectQuizAnswer}
            onNavigate={navigateTo}
            onExpandToSandbox={openSandboxWithCode}
            onOpenErrorGlossary={openGlossary}
          />
        </main>
      </div>

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectLesson={navigateTo}
      />

      <ErrorGlossaryDialog
        open={glossaryOpen}
        initialFilter={glossaryFilter}
        onClose={() => setGlossaryOpen(false)}
        onJumpToLesson={navigateTo}
        onTryInSandbox={openSandboxWithCode}
      />

      <FloatingEditor
        open={sandboxOpen}
        seedCode={sandboxSeed}
        onOpen={() => setSandboxOpen(true)}
        onClose={() => setSandboxOpen(false)}
        onOpenErrorGlossary={openGlossary}
      />
    </div>
  );
}
export default App;
