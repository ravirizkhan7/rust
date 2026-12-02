import { ERROR_GLOSSARY } from '../data';
import type { ErrorEntry } from '../data/types';

export interface RustRunResult {
  success: boolean;
  stdout: string;
  stderr: string;
  compilerNotes: string;
  durationMs: number;
  detectedErrors: ErrorEntry[];
  networkError?: string;
}

interface PlaygroundApiResponse {
  success: boolean;
  stdout?: string;
  stderr?: string;
}

const EXECUTE_ENDPOINT = 'https://play.rust-lang.org/execute';
const RUN_TIMEOUT_MS = 18_000;

export function prepareRunnableRustCode(rawCode: string, runTests: boolean): string {
  const trimmed = rawCode.trim();
  if (runTests || /\bfn\s+main\s*\(/.test(trimmed)) {
    return trimmed;
  }
  return `fn main() {\n${trimmed
    .split('\n')
    .map((line) => (line.trim() ? `    ${line}` : ''))
    .join('\n')}\n}`;
}

export function extractCompilerDiagnostics(stderr: string, success: boolean): string {
  const lines = stderr.split('\n');
  const filtered = lines.filter((line) => {
    const t = line.trim();
    if (!t) return false;
    if (
      t.startsWith('Compiling playground') ||
      t.startsWith('Finished `dev`') ||
      t.startsWith('Running `target/') ||
      t.startsWith('Running unittests')
    ) {
      return false;
    }
    return true;
  });

  if (success && filtered.length === 0) return '';
  return filtered.join('\n').trim();
}

export function detectGlossaryErrors(stderr: string): ErrorEntry[] {
  const matched = new Set<string>();
  const regex = /\b(E\d{4})\b/g;
  for (const m of stderr.matchAll(regex)) {
    matched.add(m[1]);
  }
  if (matched.size === 0) return [];
  return ERROR_GLOSSARY.filter((entry) => matched.has(entry.code));
}

export function hasUnitTests(code: string): boolean {
  return /#\[\s*test\s*\]/.test(code);
}

export async function runRustCode(
  rawCode: string,
  options: { tests?: boolean; signal?: AbortSignal } = {},
): Promise<RustRunResult> {
  const runTests = Boolean(options.tests);
  const code = prepareRunnableRustCode(rawCode, runTests);
  const started = performance.now();

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), RUN_TIMEOUT_MS);
  const onExternalAbort = () => controller.abort();
  options.signal?.addEventListener('abort', onExternalAbort);

  try {
    const response = await fetch(EXECUTE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        channel: 'stable',
        mode: 'debug',
        edition: '2024',
        crateType: 'bin',
        tests: runTests,
        code,
        backtrace: false,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        success: false,
        stdout: '',
        stderr: '',
        compilerNotes: '',
        durationMs: Math.round(performance.now() - started),
        detectedErrors: [],
        networkError: `Server compiler Rust merespons HTTP ${response.status}. Coba jalankan ulang beberapa saat lagi.`,
      };
    }

    const payload = (await response.json()) as PlaygroundApiResponse;
    const stdout = payload.stdout ?? '';
    const stderr = payload.stderr ?? '';
    const compilerNotes = extractCompilerDiagnostics(stderr, Boolean(payload.success));

    return {
      success: Boolean(payload.success),
      stdout,
      stderr,
      compilerNotes,
      durationMs: Math.round(performance.now() - started),
      detectedErrors: payload.success ? [] : detectGlossaryErrors(stderr),
    };
  } catch (err) {
    const aborted = err instanceof DOMException && err.name === 'AbortError';
    return {
      success: false,
      stdout: '',
      stderr: '',
      compilerNotes: '',
      durationMs: Math.round(performance.now() - started),
      detectedErrors: [],
      networkError: aborted
        ? 'Waktu eksekusi habis (timeout 18 detik). Cek apakah ada infinite loop atau cek koneksi internetmu.'
        : 'Tidak dapat terhubung ke server compiler Rust. Pastikan laptop terhubung ke internet lalu coba lagi.',
    };
  } finally {
    window.clearTimeout(timeoutId);
    options.signal?.removeEventListener('abort', onExternalAbort);
  }
}
