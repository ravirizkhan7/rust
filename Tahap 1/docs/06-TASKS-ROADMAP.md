# Execution Roadmap & Task Breakdown — Rust Tahap 1

## Milestone 1: Foundation, Design System & App Shell
- [x] `TASK-001` (`ADR-001`, `ADR-005`, `FR-007`): Setup Vite 6 + React 19 + TypeScript + Tailwind CSS v4 (`index.html`, `src/index.css`) dengan struktur semantik 3-zona, native `<dialog>` pencarian, OKLCH Terang/Gelap (`color-scheme` + `light-dark()`), responsif `375px`–`1440px`, 5 state interaktif, nol emoji, `prefers-reduced-motion`.
- [x] `TASK-002` (`ADR-003`, `INT-001`, `INT-002`): Implementasi `src/utils/rustHighlight.ts` (syntax tokenizer Rust XSS-safe + pembangun URL Rust Playground + copy fallback) dan `src/utils/storage.ts`.

## Milestone 2: Kurikulum Lengkap Nol → Junior Rust Programmer (8 Modul, 24 Bab) + Latihan `.rs`
- [x] `TASK-003` (`FR-001`, `FR-004`): Tulis `src/data/modulesPart1.ts` mencakup **Modul 0** (3 bab), **Modul 1** (4 bab), **Modul 2** (4 bab), dan **Modul 3** (3 bab) — total 14 bab lengkap dengan analogi, kode runnable, jebakan pemula, dan kuis.
- [x] `TASK-004` (`FR-001`, `FR-004`, `FR-008`): Tulis `src/data/modulesPart2.ts` mencakup **Modul 4** (3 bab), **Modul 5** (3 bab), **Modul 6** (2 bab — peta lengkap framework), dan **Modul 7** (2 bab — Kamus 8 Error Compiler + 3 Blueprint Proyek Junior), serta proyek pendamping `latihan/` (`Cargo.toml` + 5 file `.rs`).

## Milestone 3: Simulator Interaktif & Core App Engine
- [x] `TASK-005` (`FR-003`, `INT-004`): Implementasi `src/utils/labEngine.ts` + `src/components/InteractiveLabs.tsx` berisi 4 simulator interaktif (Ownership Visualizer, Borrow Checker Lab, Option/Result Explorer, Framework Selector) + Kamus Error Interaktif.
- [x] `TASK-006` (`FR-002`, `FR-004`, `FR-005`, `FR-006`, `INT-003`, `INT-005`): Implementasi `src/App.tsx`, `Sidebar.tsx`, `LessonView.tsx`, `CodeBlock.tsx`, `QuizCard.tsx`, `SearchDialog.tsx`, `InlineText.tsx`.

## Milestone 4: Verifikasi Otomatis, Code Review & QA Sign-Off
- [x] `TASK-007` (`QA`): Tulis & jalankan `src/tests/app.test.ts` via Vitest (`npm test`: 8/8 lulus) + `npm run build` (`tsc -b && vite build`: 0 error).
- [x] `TASK-008` (`QA`): Review kode (`ponytail-review` & anti-slop) — menemukan & memperbaiki 3 isu (unescaped `'a`, inline markdown renderer `InlineText`, ranking pencarian exact error code `E0382`, serta 404 favicon).
- [x] `TASK-009` (`QA`): Verifikasi UI E2E di browser via Playwright (desktop `1440x900` & mobile `375x812`, light & dark mode, pencarian `Ctrl+K`, 4 simulator, kuis, persistensi & recovery `localStorage`, 0 console error) — seluruh `TC-001`–`TC-011` lulus.

### Definition of Done (DoD)
- Seluruh 8 modul (24 bab) terisi 100% lengkap tanpa placeholder/`TODO`, setiap bab punya analogi dan kuis valid.
- `node tests/verify.mjs` lulus 100% tanpa error.
- Pengujian browser Playwright bebas console error, bebas horizontal overflow di mobile (`375px`) & desktop (`1440px`), serta seluruh `TC-001`–`TC-011` lulus.
- Review kode selesai dengan 0 temuan Critical/High.
