import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, CURRICULUM, ERROR_GLOSSARY, searchCurriculum } from '../data';
import { evaluateBorrowRules, evaluateOwnership } from '../utils/labEngine';
import { buildPlaygroundUrl, tokenizeRust } from '../utils/rustHighlight';
import {
  detectGlossaryErrors,
  extractCompilerDiagnostics,
  hasUnitTests,
  prepareRunnableRustCode,
} from '../utils/rustRunner';
import { parseProgressPayload } from '../utils/storage';

describe('Kurikulum Rust Tahap 1 (TC-001, TC-011)', () => {
  it('memiliki tepat 8 modul dan 24 bab lengkap tanpa placeholder', () => {
    expect(CURRICULUM).toHaveLength(8);
    expect(ALL_LESSONS).toHaveLength(24);
    expect(ERROR_GLOSSARY).toHaveLength(8);

    const seenIds = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      expect(seenIds.has(lesson.id)).toBe(false);
      seenIds.add(lesson.id);

      expect(lesson.analogy.title.length).toBeGreaterThan(5);
      expect(lesson.analogy.story.length).toBeGreaterThan(30);
      expect(lesson.analogy.mapping.length).toBeGreaterThanOrEqual(3);
      expect(lesson.sections.length).toBeGreaterThanOrEqual(1);
      expect(lesson.pitfall.wrongCode.length).toBeGreaterThan(5);
      expect(lesson.pitfall.rightCode.length).toBeGreaterThan(5);
      expect(lesson.quiz.length).toBeGreaterThanOrEqual(1);

      for (const q of lesson.quiz) {
        expect(q.answerIndex).toBeGreaterThanOrEqual(0);
        expect(q.answerIndex).toBeLessThan(q.options.length);
      }

      const combinedText = JSON.stringify(lesson);
      expect(combinedText).not.toMatch(/TODO:|FIXME:|Lorem ipsum/i);
    }
  });
});

describe('Tokenizer & Rust Playground URL (TC-003, TC-011)', () => {
  it('mempertahankan isi mentah karakter HTML tanpa eksekusi dan menyorot keyword Rust', () => {
    const raw = `fn f<'a>(x: &'a str) -> Option<String> { println!("<script>"); None }`;
    const tokens = tokenizeRust(raw);
    expect(tokens.map((t) => t.text).join('')).toBe(raw);
    expect(tokens.some((t) => t.kind === 'kw' && t.text === 'fn')).toBe(true);
    expect(tokens.some((t) => t.kind === 'life' && t.text === "'a")).toBe(true);
    expect(tokens.some((t) => t.kind === 'macro' && t.text === 'println!')).toBe(true);
    expect(tokens.some((t) => t.kind === 'str' && t.text === '"<script>"')).toBe(true);
  });

  it('membungkus snippet tanpa fn main() secara otomatis saat membuat URL Playground', () => {
    const url = buildPlaygroundUrl('let x = 42;\nprintln!("{x}");');
    expect(url.startsWith('https://play.rust-lang.org/?')).toBe(true);
    const decoded = new URL(url).searchParams.get('code') ?? '';
    expect(decoded).toContain('fn main()');
    expect(decoded).toContain('let x = 42;');
  });

  it('tidak membungkus ganda jika kode sudah memiliki fn main()', () => {
    const src = 'fn main() {\n    println!("Halo");\n}';
    const decoded = new URL(buildPlaygroundUrl(src)).searchParams.get('code') ?? '';
    expect(decoded.match(/fn main/g)?.length).toBe(1);
  });
});

describe('Simulator Ownership & Borrow Checker (TC-004, TC-005)', () => {
  it('Ownership: Move + baca s1 menghasilkan E0382, Clone & Borrow aman', () => {
    const moveErr = evaluateOwnership('move', true);
    expect(moveErr.compiles).toBe(false);
    expect(moveErr.errorCode).toBe('E0382');

    const moveOk = evaluateOwnership('move', false);
    expect(moveOk.compiles).toBe(true);

    const cloneOk = evaluateOwnership('clone', true);
    expect(cloneOk.compiles).toBe(true);
    expect(cloneOk.heapCount).toBe(2);

    const borrowOk = evaluateOwnership('borrow', true);
    expect(borrowOk.compiles).toBe(true);
    expect(borrowOk.heapCount).toBe(1);
  });

  it('Borrow Checker: 2+ reader OK, reader+writer E0502, 2+ writer E0499', () => {
    expect(evaluateBorrowRules(3, 0).compiles).toBe(true);
    expect(evaluateBorrowRules(0, 1).compiles).toBe(true);

    const conflictRW = evaluateBorrowRules(1, 1);
    expect(conflictRW.compiles).toBe(false);
    expect(conflictRW.errorCode).toBe('E0502');

    const conflictWW = evaluateBorrowRules(0, 2);
    expect(conflictWW.compiles).toBe(false);
    expect(conflictWW.errorCode).toBe('E0499');
  });
});

describe('Pencarian & Pemulihan Progres Storage (TC-008, TC-009)', () => {
  it('menemukan framework axum, kode error E0382, dan mengembalikan [] untuk query acak', () => {
    const axumHits = searchCurriculum('axum');
    expect(axumHits.some((h) => h.lessonId === 'm6-backend-db')).toBe(true);

    const errHits = searchCurriculum('E0382');
    expect(errHits[0]?.type).toBe('error');
    expect(errHits[0]?.title).toContain('E0382');

    expect(searchCurriculum('zzzznotfound999')).toHaveLength(0);
  });

  it('menolak payload backup corrupt dan membersihkan lessonId tidak valid', () => {
    const valid = new Set(ALL_LESSONS.map((l) => l.id));
    expect(parseProgressPayload({ schemaVersion: 99 }, valid, 'm0-apa-itu-rust')).toBeNull();
    expect(parseProgressPayload(null, valid, 'm0-apa-itu-rust')).toBeNull();

    const parsed = parseProgressPayload(
      {
        schemaVersion: 1,
        lastLessonId: 'id-palsu',
        completed: { 'm0-apa-itu-rust': true, 'id-palsu': true },
        quizResults: {},
      },
      valid,
      'm0-apa-itu-rust',
    );
    expect(parsed?.lastLessonId).toBe('m0-apa-itu-rust');
    expect(parsed?.completed).toEqual({ 'm0-apa-itu-rust': true });
  });
});

describe('Inline Rust Runner Engine (Split Editor & Sandbox)', () => {
  it('membungkus snippet tanpa fn main() dan mendeteksi #[test]', () => {
    const wrapped = prepareRunnableRustCode('let x = 1;\nprintln!("{x}");', false);
    expect(wrapped).toContain('fn main()');
    expect(prepareRunnableRustCode('fn main() {}', false).match(/fn main/g)?.length).toBe(1);
    expect(hasUnitTests('#[test]\nfn cek() {}')).toBe(true);
    expect(hasUnitTests('fn main() {}')).toBe(false);
  });

  it('menyaring boilerplate Cargo dari stderr dan mendeteksi kode error E0382/E0502', () => {
    const okStderr = '   Compiling playground v0.0.1 (/playground)\n    Finished `dev` profile\n     Running `target/debug/playground`\n';
    expect(extractCompilerDiagnostics(okStderr, true)).toBe('');

    const errStderr = 'error[E0382]: borrow of moved value: `s1`\nerror[E0502]: cannot borrow as mutable';
    const detected = detectGlossaryErrors(errStderr);
    expect(detected.map((e) => e.code)).toEqual(['E0382', 'E0502']);
  });
});
