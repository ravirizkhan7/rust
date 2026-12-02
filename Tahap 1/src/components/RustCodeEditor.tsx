import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  FlaskConical,
  Loader2,
  Maximize2,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import { copyTextToClipboard, tokenizeRust } from '../utils/rustHighlight';
import { hasUnitTests, runRustCode, type RustRunResult } from '../utils/rustRunner';

interface RustSplitWorkbenchProps {
  title?: string;
  initialCode: string;
  explanation?: string;
  compact?: boolean;
  tall?: boolean;
  onExpandToSandbox?: (currentCode: string) => void;
  onOpenErrorGlossary?: (errorCode?: string) => void;
}

let lastCopyAnnouncement = '';

export function RustSplitWorkbench({
  title,
  initialCode,
  explanation,
  compact = false,
  tall = false,
  onExpandToSandbox,
  onOpenErrorGlossary,
}: RustSplitWorkbenchProps) {
  const [code, setCode] = useState(initialCode);
  const [running, setRunning] = useState(false);
  const [runMode, setRunMode] = useState<'run' | 'test'>('run');
  const [result, setResult] = useState<RustRunResult | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [liveMessage, setLiveMessage] = useState('');

  const copyTimerRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Sync editor when parent switches lesson or preset
  useEffect(() => {
    setCode(initialCode);
    setResult(null);
  }, [initialCode]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      abortRef.current?.abort();
    };
  }, []);

  const isDirty = code !== initialCode;
  const supportsTest = hasUnitTests(code);
  const tokens = tokenizeRust(code);
  const lineCount = Math.max(code.split('\n').length, tall ? 12 : 4);

  async function execute(tests = false) {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setRunning(true);
    setRunMode(tests ? 'test' : 'run');
    const res = await runRustCode(code, { tests, signal: controller.signal });
    if (!controller.signal.aborted) {
      setResult(res);
      setRunning(false);
    }
  }

  async function handleCopy() {
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    const ok = await copyTextToClipboard(code);
    let msg = ok ? 'Kode tersalin' : 'Gagal menyalin';
    if (msg === lastCopyAnnouncement) msg += '\u00A0';
    lastCopyAnnouncement = msg;

    setCopyStatus(ok ? 'copied' : 'failed');
    setLiveMessage(msg);
    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
      setLiveMessage('');
    }, 1800);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!running) execute(false);
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = code.slice(0, start) + '    ' + code.slice(end);
      setCode(next);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  }

  const paneMinHeight = tall ? 'min-h-[300px] sm:min-h-[340px]' : 'min-h-[170px]';
  const paneMaxHeight = tall ? 'max-h-[55dvh]' : 'max-h-[340px]';

  return (
    <div
      className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)] overflow-hidden ${
        compact ? '' : 'my-4'
      }`}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
          <span className="text-xs font-semibold text-[var(--fg-primary)] truncate">
            {title ?? 'Editor Rust Interaktif'}
          </span>
          <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--fg-muted)]">
            Bisa Diedit
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => execute(false)}
            disabled={running}
            className="btn-press inline-flex items-center gap-1.5 min-h-[28px] px-3 py-1 rounded-md text-xs font-semibold bg-[var(--accent)] text-[var(--accent-fg)] hover:opacity-90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-1"
          >
            {running && runMode === 'run' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            )}
            <span>{running && runMode === 'run' ? 'Menjalankan...' : 'Jalankan'}</span>
          </button>

          {supportsTest && (
            <button
              type="button"
              onClick={() => execute(true)}
              disabled={running}
              className="btn-press inline-flex items-center gap-1.5 min-h-[28px] px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--fg-primary)] hover:bg-[var(--bg-canvas)] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <FlaskConical className="w-3.5 h-3.5 text-[var(--ok)]" aria-hidden="true" />
              <span>Test</span>
            </button>
          )}

          {isDirty && (
            <button
              type="button"
              onClick={() => {
                setCode(initialCode);
                setResult(null);
              }}
              aria-label="Reset kode ke contoh awal"
              className="btn-press inline-flex items-center gap-1 min-h-[28px] px-2 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}

          {onExpandToSandbox && (
            <button
              type="button"
              onClick={() => onExpandToSandbox(code)}
              aria-label="Buka di Editor Rust Layar Besar"
              title="Buka di Editor Besar"
              className="btn-press inline-flex items-center justify-center min-h-[28px] min-w-[28px] px-2 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}

          {/* Live confirmation outside button per MWG copy-button */}
          <span className="relative inline-flex items-center">
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Salin kode ${title ?? 'Rust'}`}
              className="btn-press inline-flex items-center gap-1.5 min-h-[28px] min-w-[28px] px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {copyStatus === 'copied' ? (
                <Check className="w-3.5 h-3.5 text-[var(--ok)]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copyStatus === 'copied' ? 'Tersalin' : copyStatus === 'failed' ? 'Gagal' : 'Salin'}</span>
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {liveMessage}
            </span>
          </span>
        </div>
      </div>

      {/* W3Schools-style Split Pane: Left = Editable Code, Right = Live Output */}
      <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
        {/* Left: Interactive Code Editor */}
        <div className={`md:col-span-7 flex flex-col bg-[var(--bg-code)] ${paneMinHeight} ${paneMaxHeight}`}>
          <div className="px-3 py-1 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 flex items-center justify-between text-[11px] text-[var(--fg-muted)]">
            <span className="font-mono">main.rs</span>
            <span>Ctrl+Enter untuk run · Tab untuk indent</span>
          </div>

          <div className="flex-1 overflow-auto flex">
            {/* Line numbers */}
            <div
              aria-hidden="true"
              className="rust-editor-layer select-none py-3 px-2.5 text-right text-[var(--fg-muted)]/60 border-r border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40 shrink-0 tabular-nums"
            >
              {Array.from({ length: lineCount }, (_, i) => i + 1).join('\n')}
            </div>

            {/* Stacked syntax highlight + transparent textarea in a shared auto-sizing grid */}
            <div className="relative flex-1 grid min-w-0">
              <pre
                aria-hidden="true"
                className="rust-editor-layer col-start-1 row-start-1 m-0 p-3 pointer-events-none select-none text-[var(--fg-primary)]"
              >
                <code>
                  {tokens.map((tok, i) =>
                    tok.kind === 'plain' ? (
                      tok.text
                    ) : (
                      <span key={i} className={`tok-${tok.kind}`}>
                        {tok.text}
                      </span>
                    ),
                  )}
                  {'\n'}
                </code>
              </pre>
              <textarea
                aria-label={`Editor kode ${title ?? 'Rust'}`}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                wrap="off"
                className="rust-editor-layer col-start-1 row-start-1 w-full h-full m-0 p-3 bg-transparent text-transparent caret-[var(--fg-primary)] resize-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
              />
            </div>
          </div>
        </div>

        {/* Right: Live Execution Output */}
        <div
          className={`md:col-span-5 flex flex-col bg-[var(--bg-surface)] ${paneMinHeight} ${paneMaxHeight}`}
          aria-live="polite"
        >
          <div className="px-3 py-1 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[var(--fg-secondary)]">Hasil Output</span>
            {result && !result.networkError && (
              <span
                className={`inline-flex items-center gap-1 font-mono tabular-nums ${
                  result.success ? 'text-[var(--ok)]' : 'text-[var(--err)]'
                }`}
              >
                {result.success ? (
                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <XCircle className="w-3 h-3" aria-hidden="true" />
                )}
                <span>
                  {result.success ? 'Sukses' : 'Error'} · {(result.durationMs / 1000).toFixed(2)}s
                </span>
              </span>
            )}
          </div>

          <div className="flex-1 overflow-auto p-3 space-y-2.5 text-xs">
            {running ? (
              <div className="h-full min-h-[110px] flex flex-col items-center justify-center gap-2 text-[var(--fg-muted)] text-center">
                <Loader2 className="w-4 h-4 animate-spin text-[var(--accent)]" aria-hidden="true" />
                <span>Mengompilasi &amp; menjalankan dengan rustc...</span>
              </div>
            ) : !result ? (
              <div className="h-full min-h-[110px] flex flex-col items-center justify-center gap-2.5 text-center px-2">
                <p className="m-0 text-xs text-[var(--fg-muted)] leading-relaxed">
                  Edit kode di sebelah kiri sesukamu, lalu jalankan langsung tanpa keluar halaman.
                </p>
                <button
                  type="button"
                  onClick={() => execute(false)}
                  className="btn-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-xs font-semibold text-[var(--accent)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                  <span>Jalankan Sekarang</span>
                </button>
              </div>
            ) : result.networkError ? (
              <div className="rounded-lg border border-[var(--err-border)] bg-[var(--err-soft)] p-3 space-y-2">
                <div className="font-semibold text-[var(--err)]">Koneksi Compiler Gagal</div>
                <p className="m-0 text-[var(--fg-secondary)] leading-relaxed">{result.networkError}</p>
                <button
                  type="button"
                  onClick={() => execute(runMode === 'test')}
                  className="btn-press px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium"
                >
                  Coba Lagi
                </button>
              </div>
            ) : (
              <>
                {result.stdout && (
                  <pre className="m-0 font-mono text-[12.5px] leading-relaxed text-[var(--fg-primary)] whitespace-pre-wrap break-words">
                    {result.stdout}
                  </pre>
                )}

                {result.success && !result.stdout && !result.compilerNotes && (
                  <div className="text-[var(--fg-muted)] font-mono">
                    (Program selesai tanpa mencetak teks ke output)
                  </div>
                )}

                {result.compilerNotes && (
                  <div
                    className={`rounded-lg border p-2.5 ${
                      result.success
                        ? 'border-[var(--border-subtle)] bg-[var(--bg-code)]'
                        : 'border-[var(--err-border)] bg-[var(--err-soft)]'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-semibold mb-1 ${
                        result.success ? 'text-[var(--fg-muted)]' : 'text-[var(--err)]'
                      }`}
                    >
                      {result.success ? 'Catatan Compiler (Warning)' : 'Pesan Compiler rustc'}
                    </div>
                    <pre className="m-0 font-mono text-[11.5px] leading-relaxed text-[var(--fg-primary)] whitespace-pre-wrap break-words">
                      {result.compilerNotes}
                    </pre>
                  </div>
                )}

                {/* Auto Beginner Error Translator when E0xxx is detected */}
                {result.detectedErrors.length > 0 && (
                  <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-2.5 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--accent)]">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Terjemahan Error Pemula</span>
                    </div>
                    {result.detectedErrors.map((err) => (
                      <div key={err.code} className="space-y-1">
                        <div className="font-mono text-[11px] font-semibold text-[var(--fg-primary)]">
                          {err.code}: {err.title}
                        </div>
                        <p className="m-0 text-[11.5px] text-[var(--fg-secondary)] leading-relaxed">
                          {err.analogy}
                        </p>
                        {onOpenErrorGlossary && (
                          <button
                            type="button"
                            onClick={() => onOpenErrorGlossary(err.code)}
                            className="btn-press text-[11px] font-semibold text-[var(--accent)] hover:underline"
                          >
                            Lihat cara perbaiki {err.code} di Kamus Error
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {explanation && (
        <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs leading-relaxed text-[var(--fg-secondary)]">
          {explanation}
        </div>
      )}
    </div>
  );
}
