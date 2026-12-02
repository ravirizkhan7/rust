import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { copyTextToClipboard, tokenizeRust } from '../utils/rustHighlight';
import { RustSplitWorkbench } from './RustCodeEditor';

interface CodeBlockProps {
  title?: string;
  code: string;
  language?: 'rust' | 'toml' | 'bash';
  runnable?: boolean;
  explanation?: string;
  compact?: boolean;
  onExpandToSandbox?: (currentCode: string) => void;
  onOpenErrorGlossary?: (errorCode?: string) => void;
}

let lastAnnouncement = '';

export function CodeBlock({
  title,
  code,
  language = 'rust',
  runnable = false,
  explanation,
  compact = false,
  onExpandToSandbox,
  onOpenErrorGlossary,
}: CodeBlockProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [liveMessage, setLiveMessage] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (runnable && language === 'rust') {
    return (
      <RustSplitWorkbench
        title={title}
        initialCode={code}
        explanation={explanation}
        compact={compact}
        onExpandToSandbox={onExpandToSandbox}
        onOpenErrorGlossary={onOpenErrorGlossary}
      />
    );
  }

  async function handleCopy() {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    const ok = await copyTextToClipboard(code);
    let msg = ok ? 'Kode tersalin' : 'Gagal menyalin';
    if (msg === lastAnnouncement) msg += '\u00A0';
    lastAnnouncement = msg;

    setStatus(ok ? 'copied' : 'failed');
    setLiveMessage(msg);
    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      setLiveMessage('');
    }, 1800);
  }

  const tokens = language === 'rust' ? tokenizeRust(code) : null;

  return (
    <div
      className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-code)] overflow-hidden ${
        compact ? '' : 'my-4'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-3.5 h-3.5 text-[var(--fg-muted)] shrink-0" aria-hidden="true" />
          <span className="text-xs font-medium text-[var(--fg-secondary)] truncate">
            {title ?? (language === 'rust' ? 'Rust' : language.toUpperCase())}
          </span>
        </div>

        {/* Live confirmation region lives OUTSIDE button per MWG copy-button */}
        <span className="relative inline-flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Salin kode ${title ?? language}`}
            className="btn-press inline-flex items-center gap-1.5 min-h-[28px] min-w-[28px] px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {status === 'copied' ? (
              <Check className="w-3.5 h-3.5 text-[var(--ok)]" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{status === 'copied' ? 'Tersalin' : status === 'failed' ? 'Gagal' : 'Salin'}</span>
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {liveMessage}
          </span>
        </span>
      </div>

      <pre
        tabIndex={0}
        className="m-0 p-4 overflow-x-auto text-[13px] leading-relaxed text-[var(--fg-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
      >
        <code>
          {tokens
            ? tokens.map((tok, i) =>
                tok.kind === 'plain' ? (
                  tok.text
                ) : (
                  <span key={i} className={`tok-${tok.kind}`}>
                    {tok.text}
                  </span>
                ),
              )
            : code}
        </code>
      </pre>

      {explanation && (
        <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs leading-relaxed text-[var(--fg-secondary)]">
          {explanation}
        </div>
      )}
    </div>
  );
}
